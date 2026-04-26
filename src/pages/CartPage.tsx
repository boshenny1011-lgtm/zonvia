import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

function formatMoney(n: number) {
  return `\u20AC${n.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}`;
}

export function CartPage() {
  const { items, itemCount, subtotal, setQuantity, removeLine, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] bg-[#fafbf9]">
        <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
            <ShoppingBag className="h-7 w-7 text-gray-400" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Your cart is empty</h1>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-gray-500">
            Browse products and add them — you will see a short animation as each item flies into the cart.
          </p>
          <Link
            to="/battery-storage"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#3d8a28] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#347522]"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafbf9]">
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3d8a28]">Cart</p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Shopping cart</h1>
          <p className="mt-2 text-sm text-gray-500">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {items.map((line) => (
            <article
              key={line.id}
              className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:gap-6 sm:p-5"
            >
              <Link
                to={line.itemHref ?? `/product/${line.slug}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50 ring-1 ring-gray-100 sm:h-28 sm:w-28"
              >
                <img src={line.image_url} alt="" className="h-full w-full object-contain p-2" />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <Link
                    to={line.itemHref ?? `/product/${line.slug}`}
                    className="font-semibold text-gray-900 transition hover:text-[#3d8a28]"
                  >
                    {line.name}
                  </Link>
                  <p className="mt-1 text-sm tabular-nums text-gray-600">{formatMoney(line.price)} each</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap sm:justify-end">
                  <div className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50/80 p-0.5">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-gray-600 transition hover:bg-white hover:text-gray-900"
                      onClick={() => setQuantity(line.id, line.quantity - 1)}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold tabular-nums text-gray-900">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-gray-600 transition hover:bg-white hover:text-gray-900"
                      onClick={() => setQuantity(line.id, line.quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="text-sm font-semibold tabular-nums text-gray-900 sm:min-w-[5.5rem] sm:text-right">
                    {formatMoney(line.price * line.quantity)}
                  </p>

                  <button
                    type="button"
                    aria-label="Remove item"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                    onClick={() => removeLine(line.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            className="text-sm font-medium text-gray-500 underline-offset-4 transition hover:text-gray-800"
            onClick={clearCart}
          >
            Clear cart
          </button>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <div className="text-right sm:text-left">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Subtotal</p>
              <p className="text-2xl font-semibold tabular-nums tracking-tight text-gray-900">{formatMoney(subtotal)}</p>
            </div>
            <Link
              to="/checkout"
              className="rounded-xl bg-gray-900 px-8 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-gray-800 sm:ml-4"
            >
              Checkout
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">Checkout UI is ready — Stripe integration can be connected next.</p>
      </div>
    </div>
  );
}
