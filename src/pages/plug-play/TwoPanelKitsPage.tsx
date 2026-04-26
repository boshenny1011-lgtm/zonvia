import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Minus, Plus } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { kitIdSegment, syntheticKitProduct } from '../../lib/kitCartProduct';
import { SolarSavingsCalculator } from '../../components/calculators/SolarSavingsCalculator';
import { plugplay2PanelConfig } from '../../data/calculators/plugplay-2panel';
import { FieldSelect, formatEur, pageWrap } from './pdpShared';

const PRODUCT_MAIN = '/Gemini_Generated_Image_o1jar6o1jar6o1ja.png';

const wattageOptions = ['380W', '400W', '445W'] as const;
const mountingOptions = ['Balcony railing', 'Flat roof', 'Wall mount', 'Garden / ground'] as const;

const sellingPoints = [
  '2 x OneHo EQ 1T1 microinverters included',
  '25-year warranties on panels and microinverters',
  'Schuko plug & play where regulations allow',
  'Y-branch and MC4 cabling for dual-panel setup',
  'Up to 98% peak microinverter efficiency',
];

const included = [
  '2 solar panels (full black)',
  '2 x OneHo EQ 1T1 microinverters',
  'AC connection cables with Schuko plug',
  'MC4 connectors and Y-branch cables',
  'Mounting hardware for selected setup type',
];

const specs = [
  { label: 'Panel count', value: '2' },
  { label: 'Wattage range', value: '760 - 890 Wp (total)' },
  { label: 'Microinverters', value: '2 x OneHo EQ 1T1' },
  { label: 'System type', value: 'Plug & play (Schuko)' },
  { label: 'Mounting compatibility', value: 'Balcony / flat roof / wall / garden' },
  { label: 'Battery-ready', value: 'Yes — compatible upgrade path' },
  { label: 'Panel warranty', value: '25 years' },
  { label: 'Microinverter warranty', value: '25 years' },
  { label: 'Microinverter peak efficiency', value: '98%' },
];

const idealFor = [
  'Households that want more output than a 1-panel starter',
  'Balconies with enough space for two modules',
  'Gardens or flat-roof starter setups',
  'Users considering battery storage later',
];

const faqs = [
  {
    question: 'What is included in the kit?',
    answer:
      'This kit includes two solar panels, two OneHo EQ1T1 microinverters, AC connection cable, MC4 connection components, and mounting hardware based on your selected setup.',
  },
  {
    question: 'Who is this 2-panel kit best for?',
    answer:
      'This setup is ideal for households that want more output than a 1-panel starter kit while keeping installation simple and compact.',
  },
  {
    question: 'Which mounting type should I choose?',
    answer:
      'Choose the mounting type based on where you plan to place the panels: balcony railing, flat roof, wall mount, or garden / ground setup.',
  },
  {
    question: 'Can I add battery storage later?',
    answer:
      'Yes. If you want a solar-and-storage combination, you can also explore our Plug & Play with Battery options or our Battery Storage range.',
  },
];

const configurations = [
  { label: '2x 400W Balcony', wattage: '400W', mounting: 'Balcony railing', highlight: false },
  { label: '2x 445W Balcony', wattage: '445W', mounting: 'Balcony railing', highlight: true },
  { label: '2x 445W Flat Roof', wattage: '445W', mounting: 'Flat roof', highlight: false },
  { label: '2x 380W Wall Mount', wattage: '380W', mounting: 'Wall mount', highlight: false },
  { label: '2x 445W Garden', wattage: '445W', mounting: 'Garden / ground', highlight: false },
];

function unitPrice2Panel(wattage: string, mounting: string) {
  let base = 1749;
  if (wattage === '445W') base = 1849;
  if (wattage === '380W') base = 1649;
  if (mounting !== 'Balcony railing') base += 80;
  return base;
}

export function TwoPanelKitsPage() {
  const [selectedWattage, setSelectedWattage] = useState<(typeof wattageOptions)[number]>('445W');
  const [selectedMounting, setSelectedMounting] = useState<(typeof mountingOptions)[number]>('Balcony railing');
  const [quantity, setQuantity] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const lineTotal = useMemo(
    () => unitPrice2Panel(selectedWattage, selectedMounting) * quantity,
    [selectedWattage, selectedMounting, quantity],
  );

  const handleAddToBasket = () => {
    const unit = unitPrice2Panel(selectedWattage, selectedMounting);
    const id = `kit-plug-2p-${kitIdSegment(selectedWattage)}-${kitIdSegment(selectedMounting)}`;
    addToCart(
      syntheticKitProduct({
        id,
        slug: 'plug-play-2-panel-configured',
        name: `2 Panel Plug & Play — ${selectedWattage}, ${selectedMounting}`,
        price: unit,
        image_url: PRODUCT_MAIN,
      }),
      heroImgRef.current,
      { quantity, itemHref: '/plug-and-play-solar/2-panel-kits' },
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
            <span className="text-neutral-700">2 Panel kits</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0">
            <div className="lg:col-span-5">
              <div ref={heroImgRef} className="overflow-hidden rounded-2xl bg-neutral-50">
                <img
                  src={PRODUCT_MAIN}
                  alt="2 panel plug and play solar kit"
                  className="aspect-square w-full object-contain object-center sm:aspect-[5/6]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-0">
              <h1 className="text-[26px] font-bold leading-[1.2] tracking-tight text-neutral-950 sm:text-[28px]">
                2 Panel Plug &amp; Play Kit
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white shadow-sm"
                  style={{ backgroundColor: '#e84b8a' }}
                >
                  4,9
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[15px] text-amber-500" aria-hidden>
                    ★★★★★
                  </span>
                  <span className="text-[14px] text-neutral-600">94 Reviews</span>
                </div>
              </div>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.55] text-neutral-700">
                A <strong className="font-semibold text-neutral-950">stronger plug &amp; play</strong> option for households that want{' '}
                <strong className="font-semibold text-neutral-950">more daily yield</strong> while staying compact and easy to configure.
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
                  id="wattage-2p"
                  label="Panel wattage (per panel)"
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
                  id="mounting-2p"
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
            {included.map((item) => (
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

      <section className="border-t border-neutral-200/80">
        <SolarSavingsCalculator config={plugplay2PanelConfig} />
      </section>

      <section className="border-t border-neutral-200/80 bg-neutral-50">
        <div className={`${pageWrap} py-10`}>
          <h2 className="text-[16px] font-bold text-neutral-950">Popular configurations</h2>
          <p className="mt-1 text-[14px] text-neutral-600">Applies wattage and mounting above.</p>
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {configurations.map((config) => (
              <button
                key={config.label}
                type="button"
                onClick={() => {
                  setSelectedWattage(config.wattage as (typeof wattageOptions)[number]);
                  setSelectedMounting(config.mounting as (typeof mountingOptions)[number]);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative rounded-md border bg-white px-3 py-3 text-left text-[14px] transition hover:border-neutral-400 ${
                  selectedWattage === config.wattage && selectedMounting === config.mounting
                    ? 'border-neutral-900'
                    : 'border-neutral-200'
                }`}
              >
                {config.highlight && (
                  <span className="absolute -top-2 left-2 rounded-sm bg-neutral-900 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                    Popular
                  </span>
                )}
                <p className="font-semibold text-neutral-950">{config.label}</p>
                <p className="mt-0.5 text-[12px] text-neutral-500">
                  {config.wattage} · {config.mounting}
                </p>
              </button>
            ))}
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
                    <div className={`overflow-hidden text-[14px] leading-relaxed text-neutral-600 ${isOpen ? 'max-h-48 pb-3' : 'max-h-0'}`}>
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
              <p className="mt-0.5 text-neutral-600">Compact starter.</p>
              <span className="mt-2 inline-flex items-center font-semibold text-[#3d8a28]">
                View <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              to="/plug-and-play-solar/with-battery"
              className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-[14px] transition hover:border-neutral-300"
            >
              <p className="font-semibold text-neutral-950">With battery</p>
              <p className="mt-0.5 text-neutral-600">Solar + Lyra.</p>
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
