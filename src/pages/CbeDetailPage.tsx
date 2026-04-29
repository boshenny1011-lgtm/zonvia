import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product, PageSection } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import cbePack2kwh from '../assets/cbe/cbe-pack-2kwh.png';
import cbePack5kwh from '../assets/cbe/cbe-pack-5kwh.png';
import tuyaLogo from '../assets/brands/tuya-logo.png';
import { TuyaBrandStorySection } from '../components/product/TuyaBrandStorySection';
import { CbeCompleteSetsSection } from '../components/product/CbeCompleteSetsSection';
import { P1MeterQuickAdd } from '../components/product/P1MeterQuickAdd';

const SECTION_IMAGES: Record<string, string[]> = {
  key_features: ['/详情页第二张图.jpg'],
  smart_energy: ['/747364354000932864.jpg'],
  lifestyle: ['/8.jpg', '/倒数第一.jpg'],
  reliability: ['/详情页第二张图.jpg'],
  use_cases: ['/倒数第2.jpg'],
};

const CBE_EXPANSION_PACKS = [
  {
    id: 'cbe-pack-2kwh',
    title: 'CBE Expansion Battery 2.0kWh',
    price: 449,
    image: cbePack2kwh,
  },
  {
    id: 'cbe-pack-5kwh',
    title: 'CBE Expansion Battery 5.0kWh',
    price: 799,
    image: cbePack5kwh,
  },
] as const;

export function CbeDetailPage({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const handleAddToCart = () => addToCart(product, heroImageRef.current);
  const images = [product.image_url, ...(product.gallery_urls || [])];
  const discount = product.original_price
    ? Math.round((product.original_price - product.price) / product.original_price * 100)
    : null;

  const sections = product.page_sections || [];

  const sectionImages = (() => {
    let lifestyleIdx = 0;
    return sections.map((s) => {
      if (s.type === 'lifestyle') {
        const img = SECTION_IMAGES.lifestyle[lifestyleIdx] || SECTION_IMAGES.lifestyle[0];
        lifestyleIdx += 1;
        return img;
      }
      const imgs = SECTION_IMAGES[s.type];
      return imgs ? imgs[0] : undefined;
    });
  })();

  return (
    <div className="min-h-screen bg-white">
      <HeroSection
        product={product}
        images={images}
        selectedImage={selectedImage}
        onSelectImage={setSelectedImage}
        discount={discount}
        heroImageRef={heroImageRef}
        onAddToCart={handleAddToCart}
      />
      <TuyaBrandStorySection variant="cbe" />
      <CbeCompleteSetsSection />
      <SpecificationsStrip product={product} />
      <DescriptionBlock product={product} />
      <ImageBreak src="/详情页第一张图.jpg" alt="CBE 2000 Pro in modern home setting" />
      {sections.map((section, idx) => (
        <div key={idx}>
          {section.type === 'performance' && (
            <ImageBreak src="/12312.jpg" alt="CBE 2000 Pro feature highlights" />
          )}
          <SectionRenderer
            section={section}
            index={idx}
            image={sectionImages[idx]}
          />
        </div>
      ))}
      <TechnicalDeepDive product={product} />
      <PurchaseBar product={product} discount={discount} onAddToCart={handleAddToCart} />
    </div>
  );
}

function HeroSection({
  product,
  images,
  selectedImage,
  onSelectImage,
  discount,
  heroImageRef,
  onAddToCart,
}: {
  product: Product;
  images: string[];
  selectedImage: number;
  onSelectImage: (i: number) => void;
  discount: number | null;
  heroImageRef: React.RefObject<HTMLDivElement>;
  onAddToCart: () => void;
}) {
  const { addToCart } = useCart();
  const [packQuantities, setPackQuantities] = useState<Record<string, number>>(
    Object.fromEntries(CBE_EXPANSION_PACKS.map((pack) => [pack.id, 1]))
  );

  function updatePackQty(packId: string, delta: number) {
    setPackQuantities((prev) => ({
      ...prev,
      [packId]: Math.max(1, (prev[packId] ?? 1) + delta),
    }));
  }

  function addPackToCart(pack: (typeof CBE_EXPANSION_PACKS)[number]) {
    const quantity = packQuantities[pack.id] ?? 1;
    const addonProduct: Product = {
      ...product,
      id: `${product.id}-${pack.id}`,
      slug: `${product.slug}-${pack.id}`,
      name: pack.title,
      price: pack.price,
      original_price: null,
      image_url: pack.image,
      sku: `${product.sku || 'CBE'}-${pack.id.toUpperCase()}`,
    };
    for (let i = 0; i < quantity; i += 1) {
      addToCart(addonProduct, heroImageRef.current);
    }
  }

  return (
    <section className="bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-6 pb-2">
          <Link
            to="/shop"
            className="text-xs text-gray-400 hover:text-gray-700 transition-colors tracking-wide uppercase font-medium"
          >
            &larr; All Products
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 pt-6">
          <div className="lg:col-span-7">
            <div
              ref={heroImageRef}
              className="aspect-[4/3] bg-white rounded-xl overflow-hidden border border-gray-100"
            >
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-contain p-6"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 mt-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSelectImage(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border transition-all ${
                      selectedImage === idx
                        ? 'border-gray-900 ring-1 ring-gray-900'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            {(product.in_stock || discount) ? (
              <div className="mb-5 border-b border-neutral-200 pb-4">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-[3px] border-[#3d8a28] pl-3 text-neutral-800">
                  {product.in_stock ? (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#2d6b24]">In stock</span>
                  ) : null}
                  {product.in_stock && discount ? (
                    <span className="text-neutral-300 select-none" aria-hidden>
                      ·
                    </span>
                  ) : null}
                  {discount ? (
                    <span className="text-sm font-medium tabular-nums tracking-tight text-neutral-800">Save {discount}%</span>
                  ) : null}
                </p>
              </div>
            ) : null}

            <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-2">
              All-in-One Micro ESS
            </p>

            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-[-0.03em] leading-tight mb-2">
              {product.name}
            </h1>

            {product.short_label && (
              <p className="text-base text-gray-500 font-light mb-6">
                {product.short_label}
              </p>
            )}

            {product.key_features && product.key_features.length > 0 && (
              <div className="mb-8 space-y-3">
                {product.key_features.map((f, idx) => (
                  <div key={idx} className="flex items-baseline gap-3">
                    <span className="w-1 h-1 rounded-full bg-gray-900 flex-shrink-0 mt-2" />
                    <div>
                      <span className="text-sm font-medium text-gray-900">{f.label}</span>
                      <span className="text-sm text-gray-400 font-light ml-2">{f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-start gap-3">
                <img src={tuyaLogo} alt="Tuya" className="h-9 w-auto rounded-md bg-white p-1" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Powered by Tuya</p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    CBE works seamlessly with the Tuya smart ecosystem for monitoring, automation,
                    and connected home energy management.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-3xl font-semibold text-gray-900 tabular-nums tracking-[-0.02em]">
                {'\u20AC'}{product.price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
              </span>
              {product.original_price && (
                <span className="text-lg text-gray-400 line-through font-light tabular-nums">
                  {'\u20AC'}{product.original_price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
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
              <button
                type="button"
                className="w-full rounded-lg border border-gray-300 py-4 text-sm font-medium tracking-wide text-gray-700 transition-colors hover:border-gray-500"
              >
                Request Installation Quote
              </button>
            </div>

            <div className="mt-6 rounded-xl border border-gray-200 bg-white p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500">
                Stackable Expansion Packs
              </p>
              <div className="mt-3 space-y-2.5">
                {CBE_EXPANSION_PACKS.map((pack) => {
                  const qty = packQuantities[pack.id] ?? 1;
                  return (
                    <div key={pack.id} className="rounded-lg border border-gray-200 px-2.5 py-2">
                      <div className="flex items-center gap-2.5">
                        <div className="h-10 w-12 shrink-0 overflow-hidden rounded-md bg-gray-100">
                          <img src={pack.image} alt={pack.title} className="h-full w-full object-contain p-1" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-semibold text-gray-900">{pack.title}</p>
                          <p className="mt-0.5 text-base font-semibold tabular-nums text-[#b42318]">
                            {'\u20AC'}
                            {pack.price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
                          </p>
                        </div>
                        <div className="inline-flex items-center overflow-hidden rounded-md border border-gray-300">
                          <button
                            type="button"
                            onClick={() => updatePackQty(pack.id, -1)}
                            className="px-2.5 py-1.5 text-sm text-gray-700 transition hover:bg-gray-50"
                            aria-label={`Decrease ${pack.title} quantity`}
                          >
                            −
                          </button>
                          <span className="min-w-8 border-x border-gray-300 px-2 py-1.5 text-center text-xs font-medium tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updatePackQty(pack.id, 1)}
                            className="px-2.5 py-1.5 text-sm text-gray-700 transition hover:bg-gray-50"
                            aria-label={`Increase ${pack.title} quantity`}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => addPackToCart(pack)}
                          className="rounded-md bg-gray-900 px-5 py-1.5 text-sm font-medium text-white transition hover:bg-gray-800"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <P1MeterQuickAdd cartAnchorRef={heroImageRef} />

            {product.sku && (
              <p className="text-[10px] text-gray-400 mt-4 tracking-wide">
                SKU {product.sku}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecificationsStrip({ product }: { product: Product }) {
  const highlights = product.datasheet_highlights;
  if (!highlights || highlights.length === 0) return null;

  const topSpecs = highlights.slice(0, 6);

  return (
    <section className="border-y border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-gray-100">
          {topSpecs.map((spec, idx) => (
            <div key={idx} className="py-8 px-5 text-center">
              <p className="text-lg md:text-xl font-semibold text-gray-900 tracking-[-0.02em] tabular-nums">
                {spec.value}
              </p>
              <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] mt-1 font-medium">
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
    <section className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {product.quote && (
          <blockquote className="text-xl md:text-2xl font-light text-gray-700 leading-relaxed tracking-[-0.01em] mb-8">
            "{product.quote}"
          </blockquote>
        )}
        <p className="text-base text-gray-500 leading-[1.8] font-light">
          {product.description}
        </p>

        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 border border-gray-200 text-xs text-gray-500 tracking-wide font-light rounded-full"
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

function ImageBreak({ src, alt }: { src: string; alt: string }) {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="aspect-[21/9] bg-gray-900 rounded-xl overflow-hidden">
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover opacity-90"
          />
        </div>
      </div>
    </section>
  );
}

function SectionRenderer({
  section,
  index,
  image,
}: {
  section: PageSection;
  index: number;
  image?: string;
}) {
  switch (section.type) {
    case 'key_features':
      return <KeyFeaturesBlock section={section} reverse={index % 2 === 1} image={image} />;
    case 'why_standout':
      return <WhyStandoutBlock section={section} />;
    case 'smart_energy':
      return <SmartEnergyBlock section={section} image={image} />;
    case 'lifestyle':
      return <LifestyleBlock section={section} index={index} image={image} />;
    case 'reliability':
      return <ReliabilityBlock section={section} image={image} />;
    case 'use_cases':
      return <UseCasesBlock section={section} image={image} />;
    case 'performance':
      return <PerformanceBlock section={section} />;
    case 'savings':
      return <SavingsBlock section={section} />;
    case 'cta':
      return <CtaBlock section={section} />;
    default:
      return null;
  }
}

function KeyFeaturesBlock({
  section,
  reverse,
  image,
}: {
  section: Extract<PageSection, { type: 'key_features' }>;
  reverse: boolean;
  image?: string;
}) {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-16 max-w-lg">
          {section.title}
        </h2>
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 ${reverse ? 'direction-rtl' : ''}`}>
          <div className="space-y-12">
            {section.features.map((f, idx) => (
              <div key={idx}>
                <p className="text-[11px] text-gray-400 uppercase tracking-[0.2em] font-medium mb-2">
                  0{idx + 1}
                </p>
                <h3 className="text-lg font-medium text-gray-900 tracking-[-0.01em] mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-gray-500 leading-[1.8] font-light">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="bg-[#f5f5f5] rounded-xl overflow-hidden min-h-[400px] flex items-center justify-center">
            {image ? (
              <img src={image} alt={section.title} className="w-full h-full object-contain p-8" />
            ) : (
              <div className="w-full h-full bg-gray-100" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyStandoutBlock({
  section,
}: {
  section: Extract<PageSection, { type: 'why_standout' }>;
}) {
  return (
    <section className="py-20 md:py-28 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em] mb-16 max-w-lg">
          {section.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {section.points.map((p, idx) => (
            <div key={idx} className="border-t border-white/20 pt-6">
              <p className="text-[11px] text-gray-500 uppercase tracking-[0.2em] font-medium mb-3">
                0{idx + 1}
              </p>
              <h3 className="text-lg font-medium text-white tracking-[-0.01em] mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-gray-400 leading-[1.8] font-light">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmartEnergyBlock({
  section,
  image,
}: {
  section: Extract<PageSection, { type: 'smart_energy' }>;
  image?: string;
}) {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
              {section.title}
            </h2>
            <p className="text-base text-gray-500 leading-[1.8] font-light mb-8">
              {section.body}
            </p>
            <div className="space-y-4">
              {section.bullets.map((b, idx) => (
                <div key={idx} className="flex items-baseline gap-4 py-3 border-b border-gray-100 last:border-0">
                  <span className="text-[11px] text-gray-400 tabular-nums font-medium tracking-wide">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm text-gray-700 font-light leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl overflow-hidden aspect-square flex items-center justify-center">
            {image ? (
              <img src={image} alt={section.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-100" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function LifestyleBlock({
  section,
  index,
  image,
}: {
  section: Extract<PageSection, { type: 'lifestyle' }>;
  index: number;
  image?: string;
}) {
  const isEven = index % 2 === 0;
  return (
    <section className={`py-20 md:py-28 ${isEven ? 'bg-[#fafafa]' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className={isEven ? 'lg:order-2' : ''}>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
              {section.title}
            </h2>
            <p className="text-base text-gray-500 leading-[1.8] font-light mb-8">
              {section.body}
            </p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {section.bullets.map((b, idx) => (
                <p key={idx} className="text-sm text-gray-700 font-light py-2 border-b border-gray-100">
                  {b}
                </p>
              ))}
            </div>
          </div>
          <div className={`rounded-xl overflow-hidden min-h-[360px] ${isEven ? 'lg:order-1' : ''}`}>
            {image ? (
              <img
                src={image}
                alt={section.title}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full bg-gray-100" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReliabilityBlock({
  section,
  image,
}: {
  section: Extract<PageSection, { type: 'reliability' }>;
  image?: string;
}) {
  return (
    <section className="py-20 md:py-28 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-14">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
              {section.title}
            </h2>
            <p className="text-base text-gray-500 leading-[1.8] font-light">
              {section.body}
            </p>
          </div>
          {image && (
            <div className="flex justify-center">
              <img
                src={image}
                alt={section.title}
                className="max-h-[320px] object-contain"
              />
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0 border-t border-gray-200">
          {section.bullets.map((b, idx) => (
            <div
              key={idx}
              className="py-6 md:px-5 border-b md:border-b-0 md:border-r border-gray-200 last:border-0"
            >
              <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] font-medium mb-2">
                0{idx + 1}
              </p>
              <p className="text-sm font-medium text-gray-900 leading-snug">
                {b}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCasesBlock({
  section,
  image,
}: {
  section: Extract<PageSection, { type: 'use_cases' }>;
  image?: string;
}) {
  return (
    <section className="py-20 md:py-28 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-14">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
              {section.title}
            </h2>
            <p className="text-base text-gray-500 leading-[1.8] font-light">
              {section.body}
            </p>
          </div>
          {image && (
            <div className="rounded-xl overflow-hidden">
              <img
                src={image}
                alt={section.title}
                className="w-full h-auto object-contain"
              />
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
          {section.cards.map((card, idx) => (
            <div key={idx} className="bg-white py-10 px-6 text-center">
              <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] font-medium mb-3">
                0{idx + 1}
              </p>
              <p className="text-sm font-medium text-gray-900 leading-snug">
                {card}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PerformanceBlock({
  section,
}: {
  section: Extract<PageSection, { type: 'performance' }>;
}) {
  const entries = Object.entries(section.specs);
  const mid = Math.ceil(entries.length / 2);
  const left = entries.slice(0, mid);
  const right = entries.slice(mid);

  return (
    <section className="py-20 md:py-28 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-14">
          {section.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
          <div>
            {left.map(([key, value]) => (
              <div key={key} className="flex justify-between items-baseline py-4 border-b border-gray-100">
                <span className="text-sm text-gray-500 font-light">{key}</span>
                <span className="text-sm font-medium text-gray-900 tabular-nums">{value}</span>
              </div>
            ))}
          </div>
          <div>
            {right.map(([key, value]) => (
              <div key={key} className="flex justify-between items-baseline py-4 border-b border-gray-100">
                <span className="text-sm text-gray-500 font-light">{key}</span>
                <span className="text-sm font-medium text-gray-900 tabular-nums">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SavingsBlock({
  section,
}: {
  section: Extract<PageSection, { type: 'savings' }>;
}) {
  return (
    <section className="py-20 md:py-28 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
          {section.title}
        </h2>
        <p className="text-base text-gray-500 leading-[1.8] font-light max-w-2xl mb-12">
          {section.body}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {section.assumptions.map((a, idx) => (
            <div key={idx}>
              <p className="text-2xl font-semibold text-gray-900 tracking-[-0.02em] tabular-nums mb-1">
                {a.value}
              </p>
              <p className="text-xs text-gray-400 font-light tracking-wide uppercase">
                {a.label}
              </p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-gray-400 font-light mt-10 leading-relaxed max-w-2xl">
          * Illustrative example based on stated assumptions. Actual results vary based on location, usage patterns, energy prices, and system configuration.
        </p>
      </div>
    </section>
  );
}

function CtaBlock({
  section,
}: {
  section: Extract<PageSection, { type: 'cta' }>;
}) {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gray-900 rounded-2xl py-16 md:py-20 px-8 md:px-16 text-center overflow-hidden">
          <img
            src="/详情页第一张图.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-[-0.03em] mb-4">
              {section.title}
            </h2>
            <p className="text-base text-gray-400 font-light max-w-xl mx-auto leading-[1.8] mb-10">
              {section.body}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {section.buttons.map((btn, idx) => (
                <button
                  key={idx}
                  className={`px-8 py-3.5 rounded-lg text-sm font-medium tracking-wide transition-colors ${
                    idx === 0
                      ? 'bg-white text-gray-900 hover:bg-gray-100'
                      : 'border border-white/30 text-white hover:bg-white/10'
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechnicalDeepDive({ product }: { product: Product }) {
  const technicalData = product.technical_data;
  const modelsInfo = product.models_info;
  const datasheetHighlights = product.datasheet_highlights;

  if (!technicalData && !modelsInfo && !datasheetHighlights) return null;
  const cbe2000ProDatasheetHref = '/downloads/cbe-2000-pro.pdf';
  const cbeExpansionDatasheetHref = '/downloads/cbe-expansion-battery.pdf';

  return (
    <section className="py-20 md:py-28 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
          Technical Reference
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-16">
          Full Specifications
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {technicalData && technicalData.length > 0 && (
            <div className="lg:col-span-2">
              <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] font-medium mb-6">
                Technical Data
              </p>
              <div>
                {technicalData.map((row, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-baseline py-3.5 border-b border-gray-100"
                  >
                    <span className="text-sm text-gray-500 font-light">{row.label}</span>
                    <span className="text-sm font-medium text-gray-900 tabular-nums">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-12">
            {modelsInfo && (
              <div>
                <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] font-medium mb-6">
                  Model Series
                </p>
                <p className="text-sm font-medium text-gray-900 mb-3">{modelsInfo.model_series}</p>
                <div className="space-y-2">
                  {modelsInfo.variants.map((v, idx) => (
                    <p key={idx} className="text-sm text-gray-500 font-light py-1.5 border-b border-gray-100 last:border-0">
                      {v}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {datasheetHighlights && datasheetHighlights.length > 0 && (
              <div>
                <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] font-medium mb-6">
                  Datasheet Highlights
                </p>
                <div className="space-y-0">
                  {datasheetHighlights.map((h, idx) => (
                    <div key={idx} className="py-3 border-b border-gray-100 last:border-0">
                      <p className="text-sm font-medium text-gray-900">{h.label}</p>
                      <p className="text-sm text-gray-500 font-light mt-0.5">
                        {h.value}
                        {h.extra && <span className="text-gray-400 ml-2">/ {h.extra}</span>}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] font-medium mb-6">
                Datasheet PDF
              </p>
              <div className="space-y-3">
                <a
                  href={cbe2000ProDatasheetHref}
                  download
                  className="inline-flex items-center justify-center w-full rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
                >
                  Download CBE 2000 Pro datasheet (PDF)
                </a>
                <a
                  href={cbeExpansionDatasheetHref}
                  download
                  className="inline-flex items-center justify-center w-full rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
                >
                  Download CBE Expansion Battery datasheet (PDF)
                </a>
              </div>
            </div>
          </div>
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
    <section className="border-t border-gray-200 bg-white sticky bottom-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h3 className="text-sm font-medium text-gray-900 tracking-[-0.01em]">
              {product.name}
            </h3>
            <div className="hidden sm:flex items-baseline gap-3">
              <span className="text-lg font-semibold text-gray-900 tabular-nums">
                {'\u20AC'}{product.price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
              </span>
              {product.original_price && (
                <span className="text-sm text-gray-400 line-through font-light tabular-nums">
                  {'\u20AC'}{product.original_price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
                </span>
              )}
              {discount && (
                <span className="text-xs text-amber-600 font-medium">-{discount}%</span>
              )}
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
