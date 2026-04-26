import { Link } from 'react-router-dom';
import { ArrowRight, Battery, Check, ChevronDown, Cpu, Minus, Plus } from 'lucide-react';
import { useRef, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { kitIdSegment, syntheticKitProduct } from '../../lib/kitCartProduct';
import { solarHomeSetUnitPrice } from '../../lib/solarHomeSetUnitPrice';
import { SystemSetupSelector, getBatteryPresetsForPanelCount } from '../../components/solar-sets/SystemSetupSelector';
import type { SystemSetup } from '../../components/solar-sets/SystemSetupSelector';
import { FieldSelect, pageWrap } from '../plug-play/pdpShared';

const panelWattageOptions = ['400W', '445W'] as const;
const panelCountOptions = [8, 10, 12];
const mountingOptions = ['Pitched roof', 'Flat roof'] as const;

const PRODUCT_IMAGE = '/rooftop.jpg';

function getSystemOutput(wattage: string, count: number) {
  const wp = parseInt(wattage);
  return wp * count;
}

function getIncluded(setup: SystemSetup, batteryCount: number) {
  const base = [
    'Full-black solar panels (selected count)',
    'Matching OneHo microinverters (1 per panel)',
    'AC trunk cable and branch connectors',
    'Roof mounting system for selected type',
    'Full installation and connection kit',
  ];
  if (setup === 'solar-battery') {
    base.push(`${batteryCount} x CBE 2000 Pro battery`);
  }
  return base;
}

function getSpecs(wattage: string, count: number, setup: SystemSetup, batteryCount: number) {
  const total = getSystemOutput(wattage, count);
  const kwp = (total / 1000).toFixed(2);
  const specs = [
    { label: 'Panel count', value: `${count}` },
    { label: 'Wattage per panel', value: `${wattage.replace('W', '')} Wp` },
    { label: 'Total system output', value: `${total} Wp (${kwp} kWp)` },
    { label: 'Microinverter architecture', value: `${count} x OneHo (panel-level MPPT)` },
    { label: 'Mounting compatibility', value: 'Pitched roof / flat roof' },
  ];
  if (setup === 'solar-battery') {
    specs.push({ label: 'Battery storage', value: `${batteryCount} x CBE 2000 Pro (${(batteryCount * 2.24).toFixed(2)} kWh)` });
  }
  specs.push(
    { label: 'Panel warranty', value: '25 years' },
    { label: 'Microinverter warranty', value: '25 years' },
    { label: 'Peak efficiency', value: '98%' },
  );
  return specs;
}

const idealFor = [
  'Households with higher energy consumption and larger roof space',
  'Families who want to cover most of their annual electricity use',
  'Homeowners investing in a complete solar + battery system for maximum independence',
  'Those who want a serious, high-output residential energy system',
];

const faqs = [
  {
    question: 'How much roof space do I need for 8-12 panels?',
    answer:
      'Each panel is approximately 1.7m x 1.1m. For 8 panels you need roughly 15m2 of usable roof space, and for 12 panels roughly 22m2. Flat roof installations require additional spacing for tilt angle.',
  },
  {
    question: 'How much can an 8-12 panel set generate?',
    answer:
      'In the Netherlands, an 8-12 panel set with 445W panels can generate roughly 3,500 to 5,300 kWh per year, depending on orientation, tilt, and shading conditions.',
  },
  {
    question: 'Why add battery storage to a larger set?',
    answer:
      'With 8-12 panels you will generate more than you consume during daylight hours. A CBE 2000 Pro battery stores that surplus for evening use, significantly increasing your self-consumption rate and reducing grid dependence.',
  },
  {
    question: 'Can I start solar-only and add battery later?',
    answer: 'Yes. The system is designed for both paths. You can start solar-only and add a CBE 2000 Pro battery at any time to complete the system.',
  },
  {
    question: 'Is professional installation required?',
    answer:
      'Yes. For 8-12 panel roof installations, professional installation is strongly recommended. You may also need to notify your grid operator about the system.',
  },
];

function getDefaultPresetId(panelCount: number) {
  const presets = getBatteryPresetsForPanelCount(panelCount);
  return (presets.find((p) => p.recommended) || presets[0]).id;
}

function getActiveBatteryCount(panelCount: number, presetId: string) {
  const presets = getBatteryPresetsForPanelCount(panelCount);
  const active = presets.find((p) => p.id === presetId) || presets.find((p) => p.recommended) || presets[0];
  return active.batteries;
}

export function EightTwelvePanelPage() {
  const [selectedWattage, setSelectedWattage] = useState<(typeof panelWattageOptions)[number]>('445W');
  const [selectedPanelCount, setSelectedPanelCount] = useState(10);
  const [selectedMounting, setSelectedMounting] = useState<(typeof mountingOptions)[number]>('Pitched roof');
  const [quantity, setQuantity] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [systemSetup, setSystemSetup] = useState<SystemSetup>('solar-only');
  const [selectedPresetId, setSelectedPresetId] = useState(() => getDefaultPresetId(10));
  const heroImgRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const batteryCount = getActiveBatteryCount(selectedPanelCount, selectedPresetId);
  const specs = getSpecs(selectedWattage, selectedPanelCount, systemSetup, batteryCount);
  const included = getIncluded(systemSetup, batteryCount);

  const kitUnitPrice = solarHomeSetUnitPrice({
    tier: '812',
    panelCount: selectedPanelCount,
    wattage: selectedWattage,
    mounting: selectedMounting,
    setup: systemSetup,
    batteryCount,
  });

  function handlePanelCountChange(count: number) {
    setSelectedPanelCount(count);
    setSelectedPresetId(getDefaultPresetId(count));
  }

  function handleAddToCart() {
    const setupLabel = systemSetup === 'solar-battery' ? 'Solar + battery' : 'Solar only';
    const storageKey =
      systemSetup === 'solar-battery' ? `${selectedPresetId}-b${batteryCount}` : 'solar-only';
    const id = `kit-812-${selectedPanelCount}p-${kitIdSegment(selectedWattage)}-${kitIdSegment(selectedMounting)}-${kitIdSegment(setupLabel)}-${kitIdSegment(storageKey)}`;
    addToCart(
      syntheticKitProduct({
        id,
        slug: 'solar-sets-812-configured',
        name: `8–12 Panel set (${selectedPanelCount} panels) — ${selectedWattage}, ${selectedMounting}, ${setupLabel}`,
        price: kitUnitPrice,
        image_url: PRODUCT_IMAGE,
      }),
      heroImgRef.current,
      { quantity, itemHref: '/solar-sets/8-12-panel-sets' },
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 antialiased">
      <section className="border-b border-neutral-200/80">
        <div className={`${pageWrap} py-8 md:py-10`}>
          <nav className="mb-6 text-[12px] text-neutral-500" aria-label="Breadcrumb">
            <Link to="/solar-sets" className="hover:text-neutral-800 hover:underline">
              Home Solar Sets
            </Link>
            <span className="mx-1.5 text-neutral-300">/</span>
            <span className="text-neutral-700">8-12 Panel Sets</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0">
            <div className="lg:col-span-5">
              <div ref={heroImgRef} className="overflow-hidden rounded-2xl bg-neutral-50">
                <img
                  src={PRODUCT_IMAGE}
                  alt="8-12 Panel Solar Set - larger residential rooftop installation"
                  className="aspect-square w-full object-cover object-center sm:aspect-[5/6]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-0">
              <h1 className="text-[26px] font-bold leading-[1.2] tracking-tight text-neutral-950 sm:text-[28px]">8-12 Panel Sets</h1>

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
                  <span className="text-[14px] text-neutral-600">127 Reviews</span>
                </div>
              </div>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.55] text-neutral-700">
                A larger high-output residential energy system. Available as solar-only or as a complete solar + battery bundle for maximum self-consumption and energy independence.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium uppercase tracking-wide text-neutral-500">
                <span>25-yr panel warranty</span>
                <span className="text-neutral-300">&middot;</span>
                <span>25-yr inverter warranty</span>
                <span className="text-neutral-300">&middot;</span>
                <span>Battery bundle available</span>
              </div>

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
                <SystemSetupSelector
                  setup={systemSetup}
                  onSetupChange={setSystemSetup}
                  panelCount={selectedPanelCount}
                  selectedPresetId={selectedPresetId}
                  onPresetChange={setSelectedPresetId}
                />

                <FieldSelect
                  id="eight-wattage"
                  label="Panel wattage"
                  required
                  value={selectedWattage}
                  onChange={(e) => setSelectedWattage(e.target.value as (typeof panelWattageOptions)[number])}
                >
                  {panelWattageOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </FieldSelect>

                <FieldSelect
                  id="eight-panel-count"
                  label="Panel count"
                  required
                  value={String(selectedPanelCount)}
                  onChange={(e) => handlePanelCountChange(Number(e.target.value))}
                >
                  {panelCountOptions.map((count) => (
                    <option key={count} value={count}>
                      {count} panels ({(getSystemOutput(selectedWattage, count) / 1000).toFixed(1)} kWp)
                    </option>
                  ))}
                </FieldSelect>

                <FieldSelect
                  id="eight-roof"
                  label="Roof type"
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
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="mt-5 w-full rounded-md bg-[#3d8a28] py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#347523]"
              >
                Add to cart
              </button>

              <div className="mt-6 border-t border-neutral-200 pt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <Cpu className="mt-0.5 h-[18px] w-[18px] shrink-0 text-neutral-600" />
                  <span className="text-[15px] text-neutral-700">{selectedPanelCount} x OneHo microinverters included</span>
                </div>
                {systemSetup === 'solar-battery' ? (
                  <div className="flex items-start gap-3">
                    <Battery className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#3d8a28]" />
                    <span className="text-[15px] text-neutral-700">
                      {batteryCount} x CBE 2000 Pro ({(batteryCount * 2.24).toFixed(2)} kWh) included in bundle
                    </span>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <Battery className="mt-0.5 h-[18px] w-[18px] shrink-0 text-neutral-600" />
                    <span className="text-[15px] text-neutral-700">Battery bundle available - switch to Solar + Battery above</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200/80">
        <div className={`${pageWrap} py-10`}>
          <h2 className="text-[16px] font-bold text-neutral-950">
            What&apos;s included
            {systemSetup === 'solar-battery' && (
              <span className="ml-2 text-[14px] font-semibold text-[#3d8a28]">- Solar + Battery Bundle</span>
            )}
          </h2>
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
                    <dd className={`font-medium ${s.label === 'Battery storage' ? 'text-[#3d8a28]' : 'text-neutral-950'}`}>{s.value}</dd>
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
              to="/solar-sets/4-6-panel-sets"
              className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-[14px] transition hover:border-neutral-300"
            >
              <p className="font-semibold text-neutral-950">4-6 Panel Sets</p>
              <p className="mt-0.5 text-neutral-600">Need fewer panels? A mid-size set may be a better fit.</p>
              <span className="mt-2 inline-flex items-center font-semibold text-[#3d8a28]">
                View sets <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              to="/solar-sets/setup-finder"
              className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-[14px] transition hover:border-neutral-300"
            >
              <p className="font-semibold text-neutral-950">Setup Finder</p>
              <p className="mt-0.5 text-neutral-600">Not sure which size? Let us recommend the best fit.</p>
              <span className="mt-2 inline-flex items-center font-semibold text-[#3d8a28]">
                Get recommendation <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              to="/shop?category=battery-storage"
              className="rounded-md border border-neutral-200 bg-white px-4 py-3 text-[14px] transition hover:border-neutral-300"
            >
              <p className="font-semibold text-neutral-950">Battery Storage</p>
              <p className="mt-0.5 text-neutral-600">Looking for standalone battery or retrofit storage options.</p>
              <span className="mt-2 inline-flex items-center font-semibold text-[#3d8a28]">
                Compare batteries <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
