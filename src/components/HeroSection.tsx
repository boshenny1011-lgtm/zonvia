import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Headphones, SunMedium, Battery } from 'lucide-react';
import {
  heroProducts,
  heroProductOrder,
  heroProductExplainers,
  type HeroProductId,
  type HeroProductExplainer,
} from './heroData';

function HeroExplainerStrip({
  explainer,
  light,
}: {
  explainer: HeroProductExplainer;
  light: boolean;
}) {
  const secondary = explainer.points.join(' · ');
  return (
    <div
      className={`mt-3 max-w-xl border-t pt-3 ${light ? 'border-gray-200/50' : 'border-white/[0.08]'}`}
      aria-live="polite"
    >
      <p
        className={`text-[11px] leading-[1.65] ${light ? 'text-gray-600' : 'text-white/[0.58]'}`}
      >
        <span className={`font-medium ${light ? 'text-gray-800' : 'text-white/[0.9]'}`}>
          {explainer.title}
        </span>
        <span className="font-normal"> — </span>
        {explainer.summary}
      </p>
      <p
        className={`mt-1.5 text-[10px] font-medium leading-snug tracking-[0.01em] ${
          light ? 'text-gray-500' : 'text-white/[0.72]'
        }`}
      >
        {secondary}
      </p>
    </div>
  );
}

export function HeroSection() {
  const [activeId, setActiveId] = useState<HeroProductId>('cbe');
  const [hoveredId, setHoveredId] = useState<HeroProductId | null>(null);
  const product = heroProducts[activeId];
  const previewId = hoveredId ?? activeId;
  const previewExplainer = heroProductExplainers[previewId];

  const handleSwitch = useCallback((id: HeroProductId) => {
    if (id !== activeId) setActiveId(id);
  }, [activeId]);

  const isCbe = activeId === 'cbe';

  return (
    <section className="relative overflow-hidden">
      {heroProductOrder.map((id) => (
        <div
          key={id}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: activeId === id ? 1 : 0 }}
        >
          <img
            src={heroProducts[id].bgImage}
            alt=""
            className={`w-full h-full object-cover ${id === 'lyra' ? 'object-[center_15%]' : 'object-center'}`}
          />
          {id === 'cbe' ? (
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 via-[48%] to-white/20 lg:to-transparent" />
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-r from-[#080f0b] via-[#080f0b] via-[38%] to-[#080f0b]/10" />
              <div className="absolute top-0 right-0 w-[45%] h-full bg-gradient-to-l from-white/[0.08] to-transparent" />
            </>
          )}
          <div
            className={`absolute inset-0 lg:hidden ${
              id === 'cbe'
                ? 'bg-gradient-to-t from-white/40 to-transparent'
                : 'bg-gradient-to-t from-[#080f0b]/60 to-transparent'
            }`}
          />
        </div>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-start min-h-[600px] md:min-h-[640px] lg:min-h-[700px] pt-12 md:pt-16 lg:pt-20 pb-14 md:pb-20 lg:pb-24">
          <div className="w-full lg:w-[55%]">

            <div className="mb-8 md:mb-10">
              <div
                className={`flex items-center gap-2 mb-3 ${
                  isCbe ? 'text-gray-400' : 'text-white/30'
                }`}
              >
                <Battery className="w-3.5 h-3.5" />
                <span className="text-[10px] font-medium tracking-[0.25em] uppercase">
                  Select your battery
                </span>
              </div>

              <div onMouseLeave={() => setHoveredId(null)}>
                <div
                  className={`inline-flex items-center rounded-xl p-1 backdrop-blur-md border ${
                    isCbe
                      ? 'bg-white/70 border-gray-200/70 shadow-sm'
                      : 'bg-white/[0.08] border-white/[0.12] shadow-lg shadow-black/10'
                  }`}
                >
                  {heroProductOrder.map((id) => {
                    const isActive = activeId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSwitch(id)}
                        onMouseEnter={() => setHoveredId(id)}
                        onFocus={() => setHoveredId(id)}
                        onBlur={(e) => {
                          if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node | null)) {
                            setHoveredId(null);
                          }
                        }}
                        className={`relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-all duration-300 ${
                          isActive
                            ? isCbe
                              ? 'bg-[#3d8a28] text-white shadow-md shadow-[#3d8a28]/25'
                              : 'bg-white text-gray-900 shadow-md'
                            : isCbe
                              ? 'text-gray-500 hover:text-gray-700'
                              : 'text-white/50 hover:text-white/70'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                            isActive
                              ? isCbe
                                ? 'bg-white/80'
                                : 'bg-[#3d8a28]'
                              : isCbe
                                ? 'bg-gray-300'
                                : 'bg-white/25'
                          }`}
                        />
                        {heroProducts[id].label}
                      </button>
                    );
                  })}
                </div>

                <HeroExplainerStrip explainer={previewExplainer} light={isCbe} />
              </div>
            </div>

            <div key={activeId}>
              <p
                className={`text-[11px] font-semibold tracking-[0.22em] uppercase mb-5 hero-crossfade ${
                  isCbe ? 'text-[#4a9a32]' : 'text-[#8fdc5a]'
                }`}
              >
                {product.tagline}
              </p>

              <h1
                className={`text-[2rem] md:text-[2.75rem] lg:text-[3.25rem] font-bold leading-[1.05] tracking-[-0.03em] hero-crossfade ${
                  isCbe ? 'text-gray-900' : 'text-white'
                }`}
                style={{ animationDelay: '40ms' }}
              >
                {product.headlineTop}
              </h1>
              <h1
                className={`text-[2rem] md:text-[2.75rem] lg:text-[3.25rem] font-bold leading-[1.05] tracking-[-0.03em] mb-7 hero-crossfade ${
                  isCbe ? 'text-[#3d8a28]' : 'text-[#8fdc5a]'
                }`}
                style={{ animationDelay: '80ms' }}
              >
                {product.headlineBottom}
              </h1>

              <p
                className={`text-[0.94rem] leading-[1.75] mb-7 max-w-[440px] font-light hero-crossfade ${
                  isCbe ? 'text-gray-500' : 'text-white/50'
                }`}
                style={{ animationDelay: '120ms' }}
              >
                {product.subtitle}
              </p>

              <div
                className="flex flex-wrap items-center gap-2.5 mb-9 hero-crossfade"
                style={{ animationDelay: '160ms' }}
              >
                {product.bullets.map((bullet) => (
                  <span
                    key={bullet}
                    className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                      isCbe ? 'text-gray-600' : 'text-white/70'
                    }`}
                  >
                    <span
                      className={`w-1 h-1 rounded-full shrink-0 ${
                        isCbe ? 'bg-gray-400' : 'bg-[#8fdc5a]'
                      }`}
                    />
                    {bullet}
                  </span>
                ))}
              </div>

              <div
                className="flex flex-col sm:flex-row gap-3.5 mb-10 hero-crossfade"
                style={{ animationDelay: '200ms' }}
              >
                <Link
                  to="/shop"
                  className={`inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg font-semibold text-[0.84rem] tracking-[0.01em] transition-all shadow-lg ${
                    isCbe
                      ? 'bg-[#3d8a28] text-white hover:bg-[#357a22] shadow-[#3d8a28]/20'
                      : 'bg-white text-gray-900 hover:bg-gray-50 shadow-white/10'
                  }`}
                >
                  {product.primaryCta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/battery-storage/compare"
                  className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-medium text-[0.84rem] tracking-[0.01em] transition-all ${
                    isCbe
                      ? 'bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-white shadow-sm'
                      : 'bg-white/[0.07] backdrop-blur-sm border border-white/[0.15] text-white/75 hover:bg-white/[0.12] hover:border-white/25'
                  }`}
                >
                  {product.secondaryCta}
                </Link>
              </div>

              <div
                className={`flex items-center gap-6 text-[10.5px] font-medium tracking-[0.02em] hero-crossfade ${
                  isCbe ? 'text-gray-400' : 'text-white/30'
                }`}
                style={{ animationDelay: '240ms' }}
              >
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5" />
                  Fast Shipping
                </span>
                <span className="flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5" />
                  Expert Support
                </span>
                <span className="flex items-center gap-1.5">
                  <SunMedium className="w-3.5 h-3.5" />
                  Solar Compatible
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 right-0 h-px transition-colors duration-700 ${
          isCbe
            ? 'bg-gradient-to-r from-transparent via-gray-200 to-transparent'
            : 'bg-gradient-to-r from-transparent via-white/10 to-transparent'
        }`}
      />
    </section>
  );
}
