import { getBaseConfig, getShopifyAdminAccessToken, normalizeStoreHostname } from './shopifyAdminClient.mjs';

/**
 * Creates a Storefront API access token via Admin REST (same auth as GraphQL: client credentials token).
 * @see https://shopify.dev/docs/api/admin-rest/latest/resources/storefrontaccesstoken#post-storefront-access-tokens
 */
export async function createStorefrontAccessTokenViaAdmin({ title, env = process.env }) {
  const resolvedTitle = String(title ?? 'Zonvia Storefront API').trim() || 'Zonvia Storefront API';
  const { storeDomain, apiVersion } = getBaseConfig(env);
  if (!storeDomain) {
    return { ok: false, error: 'Missing SHOPIFY_STORE_DOMAIN.' };
  }

  const host = normalizeStoreHostname(storeDomain);
  const url = `https://${host}/admin/api/${apiVersion}/storefront_access_tokens.json`;
  const accessToken = await getShopifyAdminAccessToken(env);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': accessToken,
    },
    body: JSON.stringify({
      storefront_access_token: { title: resolvedTitle },
    }),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const err =
      (typeof payload?.errors === 'string' && payload.errors) ||
      (Array.isArray(payload?.errors) && payload.errors.join('; ')) ||
      (typeof payload?.error === 'string' && payload.error) ||
      `Storefront access token creation failed (HTTP ${response.status}).`;
    return { ok: false, error: err, status: response.status, body: payload };
  }

  const st = payload?.storefront_access_token;
  const token = typeof st?.access_token === 'string' ? st.access_token : '';
  const tokenTitle = typeof st?.title === 'string' && st.title ? st.title : resolvedTitle;
  if (!token) {
    return { ok: false, error: 'Shopify REST response missing storefront_access_token.access_token.', body: payload };
  }

  return {
    ok: true,
    accessToken: token,
    title: tokenTitle,
  };
}
