import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, MousePointer2, ScanEye } from 'lucide-react';
import { useI18n } from '../lib/i18n';

export function BatteryUpgradePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <BatteryUpgradeAiSection />
      <UpgradeRoutes />
      <WhoIsThisFor />
      <BenefitEstimator />
      <FaqSection />
      <BottomCta />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-[700px] h-[700px] bg-white/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="max-w-3xl">
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/40 font-medium mb-6">
            Battery Storage
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-white tracking-[-0.04em] leading-[1.1] mb-6">
            Already have solar panels? Add battery storage without starting over.
          </h1>
          <p className="text-lg md:text-xl text-white/50 font-light leading-relaxed max-w-2xl mb-12">
            Upgrade your existing solar setup with battery storage to improve self-consumption,
            use more solar energy in the evening, and build a smarter home energy system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/product/cbe-2000-pro"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-sm font-medium tracking-wide rounded-lg hover:bg-gray-100 transition-colors"
            >
              Explore CBE 2000 Pro
            </Link>
            <Link
              to="/battery-storage/compare"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white text-sm font-medium tracking-wide rounded-lg hover:bg-white/5 transition-colors"
            >
              Compare Batteries
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const AI_FEATURES = [
  { key: 'batteryUpgrade.ai.f1' as const, Icon: MousePointer2 },
  { key: 'batteryUpgrade.ai.f2' as const, Icon: Layers },
  { key: 'batteryUpgrade.ai.f3' as const, Icon: ScanEye },
];

function BatteryUpgradeAiSection() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 max-w-xl lg:order-1">
            <span className="inline-flex rounded-md bg-[#3dfc82] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-black">
              {t('batteryUpgrade.ai.badge')}
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.5rem]">
              {t('batteryUpgrade.ai.headline')}
            </h2>
            <p className="mt-5 text-[0.95rem] font-light leading-[1.65] text-white/65">{t('batteryUpgrade.ai.body')}</p>

            <ul className="mt-8 space-y-4">
              {AI_FEATURES.map(({ key, Icon }) => (
                <li key={key} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-600/20 ring-1 ring-white/10">
                    <Icon className="h-4 w-4 text-indigo-200" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="pt-1.5 text-sm font-medium leading-snug text-white/90">{t(key)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Link
                to="/product/cbe-2000-pro"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#3dfc82] px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-[#2ee673]"
              >
                {t('batteryUpgrade.ai.cta')}
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
              </Link>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                <Link to="/battery-storage/compare" className="text-white/50 transition hover:text-[#3dfc82]">
                  {t('homeBattery.link.compare')}
                </Link>
                <Link to="/battery-storage/setup-finder" className="text-white/50 transition hover:text-[#3dfc82]">
                  {t('homeBattery.link.finder')}
                </Link>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl opacity-70 blur-3xl"
              style={{
                background:
                  'radial-gradient(ellipse 80% 70% at 60% 45%, rgba(99, 102, 241, 0.35), rgba(15, 23, 42, 0) 55%)',
              }}
            />
            <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10">
              <img
                src="/home-exterior-battery-hero.png"
                alt=""
                className="h-auto w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function UpgradeRoutes() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
          Two Upgrade Routes
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-20">
          Choose the upgrade path that fits your setup
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-gray-200 rounded-xl overflow-hidden">
          <div className="p-10 md:p-14 lg:border-r border-b lg:border-b-0 border-gray-200">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-medium mb-8">
              Simple Upgrade
            </p>

            <div className="aspect-[4/3] bg-[#f5f5f5] rounded-xl overflow-hidden mb-10 flex items-center justify-center">
              <img
                src="/lyra_dpp1.jpg"
                alt="CONOW Lyra 2500 AC"
                className="w-full h-full object-contain p-10"
              />
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 tracking-[-0.02em] mb-3">
              CONOW Lyra 2500 AC
            </h3>
            <p className="text-base text-gray-500 font-light leading-[1.8] mb-10">
              A compact AC-coupled battery that plugs into your existing solar setup.
              No inverter replacement needed. Ideal for smaller systems, balconies, and
              homeowners looking for a straightforward first step into energy storage.
            </p>

            <div className="space-y-0 mb-10">
              {[
                ['Works with any existing inverter', 'No system changes required'],
                ['Compact wall-mounted design', 'Fits in tight spaces'],
                ['Immediate self-consumption boost', 'Start saving from day one'],
                ['Lower upfront investment', 'Accessible entry into storage'],
              ].map(([title, desc], idx) => (
                <div key={idx} className="py-5 border-b border-gray-100 last:border-0">
                  <p className="text-sm font-medium text-gray-900 mb-1">{title}</p>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <Link
              to="/product/lyra-2500-ac"
              className="inline-flex items-center text-sm font-medium text-gray-900 tracking-wide hover:text-gray-600 transition-colors group"
            >
              <span>View Lyra 2500 AC</span>
              <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>

          <div className="p-10 md:p-14">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gray-400 font-medium mb-8">
              Scalable Upgrade
            </p>

            <div className="aspect-[4/3] bg-[#f5f5f5] rounded-xl overflow-hidden mb-10 flex items-center justify-center">
              <img
                src="/CBE(1).png"
                alt="CBE 2000 Pro"
                className="w-full h-full object-contain p-10"
              />
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 tracking-[-0.02em] mb-3">
              CBE 2000 Pro
            </h3>
            <p className="text-base text-gray-500 font-light leading-[1.8] mb-10">
              A modular smart storage system designed for deeper energy independence.
              Expandable capacity, advanced scheduling, and intelligent load management
              for households that want to grow their energy setup over time.
            </p>

            <div className="space-y-0 mb-10">
              {[
                ['Stackable battery modules', 'Add capacity as your needs grow'],
                ['Advanced energy scheduling', 'Optimize when and how you use stored energy'],
                ['Smart load management', 'Prioritize high-consumption appliances automatically'],
                ['Pairs with larger systems', 'Ideal for 4-12 panel setups'],
              ].map(([title, desc], idx) => (
                <div key={idx} className="py-5 border-b border-gray-100 last:border-0">
                  <p className="text-sm font-medium text-gray-900 mb-1">{title}</p>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <Link
              to="/product/cbe-2000-pro"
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

const SCENARIOS = [
  {
    title: 'Homeowners with existing solar panels',
    desc: 'You already have a working solar installation on your roof. Your panels generate electricity during the day, but you are not making the most of it without storage.',
  },
  {
    title: 'Households exporting too much daytime energy',
    desc: 'Your system feeds excess solar energy back to the grid at low feed-in tariffs. A battery keeps that energy in your home where it has more value.',
  },
  {
    title: 'Users who want more evening energy use',
    desc: 'You come home after work to find your solar production has stopped. Battery storage shifts your daytime generation into the hours when you actually consume the most.',
  },
  {
    title: 'Users interested in smarter energy management',
    desc: 'You want visibility and control over your home energy flow. Modern battery systems come with app-based monitoring and intelligent scheduling.',
  },
];

function WhoIsThisFor() {
  return (
    <section className="bg-[#0a0a0a] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.25em] uppercase text-white/40 font-medium mb-3">
          Is This You?
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-[-0.03em] mb-6 max-w-2xl">
          Who is a battery upgrade for?
        </h2>
        <p className="text-base text-white/40 font-light leading-[1.8] max-w-2xl mb-20">
          Battery storage is not for everyone. But if any of these scenarios sound familiar,
          it could be the most impactful upgrade you make to your solar system.
        </p>

        <div className="space-y-0">
          {SCENARIOS.map((s, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-10 border-b border-white/[0.06] last:border-0"
            >
              <div className="md:col-span-1">
                <span className="text-[11px] text-white/20 tabular-nums font-medium tracking-wide">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="text-lg font-medium text-white tracking-[-0.01em]">
                  {s.title}
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm text-white/50 font-light leading-[1.8]">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ESTIMATOR_ROWS = [
  { label: 'Typical self-consumption without battery', value: '30 \u2013 40%' },
  { label: 'Self-consumption with Lyra 2500 AC', value: '55 \u2013 65%' },
  { label: 'Self-consumption with CBE 2000 Pro', value: '65 \u2013 80%' },
  { label: 'Average Dutch electricity price (reference)', value: '\u20AC0.35 / kWh' },
  { label: 'Estimated annual savings with battery', value: '\u20AC250 \u2013 \u20AC600' },
  { label: 'Typical payback period', value: '5 \u2013 8 years' },
];

function BenefitEstimator() {
  return (
    <section className="py-24 md:py-32 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
              What to Expect
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
              How much can battery storage save you?
            </h2>
            <p className="text-base text-gray-500 font-light leading-[1.8] mb-8">
              The exact savings depend on your solar system size, energy usage patterns, and local
              electricity prices. Here is a general overview of what homeowners in the Netherlands can expect
              when adding battery storage to an existing solar setup.
            </p>
            <p className="text-[10px] text-gray-400 font-light leading-relaxed">
              * These are illustrative estimates based on typical Dutch residential solar systems (3-10 kWp).
              Actual results vary based on location, consumption habits, system configuration, and energy tariffs.
            </p>
          </div>

          <div>
            {ESTIMATOR_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="flex justify-between items-baseline py-5 border-b border-gray-200 first:border-t"
              >
                <span className="text-sm text-gray-500 font-light pr-6">{row.label}</span>
                <span className="text-sm font-medium text-gray-900 tabular-nums whitespace-nowrap">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    q: 'Can I add battery storage to my existing solar panels?',
    a: 'Yes. Both the Lyra 2500 AC and the CBE 2000 Pro are designed to work with existing solar installations. The Lyra is AC-coupled, meaning it connects to your home electrical system directly and works with any existing inverter. The CBE offers a more integrated approach for larger setups.',
  },
  {
    q: 'Do I need to replace my current solar setup?',
    a: 'No. Adding battery storage is an upgrade, not a replacement. Your existing solar panels, inverter, and wiring remain in place. The battery integrates alongside your current equipment to capture and store surplus energy.',
  },
  {
    q: 'Which battery is better for a simple upgrade?',
    a: 'The CONOW Lyra 2500 AC is designed specifically for simple upgrades. It is compact, AC-coupled, and requires minimal installation effort. It is the best choice if you want a straightforward path to battery storage without modifying your existing system.',
  },
  {
    q: 'Which route is better for a scalable home energy system?',
    a: 'The CBE 2000 Pro is built for scalability. Its modular design allows you to add battery capacity over time, and its advanced energy management features make it ideal for households planning to expand their solar setup or increase their energy independence.',
  },
  {
    q: 'How long does installation take?',
    a: 'For the Lyra 2500 AC, installation typically takes 1-2 hours since it is a simple plug-in to your existing system. The CBE 2000 Pro may require 2-4 hours depending on your configuration and the number of modules being installed.',
  },
  {
    q: 'Will I still be connected to the grid?',
    a: 'Yes. Battery storage works alongside your grid connection, not as a replacement. You will use stored solar energy first, and the grid serves as a backup when your battery is depleted. This ensures you always have power available.',
  },
];

function FaqSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-4">
            <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
              Common Questions
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
              Frequently asked questions
            </h2>
            <p className="text-sm text-gray-500 font-light leading-[1.8]">
              Everything you need to know about adding battery storage to your existing solar system.
            </p>
          </div>

          <div className="lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => (
              <FaqItem key={idx} question={item.q} answer={item.a} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqItem({ question, answer, idx }: { question: string; answer: string; idx: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-6 py-7 text-left"
      >
        <div className="flex items-baseline gap-5">
          <span className="text-[11px] text-gray-300 tabular-nums font-medium tracking-wide flex-shrink-0">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <h3 className="text-base font-medium text-gray-900 tracking-[-0.01em]">
            {question}
          </h3>
        </div>
        <span
          className={`text-gray-400 text-lg flex-shrink-0 transition-transform duration-300 ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-sm text-gray-500 font-light leading-[1.8] pb-8 pl-[38px]">
          {answer}
        </p>
      </div>
    </div>
  );
}

function BottomCta() {
  return (
    <section className="border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="relative bg-[#0a0a0a] rounded-2xl overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-3xl" />
          </div>

          <div className="relative px-8 md:px-16 py-16 md:py-20">
            <div className="max-w-2xl">
              <p className="text-[11px] tracking-[0.25em] uppercase text-white/30 font-medium mb-6">
                Ready to Upgrade?
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-[-0.03em] mb-4">
                Find the right battery for your existing solar system
              </h2>
              <p className="text-base text-white/40 font-light leading-[1.8] mb-12">
                Compare both battery options side by side, or let our Setup Finder recommend
                the best route based on your current system and energy goals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/battery-storage/compare"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-sm font-medium tracking-wide rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Compare Batteries
                </Link>
                <Link
                  to="/battery-storage/setup-finder"
                  className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white text-sm font-medium tracking-wide rounded-lg hover:bg-white/5 transition-colors"
                >
                  Setup Finder
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
