import { Link } from 'react-router-dom';
import { ArrowRight, Battery } from 'lucide-react';

const upgrades = [
  {
    name: 'Lyra 2500 AC',
    slug: 'lyra-2500-ac',
    capacity: '2.56 kWh',
    description:
      'Compact plug-in storage for simple residential upgrade paths. Wall-mounted, quiet, and easy to install alongside your existing solar setup.',
    image: '/lyra_dpp1.jpg',
  },
  {
    name: 'CBE 2000 Pro',
    slug: 'cbe-2000-pro',
    capacity: '2.0 kWh',
    description:
      'Smart expandable storage for users who want a more advanced solar and battery setup with app-based monitoring.',
    image: '/CBE(1).png',
  },
];

export function UpgradePath() {
  return (
    <section className="py-14 md:py-18 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase mb-3">
            Upgrade Path
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
            Start Simple, Upgrade Later
          </h2>
          <p className="text-gray-400 text-[0.95rem] leading-relaxed">
            This starter kit is designed as an easy first step. Add battery storage later to increase self-consumption and use more of your solar power after sunset.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upgrades.map((item) => (
            <Link
              key={item.slug}
              to={`/product/${item.slug}`}
              className="group bg-gray-800 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-gray-600 transition-all"
            >
              <div className="aspect-[16/10] bg-gray-800 overflow-hidden flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-w-[60%] max-h-[80%] object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-green-600/20 flex items-center justify-center">
                    <Battery className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Add {item.name}
                    </h3>
                    <p className="text-xs text-gray-500">{item.capacity} capacity</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-green-400 group-hover:text-green-300 transition-colors">
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
