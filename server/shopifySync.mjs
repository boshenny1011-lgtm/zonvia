import { shopifyAdminGraphql } from './shopifyAdminClient.mjs';

function splitName(fullName = '') {
  const trimmed = String(fullName).trim();
  if (!trimmed) return { firstName: '', lastName: '' };
  const parts = trimmed.split(/\s+/);
  const firstName = parts.shift() || '';
  const lastName = parts.join(' ');
  return { firstName, lastName };
}

function mapAddress(input = {}) {
  const { firstName, lastName } = splitName(input.name || '');
  return {
    firstName,
    lastName,
    address1: input.address || '',
    city: input.city || '',
    zip: input.zip || '',
    country: input.country || '',
  };
}

const DRAFT_ORDER_CREATE_MUTATION = `
mutation DraftOrderCreate($input: DraftOrderInput!) {
  draftOrderCreate(input: $input) {
    draftOrder {
      id
      name
      invoiceUrl
    }
    userErrors {
      field
      message
    }
  }
}
`;

export async function syncPaidOrderToShopify(order, env = process.env) {
  if (!Array.isArray(order?.items) || order.items.length === 0) {
    return { ok: false, error: 'Order has no line items to sync.' };
  }

  const shippingAddress = mapAddress(order.shipping || {});
  const billingAddress = mapAddress(order.billing?.sameAsShipping ? order.shipping : order.billing);

  const lineItems = order.items.map((item) => ({
    title: item.name || item.slug || item.id,
    quantity: Number(item.quantity) || 1,
    originalUnitPrice: ((Number(item.unitPriceCents) || 0) / 100).toFixed(2),
  }));

  const draftOrderInput = {
    email: order.contact?.email || undefined,
    lineItems,
    shippingAddress,
    billingAddress,
    tags: ['zonvia', 'external-payment', 'stripe'],
    note: [
      `Zonvia internal order ID: ${order.id}`,
      `Order reference: ${order.reference}`,
      `Stripe payment intent: ${order.paymentIntentId || 'n/a'}`,
      `Local payment status: ${order.status}`,
    ].join('\n'),
  };

  let payload;
  try {
    payload = await shopifyAdminGraphql({
      query: DRAFT_ORDER_CREATE_MUTATION,
      variables: { input: draftOrderInput },
      env,
    });
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Shopify Admin API request failed.' };
  }

  const userErrors = payload?.data?.draftOrderCreate?.userErrors || [];
  if (userErrors.length > 0) {
    return { ok: false, error: userErrors.map((e) => e.message).join('; ') };
  }

  const draftOrder = payload?.data?.draftOrderCreate?.draftOrder;
  if (!draftOrder?.id) {
    return { ok: false, error: 'Shopify draft order ID missing in response.' };
  }

  return {
    ok: true,
    shopifyDraftOrderId: draftOrder.id,
    shopifyDraftOrderName: draftOrder.name || null,
    invoiceUrl: draftOrder.invoiceUrl || null,
  };
}

