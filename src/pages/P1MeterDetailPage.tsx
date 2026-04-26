import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';

export function P1MeterDetailPage({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const onAddToCart = () => addToCart(product, heroImageRef.current);
  const images = [product.image_url, ...(product.gallery_urls || [])].filter(Boolean);
  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : null;

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#fafafa]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="pt-6 pb-2">
            <Link
              to="/shop"
              className="text-xs font-medium tracking-wide text-gray-400 transition-colors hover:text-gray-700"
            >
              &larr; All Products
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 pb-16 pt-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div
                ref={heroImageRef}
                className="aspect-[4/3] overflow-hidden rounded-xl border border-gray-100 bg-white"
              >
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="h-full w-full object-contain p-6"
                />
              </div>
              {images.length > 1 && (
                <div className="mt-3 flex gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      className={`h-16 w-16 overflow-hidden rounded-lg border transition-all ${
                        selectedImage === idx
                          ? 'border-gray-900 ring-1 ring-gray-900'
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-contain p-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center lg:col-span-5">
              {product.in_stock || discount ? (
                <div className="mb-5 border-b border-neutral-200 pb-4">
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-[3px] border-[#3d8a28] pl-3 text-neutral-800">
                    {product.in_stock ? (
                      <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#2d6b24]">
                        In stock
                      </span>
                    ) : null}
                    {product.in_stock && discount ? (
                      <span className="select-none text-neutral-300" aria-hidden>
                        ·
                      </span>
                    ) : null}
                    {discount ? (
                      <span className="text-sm font-medium tabular-nums tracking-tight text-neutral-800">
                        Save {discount}%
                      </span>
                    ) : null}
                  </p>
                </div>
              ) : null}

              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.25em] text-gray-400">Energy monitoring</p>
              <h1 className="mb-2 text-3xl font-semibold leading-tight tracking-[-0.03em] text-gray-900 md:text-4xl">
                {product.name}
              </h1>
              {product.short_label && (
                <p className="mb-6 text-base font-light text-gray-500">{product.short_label}</p>
              )}

              {product.key_features && product.key_features.length > 0 && (
                <div className="mb-8 space-y-3">
                  {product.key_features.map((f, idx) => (
                    <div key={idx} className="flex items-baseline gap-3">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-gray-900" />
                      <div>
                        <span className="text-sm font-medium text-gray-900">{f.label}</span>
                        <span className="ml-2 text-sm font-light text-gray-400">{f.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className="mb-4 text-xs leading-relaxed text-gray-500">
                Figures follow common DSMR P1 / smart meter documentation. Confirm with your country’s meter and
                the printed datasheet.
              </p>

              <div className="mb-8 flex items-baseline gap-4">
                <span className="text-3xl font-semibold tabular-nums tracking-[-0.02em] text-gray-900">
                  {'\u20AC'}
                  {product.price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
                </span>
                {product.original_price && (
                  <span className="text-lg font-light tabular-nums text-gray-400 line-through">
                    {'\u20AC'}
                    {product.original_price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  disabled={!product.in_stock}
                  onClick={onAddToCart}
                  className="w-full rounded-lg bg-gray-900 py-4 text-sm font-medium tracking-wide text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  Add to Cart
                </button>
                <a
                  href="mailto:info@zonvia.nl?subject=P1%20Meter%20support"
                  className="block w-full rounded-lg border border-gray-300 py-4 text-center text-sm font-medium tracking-wide text-gray-700 transition-colors hover:border-gray-500"
                >
                  Contact support
                </a>
              </div>

              {product.sku && (
                <p className="mt-4 text-[10px] tracking-wide text-gray-400">SKU {product.sku}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <SpecificationsStrip product={product} />
      <DescriptionBlock product={product} />
      <TechnicalTable product={product} />
      <PurchaseBar product={product} discount={discount} onAddToCart={onAddToCart} />
    </div>
  );
}

function SpecificationsStrip({ product }: { product: Product }) {
  const highlights = product.datasheet_highlights;
  if (!highlights || highlights.length === 0) return null;
  return (
    <section className="border-y border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-gray-100 md:grid-cols-3">
          {highlights.map((spec, idx) => (
            <div key={idx} className="px-5 py-8 text-center">
              <p className="text-lg font-semibold tabular-nums tracking-[-0.02em] text-gray-900 md:text-xl">
                {spec.value}
                {spec.extra && (
                  <span className="text-sm font-normal text-gray-500"> {spec.extra}</span>
                )}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.15em] text-gray-400">
                {spec.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DescriptionBlock({ product }: { product: Product }) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        {product.quote && (
          <blockquote className="mb-8 text-xl font-light leading-relaxed tracking-[-0.01em] text-gray-700 md:text-2xl">
            &ldquo;{product.quote}&rdquo;
          </blockquote>
        )}
        <p className="text-base font-light leading-[1.8] text-gray-500">{product.description}</p>
        {product.tags && product.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gray-200 px-4 py-1.5 text-xs font-light tracking-wide text-gray-500"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function TechnicalTable({ product }: { product: Product }) {
  const rows = product.technical_data;
  if (!rows || rows.length === 0) return null;
  return (
    <section className="border-t border-gray-200 bg-[#fafafa] py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
          Technical data
        </h2>
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          {rows.map((row, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-1 border-b border-gray-100 px-4 py-3 last:border-0 sm:grid-cols-3 sm:gap-4"
            >
              <p className="text-sm font-medium text-gray-900 sm:col-span-1">{row.label}</p>
              <p className="text-sm font-light text-gray-600 sm:col-span-2">{row.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PurchaseBar({
  product,
  discount,
  onAddToCart,
}: {
  product: Product;
  discount: number | null;
  onAddToCart: () => void;
}) {
  return (
    <section className="sticky bottom-0 z-40 border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h3 className="text-sm font-medium tracking-[-0.01em] text-gray-900">{product.name}</h3>
            <div className="hidden items-baseline gap-3 sm:flex">
              <span className="text-lg font-semibold tabular-nums text-gray-900">
                {'\u20AC'}
                {product.price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
              </span>
              {product.original_price && (
                <span className="text-sm font-light tabular-nums text-gray-400 line-through">
                  {'\u20AC'}
                  {product.original_price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
                </span>
              )}
              {discount ? <span className="text-xs font-medium text-amber-600">-{discount}%</span> : null}
            </div>
          </div>
          <button
            type="button"
            disabled={!product.in_stock}
            onClick={onAddToCart}
            className="rounded-lg bg-gray-900 px-8 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}
