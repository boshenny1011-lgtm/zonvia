import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Battery, Zap, Shield, ArrowRight, ShoppingCart } from 'lucide-react';
import type { Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:border-[#4a9a32]/30 hover:shadow-xl">
      <div ref={imageWrapRef} className="relative aspect-[4/3] overflow-hidden bg-[#f5f7f3]">
        <Link to={`/product/${product.slug}`} className="absolute inset-0 block" aria-hidden tabIndex={-1}>
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {(product.featured || discount > 0) ? (
          <div className="pointer-events-none absolute left-0 top-5 max-w-[78%] border-l-[3px] border-[#3d8a28] pl-3 pr-2">
            <p className="text-[11px] font-semibold uppercase leading-snug tracking-[0.22em] text-neutral-900 drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
              {product.featured ? (
                <>
                  Popular
                  {discount > 0 ? (
                    <span className="mt-1 block text-[13px] font-medium normal-case tracking-tight text-neutral-800">
                      Save {discount}%
                    </span>
                  ) : null}
                </>
              ) : (
                <span className="text-[13px] font-medium normal-case tracking-tight text-neutral-900">Save {discount}%</span>
              )}
            </p>
          </div>
        ) : null}
        {!product.in_stock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
            <span className="rounded-lg bg-white px-5 py-2 text-sm font-bold text-gray-900 shadow-lg">Out of Stock</span>
          </div>
        )}
        {product.in_stock ? (
          <button
            type="button"
            aria-label="Add to cart"
            className="absolute bottom-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-[#3d8a28] shadow-md ring-1 ring-gray-200/80 transition hover:scale-105 hover:bg-white hover:shadow-lg"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product, imageWrapRef.current);
            }}
          >
            <ShoppingCart className="h-5 w-5" strokeWidth={2} />
          </button>
        ) : null}
      </div>

      <Link
        to={`/product/${product.slug}`}
        className="flex flex-1 flex-col p-5 transition-colors hover:bg-gray-50/50"
      >
        {product.tagline && (
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[#4a9a32]">{product.tagline}</p>
        )}
        <h3 className="mb-3 text-lg font-bold leading-tight text-gray-900 transition-colors group-hover:text-[#3d8a28]">
          {product.name}
        </h3>

        <div className="mb-4 flex flex-wrap items-center gap-3 text-[13px] text-gray-500">
          {product.capacity_kwh && (
            <div className="flex items-center gap-1">
              <Battery className="h-3.5 w-3.5 text-[#4a9a32]" />
              <span>{product.capacity_kwh} kWh</span>
            </div>
          )}
          {product.power_output_w && (
            <div className="flex items-center gap-1">
              <Zap className="h-3.5 w-3.5 text-[#4a9a32]" />
              <span>{product.power_output_w}W</span>
            </div>
          )}
          {product.warranty_years && (
            <div className="flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-[#4a9a32]" />
              <span>{product.warranty_years}yr</span>
            </div>
          )}
        </div>

        <div className="mt-auto">
          <div className="mb-4 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {'\u20AC'}
              {Number(product.price).toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
            </span>
            {product.original_price && (
              <span className="text-sm text-gray-400 line-through">
                {'\u20AC'}
                {Number(product.original_price).toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
              </span>
            )}
          </div>

          <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-[#3d8a28]">
            View Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </Link>
    </div>
  );
}
