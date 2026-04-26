import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Wrench, Cable, Shield, HelpCircle, CheckCircle2 } from 'lucide-react';

const supportCategories = [
  {
    icon: Wrench,
    title: 'Roof Mounting Support',
    desc: 'Flat roof, pitched roof, or tile rail systems. We help you choose the right mounting structure for your panel layout and roof type.',
  },
  {
    icon: Cable,
    title: 'Cables & Connectors',
    desc: 'MC4 connectors, AC bus cables, DC extension cables, and grounding wires. We match the right cables to your system configuration.',
  },
  {
    icon: Shield,
    title: 'Installation Essentials',
    desc: 'Breakers, surge protectors, disconnect switches, and other safety components required for code-compliant installations.',
  },
  {
    icon: HelpCircle,
    title: 'Compatibility Guidance',
    desc: 'Not sure which parts work with your existing setup? Send us your system details and we will recommend the right accessories.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Share your setup',
    desc: 'Tell us what solar panels, inverter, or battery system you have (or are planning to install).',
  },
  {
    num: '02',
    title: 'Tell us what you need',
    desc: 'Describe your mounting situation, cable requirements, or any specific components you are looking for.',
  },
  {
    num: '03',
    title: 'Get a recommendation',
    desc: 'We will respond with compatible accessories, quantities, and pricing tailored to your system.',
  },
];

export function MountingAccessoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <SupportCards />
      <HowItWorks />
      <ContactBlock />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="pt-16 pb-20 md:pt-24 md:pb-28 border-b border-gray-100 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.3em] uppercase text-gray-400 font-medium mb-4 text-center lg:text-left">
          Accessory Support
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 tracking-[-0.04em] leading-[1.1] mb-4 text-center lg:text-left max-w-4xl lg:mx-0 mx-auto">
          Need mounting or installation accessories?
        </h1>
        <p className="text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-2xl mb-12 text-center lg:text-left lg:mx-0 mx-auto">
          Tell us about your setup and we&apos;ll help you choose the right mounting parts, cables, and installation essentials.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-3 order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Hardware</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Rails, roof hooks, mid- and end-clamps, and structured fasteners—specified for safe panel attachment and clean
              load paths.
            </p>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden bg-white ring-1 ring-black/[0.06] shadow-[0_12px_40px_-16px_rgba(0,0,0,0.15)]">
              <img
                src="/mounting-hardware-studio.png"
                alt="Solar mounting rails, brackets, MC4 cables, and installation hardware"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-3 order-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Cables & safety</p>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              MC4 leads, AC cabling, grounding, and code-oriented disconnects—matched to your inverter and battery layout.
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="mailto:info@zonvia.nl?subject=Accessory%20Support%20Request"
                className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email us
              </a>
              <a
                href="mailto:info@zonvia.nl?subject=Accessory%20Support%20Request"
                className="inline-flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-800 px-5 py-3 rounded-lg text-sm font-medium hover:border-gray-400 transition-colors"
              >
                Request support
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SupportCards() {
  return (
    <section className="py-20 md:py-28 bg-[#fafafa] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
          How We Can Help
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-14">
          Support Categories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden">
          {supportCategories.map((cat) => (
            <div key={cat.title} className="bg-white p-8 md:p-10">
              <cat.icon className="w-5 h-5 text-gray-400 mb-5" />
              <h3 className="text-lg font-medium text-gray-900 tracking-[-0.01em] mb-3">
                {cat.title}
              </h3>
              <p className="text-sm text-gray-500 leading-[1.8] font-light">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="py-20 md:py-28 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
              How It Works
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
              Simple process, right parts
            </h2>
            <p className="text-base text-gray-500 font-light leading-[1.8] mb-10">
              We do not expect you to navigate a complex spare parts catalog. Instead, tell us what you have and what you need -- we will take care of the rest.
            </p>

            <div className="space-y-3">
              {[
                'Personal guidance from our technical team',
                'Compatible parts matched to your exact system',
                'No minimum order for accessories',
                'Fast shipping across Europe',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-sm text-gray-700 font-light">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-0 border-t border-gray-200">
            {steps.map((step) => (
              <div key={step.num} className="py-8 border-b border-gray-100">
                <p className="text-[11px] text-gray-400 uppercase tracking-[0.15em] font-medium mb-3">
                  {step.num}
                </p>
                <h3 className="text-lg font-medium text-gray-900 tracking-[-0.01em] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-[1.8] font-light">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactBlock() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gray-900 rounded-2xl py-16 md:py-20 px-8 md:px-16 text-center overflow-hidden">
          <div className="relative z-10">
            <Mail className="w-6 h-6 text-gray-500 mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-[-0.03em] mb-4">
              Ready to get the right parts?
            </h2>
            <p className="text-base text-gray-400 font-light max-w-xl mx-auto leading-[1.8] mb-10">
              Send us your system details and we will respond with a tailored accessories recommendation. No obligation, no minimum order.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:info@zonvia.nl?subject=Accessory%20Support%20Request"
                className="inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-3.5 rounded-lg text-sm font-medium tracking-wide hover:bg-gray-100 transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@zonvia.nl
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-8 py-3.5 rounded-lg text-sm font-medium tracking-wide hover:bg-white/10 transition-colors"
              >
                Browse Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
