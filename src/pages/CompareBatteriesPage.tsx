import { Link } from 'react-router-dom';
import { useEffect } from 'react';

const LYRA = {
  name: 'CONOW Lyra 2500 AC',
  slug: 'lyra-2500-ac',
  tagline: 'Compact AC-Coupled Battery',
  price: 649,
  image: '/lyra_dpp1.jpg',
};

const CBE = {
  name: 'CBE 2000 Pro',
  slug: 'cbe-2000-pro',
  tagline: 'Scalable Smart Home Storage',
  price: 699,
  image: '/CBE(1).png',
};

const COMPARISON_ROWS: { label: string; lyra: string; cbe: string }[] = [
  { label: 'Best for', lyra: 'Quick upgrade to existing solar', cbe: 'Complete home energy management' },
  { label: 'System type', lyra: 'AC-coupled battery', cbe: 'DC-coupled hybrid storage' },
  { label: 'Installation style', lyra: 'Plug-in to existing inverter', cbe: 'Integrated with inverter + panels' },
  { label: 'Expandability', lyra: 'Single unit, fixed capacity', cbe: 'Stackable modules, grow over time' },
  { label: 'Ideal home type', lyra: 'Apartments, small homes', cbe: 'Family homes, larger properties' },
  { label: 'Existing solar compatibility', lyra: 'Works with any existing inverter', cbe: 'Best paired with new installation' },
  { label: 'Smart control', lyra: 'App monitoring included', cbe: 'Advanced scheduling & load management' },
  { label: 'Bundle fit', lyra: 'Plug & Play kits, Starter sets', cbe: 'Home Solar Sets (4-12 panels)' },
  { label: 'Self-consumption boost', lyra: 'Moderate improvement', cbe: 'Significant improvement' },
  { label: 'Entry price', lyra: 'From \u20AC649', cbe: 'From \u20AC699' },
];

const LYRA_REASONS = [
  'You already have solar panels and an inverter installed',
  'You want a simple, affordable first step into battery storage',
  'Your home has limited space for equipment',
  'You prefer minimal installation effort',
  'You are on a Plug & Play or Starter kit setup',
];

const CBE_REASONS = [
  'You are planning a new or larger solar installation',
  'You want to maximize self-consumption and minimize grid reliance',
  'You need expandable storage that grows with your energy needs',
  'You want advanced energy scheduling and smart load control',
  'You are setting up a 4-12 panel Home Solar Set',
];

export function CompareBatteriesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <RecommendationCards />
      <ComparisonTable />
      <WhichOneFits />
      <FullWidthImage />
      <CrossLinks />
    </div>
  );
}

function HeroSection() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/u9239834886_A_realistic_premium_home_battery_storage_lifestyl_e4032aa5-c487-42c6-b296-b6919716e619_0.png"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 md:pt-28 md:pb-24">
          <div className="max-w-3xl">
            <p className="text-[11px] tracking-[0.3em] uppercase text-white/40 font-medium mb-6">
              Battery Storage
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-white tracking-[-0.04em] leading-[1.1] mb-6">
              Compare battery options for your solar home
            </h1>
            <p className="text-lg md:text-xl text-white/50 font-light leading-relaxed max-w-2xl mb-12">
              Choose between compact AC battery storage and a more scalable smart home storage system.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to={`/product/${LYRA.slug}`}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-sm font-medium tracking-wide rounded-lg hover:bg-gray-100 transition-colors"
              >
                Shop Lyra 2500 AC
              </Link>
              <Link
                to={`/product/${CBE.slug}`}
                className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white text-sm font-medium tracking-wide rounded-lg hover:bg-white/5 transition-colors"
              >
                Shop CBE 2000 Pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="aspect-[4/3] bg-white/[0.04] rounded-xl overflow-hidden border border-white/[0.06]">
              <img
                src={LYRA.image}
                alt={LYRA.name}
                className="w-full h-full object-contain p-10"
              />
            </div>
            <div className="aspect-[4/3] bg-white/[0.04] rounded-xl overflow-hidden border border-white/[0.06]">
              <img
                src={CBE.image}
                alt={CBE.name}
                className="w-full h-full object-contain p-10"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-4">
            <div className="text-center">
              <p className="text-white font-medium text-lg tracking-[-0.01em]">{LYRA.name}</p>
              <p className="text-white/40 text-sm font-light mt-1">{LYRA.tagline}</p>
            </div>
            <div className="text-center">
              <p className="text-white font-medium text-lg tracking-[-0.01em]">{CBE.name}</p>
              <p className="text-white/40 text-sm font-light mt-1">{CBE.tagline}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function RecommendationCards() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
          At a Glance
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-20">
          Two paths to battery storage
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-gray-200 rounded-xl overflow-hidden">
          <div className="p-10 md:p-14 lg:border-r border-b lg:border-b-0 border-gray-200">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-medium mb-8">
              The simpler path
            </p>
            <h3 className="text-2xl font-semibold text-gray-900 tracking-[-0.02em] mb-3">
              {LYRA.name}
            </h3>
            <p className="text-base text-gray-500 font-light leading-[1.8] mb-10">
              A compact, AC-coupled battery that slots into any existing solar setup.
              Ideal if you want to start storing energy without overhauling your system.
            </p>

            <div className="space-y-0 mb-10">
              {[
                ['Compact form factor', 'Fits in tight spaces, mounts easily on walls'],
                ['Simpler upgrade route', 'Works with your existing inverter and panels'],
                ['Ideal for smaller systems', 'Perfect match for 1-4 panel setups'],
                ['Easier entry into storage', 'Lower upfront cost, immediate benefit'],
              ].map(([title, desc], idx) => (
                <div key={idx} className="py-5 border-b border-gray-100 last:border-0">
                  <p className="text-sm font-medium text-gray-900 mb-1">{title}</p>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <Link
              to={`/product/${LYRA.slug}`}
              className="inline-flex items-center text-sm font-medium text-gray-900 tracking-wide hover:text-gray-600 transition-colors group"
            >
              <span>View Lyra 2500 AC</span>
              <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>

          <div className="p-10 md:p-14">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-medium mb-8">
              The scalable path
            </p>
            <h3 className="text-2xl font-semibold text-gray-900 tracking-[-0.02em] mb-3">
              {CBE.name}
            </h3>
            <p className="text-base text-gray-500 font-light leading-[1.8] mb-10">
              A modular, expandable home storage system designed for deeper energy independence.
              Best suited for new installations or growing your solar capacity.
            </p>

            <div className="space-y-0 mb-10">
              {[
                ['Scalable architecture', 'Stack modules to match your growing energy needs'],
                ['Stronger self-consumption', 'Store more, rely less on the grid'],
                ['Expandable home battery', 'Start small, add capacity when ready'],
                ['Complete energy setups', 'Pairs with larger 4-12 panel systems'],
              ].map(([title, desc], idx) => (
                <div key={idx} className="py-5 border-b border-gray-100 last:border-0">
                  <p className="text-sm font-medium text-gray-900 mb-1">{title}</p>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <Link
              to={`/product/${CBE.slug}`}
              className="inline-flex items-center text-sm font-medium text-gray-900 tracking-wide hover:text-gray-600 transition-colors group"
            >
              <span>View CBE 2000 Pro</span>
              <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ComparisonTable() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
          Side by Side
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-16">
          How they compare
        </h2>

        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="hidden md:grid grid-cols-3 bg-[#fafafa] border-b border-gray-200">
            <div className="py-5 px-8">
              <p className="text-[11px] tracking-[0.15em] uppercase text-gray-400 font-medium">
                Category
              </p>
            </div>
            <div className="py-5 px-8 border-l border-gray-200">
              <p className="text-sm font-medium text-gray-900">{LYRA.name}</p>
            </div>
            <div className="py-5 px-8 border-l border-gray-200">
              <p className="text-sm font-medium text-gray-900">{CBE.name}</p>
            </div>
          </div>

          {COMPARISON_ROWS.map((row, idx) => (
            <div key={idx}>
              <div className="hidden md:grid grid-cols-3 border-b border-gray-100 last:border-0">
                <div className="py-5 px-8">
                  <p className="text-sm text-gray-500 font-light">{row.label}</p>
                </div>
                <div className="py-5 px-8 border-l border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{row.lyra}</p>
                </div>
                <div className="py-5 px-8 border-l border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{row.cbe}</p>
                </div>
              </div>

              <div className="md:hidden border-b border-gray-100 last:border-0 px-6 py-5">
                <p className="text-[11px] tracking-[0.15em] uppercase text-gray-400 font-medium mb-4">
                  {row.label}
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-gray-300 font-medium mb-1.5">
                      Lyra
                    </p>
                    <p className="text-sm font-medium text-gray-900 leading-snug">{row.lyra}</p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-gray-300 font-medium mb-1.5">
                      CBE
                    </p>
                    <p className="text-sm font-medium text-gray-900 leading-snug">{row.cbe}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhichOneFits() {
  return (
    <section className="bg-[#0a0a0a] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.25em] uppercase text-white/40 font-medium mb-3">
          Decision Guide
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-[-0.03em] mb-20">
          Which one fits you?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <div className="mb-10">
              <p className="text-[11px] tracking-[0.2em] uppercase text-white/30 font-medium mb-6">
                Choose Lyra if&hellip;
              </p>
              <div className="space-y-0">
                {LYRA_REASONS.map((reason, idx) => (
                  <div
                    key={idx}
                    className="flex items-baseline gap-5 py-5 border-b border-white/[0.06] last:border-0"
                  >
                    <span className="text-[11px] text-white/20 tabular-nums font-medium tracking-wide flex-shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm text-white/70 font-light leading-relaxed">{reason}</p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to={`/product/${LYRA.slug}`}
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-sm font-medium tracking-wide rounded-lg hover:bg-gray-100 transition-colors"
            >
              Shop Lyra 2500 AC
            </Link>
          </div>

          <div>
            <div className="mb-10">
              <p className="text-[11px] tracking-[0.2em] uppercase text-white/30 font-medium mb-6">
                Choose CBE if&hellip;
              </p>
              <div className="space-y-0">
                {CBE_REASONS.map((reason, idx) => (
                  <div
                    key={idx}
                    className="flex items-baseline gap-5 py-5 border-b border-white/[0.06] last:border-0"
                  >
                    <span className="text-[11px] text-white/20 tabular-nums font-medium tracking-wide flex-shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm text-white/70 font-light leading-relaxed">{reason}</p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to={`/product/${CBE.slug}`}
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-sm font-medium tracking-wide rounded-lg hover:bg-gray-100 transition-colors"
            >
              Shop CBE 2000 Pro
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FullWidthImage() {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="aspect-[21/9] bg-gray-900 rounded-xl overflow-hidden">
          <img
            src="/u9239834886_A_premium_cinematic_smart_home_battery_storage_sc_710ead9c-4ffa-47a8-a04c-9701c8e6b341_0.png"
            alt="Smart home battery storage at night"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function CrossLinks() {
  const links = [
    {
      label: 'Battery Upgrade for Existing Solar',
      desc: 'Already have panels? Add storage to your current setup with minimal effort.',
      href: '/battery-storage/upgrade',
    },
    {
      label: 'Battery Setup Finder',
      desc: 'Not sure which battery is right? Answer a few questions and get a tailored recommendation.',
      href: '/battery-storage/setup-finder',
    },
    {
      label: 'Home Solar Sets',
      desc: 'Explore complete 4-12 panel solar systems designed to pair with battery storage.',
      href: '/solar-sets',
    },
  ];

  return (
    <section className="border-t border-gray-200 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
          Continue Exploring
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-16">
          Related pages
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-gray-200">
          {links.map((link, idx) => (
            <Link
              key={idx}
              to={link.href}
              className="group py-10 md:px-8 border-b md:border-b-0 md:border-r border-gray-200 last:border-0 hover:bg-[#fafafa] transition-colors"
            >
              <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] font-medium mb-4">
                {String(idx + 1).padStart(2, '0')}
              </p>
              <h3 className="text-lg font-medium text-gray-900 tracking-[-0.01em] mb-3 group-hover:text-gray-600 transition-colors">
                {link.label}
              </h3>
              <p className="text-sm text-gray-500 leading-[1.8] font-light">
                {link.desc}
              </p>
              <span className="inline-block mt-6 text-sm font-medium text-gray-900 group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
