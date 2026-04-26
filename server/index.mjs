import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Stripe from 'stripe';
import {
  attachPaymentIntent,
  createOrder,
  getOrderById,
  hasProcessedWebhookEvent,
  markWebhookEventProcessed,
  updateOrderStatusById,
  updateOrderStatusByPaymentIntent,
  updateOrderShopifySync,
} from './orderStore.mjs';
import { syncPaidOrderToShopify } from './shopifySync.mjs';
import { syncCustomerProfileToShopify } from './shopifyCustomers.mjs';
import {
  getShopifyAdminTokenAcquisitionPath,
  getShopifyAuthStatus,
  shopifyAdminGraphql,
} from './shopifyAdminClient.mjs';
import { createStorefrontAccessTokenViaAdmin } from './shopifyStorefrontTokenSetup.mjs';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4242);
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
const hasValidStripeSecretKey = /^sk_(test|live)_/.test(String(stripeSecretKey || ''));

const FIXED_UNIT_PRICE_EUR = {
  'cbe-2000-pro': 699,
  'lyra-2500-ac': 649,
  'p1-meter': 29,
  'oneho-eq-microinverter-1t1': 149,
  'zonvia-1780w-solar-starter-kit': 1399,
};

app.use(cors());

if (!stripeSecretKey) {
  console.error('[stripe] Missing STRIPE_SECRET_KEY in environment');
} else if (!hasValidStripeSecretKey) {
  console.error('[stripe] Invalid STRIPE_SECRET_KEY format. Stripe secret keys must start with sk_test_ or sk_live_.');
}

const stripe = stripeSecretKey && hasValidStripeSecretKey
  ? new Stripe(stripeSecretKey)
  : null;

function parseQuantity(value) {
  const quantity = Number(value);
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= 99 ? quantity : null;
}

function unitPricePlug1Panel(id) {
  const m = /^kit-plug-1p-(400w|445w)-([a-z0-9-]+)$/i.exec(id);
  if (!m) throw new Error('Invalid 1-panel kit id.');
  const wattage = m[1].toLowerCase();
  const mounting = m[2].toLowerCase();
  let base = wattage === '445w' ? 949 : 899;
  if (mounting !== 'balcony-railing') base += 45;
  return base;
}

function unitPricePlug2Panel(id) {
  const m = /^kit-plug-2p-(380w|400w|445w)-([a-z0-9-]+)$/i.exec(id);
  if (!m) throw new Error('Invalid 2-panel kit id.');
  const wattage = m[1].toLowerCase();
  const mounting = m[2].toLowerCase();
  let base = 1749;
  if (wattage === '445w') base = 1849;
  if (wattage === '380w') base = 1649;
  if (mounting !== 'balcony-railing') base += 80;
  return base;
}

function unitPricePlugWithBattery(id) {
  const m = /^kit-plug-lyra-(1-panel|2-panels)-(400w|445w)-([a-z0-9-]+)$/i.exec(id);
  if (!m) throw new Error('Invalid plug-with-battery kit id.');
  const kitSize = m[1].toLowerCase();
  const wattage = m[2].toLowerCase();
  const mounting = m[3].toLowerCase();
  const n = kitSize === '1-panel' ? 1 : 2;
  const perPanel = wattage === '445w' ? 949 : 899;
  const mountingExtra = mounting !== 'balcony-railing' ? 45 : 0;
  const panelPart = n * (perPanel + mountingExtra);
  const lyra = 1999;
  const discount = n === 2 ? 250 : 150;
  return panelPart + lyra - discount;
}

function unitPriceSolarSet(id, tier) {
  const m = new RegExp(`^kit-${tier}-(\\d+)p-(400w|445w)-([a-z0-9-]+)-([a-z0-9-]+)-([a-z0-9-]+)$`, 'i').exec(id);
  if (!m) throw new Error(`Invalid ${tier} solar set id.`);
  const panelCount = Number(m[1]);
  const wattage = m[2].toLowerCase();
  const mounting = m[3].toLowerCase();
  const setup = m[4].toLowerCase();
  const storageKey = m[5].toLowerCase();

  const perPanel = wattage === '445w' ? 679 : 639;
  let total = panelCount * perPanel;
  if (mounting === 'flat-roof') total += Math.round(panelCount * 42);
  if (setup === 'solar--battery') {
    const b = /-b(\d+)$/i.exec(storageKey);
    if (!b) throw new Error('Missing battery count for solar+battery setup.');
    total += Number(b[1]) * 2549;
  }
  if (tier === '46') total += Math.round(panelCount * 55);
  if (tier === '812') total += Math.round(panelCount * 110);
  return Math.round(total);
}

function resolveUnitPriceEur(item) {
  const { id, slug } = item;
  if (slug in FIXED_UNIT_PRICE_EUR) return FIXED_UNIT_PRICE_EUR[slug];
  if (slug === 'plug-play-1-panel-configured') return unitPricePlug1Panel(id);
  if (slug === 'plug-play-2-panel-configured') return unitPricePlug2Panel(id);
  if (slug === 'plug-play-with-battery-configured') return unitPricePlugWithBattery(id);
  if (slug === 'solar-sets-starter-configured') return unitPriceSolarSet(id, 'starter');
  if (slug === 'solar-sets-46-configured') return unitPriceSolarSet(id, '46');
  if (slug === 'solar-sets-812-configured') return unitPriceSolarSet(id, '812');
  throw new Error(`Unsupported item slug: ${slug}`);
}

function computeOrderAmountCents(cart) {
  if (!cart || !Array.isArray(cart.items) || cart.items.length === 0) {
    throw new Error('Cart is empty or invalid.');
  }
  if (cart.items.length > 50) throw new Error('Too many line items.');

  const normalizedItems = cart.items.map((raw) => {
    const id = String(raw?.id || '').trim();
    const slug = String(raw?.slug || '').trim();
    const name = String(raw?.name || '').trim();
    const quantity = parseQuantity(raw?.quantity);
    if (!id || !slug || quantity === null) {
      throw new Error('Invalid cart item payload.');
    }
    const unit = resolveUnitPriceEur({ id, slug });
    return {
      id,
      slug,
      name: name || slug,
      quantity,
      unitPriceCents: Math.round(unit * 100),
      lineTotalCents: Math.round(unit * quantity * 100),
    };
  });

  const subtotalCents = normalizedItems.reduce((sum, item) => sum + item.lineTotalCents, 0);
  const shippingCents = subtotalCents >= 50000 ? 0 : 1900;
  const totalCents = subtotalCents + shippingCents;

  return {
    normalizedItems,
    subtotalCents,
    shippingCents,
    totalCents,
  };
}

app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  (async () => {
    try {
    if (!stripe || !stripeWebhookSecret) {
      return res.status(500).send('Webhook is not configured.');
    }
    const signature = req.headers['stripe-signature'];
    if (!signature) return res.status(400).send('Missing stripe-signature header.');

    const event = stripe.webhooks.constructEvent(req.body, signature, stripeWebhookSecret);
    if (await hasProcessedWebhookEvent(event.id)) {
      return res.json({ received: true, deduped: true });
    }

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const pi = event.data.object;
        const orderId = pi.metadata?.order_id;
        let order = null;
        if (orderId) {
          order = await updateOrderStatusById(orderId, 'paid', {
            eventId: event.id,
            paymentIntentId: pi.id,
            statusDetail: pi.status,
          });
        } else {
          order = await updateOrderStatusByPaymentIntent(pi.id, 'paid', {
            eventId: event.id,
            statusDetail: pi.status,
          });
        }

        if (order && !order.shopifyDraftOrderId) {
          const syncResult = await syncPaidOrderToShopify(order);
          if (syncResult.ok) {
            await updateOrderShopifySync(order.id, {
              shopifyDraftOrderId: syncResult.shopifyDraftOrderId,
              shopifySyncStatus: 'synced',
              shopifySyncedAt: new Date().toISOString(),
              shopifySyncError: null,
            });
          } else {
            await updateOrderShopifySync(order.id, {
              shopifySyncStatus: 'failed',
              shopifySyncedAt: null,
              shopifySyncError: syncResult.error || 'Unknown Shopify sync error.',
            });
            console.error('[shopify sync] failed for order', order.id, syncResult.error);
          }
        }
        break;
      }
      case 'payment_intent.payment_failed': {
        const pi = event.data.object;
        const orderId = pi.metadata?.order_id;
        if (orderId) {
          await updateOrderStatusById(orderId, 'failed', {
            eventId: event.id,
            paymentIntentId: pi.id,
            statusDetail: pi.status,
          });
        } else {
          await updateOrderStatusByPaymentIntent(pi.id, 'failed', {
            eventId: event.id,
            statusDetail: pi.status,
          });
        }
        break;
      }
      default:
        break;
    }

    await markWebhookEventProcessed(event.id);
    return res.json({ received: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid webhook event.';
    return res.status(400).send(message);
  }
  })();
});

app.use(express.json());

app.get('/api/shopify/oauth/status', (req, res) => {
  return res.json(getShopifyAuthStatus(process.env));
});

/** Temporary: scopes on the Admin token (via currentAppInstallation — root `appInstallation` requires an id). */
const DIAGNOSTIC_INSTALLATION_SCOPES_QUERY = `
  query DiagnosticAppInstallationScopes {
    currentAppInstallation {
      accessScopes {
        handle
      }
    }
  }
`;

app.get('/api/shopify/admin/diagnostic/installation-scopes', async (req, res) => {
  try {
    const payload = await shopifyAdminGraphql({
      query: DIAGNOSTIC_INSTALLATION_SCOPES_QUERY,
      variables: {},
      env: process.env,
    });
    const scopes = payload?.data?.currentAppInstallation?.accessScopes ?? null;
    const handles = Array.isArray(scopes)
      ? scopes.map((s) => (typeof s?.handle === 'string' ? s.handle : '')).filter(Boolean)
      : [];

    const hasUnauthenticatedWriteCustomers = handles.includes('unauthenticated_write_customers');
    const hasUnauthenticatedReadProductListings = handles.includes('unauthenticated_read_product_listings');

    return res.json({
      tokenAcquisitionPath: getShopifyAdminTokenAcquisitionPath(),
      queryUsed: 'currentAppInstallation { accessScopes { handle } }',
      queryNote:
        'Admin GraphQL exposes installation scopes on currentAppInstallation for the token used on this request; root appInstallation { } requires an installation id.',
      accessScopes: scopes,
      handles,
      hasUnauthenticatedWriteCustomers,
      hasUnauthenticatedReadProductListings,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Diagnostic query failed.';
    return res.status(500).json({
      tokenAcquisitionPath: getShopifyAdminTokenAcquisitionPath(),
      error: message,
    });
  }
});

app.post('/api/shopify/admin/create-storefront-access-token', async (req, res) => {
  try {
    const title = req.body?.title;
    const result = await createStorefrontAccessTokenViaAdmin({ title, env: process.env });
    if (!result.ok) {
      const code =
        typeof result.status === 'number' && result.status >= 400 && result.status < 600
          ? result.status
          : 400;
      return res.status(code).json({
        error: result.error,
        userErrors: result.userErrors || [],
        ...(result.body != null ? { shopify: result.body } : {}),
      });
    }
    return res.json({
      access_token: result.accessToken,
      accessToken: result.accessToken,
      title: result.title,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create Storefront access token.';
    return res.status(500).json({ error: message });
  }
});

app.post('/api/customers/login', async (req, res) => {
  try {
    const storeDomain = process.env.SHOPIFY_STORE_DOMAIN;
    const storefrontToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
    const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION || process.env.SHOPIFY_API_VERSION || '2025-01';
    if (!storeDomain || !storefrontToken) {
      return res.status(500).json({
        error: 'Shopify Storefront env is missing. Set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN.',
      });
    }

    const email = String(req.body?.email || '')
      .trim()
      .replace(/^<+|>+$/g, '')
      .toLowerCase();
    const password = String(req.body?.password || '').trim().replace(/^<+|>+$/g, '');
    if (!email.includes('@')) return res.status(400).json({ error: 'Please enter a valid email address.' });
    if (!password) return res.status(400).json({ error: 'Password is required.' });

    const loginMutation = `
      mutation CustomerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
        customerAccessTokenCreate(input: $input) {
          customerAccessToken {
            accessToken
            expiresAt
          }
          customerUserErrors {
            code
            field
            message
          }
        }
      }
    `;

    const loginResponse = await fetch(`https://${storeDomain}/api/${apiVersion}/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontToken,
      },
      body: JSON.stringify({
        query: loginMutation,
        variables: { input: { email, password } },
      }),
    });

    const loginPayload = await loginResponse.json();
    if (!loginResponse.ok) {
      return res.status(502).json({ error: loginPayload?.errors?.[0]?.message || 'Shopify API request failed.' });
    }
    if (Array.isArray(loginPayload?.errors) && loginPayload.errors.length > 0) {
      return res.status(400).json({ error: loginPayload.errors.map((e) => e.message).join('; ') });
    }
    const loginErrors = loginPayload?.data?.customerAccessTokenCreate?.customerUserErrors || [];
    if (loginErrors.length > 0) {
      const message = loginErrors.map((e) => e?.message).filter(Boolean).join('; ') || 'Shopify customer authentication failed.';
      return res.status(401).json({
        error: message,
        shopifyAuthErrors: loginErrors.map((e) => ({
          code: e?.code || null,
          field: Array.isArray(e?.field) ? e.field : null,
          message: e?.message || '',
        })),
      });
    }

    const customerAccessToken = loginPayload?.data?.customerAccessTokenCreate?.customerAccessToken;
    const accessToken = customerAccessToken?.accessToken;
    const expiresAt = customerAccessToken?.expiresAt;
    if (!accessToken) {
      return res.status(500).json({ error: 'Shopify customerAccessTokenCreate returned no access token.' });
    }

    const customerQuery = `
      query CustomerFromAccessToken($customerAccessToken: String!) {
        customer(customerAccessToken: $customerAccessToken) {
          id
          firstName
          lastName
          email
          phone
        }
      }
    `;
    const customerResponse = await fetch(`https://${storeDomain}/api/${apiVersion}/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontToken,
      },
      body: JSON.stringify({
        query: customerQuery,
        variables: { customerAccessToken: accessToken },
      }),
    });
    const customerPayload = await customerResponse.json();
    if (!customerResponse.ok) {
      return res.status(502).json({ error: customerPayload?.errors?.[0]?.message || 'Shopify API request failed.' });
    }
    if (Array.isArray(customerPayload?.errors) && customerPayload.errors.length > 0) {
      return res.status(400).json({ error: customerPayload.errors.map((e) => e.message).join('; ') });
    }

    const customer = customerPayload?.data?.customer;
    if (!customer?.id) {
      return res.status(500).json({ error: 'Shopify customer lookup returned no customer.' });
    }

    return res.json({
      ok: true,
      customerAccessToken: accessToken,
      customerAccessTokenExpiresAt: expiresAt || null,
      user: {
        shopifyCustomerId: customer.id,
        firstName: customer.firstName || '',
        lastName: customer.lastName || '',
        email: customer.email || email,
        phone: customer.phone || '',
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected Shopify login error.';
    return res.status(500).json({ error: message });
  }
});

app.post('/api/customers/register', async (req, res) => {
  try {
    const storeDomain = process.env.SHOPIFY_STORE_DOMAIN;
    const storefrontToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
    const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION || process.env.SHOPIFY_API_VERSION || '2025-01';

    if (!storeDomain || !storefrontToken) {
      return res.status(500).json({
        error: 'Shopify Storefront env is missing. Set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN.',
      });
    }

    const firstName = String(req.body?.firstName || '').trim();
    const lastName = String(req.body?.lastName || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const phone = String(req.body?.phone || '').trim();
    const shippingAddress = req.body?.shippingAddress || {};
    const billingAddress = req.body?.billingAddress || {};

    if (!email.includes('@')) return res.status(400).json({ error: 'Please enter a valid email address.' });
    if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    if (!firstName || !lastName) return res.status(400).json({ error: 'Please enter first and last name.' });

    const query = `
      mutation CustomerCreate($input: CustomerCreateInput!) {
        customerCreate(input: $input) {
          customer {
            id
            email
          }
          customerUserErrors {
            code
            field
            message
          }
        }
      }
    `;

    const response = await fetch(`https://${storeDomain}/api/${apiVersion}/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontToken,
      },
      body: JSON.stringify({
        query,
        variables: {
          input: {
            firstName,
            lastName,
            email,
            password,
          },
        },
      }),
    });

    const payload = await response.json();
    if (!response.ok) {
      return res.status(502).json({ error: payload?.errors?.[0]?.message || 'Shopify API request failed.' });
    }

    if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
      return res.status(400).json({ error: payload.errors.map((e) => e.message).join('; ') });
    }

    const userErrors = payload?.data?.customerCreate?.customerUserErrors || [];
    if (userErrors.length > 0) {
      const duplicate = userErrors.find((e) => /already exists|taken|registered/i.test(e.message || ''));
      return res.status(duplicate ? 409 : 400).json({ error: userErrors.map((e) => e.message).join('; ') });
    }

    const customer = payload?.data?.customerCreate?.customer;
    if (!customer?.id) {
      return res.status(500).json({ error: 'Shopify customerCreate returned no customer id.' });
    }

    const profileSync = await syncCustomerProfileToShopify(
      {
        shopifyCustomerId: customer.id,
        firstName,
        lastName,
        email,
        phone,
        shippingAddress,
        billingAddress,
      },
      process.env,
    );
    if (!profileSync.ok) {
      return res.status(502).json({
        error: `Customer created, but profile/address sync failed: ${profileSync.error}`,
        shopifyCustomerId: customer.id,
      });
    }

    return res.json({
      ok: true,
      shopifyCustomerId: customer.id,
      shopifyShippingAddressId: profileSync.shopifyShippingAddressId || null,
      shopifyBillingAddressId: profileSync.shopifyBillingAddressId || null,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected Shopify registration error.';
    return res.status(500).json({ error: message });
  }
});

app.post('/api/customers/sync-profile', async (req, res) => {
  try {
    const shopifyCustomerId = String(req.body?.shopifyCustomerId || '').trim();
    if (!shopifyCustomerId) {
      return res.status(400).json({ error: 'shopifyCustomerId is required.' });
    }

    const payload = {
      shopifyCustomerId,
      shopifyShippingAddressId: req.body?.shopifyShippingAddressId || null,
      shopifyBillingAddressId: req.body?.shopifyBillingAddressId || null,
      firstName: req.body?.firstName || '',
      lastName: req.body?.lastName || '',
      email: req.body?.email || '',
      phone: req.body?.phone || '',
      shippingAddress: req.body?.shippingAddress || {},
      billingAddress: req.body?.billingAddress || {},
    };

    const result = await syncCustomerProfileToShopify(payload, process.env);
    if (!result.ok) {
      return res.status(400).json({ error: result.error || 'Customer profile sync failed.' });
    }
    return res.json({
      ok: true,
      shopifyShippingAddressId: result.shopifyShippingAddressId || null,
      shopifyBillingAddressId: result.shopifyBillingAddressId || null,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected customer sync error.';
    return res.status(500).json({ error: message });
  }
});

app.post('/api/stripe/payment-intents', async (req, res) => {
  try {
    if (!stripe) {
      if (!stripeSecretKey) {
        return res.status(500).json({ error: 'Server is missing STRIPE_SECRET_KEY.' });
      }
      return res.status(500).json({
        error: 'Server STRIPE_SECRET_KEY is invalid. It must start with sk_test_ or sk_live_.',
      });
    }

    const { currency = 'eur', order, cart, contact, shipping, billing } = req.body ?? {};
    const { normalizedItems, totalCents, subtotalCents, shippingCents } = computeOrderAmountCents(cart);
    const normalizedCurrency = String(currency).toLowerCase();

    const localOrder = await createOrder({
      reference: order?.reference,
      paymentMethod: 'card',
      currency: normalizedCurrency,
      items: normalizedItems,
      pricing: {
        subtotalCents,
        shippingCents,
        totalCents,
      },
      contact: contact ?? {},
      shipping: shipping ?? {},
      billing: billing ?? {},
    });

    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalCents,
      currency: normalizedCurrency,
      automatic_payment_methods: { enabled: true },
      metadata: {
        order_id: localOrder.id,
        order_reference: localOrder.reference,
        item_count: String(normalizedItems.length),
        subtotal_cents: String(subtotalCents),
        shipping_cents: String(shippingCents),
      },
    });
    await attachPaymentIntent(localOrder.id, paymentIntent.id);

    return res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      orderId: localOrder.id,
      amountCents: totalCents,
      subtotalCents,
      shippingCents,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown Stripe error';
    return res.status(500).json({ error: message });
  }
});

app.post('/api/orders/bank-transfer', async (req, res) => {
  try {
    const { order, cart, contact, shipping, billing } = req.body ?? {};
    const { normalizedItems, totalCents, subtotalCents, shippingCents } = computeOrderAmountCents(cart);
    const localOrder = await createOrder({
      reference: order?.reference,
      paymentMethod: 'bank_transfer',
      currency: 'eur',
      items: normalizedItems,
      pricing: {
        subtotalCents,
        shippingCents,
        totalCents,
      },
      contact: contact ?? {},
      shipping: shipping ?? {},
      billing: billing ?? {},
    });
    return res.json({ orderId: localOrder.id, status: localOrder.status });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create bank transfer order.';
    return res.status(400).json({ error: message });
  }
});

app.get('/api/orders/:orderId', async (req, res) => {
  const order = await getOrderById(req.params.orderId);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  return res.json({
    id: order.id,
    reference: order.reference,
    status: order.status,
    paymentMethod: order.paymentMethod,
    paymentIntentId: order.paymentIntentId,
    pricing: order.pricing,
    shopifyDraftOrderId: order.shopifyDraftOrderId,
    shopifySyncStatus: order.shopifySyncStatus,
    shopifySyncedAt: order.shopifySyncedAt,
    shopifySyncError: order.shopifySyncError,
    updatedAt: order.updatedAt,
  });
});

const distPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const productionLike =
  process.env.NODE_ENV === 'production' || Boolean(process.env.RAILWAY_ENVIRONMENT);

if (productionLike && existsSync(path.join(distPath, 'index.html'))) {
  app.use(express.static(distPath, { index: false }));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    res.sendFile(path.join(distPath, 'index.html'), (err) => (err ? next(err) : undefined));
  });
} else if (productionLike) {
  console.warn(
    '[server] dist/index.html not found. Run `npm run build` before `npm start` in production.',
  );
}

// Bind without passing a listen callback into Express's `app.listen`, which wires the
// same `once(fn)` to both `error` and `listening`. On EADDRINUSE the error path can run
// first and still invoke `fn` (with an ignored `err` arg), so a success-only callback
// would log "running" even though nothing is listening — then the process exits 0.
const httpServer = app.listen(port);

httpServer.once('listening', () => {
  const addr = httpServer.address();
  const boundPort = typeof addr === 'object' && addr ? addr.port : port;
  const mode = productionLike && existsSync(path.join(distPath, 'index.html')) ? 'api+client' : 'api';
  console.log(`[server] listening on port ${boundPort} (mode: ${mode})`);
});

httpServer.on('error', (err) => {
  const code = err && typeof err === 'object' && 'code' in err ? err.code : '';
  console.error('[stripe] HTTP server failed to start:', err instanceof Error ? err.message : err);
  if (code === 'EADDRINUSE') {
    console.error(
      `[stripe] Port ${port} is already in use (another process is serving localhost:${port}). ` +
        'Stop that process or set PORT in .env to a free port.',
    );
  }
  process.exit(1);
});

