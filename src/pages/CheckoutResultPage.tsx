import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CheckoutResultPage() {
  const { clearCart } = useCart();
  const [params] = useSearchParams();
  const orderId = params.get('order');
  const fallbackFailed = params.get('status') === 'failed';
  const [loading, setLoading] = useState(!!orderId);
  const [orderStatus, setOrderStatus] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => {
    let stopped = false;
    let timer = 0;
    if (!orderId) {
      setLoading(false);
      return undefined;
    }
    const safeOrderId = orderId;

    async function fetchStatus() {
      try {
        const response = await fetch(`/api/orders/${encodeURIComponent(safeOrderId)}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data?.error || 'Failed to load order state.');
        if (stopped) return;
        setOrderStatus(data.status || null);
        setOrderRef(data.reference || safeOrderId);
        if (data.status === 'pending') {
          timer = window.setTimeout(fetchStatus, 2000);
        }
      } catch {
        if (!stopped) setOrderStatus('failed');
      } finally {
        if (!stopped) setLoading(false);
      }
    }
    fetchStatus();
    return () => {
      stopped = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [orderId]);

  useEffect(() => {
    if (orderStatus === 'paid') clearCart();
  }, [clearCart, orderStatus]);

  const mode = useMemo<'loading' | 'success' | 'failed' | 'pending'>(() => {
    if (loading) return 'loading';
    if (!orderId) return fallbackFailed ? 'failed' : 'success';
    if (orderStatus === 'paid') return 'success';
    if (orderStatus === 'failed') return 'failed';
    return 'pending';
  }, [fallbackFailed, loading, orderId, orderStatus]);

  return (
    <div className="min-h-[65vh] bg-[#f7f8f6] py-16">
      <div className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        {mode === 'loading' ? (
          <>
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-gray-500" />
            <h1 className="mt-4 text-2xl font-semibold text-gray-900">Checking payment status</h1>
            <p className="mt-2 text-sm text-gray-600">Please wait while we verify your order with Stripe.</p>
          </>
        ) : mode === 'success' ? (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
            <h1 className="mt-4 text-2xl font-semibold text-gray-900">Order confirmed</h1>
            <p className="mt-2 text-sm text-gray-600">Thanks for your order. A confirmation email will be sent soon.</p>
            <p className="mt-2 text-sm text-gray-500">Order no: <span className="font-semibold text-gray-800">{orderRef || orderId || '—'}</span></p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/account" className="inline-flex h-11 items-center justify-center rounded-lg bg-gray-900 px-6 text-sm font-semibold text-white hover:bg-gray-800">View account</Link>
              <Link to="/" className="inline-flex h-11 items-center justify-center rounded-lg border border-gray-300 px-6 text-sm font-semibold text-gray-700 hover:bg-gray-50">Back home</Link>
            </div>
          </>
        ) : mode === 'pending' ? (
          <>
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-gray-500" />
            <h1 className="mt-4 text-2xl font-semibold text-gray-900">Payment pending</h1>
            <p className="mt-2 text-sm text-gray-600">We are waiting for final confirmation from the payment provider.</p>
            <p className="mt-2 text-sm text-gray-500">Order no: <span className="font-semibold text-gray-800">{orderRef || orderId || '—'}</span></p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/account" className="inline-flex h-11 items-center justify-center rounded-lg bg-gray-900 px-6 text-sm font-semibold text-white hover:bg-gray-800">View account</Link>
              <Link to="/" className="inline-flex h-11 items-center justify-center rounded-lg border border-gray-300 px-6 text-sm font-semibold text-gray-700 hover:bg-gray-50">Back home</Link>
            </div>
          </>
        ) : (
          <>
            <XCircle className="mx-auto h-12 w-12 text-red-600" />
            <h1 className="mt-4 text-2xl font-semibold text-gray-900">Payment failed</h1>
            <p className="mt-2 text-sm text-gray-600">Your order could not be processed. Please review details and try again.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/checkout" className="inline-flex h-11 items-center justify-center rounded-lg bg-gray-900 px-6 text-sm font-semibold text-white hover:bg-gray-800">Retry payment</Link>
              <Link to="/cart" className="inline-flex h-11 items-center justify-center rounded-lg border border-gray-300 px-6 text-sm font-semibold text-gray-700 hover:bg-gray-50">Back to cart</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

