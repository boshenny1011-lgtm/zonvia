import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'orders.sqlite');
export const CURRENT_SCHEMA_VERSION = 1;

mkdirSync(DATA_DIR, { recursive: true });
const db = new Database(DB_FILE);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const migrations = [
  {
    version: 1,
    up: () => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS orders (
          id TEXT PRIMARY KEY,
          reference TEXT NOT NULL,
          status TEXT NOT NULL,
          payment_method TEXT NOT NULL,
          currency TEXT NOT NULL,
          items_json TEXT NOT NULL,
          pricing_json TEXT NOT NULL,
          contact_json TEXT NOT NULL,
          shipping_json TEXT NOT NULL,
          billing_json TEXT NOT NULL,
          payment_intent_id TEXT,
          shopify_draft_order_id TEXT,
          shopify_sync_status TEXT NOT NULL DEFAULT 'not_synced',
          shopify_synced_at TEXT,
          shopify_sync_error TEXT,
          webhook_events_json TEXT NOT NULL DEFAULT '[]',
          status_detail TEXT,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_orders_payment_intent_id ON orders(payment_intent_id);
        CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

        CREATE TABLE IF NOT EXISTS processed_webhook_events (
          event_id TEXT PRIMARY KEY,
          created_at TEXT NOT NULL
        );
      `);
    },
  },
];

function ensureSchemaMigrationsTable() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      applied_at TEXT NOT NULL
    );
  `);
}

function getAppliedMigrationVersions() {
  return new Set(
    db
      .prepare(`SELECT version FROM schema_migrations ORDER BY version ASC`)
      .all()
      .map((r) => Number(r.version)),
  );
}

function applyMigrations() {
  ensureSchemaMigrationsTable();
  const applied = getAppliedMigrationVersions();
  const pending = migrations
    .filter((m) => !applied.has(m.version))
    .sort((a, b) => a.version - b.version);

  if (pending.length === 0) return;

  const tx = db.transaction(() => {
    for (const migration of pending) {
      migration.up();
      db.prepare(`
        INSERT INTO schema_migrations (version, applied_at)
        VALUES (?, ?)
      `).run(migration.version, new Date().toISOString());
    }
  });
  tx();
}

applyMigrations();

function toOrderModel(row) {
  if (!row) return null;
  return {
    id: row.id,
    reference: row.reference,
    status: row.status,
    paymentMethod: row.payment_method,
    currency: row.currency,
    items: JSON.parse(row.items_json || '[]'),
    pricing: JSON.parse(row.pricing_json || '{}'),
    contact: JSON.parse(row.contact_json || '{}'),
    shipping: JSON.parse(row.shipping_json || '{}'),
    billing: JSON.parse(row.billing_json || '{}'),
    paymentIntentId: row.payment_intent_id,
    shopifyDraftOrderId: row.shopify_draft_order_id,
    shopifySyncStatus: row.shopify_sync_status,
    shopifySyncedAt: row.shopify_synced_at,
    shopifySyncError: row.shopify_sync_error,
    webhookEvents: JSON.parse(row.webhook_events_json || '[]'),
    statusDetail: row.status_detail,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function createOrder(orderInput) {
  const id = `ord_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const now = new Date().toISOString();
  const order = {
    id,
    reference: orderInput.reference || `zonvia-${Date.now()}`,
    status: 'pending',
    paymentMethod: orderInput.paymentMethod || 'card',
    currency: orderInput.currency || 'eur',
    items: orderInput.items || [],
    pricing: orderInput.pricing || {},
    contact: orderInput.contact || {},
    shipping: orderInput.shipping || {},
    billing: orderInput.billing || {},
    paymentIntentId: null,
    shopifyDraftOrderId: null,
    shopifySyncStatus: 'not_synced',
    shopifySyncedAt: null,
    shopifySyncError: null,
    webhookEvents: [],
    createdAt: now,
    updatedAt: now,
  };

  db.prepare(`
    INSERT INTO orders (
      id, reference, status, payment_method, currency,
      items_json, pricing_json, contact_json, shipping_json, billing_json,
      payment_intent_id, shopify_draft_order_id, shopify_sync_status, shopify_synced_at, shopify_sync_error,
      webhook_events_json, status_detail, created_at, updated_at
    )
    VALUES (
      @id, @reference, @status, @paymentMethod, @currency,
      @itemsJson, @pricingJson, @contactJson, @shippingJson, @billingJson,
      @paymentIntentId, @shopifyDraftOrderId, @shopifySyncStatus, @shopifySyncedAt, @shopifySyncError,
      @webhookEventsJson, @statusDetail, @createdAt, @updatedAt
    )
  `).run({
    id: order.id,
    reference: order.reference,
    status: order.status,
    paymentMethod: order.paymentMethod,
    currency: order.currency,
    itemsJson: JSON.stringify(order.items),
    pricingJson: JSON.stringify(order.pricing),
    contactJson: JSON.stringify(order.contact),
    shippingJson: JSON.stringify(order.shipping),
    billingJson: JSON.stringify(order.billing),
    paymentIntentId: order.paymentIntentId,
    shopifyDraftOrderId: order.shopifyDraftOrderId,
    shopifySyncStatus: order.shopifySyncStatus,
    shopifySyncedAt: order.shopifySyncedAt,
    shopifySyncError: order.shopifySyncError,
    webhookEventsJson: JSON.stringify(order.webhookEvents),
    statusDetail: null,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  });

  return order;
}

export async function attachPaymentIntent(orderId, paymentIntentId) {
  db.prepare(`
    UPDATE orders
    SET payment_intent_id = ?, updated_at = ?
    WHERE id = ?
  `).run(paymentIntentId, new Date().toISOString(), orderId);
  const row = db.prepare(`SELECT * FROM orders WHERE id = ?`).get(orderId);
  return toOrderModel(row);
}

export async function updateOrderStatusById(orderId, status, context = {}) {
  const row = db.prepare(`SELECT * FROM orders WHERE id = ?`).get(orderId);
  const order = toOrderModel(row);
  if (!order) return null;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  if (context?.eventId) order.webhookEvents.push(context.eventId);
  if (context?.paymentIntentId) order.paymentIntentId = context.paymentIntentId;
  if (context?.statusDetail) order.statusDetail = context.statusDetail;

  db.prepare(`
    UPDATE orders
    SET status = ?, updated_at = ?, webhook_events_json = ?, payment_intent_id = ?, status_detail = ?
    WHERE id = ?
  `).run(
    order.status,
    order.updatedAt,
    JSON.stringify(order.webhookEvents),
    order.paymentIntentId,
    order.statusDetail || null,
    order.id,
  );
  return order;
}

export async function updateOrderStatusByPaymentIntent(paymentIntentId, status, context = {}) {
  const row = db.prepare(`SELECT * FROM orders WHERE payment_intent_id = ?`).get(paymentIntentId);
  const order = toOrderModel(row);
  if (!order) return null;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  if (context?.eventId) order.webhookEvents.push(context.eventId);
  if (context?.statusDetail) order.statusDetail = context.statusDetail;

  db.prepare(`
    UPDATE orders
    SET status = ?, updated_at = ?, webhook_events_json = ?, status_detail = ?
    WHERE id = ?
  `).run(
    order.status,
    order.updatedAt,
    JSON.stringify(order.webhookEvents),
    order.statusDetail || null,
    order.id,
  );
  return order;
}

export async function getOrderById(orderId) {
  const row = db.prepare(`SELECT * FROM orders WHERE id = ?`).get(orderId);
  return toOrderModel(row);
}

export async function updateOrderShopifySync(orderId, payload) {
  const row = db.prepare(`SELECT * FROM orders WHERE id = ?`).get(orderId);
  const order = toOrderModel(row);
  if (!order) return null;
  if (payload.shopifyDraftOrderId !== undefined) order.shopifyDraftOrderId = payload.shopifyDraftOrderId;
  if (payload.shopifySyncStatus !== undefined) order.shopifySyncStatus = payload.shopifySyncStatus;
  if (payload.shopifySyncedAt !== undefined) order.shopifySyncedAt = payload.shopifySyncedAt;
  if (payload.shopifySyncError !== undefined) order.shopifySyncError = payload.shopifySyncError;
  order.updatedAt = new Date().toISOString();

  db.prepare(`
    UPDATE orders
    SET shopify_draft_order_id = ?, shopify_sync_status = ?, shopify_synced_at = ?, shopify_sync_error = ?, updated_at = ?
    WHERE id = ?
  `).run(
    order.shopifyDraftOrderId,
    order.shopifySyncStatus,
    order.shopifySyncedAt,
    order.shopifySyncError,
    order.updatedAt,
    order.id,
  );
  return order;
}

export async function hasProcessedWebhookEvent(eventId) {
  const row = db.prepare(`SELECT event_id FROM processed_webhook_events WHERE event_id = ?`).get(eventId);
  return !!row;
}

export async function markWebhookEventProcessed(eventId) {
  db.prepare(`
    INSERT OR IGNORE INTO processed_webhook_events (event_id, created_at)
    VALUES (?, ?)
  `).run(eventId, new Date().toISOString());
}

export { DB_FILE };

