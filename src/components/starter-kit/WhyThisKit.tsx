const advantages = [
  {
    stat: '1780 Wp',
    title: 'True 1780 Wp Output',
    description:
      'Four high-efficiency 445W panels delivering real-world residential power for everyday daytime usage.',
  },
  {
    stat: 'Straightforward',
    title: 'Easy Entry into Solar',
    description:
      'Designed for first-time solar buyers. A clear setup process with standard residential grid connection and professional support available.',
  },
  {
    stat: '1:1 Panel',
    title: 'Module-Level MPPT',
    description:
      'Each panel has its own OneHo EQ 1T1 microinverter, maximizing yield even with partial shading or uneven orientation.',
  },
  {
    stat: 'Future-Ready',
    title: 'Upgrade-Ready Design',
    description:
      'Start with solar-only. Add a Lyra 2500 AC or CBE 2000 Pro battery later to store energy and boost self-consumption.',
  },
];

export function WhyThisKit() {
  return (
    <section className="py-14 md:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-3">
            Why This Kit
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Why This Starter Kit Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-16 md:gap-y-14">
          {advantages.map((item) => (
            <div key={item.title}>
              <p className="text-2xl font-bold text-gray-900 mb-1">
                {item.stat}
              </p>
              <h3 className="text-base font-semibold text-gray-700 mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-md">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
