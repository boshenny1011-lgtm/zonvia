import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const PAGE_TITLE = '2027 Solar Storage Advisor Netherlands | Zonvia';
const PAGE_DESCRIPTION =
  'Prepare your solar panels for the end of Dutch net metering in 2027. Get free home battery advice from Zonvia for existing solar panels, new solar systems and plug & play solar.';

const SUPPORT_EMAIL = 'info@zonvia.nl';

type SolarStatus = 'yes' | 'no' | 'planned';
type PanelCount = '1-4' | '5-8' | '9-12' | '13+';
type HomeType = 'apartment' | 'terraced' | 'semi' | 'detached' | 'other';
type LeadOption = 'ev' | 'heat_pump' | 'dynamic_contract' | 'balcony_solar' | 'not_sure';

function setSeoMetadata() {
  document.title = PAGE_TITLE;

  const desc = PAGE_DESCRIPTION;
  const existing = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
  if (existing) {
    existing.content = desc;
    return;
  }

  const meta = document.createElement('meta');
  meta.name = 'description';
  meta.content = desc;
  document.head.appendChild(meta);
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function SolarStorageAdvisor2027Page() {
  useEffect(() => {
    setSeoMetadata();
  }, []);

  const faqs = useMemo(
    () => [
      {
        q: 'Do I need a battery after 2027?',
        a: 'Not every home needs the same solution. It depends on your solar production, evening usage, electricity contract, household size and future plans such as EVs or heat pumps.',
      },
      {
        q: 'Can I add a battery to my existing solar panels?',
        a: 'In many cases, yes. The best solution depends on your current inverter, panel setup and installation situation. Zonvia can help check this.',
      },
      {
        q: 'Does a battery work with microinverters?',
        a: 'Some battery systems are designed to work well with microinverter-based solar setups. Compatibility should always be checked before choosing a system.',
      },
      {
        q: 'What size battery do I need?',
        a: 'The right size depends on how much solar energy you generate and how much electricity you use in the evening and at night.',
      },
      {
        q: 'Is installation included?',
        a: 'Installation support may be available depending on your location and chosen setup. We can help review the right installation path for your home.',
      },
      {
        q: 'Is this only for homeowners with solar panels already?',
        a: 'No. Zonvia can help both existing solar owners and people planning a new solar + battery system.',
      },
    ],
    [],
  );

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Lead form state
  const [solarStatus, setSolarStatus] = useState<SolarStatus>('yes');
  const [panelCount, setPanelCount] = useState<PanelCount>('1-4');
  const [homeType, setHomeType] = useState<HomeType>('terraced');
  const [leadOptions, setLeadOptions] = useState<LeadOption[]>([]);

  const [postalCode, setPostalCode] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function toggleLeadOption(opt: LeadOption) {
    setLeadOptions((prev) => (prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]));
  }

  function validate(): string | null {
    const p = postalCode.trim();
    const n = name.trim();
    const e = email.trim();
    const ph = phone.trim();
    if (!p) return 'Please enter your postal code.';
    if (!n) return 'Please enter your name.';
    if (!e || !e.includes('@')) return 'Please enter a valid email address.';
    if (!ph || ph.length < 7) return 'Please enter a valid phone number.';
    return null;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    const err = validate();
    if (err) {
      setFormError(err);
      return;
    }

    const subject = 'Free 2027 Solar Battery Check (Zonvia)';
    const options = leadOptions.length ? leadOptions.join(', ') : 'None';

    const body = [
      'Hi Zonvia team,',
      '',
      'I would like a free 2027 solar storage check / advice.',
      '',
      'Home details:',
      `- Solar panels: ${solarStatus}`,
      `- Panel count: ${panelCount}`,
      `- Home type: ${homeType}`,
      `- Interests: ${options}`,
      `- Postal code: ${postalCode}`,
      '',
      'Contact:',
      `- Name: ${name}`,
      `- Email: ${email}`,
      `- Phone: ${phone}`,
      '',
      'Notes:',
      message.trim() ? message.trim() : '(none)',
      '',
      '— Sent from the Zonvia advisor page',
    ].join('\n');

    // TODO: connect this form to your backend/CRM when available.
    // For now we open a mail draft so leads are still captured.
    setIsSubmitting(true);
    try {
      const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#fbfaf6] text-neutral-950">
      {/* 1) Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#3d8a28]/10 blur-3xl" />
          <div className="absolute -left-24 top-28 h-72 w-72 rounded-full bg-[#2d6b24]/10 blur-2xl" />
          <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-gray-900/5 blur-2xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-8 md:pt-16 md:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center rounded-full border border-gray-200 bg-white/70 px-4 py-2">
                <span className="text-xs font-semibold tracking-widest uppercase text-[#3d8a28]">Zonvia Advisory</span>
              </div>

              <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05]">
                Prepare Your Solar Panels for 2027
              </h1>

              <p className="mt-5 text-base sm:text-lg text-gray-700 leading-relaxed max-w-xl">
                The Dutch net metering scheme is ending. Zonvia helps you understand whether a smart home battery upgrade makes sense for your solar setup.
              </p>

              <p className="mt-6 text-sm sm:text-[15px] text-gray-700">
                <span className="font-semibold text-gray-900">For homeowners with existing solar, new solar plans, or balcony solar systems.</span>
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
                <button
                  type="button"
                  onClick={() => scrollToId('free-check')}
                  className="inline-flex items-center justify-center rounded-xl bg-[#3d8a28] px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white transition hover:bg-[#347522] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/30"
                >
                  Get My Free 2027 Battery Check
                </button>

                <button
                  type="button"
                  onClick={() => scrollToId('how-it-works')}
                  className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-gray-900 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200"
                >
                  See How It Works
                </button>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3d8a28]" aria-hidden />
                  Netherlands-first guidance
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3d8a28]" aria-hidden />
                  Consumer-friendly explanations
                </span>
              </div>
            </div>

            {/* Hero visual (abstract, no heavy imagery) */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white/70 border border-gray-200 shadow-sm p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.22em] uppercase text-gray-400">2027 ready</p>
                    <h2 className="mt-2 text-xl font-semibold leading-snug">A smarter storage upgrade path</h2>
                  </div>
                  <div className="rounded-2xl bg-[#3d8a28]/10 px-3 py-2 text-[#2d6b24] font-semibold text-sm">
                    Badge
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-200 p-4">
                    <div className="h-2.5 w-10 rounded bg-[#3d8a28]" />
                    <h3 className="mt-3 font-semibold">Solar panels</h3>
                    <p className="mt-1 text-sm text-gray-600">Daytime energy you want to use better.</p>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-200 p-4">
                    <div className="h-2.5 w-10 rounded bg-gray-900" />
                    <h3 className="mt-3 font-semibold">Home battery storage</h3>
                    <p className="mt-1 text-sm text-gray-600">Store solar power for evenings and night.</p>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-200 p-4 sm:col-span-2">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">Evening energy use</h3>
                        <p className="mt-1 text-sm text-gray-600">Shift your day generation into after-sunset comfort.</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="h-9 w-9 rounded-2xl bg-[#3d8a28]/10 grid place-items-center font-semibold">7</span>
                        <span>Days planned</span>
                      </div>
                    </div>
                    <div className="mt-4 h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full w-[72%] bg-[#3d8a28]" />
                    </div>
                    <div className="mt-2 text-xs text-gray-500">A calm, practical check before you choose.</div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-900">Not a technical product page.</p>
                  <p className="mt-1 text-sm text-gray-600">
                    We help you understand what fits your home and how to prepare for the 2027 shift in net metering logic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2) Problem */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#3d8a28]">Why it matters</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Why 2027 Changes the Solar Equation</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            If you own solar in the Netherlands, the way value works for exported electricity is changing. A battery can help you keep more value from your own daytime generation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          <div className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Less value from sending power back</h3>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              When net metering ends, using your own solar energy becomes more important than simply exporting it.
            </p>
          </div>
          <div className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Evening electricity still matters</h3>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              Most homes use a lot of energy after sunset. Storage helps shift daytime solar power into the evening.
            </p>
          </div>
          <div className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Every home is different</h3>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              Panel count, energy usage, roof type, EVs, heat pumps and dynamic tariffs all affect the right setup.
            </p>
          </div>
        </div>
      </section>

      {/* 3) Advisor positioning */}
      <section className="bg-white border-y border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#3d8a28]">Zonvia approach</p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Not Just a Battery Shop — A Solar Storage Advisor</h2>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Choosing a home battery isn’t only about capacity. The right solution depends on your current solar setup, inverter type, household usage, installation situation and future energy needs.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => scrollToId('free-check')}
                  className="inline-flex items-center justify-center rounded-xl bg-[#3d8a28] px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white transition hover:bg-[#347522] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/30"
                >
                  Start My Free Home Check
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-gray-900 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200"
                >
                  Ask a question
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-gray-200 bg-[#fbfaf6] p-6 sm:p-7">
                <h3 className="text-lg font-semibold">What we do for you</h3>
                <div className="mt-4 space-y-4">
                  {[
                    'We check your existing solar situation.',
                    'We estimate whether storage makes sense for your home.',
                    'We match you with a suitable battery or solar + battery setup.',
                    'We can help arrange installation support where needed.',
                  ].map((t) => (
                    <div key={t} className="flex gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#3d8a28]" aria-hidden />
                      <p className="text-sm text-gray-700 leading-relaxed">{t}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-white border border-gray-200 p-4">
                  <p className="text-sm font-semibold text-gray-900">Clear next steps</p>
                  <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                    You’ll get practical guidance before choosing a battery—so you can feel confident about your 2027-ready path.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4) Lead form */}
      <section id="free-check" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#3d8a28]">Free check</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Free 2027 Solar Battery Check</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Answer a few quick questions and our team will help you understand which storage option may fit your home.
          </p>
        </div>

        <div className="mt-10 rounded-3xl bg-white border border-gray-200 shadow-sm p-5 sm:p-7">
          <form onSubmit={onSubmit} className="space-y-6" aria-label="2027 solar storage lead form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="block">
                <span className="text-sm font-semibold text-gray-900">Do you already have solar panels?</span>
                <select
                  value={solarStatus}
                  onChange={(e) => setSolarStatus(e.target.value as SolarStatus)}
                  className="mt-2 w-full h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
                >
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="planned">Planned</option>
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-gray-900">How many solar panels do you have?</span>
                <select
                  value={panelCount}
                  onChange={(e) => setPanelCount(e.target.value as PanelCount)}
                  className="mt-2 w-full h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
                >
                  <option value="1-4">1–4</option>
                  <option value="5-8">5–8</option>
                  <option value="9-12">9–12</option>
                  <option value="13+">13+</option>
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-gray-900">What best describes your home?</span>
                <select
                  value={homeType}
                  onChange={(e) => setHomeType(e.target.value as HomeType)}
                  className="mt-2 w-full h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
                >
                  <option value="apartment">Apartment</option>
                  <option value="terraced">Terraced house</option>
                  <option value="semi">Semi-detached</option>
                  <option value="detached">Detached</option>
                  <option value="other">Other</option>
                </select>
              </label>

              <div className="block">
                <span className="text-sm font-semibold text-gray-900">Do you have or plan to have any of these?</span>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(
                    [
                      ['ev', 'EV'],
                      ['heat_pump', 'Heat pump'],
                      ['dynamic_contract', 'Dynamic energy contract'],
                      ['balcony_solar', 'Balcony solar'],
                      ['not_sure', 'Not sure'],
                    ] as const
                  ).map(([key, label]) => {
                    const checked = leadOptions.includes(key);
                    return (
                      <label key={key} className="flex items-center gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleLeadOption(key)}
                          className="h-4 w-4 rounded border-gray-200 text-[#3d8a28] focus:ring-[#3d8a28]/20"
                        />
                        <span className="text-sm text-gray-700">{label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <label className="block">
                <span className="text-sm font-semibold text-gray-900">Postal code</span>
                <input
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="e.g. 1012 AB"
                  className="mt-2 w-full h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-gray-900">Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-gray-900">Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="block">
                <span className="text-sm font-semibold text-gray-900">Phone number</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+31 ..."
                  className="mt-2 w-full h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
                />
              </label>

              <div className="block">
                <span className="text-sm font-semibold text-gray-900">Message / notes</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="Any details about your solar setup, goals, or what you want to improve after 2027."
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/20"
                />
              </div>
            </div>

            {formError ? <p className="text-sm text-red-700">{formError}</p> : null}

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-xl bg-[#3d8a28] px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-white transition hover:bg-[#347522] disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/30"
              >
                {isSubmitting ? 'Preparing...' : 'Get My Free Advice'}
              </button>
              <p className="text-xs text-gray-600 leading-relaxed max-w-xl">
                No obligation. We only use your details to provide solar storage advice.
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* 5) Solution paths */}
      <section className="bg-white border-y border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Three Ways Zonvia Can Help</h2>
          <p className="mt-4 text-gray-700 leading-relaxed max-w-2xl">
            Choose the path that matches your starting point. We’ll guide you toward the setup that fits your home.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            <div className="rounded-3xl bg-[#fbfaf6] border border-gray-200 p-7 shadow-sm flex flex-col">
              <h3 className="text-lg font-semibold">I already have solar panels</h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                Upgrade your current system with a compatible home battery solution designed to increase self-consumption.
              </p>
              <div className="mt-6 flex-1" />
              <Link to="/home-battery-storage" className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white hover:bg-gray-800 transition">
                Check My Existing System
              </Link>
            </div>

            <div className="rounded-3xl bg-[#fbfaf6] border border-gray-200 p-7 shadow-sm flex flex-col">
              <h3 className="text-lg font-semibold">I want solar panels + battery</h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                Build a complete smart solar setup with panels, microinverter technology and battery storage from the start.
              </p>
              <div className="mt-6 flex-1" />
              <Link to="/solar-kits" className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white hover:bg-gray-800 transition">
                Explore Solar + Battery
              </Link>
            </div>

            <div className="rounded-3xl bg-[#fbfaf6] border border-gray-200 p-7 shadow-sm flex flex-col">
              <h3 className="text-lg font-semibold">I want plug & play solar</h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                For balconies, gardens and smaller homes, we help you understand simple solar and storage options.
              </p>
              <div className="mt-6 flex-1" />
              <Link to="/plug-and-play-solar" className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white hover:bg-gray-800 transition">
                View Plug & Play Options
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6) How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#3d8a28]">Process</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">How the Zonvia Advisory Process Works</h2>
        <p className="mt-4 text-gray-700 leading-relaxed max-w-2xl">
          A calm, practical five-step flow that helps homeowners make confident choices before the 2027 change.
        </p>

        <ol className="mt-10 space-y-5">
          {[
            {
              t: 'Tell us about your home',
              d: 'Share your solar situation, usage goals and what you want to improve for evenings after 2027.',
            },
            {
              t: 'We review your solar and energy situation',
              d: 'We look at what you have now and what you might add later—so the advice is tailored, not generic.',
            },
            {
              t: 'You receive a suitable storage recommendation',
              d: 'You get a clear next-step recommendation for a battery or a solar + storage setup.',
            },
            {
              t: 'We help with product selection and installation options',
              d: 'Where relevant, we can help with installation support and compatibility planning.',
            },
            {
              t: 'Your home becomes better prepared for 2027',
              d: 'You’ll have a practical path forward—so you can use more of your own solar energy.',
            },
          ].map((step, idx) => (
            <li key={step.t} className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 h-11 w-11 rounded-2xl bg-[#3d8a28]/10 text-[#2d6b24] grid place-items-center font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{step.t}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{step.d}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 7) Trust */}
      <section className="bg-white border-y border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Built for Dutch Households</h2>
          <p className="mt-4 text-gray-700 leading-relaxed max-w-2xl">
            Zonvia works with selected solar and battery technologies including OneHo microinverter systems and Conow home battery solutions—while keeping the guidance advisory-first.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {[
              'Focused on the Netherlands and the 2027 net metering change',
              'Suitable for existing solar owners and new solar buyers',
              'Practical advice before purchase',
              'Product and installation support available when relevant',
            ].map((t) => (
              <div key={t} className="rounded-3xl bg-[#fbfaf6] border border-gray-200 p-7 shadow-sm">
                <p className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#3d8a28]" aria-hidden />
                  <span className="font-semibold text-gray-900">{t}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8) FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">FAQ</h2>
        <p className="mt-4 text-gray-700 leading-relaxed max-w-2xl">
          Clear answers for Dutch homeowners—without technical overwhelm.
        </p>

        <div className="mt-10 space-y-3">
          {faqs.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q} className="rounded-3xl border border-gray-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full flex items-center justify-between gap-5 px-6 py-5 text-left"
                  aria-expanded={open}
                >
                  <span className="text-base font-semibold text-gray-900">{item.q}</span>
                  <span className="flex-shrink-0 h-9 w-9 rounded-2xl bg-gray-100 grid place-items-center text-gray-600">
                    {open ? '-' : '+'}
                  </span>
                </button>
                {open ? (
                  <div className="px-6 pb-6">
                    <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9) Final CTA */}
      <section className="bg-[#0f2a1c] text-white mt-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-7">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-white/70">Next step</p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                  Ready to Make Your Solar Panels Work Smarter After 2027?
                </h2>
                <p className="mt-4 text-white/80 leading-relaxed max-w-2xl">
                  Start with a free home check and get clear advice before choosing a battery.
                </p>
                <p className="mt-4 text-sm text-white/70">
                  No pressure. No obligation. Just practical advice for your home.
                </p>
              </div>

              <div className="md:col-span-5">
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => scrollToId('free-check')}
                    className="w-full inline-flex items-center justify-center rounded-2xl bg-[#3d8a28] px-6 py-4 text-sm sm:text-[15px] font-semibold text-white transition hover:bg-[#347522] focus:outline-none focus:ring-2 focus:ring-[#3d8a28]/30"
                  >
                    Get My Free Battery Check
                  </button>
                  <Link to="/contact" className="block text-center rounded-2xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-white hover:bg-white/10 transition">
                    Prefer to ask first?
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

