import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { P1_METER_PRODUCT } from '../../lib/p1MeterProduct';
import type { Product } from '../../lib/supabase';

type Props = {
  /** Image element used for add-to-cart fly animation. */
  cartAnchorRef: React.RefObject<HTMLElement | null>;
};

export function P1MeterQuickAdd({ cartAnchorRef }: Props) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  function addP1() {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(P1_METER_PRODUCT as Product, cartAnchorRef.current);
    }
  }

  return (
    <div className="mt-6 rounded-xl border border-gray-200 bg-white p-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500">Add-on</p>
      <p className="mt-0.5 text-[12px] text-gray-500">P1 meter for live grid / solar reads from your smart meter</p>
      <div className="mt-3">
        <div className="rounded-lg border border-gray-200 px-2.5 py-2">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-12 shrink-0 overflow-hidden rounded-md bg-gray-100">
              <img
                src={P1_METER_PRODUCT.image_url}
                alt="P1 Meter"
                className="h-full w-full object-contain p-1"
              />
            </div>
            <div className="min-w-0 flex-1">
              <Link
                to="/product/p1-meter"
                className="truncate text-[13px] font-semibold text-gray-900 underline-offset-2 hover:underline"
              >
                {P1_METER_PRODUCT.name}
              </Link>
              <p className="mt-0.5 text-base font-semibold tabular-nums text-[#b42318]">
                {'\u20AC'}
                {P1_METER_PRODUCT.price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="inline-flex items-center overflow-hidden rounded-md border border-gray-300">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-2.5 py-1.5 text-sm text-gray-700 transition hover:bg-gray-50"
                aria-label="Decrease P1 Meter quantity"
              >
                −
              </button>
              <span className="min-w-8 border-x border-gray-300 px-2 py-1.5 text-center text-xs font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-2.5 py-1.5 text-sm text-gray-700 transition hover:bg-gray-50"
                aria-label="Increase P1 Meter quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={addP1}
              className="rounded-md bg-gray-900 px-5 py-1.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
