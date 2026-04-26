import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Minus, Plus } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { kitIdSegment, syntheticKitProduct } from '../../lib/kitCartProduct';
import { FieldSelect, formatEur, pageWrap } from './pdpShared';

const PRODUCT_MAIN = '/Gemini_Generated_Image_mc1m1kmc1m1kmc1m.png';

const kitSizeOptions = ['1 Panel', '2 Panels'] as const;
const wattageOptions = ['400W', '445W'] as const;
const mountingOptions = ['Balcony railing', 'Flat roof', 'Wall mount', 'Garden / ground'] as const;

function getIncludedItems(kitSize: string) {
  const panelCount = kitSize === '1 Panel' ? '1' : '2';
  const inverterCount = kitSize === '1 Panel' ? '1' : '2';
  return [
    `${panelCount} solar panel${panelCount === '2' ? 's' : ''} (full black)`,
    `${inverterCount} x OneHo EQ 1T1 microinverter${inverterCount === '2' ? 's' : ''}`,
    'Lyra 2500 AC battery unit',
    'AC connection cable with Schuko plug',
    'MC4 connectors and connection components',
    'Mounting hardware for selected setup type',
  ];
}

function getSpecs(kitSize: string) {
  const panelCount = kitSize === '1 Panel' ? '1' : '2';
  const inverterCount = kitSize === '1 Panel' ? '1' : '2';
  return [
    { label: 'Solar kit size', value: `${panelCount} panel${panelCount === '2' ? 's' : ''}` },
    { label: 'Panel wattage', value: '400 - 445 Wp per panel' },
    { label: 'Microinverter setup', value: `${inverterCount} x OneHo EQ 1T1` },
    { label: 'Battery', value: 'Lyra 2500 AC' },
    { label: 'Battery capacity', value: '2.56 kWh per unit (5.12 kWh in parallel, per manufacturer)' },
    { label: 'System type', value: 'Plug & play (Schuko)' },
    { label: 'Mounting compatibility', value: 'Balcony / flat roof / wall / garden' },
    { label: 'Panel warranty', value: '25 years' },
    { label: 'Microinverter warranty', value: '25 years' },
    { label: 'Peak efficiency', value: '98%' },
  ];
}

const sellingPoints = [
  'Lyra 2500 AC included — AC-coupled, IP65',
  'OneHo EQ1T1 microinverter(s) matched to panel count',
  '25-year warranties on panels and microinverters',
  'Schuko plug & play where regulations allow',
  'Better self-consumption than solar-only kits',
];

const idealFor = [
  'First-time buyers who want solar plus storage in one cart',
  'Homes with limited space for a compact solar + storage setup',
  'Users who want better self-consumption without a large stack',
  'Customers preferring a lighter solar + storage entry path',
];

const bundles = [
  {
    title: '1 Panel + Lyra 2500 AC',
    useCase: 'The lightest entry into solar + storage for small spaces.',
    items: ['1 solar panel (400W or 445W)', '1 x OneHo EQ 1T1 microinverter', 'Lyra 2500 AC battery', 'AC cable + MC4 connectors', 'Selected mounting hardware'],
    kitSize: '1 Panel' as const,
    badge: null as string | null,
  },
  {
    title: '2 Panels + Lyra 2500 AC',
    useCase: 'More solar output with Lyra storage for stronger self-consumption.',
    items: ['2 solar panels (400W or 445W)', '2 x OneHo EQ 1T1 microinverters', 'Lyra 2500 AC battery', 'AC cable + Y-branch + MC4', 'Selected mounting hardware'],
    kitSize: '2 Panels' as const,
    badge: 'Recommended',
  },
];

const faqs = [
  {
    question: 'What is included in this bundle?',
    answer:
      'Each bundle includes the selected solar panel kit with OneHo microinverter(s), a Lyra 2500 AC battery unit, AC connection cable, MC4 connection components, and mounting hardware based on your selected setup.',
  },
  {
    question: 'What is the Lyra 2500 AC?',
    answer:
      'The Lyra 2500 AC is a compact, AC-coupled home battery with 2560 Wh (2.56 kWh) LFP storage per unit. A second unit can be linked in parallel for 5120 Wh and 2400 W off-grid output, per the manufacturer’s published spec.',
  },
  {
    question: 'Can I start with solar only and add Lyra later?',
    answer:
      'Yes. You can start with a 1 Panel or 2 Panel kit and add a Lyra 2500 AC at any time. This bundle combines both in one purchase for convenience.',
  },
  {
    question: 'Which bundle is best for a small balcony?',
    answer:
      'The 1 Panel + Lyra 2500 AC is the most compact option. For more output, the 2 Panel bundle works if your balcony has space for two panels.',
  },
  {
    question: 'Is the Lyra 2500 AC suitable for outdoor use?',
    answer: 'Yes. The Lyra 2500 AC is IP65 rated and designed for both indoor and outdoor installation.',
  },
];

function unitPriceWithBattery(kitSize: string, wattage: string, mounting: string) {
  const n = kitSize === '1 Panel' ? 1 : 2;
  const per = wattage === '445W' ? 949 : 899;
  const m = mounting !== 'Balcony railing' ? 45 : 0;
  const panels = n * (per + m);
  const lyra = 1999;
  const bundleDiscount = n === 2 ? 250 : 150;
  return panels + lyra - bundleDiscount;
}

export function WithBatteryPage() {
  const [selectedKitSize, setSelectedKitSize] = useState<(typeof kitSizeOptions)[number]>('2 Panels');
  const [selectedWattage, setSelectedWattage] = useState<(typeof wattageOptions)[number]>('445W');
  const [selectedMounting, setSelectedMounting] = useState<(typeof mountingOptions)[number]>('Balcony railing');
  const [quantity, setQuantity] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const includedItems = getIncludedItems(selectedKitSize);
  const specs = getSpecs(selectedKitSize);

  const lineTotal = useMemo(
    () => unitPriceWithBattery(selectedKitSize, selectedWattage, selectedMounting) * quantity,
    [selectedKitSize, selectedWattage, selectedMounting, quantity],
  );

  const handleAddToBasket = () => {
    const unit = unitPriceWithBattery(selectedKitSize, selectedWattage, selectedMounting);
    const id = `kit-plug-lyra-${kitIdSegment(selectedKitSize)}-${kitIdSegment(selectedWattage)}-${kitIdSegment(selectedMounting)}`;
    addToCart(
      syntheticKitProduct({
        id,
        slug: 'plug-play-with-battery-configured',
        name: `Plug & Play + Lyra 2500 AC — ${selectedKitSize}, ${selectedWattage}, ${selectedMounting}`,
        price: unit,
        image_url: PRODUCT_MAIN,
      }),
      heroImgRef.current,
      { quantity, itemHref: '/plug-and-play-solar/with-battery' },
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 antialiased">
      <section className="border-b border-neutral-200/80">
        <div className={`${pageWrap} py-8 md:py-10`}>
          <nav className="mb-6 text-[12px] text-neutral-500" aria-label="Breadcrumb">
            <Link to="/plug-and-play-solar" className="hover:text-neutral-800 hover:underline">
              Plug &amp; Play solar
            </Link>
            <span className="mx-1.5 text-neutral-300">/</span>
            <span className="text-neutral-700">With battery</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0">
            <div className="lg:col-span-5">
              <div ref={heroImgRef} className="overflow-hidden rounded-2xl bg-neutral-50">
                <img
                  src={PRODUCT_MAIN}
                  alt="Plug and play solar kit with Lyra 2500 AC battery"
                  className="aspect-square w-full object-contain object-center sm:aspect-[5/6]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-0">
              <h1 className="text-[26px] font-bold leading-[1.2] tracking-tight text-neutral-950 sm:text-[28px]">
                Plug &amp; Play with Lyra 2500 AC
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white shadow-sm"
                  style={{ backgroundColor: '#e84b8a' }}
                >
                  4,8
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[15px] text-amber-500" aria-hidden>
                    ★★★★★
                  </span>
                  <span className="text-[14px] text-neutral-600">112 Reviews</span>
                </div>
              </div>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.55] text-neutral-700">
                A <strong className="font-semibold text-neutral-950">compact solar + storage</strong> bundle built around{' '}
                <strong className="font-semibold text-neutral-950">Lyra 2500 AC</strong>. Generate by day and keep surplus energy for later.
              </p>

              <ul className="mt-5 max-w-xl space-y-2.5">
                {sellingPoints.map((line) => (
                  <li key={line} className="flex gap-3 text-[15px] leading-snug text-neutral-800">
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#3d8a28]" strokeWidth={2} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3.5">
                <p className="text-[14px] font-bold text-neutral-950">Get the VAT back!</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-700">
                  Business customers may qualify for VAT recovery on eligible purchases. Read how it works with{' '}
                  <a href="#" className="text-blue-600 underline decoration-blue-600 underline-offset-2 hover:text-blue-700">
                    our partner
                  </a>
                  .
                </p>
              </div>

              <div className="mt-7 space-y-5">
                <FieldSelect
                  id="kit-size"
                  label="Solar kit size"
                  required
                  value={selectedKitSize}
                  onChange={(e) => setSelectedKitSize(e.target.value as (typeof kitSizeOptions)[number])}
                >
                  {kitSizeOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </FieldSelect>
                <FieldSelect
                  id="wattage-bat"
                  label="Panel wattage"
                  required
                  value={selectedWattage}
                  onChange={(e) => setSelectedWattage(e.target.value as (typeof wattageOptions)[number])}
                >
                  {wattageOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </FieldSelect>
                <FieldSelect
                  id="mounting-bat"
                  label="Mounting type"
                  required
                  showInfo
                  value={selectedMounting}
                  onChange={(e) => setSelectedMounting(e.target.value as (typeof mountingOptions)[number])}
                >
                  {mountingOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </FieldSelect>
              </div>

              <div className="mt-8 flex flex-col gap-6 border-t border-neutral-200 pt-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-[13px] font-bold text-neutral-950">Quantity</span>
                  <div className="mt-2 inline-flex rounded-md border border-neutral-200 bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-10 w-10 items-center justify-center text-neutral-600 transition hover:bg-neutral-50"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="flex min-w-[2.75rem] items-center justify-center border-x border-neutral-200 text-[15px] font-medium tabular-nums text-neutral-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="flex h-10 w-10 items-center justify-center text-neutral-600 transition hover:bg-neutral-50"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="sm:text-right">
                  <p className="text-[12px] text-neutral-500">Total (incl. 21% VAT)</p>
                  <p className="text-[22px] font-bold tabular-nums tracking-tight text-neutral-950">{formatEur(lineTotal)}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToBasket}
                className="mt-5 w-full rounded-md bg-[#3d8a28] py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#347523]"
              >
                Add to basket
              </button>
              <p className="mt-2 text-center text-[12px] text-neutral-500">Price indicative until checkout.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200/80">
        <div className={`${pageWrap} py-10`}>
          <h2 className="text-[16px] font-bold text-neutral-950">What&apos;s included</h2>
          <ul className="mt-4 divide-y divide-neutral-200 border border-neutral-200">
            {includedItems.map((item) => (
              <li key={item} className="flex items-start gap-3 bg-white px-4 py-3 text-[15px] text-neutral-800">
                <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#3d8a28]" strokeWidth={2} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-neutral-200/80">
        <div className={`${pageWrap} py-10`}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-[16px] font-bold text-neutral-950">Typical setup specs</h2>
              <dl className="mt-4 divide-y divide-neutral-200 border border-neutral-200 bg-white">
                {specs.map((s) => (
                  <div key={s.label} className="flex items-center justify-between gap-4 px-4 py-3 text-[14px]">
                    <dt className="text-neutral-600">{s.label}</dt>
                    <dd className="font-medium text-neutral-950">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-neutral-950">Ideal for</h2>
              <ul className="mt-4 space-y-2 text-[15px] text-neutral-800">
                {idealFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#3d8a28]" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200/80 bg-neutral-50">
        <div className={`${pageWrap} py-10`}>
          <h2 className="text-[16px] font-bold text-neutral-950">Popular bundles</h2>
          <p className="mt-1 text-[14px] text-neutral-600">Select a bundle to load kit size above.</p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {bundles.map((bundle) => {
              const isActive = selectedKitSize === bundle.kitSize;
              return (
                <button
                  key={bundle.title}
                  type="button"
                  onClick={() => {
                    setSelectedKitSize(bundle.kitSize);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative rounded-md border bg-white px-4 py-4 text-left text-[14px] transition hover:border-neutral-400 ${
                    isActive ? 'border-neutral-900' : 'border-neutral-200'
                  }`}
                >
                  {bundle.badge && (
                    <span className="absolute -top-2 left-3 rounded-sm bg-neutral-900 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      {bundle.badge}
                    </span>
                  )}
                  <p className="font-semibold text-neutral-950">{bundle.title}</p>
                  <p className="mt-1 text-[13px] leading-snug text-neutral-600">{bundle.useCase}</p>
                  <ul className="mt-3 space-y-1.5 border-t border-neutral-100 pt-3">
                    {bundle.items.map((item) => (
                      <li key={item} className="flex gap-2 text-[12px] text-neutral-700">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3d8a28]" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className={`mt-3 inline-block text-[12px] font-semibold ${isActive ? 'text-[#3d8a28]' : 'text-neutral-500'}`}>
                    {isActive ? 'Selected' : 'Select bundle'} →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200/80">
        <div className={`${pageWrap} py-10`}>
          <div className="max-w-xl">
            <h2 className="text-[16px] font-bold text-neutral-950">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-neutral-200 border-t border-neutral-200">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-[15px] font-medium text-neutral-950">{faq.question}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`overflow-hidden text-[14px] leading-relaxed text-neutral-600 ${isOpen ? 'max-h-56 pb-3' : 'max-h-0'}`}>
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200/80">
        <div className={`${pageWrap} py-10`}>
          <h2 className="text-[14px] font-bold text-neutral-950">Explore more</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Link
              to="/plug-and-play-solar/1-panel-kits"
              className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-[14px] transition hover:border-neutral-300"
            >
              <p className="font-semibold text-neutral-950">1 Panel kits</p>
              <p className="mt-0.5 text-neutral-600">Solar-only starter.</p>
              <span className="mt-2 inline-flex items-center font-semibold text-[#3d8a28]">
                View <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              to="/plug-and-play-solar/2-panel-kits"
              className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-[14px] transition hover:border-neutral-300"
            >
              <p className="font-semibold text-neutral-950">2 Panel kits</p>
              <p className="mt-0.5 text-neutral-600">More solar output.</p>
              <span className="mt-2 inline-flex items-center font-semibold text-[#3d8a28]">
                View <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              to="/shop?category=battery-storage"
              className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-[14px] transition hover:border-neutral-300"
            >
              <p className="font-semibold text-neutral-950">Battery storage</p>
              <p className="mt-0.5 text-neutral-600">Lyra &amp; CBE.</p>
              <span className="mt-2 inline-flex items-center font-semibold text-[#3d8a28]">
                Compare <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
