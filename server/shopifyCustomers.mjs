import { shopifyAdminGraphql } from './shopifyAdminClient.mjs';

function clean(value) {
  const s = String(value ?? '').trim();
  return s || null;
}

function normalizeAddress(input = {}) {
  return {
    address1: clean(input.address1) || clean(input.address) || null,
    address2: clean(input.address2),
    city: clean(input.city),
    province: clean(input.province) || clean(input.state),
    zip: clean(input.zip) || clean(input.postalCode),
    country: clean(input.country),
    company: clean(input.company),
    phone: clean(input.phone),
  };
}

function hasAddressContent(addr) {
  return !!(
    addr.address1 ||
    addr.address2 ||
    addr.city ||
    addr.province ||
    addr.zip ||
    addr.country ||
    addr.company ||
    addr.phone
  );
}

async function runCustomerUpdate(ctx, { customerId, firstName, lastName, email, phone }) {
  const mutation = `
    mutation CustomerUpdate($input: CustomerInput!) {
      customerUpdate(input: $input) {
        customer { id email firstName lastName phone }
        userErrors { field message }
      }
    }
  `;
  const payload = await shopifyAdminGraphql({
    ...ctx,
    query: mutation,
    variables: {
      input: {
        id: customerId,
        firstName: clean(firstName),
        lastName: clean(lastName),
        email: clean(email),
        phone: clean(phone),
      },
    },
  });
  const errs = payload?.data?.customerUpdate?.userErrors || [];
  if (errs.length) throw new Error(errs.map((e) => e.message).join('; '));
}

async function runAddressCreate(ctx, { customerId, address }) {
  const mutation = `
    mutation AddressCreate($customerId: ID!, $address: MailingAddressInput!) {
      customerAddressCreate(customerId: $customerId, address: $address) {
        customerAddress { id }
        userErrors { field message }
      }
    }
  `;
  const payload = await shopifyAdminGraphql({
    ...ctx,
    query: mutation,
    variables: { customerId, address },
  });
  const errs = payload?.data?.customerAddressCreate?.userErrors || [];
  if (errs.length) throw new Error(errs.map((e) => e.message).join('; '));
  return payload?.data?.customerAddressCreate?.customerAddress?.id || null;
}

async function runAddressUpdateOrCreate(ctx, { customerId, address, knownAddressId }) {
  if (knownAddressId) {
    try {
      const mutation = `
        mutation AddressUpdate($id: ID!, $address: MailingAddressInput!) {
          customerAddressUpdate(id: $id, address: $address) {
            customerAddress { id }
            userErrors { field message }
          }
        }
      `;
      const payload = await shopifyAdminGraphql({
        ...ctx,
        query: mutation,
        variables: { id: knownAddressId, address },
      });
      const errs = payload?.data?.customerAddressUpdate?.userErrors || [];
      if (errs.length) {
        throw new Error(errs.map((e) => e.message).join('; '));
      }
      return knownAddressId;
    } catch {
      // Fall through to create if update mutation fails (e.g. stale ID or schema differences)
    }
  }
  return runAddressCreate(ctx, { customerId, address });
}

async function runSetDefaultAddress(ctx, { customerId, addressId }) {
  const mutation = `
    mutation SetDefaultAddress($customerId: ID!, $addressId: ID!) {
      customerDefaultAddressUpdate(customerId: $customerId, addressId: $addressId) {
        customer { id defaultAddress { id } }
        userErrors { field message }
      }
    }
  `;
  const payload = await shopifyAdminGraphql({
    ...ctx,
    query: mutation,
    variables: { customerId, addressId },
  });
  const errs = payload?.data?.customerDefaultAddressUpdate?.userErrors || [];
  if (errs.length) throw new Error(errs.map((e) => e.message).join('; '));
}

export async function syncCustomerProfileToShopify(input, env = process.env) {
  if (!input?.shopifyCustomerId) {
    return { ok: false, error: 'Missing shopifyCustomerId for customer sync.' };
  }

  const ctx = { env };
  const shippingAddress = normalizeAddress(input.shippingAddress || {});
  const billingAddress = normalizeAddress(input.billingAddress || {});

  try {
    await runCustomerUpdate(ctx, {
      customerId: input.shopifyCustomerId,
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone,
    });

    let shopifyShippingAddressId = input.shopifyShippingAddressId || null;
    let shopifyBillingAddressId = input.shopifyBillingAddressId || null;

    if (hasAddressContent(shippingAddress)) {
      shopifyShippingAddressId = await runAddressUpdateOrCreate(ctx, {
        customerId: input.shopifyCustomerId,
        address: shippingAddress,
        knownAddressId: shopifyShippingAddressId,
      });
    }

    if (hasAddressContent(billingAddress)) {
      shopifyBillingAddressId = await runAddressUpdateOrCreate(ctx, {
        customerId: input.shopifyCustomerId,
        address: billingAddress,
        knownAddressId: shopifyBillingAddressId,
      });
    }

    if (shopifyShippingAddressId) {
      await runSetDefaultAddress(ctx, {
        customerId: input.shopifyCustomerId,
        addressId: shopifyShippingAddressId,
      });
    } else if (shopifyBillingAddressId) {
      await runSetDefaultAddress(ctx, {
        customerId: input.shopifyCustomerId,
        addressId: shopifyBillingAddressId,
      });
    }

    return {
      ok: true,
      shopifyShippingAddressId,
      shopifyBillingAddressId,
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Shopify customer sync failed.',
    };
  }
}

