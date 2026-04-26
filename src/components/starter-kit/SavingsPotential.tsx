import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Sun, BatteryCharging } from 'lucide-react';

const benefits = [
  {
    icon: Sun,
    title: 'More power than plug & play',
    description:
      'Starter Sets deliver up to 2,670 Wp -- significantly more daily generation than a 1- or 2-panel balcony kit, covering a larger share of your household electricity.',
  },
  {
    icon: BatteryCharging,
    title: 'Use solar energy in the evening',
    description:
      'Adding a battery bundle lets you store daytime surplus and use it after sunset, improving self-consumption and reducing what you draw from the grid.',
  },
  {
    icon: TrendingUp,
    title: 'Savings grow over time',
    description:
      'With rising electricity prices, every kilowatt-hour you generate yourself becomes more valuable. A residential solar set is a long-term investment that pays for itself.',
  },
];

export function SavingsPotential() {
  return (
    <section className="border-t border-gray-100 bg-gradient-to-b from-white to-[#fafaf8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#3d8a28] uppercase mb-3">
            Savings Potential
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
            How Starter Sets help reduce your energy bill
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed mt-3 max-w-lg">
            Moving beyond small balcony kits means more generation, more flexibility, and -- with a battery bundle -- energy that works for you around the clock.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-sm transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-[#3d8a28]/8 flex items-center justify-center mb-4">
                <b.icon className="w-5 h-5 text-[#3d8a28]" />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">{b.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">
          <div className="flex-1">
            <h3 className="text-base font-bold text-gray-900 mb-1">
              Curious how much you could save?
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Use our Setup Finder to get a personalised recommendation based on your household size and energy needs -- no technical knowledge required.
            </p>
          </div>
          <Link
            to="/solar-sets/setup-finder"
            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors whitespace-nowrap flex-shrink-0"
          >
            Explore savings scenarios
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
