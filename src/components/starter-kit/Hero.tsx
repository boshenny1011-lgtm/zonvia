import { Star, Check, ShieldCheck, Truck } from 'lucide-react';
import type { Product } from '../../lib/supabase';

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            className={`w-4 h-4 ${
              s <= Math.round(rating)
                ? 'text-amber-400 fill-amber-400'
                : 'text-gray-200'
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-gray-500">{count} reviews</span>
    </div>
  );
}

export function StarterKitHero({ product }: { product: Product }) {
  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : null;

  return (
    <section className="pt-8 pb-10 md:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="order-2 lg:order-1">
            <div className="aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden border border-gray-100">
              <img
                src="/光伏加逆变器.jpg"
                alt="Zonvia 1780W Solar Starter Kit — panels and microinverter"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:sticky lg:top-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-3">
              Solar Starter Kit
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
              Zonvia 1780W Solar Starter Kit with 4 x OneHo EQ 1T1 Microinverters
            </h1>

            <p className="text-gray-500 text-[0.95rem] leading-relaxed mb-6 max-w-lg">
              A simple solar setup for lower daytime electricity bills and an easy first step into home energy independence.
            </p>

            {product.rating != null && product.review_count != null && (
              <div className="mb-6">
                <StarRating rating={product.rating} count={product.review_count} />
              </div>
            )}

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-8">
              {[
                '4 x 445W solar panels',
                '4 x OneHo EQ 1T1 microinverters',
                'Module-level MPPT optimization',
                'Ready for battery upgrade',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{point}</span>
                </div>
              ))}
            </div>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-3xl font-bold text-gray-900">
                EUR {product.price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
              </span>
              {product.original_price && (
                <span className="text-lg text-gray-400 line-through">
                  EUR {product.original_price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
                </span>
              )}
              {discount ? (
                <span className="text-sm font-semibold tabular-nums text-[#2d6b24]">−{discount}%</span>
              ) : null}
            </div>

            <p className="text-sm text-gray-400 mb-6">
              incl. VAT &middot; Free shipping
            </p>

            <div className="space-y-3 mb-8">
              <a
                href="#whats-included"
                className="block w-full bg-gray-900 text-white text-center py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
              >
                Explore Starter Kit
              </a>
              <button className="w-full border border-gray-200 text-gray-700 py-4 rounded-xl font-semibold hover:border-gray-400 hover:bg-gray-50 transition-colors">
                Get Expert Advice
              </button>
            </div>

            <div className="flex items-center gap-6 text-xs text-gray-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                12-year warranty
              </span>
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4" />
                Ships in 3-5 days
              </span>
              {product.in_stock ? (
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2d6b24]">In stock</span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
