import { Sun, Zap, Package, Wrench } from 'lucide-react';

const items = [
  {
    icon: Sun,
    title: '4 x 445 Wp Solar Panels',
    description:
      'High-efficiency monocrystalline panels designed for reliable everyday generation.',
    detail: '1780 Wp total',
  },
  {
    icon: Zap,
    title: '4 x OneHo EQ 1T1 Microinverters',
    description:
      'One microinverter per panel for independent module-level MPPT optimization and maximum energy harvest.',
    detail: '500W rated per unit',
  },
  {
    icon: Package,
    title: 'System Essentials',
    description:
      'MC4 solar cables, AC connection cable, mounting clamps, and grid-tie protection for a complete installation.',
    detail: 'Cables + mounting + protection',
  },
  {
    icon: Wrench,
    title: 'Optional Installation Support',
    badge: 'Optional',
    description:
      'Professional support available for the right setup and deployment.',
    detail: 'Expert guidance',
  },
];

export function WhatsIncluded() {
  return (
    <section id="whats-included" className="py-14 md:py-18 bg-[#fafaf8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-3">
            What's Included
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Everything you need to start generating solar power
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 rounded-2xl overflow-hidden border border-gray-200">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white p-8 md:p-10 relative">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gray-900 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {item.badge ? (
                    <span className="border-l-2 border-neutral-300 pl-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                      {item.badge}
                    </span>
                  ) : null}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {item.description}
                </p>
                <p className="text-xs font-semibold text-gray-400 tracking-wide uppercase">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
