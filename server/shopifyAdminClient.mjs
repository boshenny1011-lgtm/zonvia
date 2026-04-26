import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const TOKEN_FILE = path.join(DATA_DIR, 'shopify-admin-token.json');

/** In-memory cache: access token + absolute expiry (ms since epoch). */
let cachedToken = null;

/** Single-flight so parallel GraphQL calls share one token refresh. */
let tokenFetchPromise = null;

const TOKEN_REFRESH_BUFFER_MS = 5 * 60 * 1000;

export function getBaseConfig(env = process.env) {
  const storeDomain = env.SHOPIFY_STORE_DOMAIN;
  const clientId = env.SHOPIFY_CLIENT_ID;
  const clientSecret = env.SHOPIFY_CLIENT_SECRET;
  const apiVersion = env.SHOPIFY_API_VERSION || '2025-01';
  return { storeDomain, clientId, clientSecret, apiVersion };
}

/**
 * Shopify Admin URLs expect the shop's myshopify hostname (e.g. my-store.myshopify.com).
 */
export function normalizeStoreHostname(domain) {
  let d = String(domain || '').trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').replace(/\/$/, '');
  if (!d.includes('.')) {
    d = `${d}.myshopify.com`;
  } else if (!d.endsWith('.myshopify.com') && !d.includes('myshopify.com')) {
    d = `${d}.myshopify.com`;
  }
  return d;
}

function isTokenUsable(expiresAt) {
  if (typeof expiresAt !== 'number' || !Number.isFinite(expiresAt)) return false;
  return expiresAt > Date.now() + TOKEN_REFRESH_BUFFER_MS;
}

function loadTokenFromDisk() {
  try {
    if (!existsSync(TOKEN_FILE)) return null;
    const raw = readFileSync(TOKEN_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    const accessToken = typeof parsed?.accessToken === 'string' ? parsed.accessToken : '';
    const expiresAt =
      typeof parsed?.expiresAt === 'number' && Number.isFinite(parsed.expiresAt)
        ? parsed.expiresAt
        : null;
    if (!accessToken) return null;
    return { accessToken, expiresAt };
  } catch {
    return null;
  }
}

function saveTokenToDisk({ accessToken, expiresAt }) {
  mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(
    TOKEN_FILE,
    JSON.stringify(
      {
        accessToken,
        expiresAt,
        storedAt: new Date().toISOString(),
      },
      null,
      2,
    ),
    'utf8',
  );
}

/**
 * Client credentials grant (server-to-server).
 * @see https://shopify.dev/docs/apps/build/authentication-authorization/client-credentials-grant
 */
async function fetchClientCredentialsToken(env = process.env) {
  const { storeDomain, clientId, clientSecret } = getBaseConfig(env);
  if (!storeDomain || !clientId || !clientSecret) {
    throw new Error(
      'Missing Shopify credentials. Set SHOPIFY_STORE_DOMAIN, SHOPIFY_CLIENT_ID, and SHOPIFY_CLIENT_SECRET.',
    );
  }

  const host = normalizeStoreHostname(storeDomain);
  const url = `https://${host}/admin/oauth/access_token`;
  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: clientId,
    client_secret: clientSecret,
  });

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const msg =
      payload?.error_description ||
      payload?.error ||
      (typeof payload === 'string' ? payload : '') ||
      'Shopify client credentials token request failed.';
    throw new Error(msg);
  }

  const accessToken = payload?.access_token;
  if (typeof accessToken !== 'string' || !accessToken) {
    throw new Error('Shopify token response missing access_token.');
  }

  const expiresInSec = Number(payload?.expires_in);
  const ttlMs =
    Number.isFinite(expiresInSec) && expiresInSec > 0 ? expiresInSec * 1000 : 24 * 60 * 60 * 1000;
  const expiresAt = Date.now() + ttlMs;

  return { accessToken, expiresAt };
}

async function ensureFreshAdminToken(env = process.env) {
  if (cachedToken && isTokenUsable(cachedToken.expiresAt)) {
    return cachedToken.accessToken;
  }

  const fromDisk = loadTokenFromDisk();
  if (fromDisk && isTokenUsable(fromDisk.expiresAt)) {
    cachedToken = { accessToken: fromDisk.accessToken, expiresAt: fromDisk.expiresAt };
    return cachedToken.accessToken;
  }

  if (tokenFetchPromise) {
    const t = await tokenFetchPromise;
    return t.accessToken;
  }

  tokenFetchPromise = (async () => {
    const next = await fetchClientCredentialsToken(env);
    cachedToken = next;
    saveTokenToDisk(next);
    return next;
  })();

  try {
    const t = await tokenFetchPromise;
    return t.accessToken;
  } finally {
    tokenFetchPromise = null;
  }
}

/** Same access token as GraphQL: client credentials, cached. For REST Admin calls. */
export async function getShopifyAdminAccessToken(env = process.env) {
  return ensureFreshAdminToken(env);
}

/** Label for how the Admin API access token is obtained (diagnostics / logging). */
export function getShopifyAdminTokenAcquisitionPath() {
  return 'client_credentials';
}

export function getShopifyAuthStatus(env = process.env) {
  const { storeDomain, clientId, clientSecret } = getBaseConfig(env);
  const configured = !!(storeDomain && clientId && clientSecret);

  let token = cachedToken;
  if (!token || !isTokenUsable(token.expiresAt)) {
    const fromDisk = loadTokenFromDisk();
    if (fromDisk && isTokenUsable(fromDisk.expiresAt)) {
      token = { accessToken: fromDisk.accessToken, expiresAt: fromDisk.expiresAt };
    }
  }

  const authenticated = !!(token && isTokenUsable(token.expiresAt));
  return {
    configured,
    authenticated,
    storeDomain: storeDomain ? normalizeStoreHostname(storeDomain) : '',
    expiresAt: authenticated && token?.expiresAt ? token.expiresAt : null,
  };
}

export async function shopifyAdminGraphql({ query, variables, env = process.env }) {
  const { storeDomain, apiVersion } = getBaseConfig(env);
  if (!storeDomain) throw new Error('Missing SHOPIFY_STORE_DOMAIN.');
  const host = normalizeStoreHostname(storeDomain);
  const accessToken = await ensureFreshAdminToken(env);

  const response = await fetch(`https://${host}/admin/api/${apiVersion}/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': accessToken,
    },
    body: JSON.stringify({ query, variables }),
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload?.errors?.[0]?.message || 'Shopify Admin API request failed.');
  }
  if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
    throw new Error(payload.errors.map((e) => e.message).join('; '));
  }
  return payload;
}

export function clearCachedShopifyAdminToken() {
  cachedToken = null;
  tokenFetchPromise = null;
}
