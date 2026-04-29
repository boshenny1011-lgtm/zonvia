import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

function money(n: number) {
  return `€${n.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}`;
}

const rawStripePublishableKey = String(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '').trim();
const stripePublishableKey = rawStripePublishableKey.startsWith('pk_live_') ? rawStripePublishableKey : '';
const stripePromise = stripePublishableKey ? loadStripe(stripePublishableKey) : null;

if (import.meta.env.DEV) {
  const prefix = rawStripePublishableKey.slice(0, 3) || 'n/a';
  console.info('[stripe-checkout-env]', {
    envVar: 'VITE_STRIPE_PUBLISHABLE_KEY',
    valuePrefix3: prefix,
  });
}

function toCountryCode(value: string) {
  const normalized = value.trim().toLowerCase();
  if (normalized === 'netherlands') return 'NL';
  if (normalized === 'germany') return 'DE';
  if (normalized === 'belgium') return 'BE';
  if (normalized === 'france') return 'FR';
  return value.slice(0, 2).toUpperCase();
}

type BillingDetails = {
  name: string;
  email: string;
  address: {
    line1: string;
    city: string;
    postal_code: string;
    country: string;
  };
};

function StripePaymentSection({
  billingDetails,
  disabled,
  orderId,
  onSuccess,
  onFailure,
}: {
  billingDetails: BillingDetails;
  disabled: boolean;
  orderId: string;
  onSuccess: () => void;
  onFailure: (message: string) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);

  async function payNow() {
    if (!orderId) {
      onFailure('Order is not ready yet. Please wait a moment and try again.');
      return;
    }
    if (!stripe || !elements) {
      onFailure('Stripe is still loading. Please try again in a moment.');
      return;
    }
    if (disabled) {
      onFailure('Please complete contact, shipping, and billing details first.');
      return;
    }

    setSubmitting(true);
    try {
      const submitResult = await elements.submit();
      if (submitResult.error) {
        onFailure(submitResult.error.message || 'Payment details are incomplete.');
        return;
      }

      const result = await stripe.confirmPayment({
        elements,
        confirmParams: {
          payment_method_data: {
            billing_details: billingDetails,
          },
        },
        redirect: 'if_required',
      });

      if (result.error) {
        onFailure(result.error.message || 'Payment confirmation failed.');
        return;
      }

      if (result.paymentIntent?.status === 'succeeded') {
        onSuccess();
        return;
      }

      onFailure(`Payment status: ${result.paymentIntent?.status || 'unknown'}`);
    } catch (error) {
      onFailure(error instanceof Error ? error.message : 'Unexpected payment error.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-4 space-y-3">
      <div className="rounded-lg border border-gray-200 p-3">
        <PaymentElement />
      </div>
      <button
        type="button"
        disabled={submitting}
        onClick={payNow}
        className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-gray-900 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Processing...' : 'Pay now'}
      </button>
    </div>
  );
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal } = useCart();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('Netherlands');
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [billingName, setBillingName] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [billingCity, setBillingCity] = useState('');
  const [billingZip, setBillingZip] = useState('');
  const [billingCountry, setBillingCountry] = useState('Netherlands');
  const [method, setMethod] = useState<'card' | 'bank'>('card');
  const [clientSecret, setClientSecret] = useState('');
  const [orderId, setOrderId] = useState('');
  const [intentLoading, setIntentLoading] = useState(false);
  const [intentError, setIntentError] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const shipping = useMemo(() => (subtotal >= 500 ? 0 : 19), [subtotal]);
  const vat = useMemo(() => subtotal * 0.19, [subtotal]);
  const total = subtotal + shipping;
  const stripePk = stripePublishableKey;
  const isCartEmpty = items.length === 0;

  const hasShipping = email.includes('@') && name.trim().length > 1 && address.trim() && city.trim() && zip.trim();
  const hasBilling = billingSameAsShipping
    ? true
    : billingName.trim().length > 1 &&
      billingAddress.trim() &&
      billingCity.trim() &&
      billingZip.trim() &&
      billingCountry.trim();
  const formReady = hasShipping && hasBilling;

  const billingDetails: BillingDetails = {
    name: billingSameAsShipping ? name : billingName,
    email,
    address: {
      line1: billingSameAsShipping ? address : billingAddress,
      city: billingSameAsShipping ? city : billingCity,
      postal_code: billingSameAsShipping ? zip : billingZip,
      country: toCountryCode(billingSameAsShipping ? country : billingCountry),
    },
  };

  const checkoutPayload = useMemo(() => ({
    order: {
      reference: `zonvia-${Date.now()}`,
      itemCount: items.reduce((n, i) => n + i.quantity, 0),
    },
    cart: {
      items: items.map((line) => ({
        id: line.id,
        slug: line.slug,
        name: line.name,
        quantity: line.quantity,
      })),
    },
    contact: { email },
    shipping: { name, address, city, zip, country },
    billing: billingSameAsShipping
      ? { name, address, city, zip, country, sameAsShipping: true }
      : {
          name: billingName,
          address: billingAddress,
          city: billingCity,
          zip: billingZip,
          country: billingCountry,
          sameAsShipping: false,
        },
  }), [
    address,
    billingAddress,
    billingCity,
    billingCountry,
    billingName,
    billingSameAsShipping,
    billingZip,
    city,
    country,
    email,
    items,
    name,
    zip,
  ]);

  useEffect(() => {
    let cancelled = false;

    async function createIntent() {
      if (isCartEmpty) return;
      if (method !== 'card') return;
      if (!formReady) return;
      if (clientSecret && orderId) return;
      if (!stripePk) {
        if (rawStripePublishableKey) {
          setIntentError('Invalid Stripe publishable key. Frontend must use VITE_STRIPE_PUBLISHABLE_KEY with a pk_live_ prefix.');
        } else {
          setIntentError('Missing VITE_STRIPE_PUBLISHABLE_KEY. Please configure frontend Stripe key.');
        }
        return;
      }

      setIntentLoading(true);
      setIntentError(null);
      setPaymentError(null);
      try {
        const response = await fetch('/api/stripe/payment-intents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            currency: 'eur',
            ...checkoutPayload,
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data?.error || 'Failed to create PaymentIntent.');
        }
        if (!cancelled) {
          setClientSecret(data.clientSecret || '');
          setOrderId(data.orderId || '');
        }
      } catch (error) {
        if (!cancelled) setIntentError(error instanceof Error ? error.message : 'Network error while creating PaymentIntent.');
      } finally {
        if (!cancelled) setIntentLoading(false);
      }
    }

    createIntent();
    return () => {
      cancelled = true;
    };
  }, [
    clientSecret,
    checkoutPayload,
    formReady,
    isCartEmpty,
    method,
    orderId,
    stripePk,
  ]);

  async function placeOrder(e: FormEvent) {
    e.preventDefault();
    if (!formReady) {
      navigate('/checkout/result?status=failed');
      return;
    }
    if (isCartEmpty) {
      navigate('/cart');
      return;
    }
    if (method === 'card') return;
    try {
      const response = await fetch('/api/orders/bank-transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checkoutPayload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || 'Failed to create bank transfer order.');
      navigate(`/checkout/result?order=${encodeURIComponent(data.orderId)}`);
    } catch {
      navigate('/checkout/result?status=failed');
    }
  }

  if (isCartEmpty) return <Navigate to="/cart" replace />;

  return (
    <div className="min-h-screen bg-[#f7f8f6] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Checkout</h1>
          <Link to="/cart" className="text-sm font-medium text-gray-500 hover:text-gray-800">Back to cart</Link>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={placeOrder} className="space-y-6 lg:col-span-7">
            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" className="mt-4 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm focus:border-[#3d8a28] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20" />
            </section>
            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-gray-900">Shipping address</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="h-11 rounded-lg border border-gray-300 px-3 text-sm sm:col-span-2" />
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" className="h-11 rounded-lg border border-gray-300 px-3 text-sm sm:col-span-2" />
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="h-11 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={zip} onChange={(e) => setZip(e.target.value)} placeholder="Postal code" className="h-11 rounded-lg border border-gray-300 px-3 text-sm" />
                <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" className="h-11 rounded-lg border border-gray-300 px-3 text-sm sm:col-span-2" />
              </div>
            </section>
            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-gray-900">Billing address</h2>
                <label className="inline-flex items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={billingSameAsShipping}
                    onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                  />
                  Same as shipping
                </label>
              </div>
              {!billingSameAsShipping ? (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input value={billingName} onChange={(e) => setBillingName(e.target.value)} placeholder="Full name" className="h-11 rounded-lg border border-gray-300 px-3 text-sm sm:col-span-2" />
                  <input value={billingAddress} onChange={(e) => setBillingAddress(e.target.value)} placeholder="Address" className="h-11 rounded-lg border border-gray-300 px-3 text-sm sm:col-span-2" />
                  <input value={billingCity} onChange={(e) => setBillingCity(e.target.value)} placeholder="City" className="h-11 rounded-lg border border-gray-300 px-3 text-sm" />
                  <input value={billingZip} onChange={(e) => setBillingZip(e.target.value)} placeholder="Postal code" className="h-11 rounded-lg border border-gray-300 px-3 text-sm" />
                  <input value={billingCountry} onChange={(e) => setBillingCountry(e.target.value)} placeholder="Country" className="h-11 rounded-lg border border-gray-300 px-3 text-sm sm:col-span-2" />
                </div>
              ) : (
                <p className="mt-3 text-sm text-gray-500">Using shipping address as billing address.</p>
              )}
            </section>
            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-gray-900">Payment method</h2>
              <div className="mt-4 space-y-2 text-sm">
                <label className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
                  <input type="radio" checked={method === 'card'} onChange={() => setMethod('card')} />
                  Card payment
                </label>
                <label className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
                  <input type="radio" checked={method === 'bank'} onChange={() => setMethod('bank')} />
                  Bank transfer
                </label>
              </div>
              {intentError ? <p className="mt-3 text-sm text-red-600">{intentError}</p> : null}
              {paymentError ? <p className="mt-2 text-sm text-red-600">{paymentError}</p> : null}

              {method === 'card' ? (
                intentLoading ? (
                  <p className="mt-4 text-sm text-gray-500">Preparing secure payment...</p>
                ) : clientSecret && stripePk && stripePromise ? (
                  <Elements
                    stripe={stripePromise}
                    options={{
                      clientSecret,
                      appearance: { theme: 'stripe' },
                    }}
                  >
                    <StripePaymentSection
                      billingDetails={billingDetails}
                      disabled={!formReady}
                      orderId={orderId}
                      onSuccess={() => {
                        navigate(`/checkout/result?order=${encodeURIComponent(orderId)}`);
                      }}
                      onFailure={(message) => {
                        setPaymentError(message);
                        navigate(`/checkout/result?order=${encodeURIComponent(orderId)}&status=failed`);
                      }}
                    />
                  </Elements>
                ) : (
                  <p className="mt-4 text-sm text-gray-500">
                    Complete contact, shipping, and billing details to load secure card payment.
                  </p>
                )
              ) : (
                <button type="submit" className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg bg-gray-900 text-sm font-semibold text-white transition hover:bg-gray-800">
                  Place order
                </button>
              )}
            </section>
          </form>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
              <div className="mt-4 space-y-3">
                {items.map((line) => (
                  <div key={line.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-gray-600">{line.name} × {line.quantity}</span>
                    <span className="font-medium text-gray-900">{money(line.price * line.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-2 border-t border-gray-200 pt-4 text-sm">
                <div className="flex items-center justify-between"><span className="text-gray-500">Subtotal</span><span>{money(subtotal)}</span></div>
                <div className="flex items-center justify-between"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
                <div className="flex items-center justify-between"><span className="text-gray-500">VAT (incl.)</span><span>{money(vat)}</span></div>
                <div className="flex items-center justify-between border-t border-gray-200 pt-2 text-base font-semibold"><span>Total</span><span>{money(total)}</span></div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

