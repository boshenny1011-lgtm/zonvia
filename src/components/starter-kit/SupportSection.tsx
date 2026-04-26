import { Headphones, BookOpen, ShieldCheck, Wrench, ArrowRight } from 'lucide-react';

const supportItems = [
  {
    icon: Headphones,
    title: 'Expert Advice',
    description: 'Our solar specialists can help you choose the right configuration for your home.',
  },
  {
    icon: Wrench,
    title: 'Installation Support',
    description: 'Access professional installation partners or get guidance for self-installation.',
  },
  {
    icon: BookOpen,
    title: 'Buying Guide',
    description: 'Detailed documentation covering setup, best practices, and common questions.',
  },
  {
    icon: ShieldCheck,
    title: 'Warranty & Support',
    description: '12-year product warranty and 25-year performance guarantee on all solar panels.',
  },
];

export function SupportSection() {
  return (
    <>
      <section className="py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-3">
              Support
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Installation & Support
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="text-center px-4 py-8"
                >
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl px-8 py-14 md:px-14 md:py-16 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to start with solar?
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto mb-8 text-[0.95rem] leading-relaxed">
              Get expert advice on the best setup for your home, or explore the kit in detail.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-3.5 bg-white text-gray-900 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2">
                Get Expert Advice
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-3.5 bg-white/10 text-white rounded-xl font-semibold text-sm hover:bg-white/20 transition-colors">
                View Full Specifications
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
