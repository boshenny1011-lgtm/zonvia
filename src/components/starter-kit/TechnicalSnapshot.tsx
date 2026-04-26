const specs = [
  { label: 'Total System Power', value: '1780 Wp' },
  { label: 'Panel Count', value: '4 x 445 Wp' },
  { label: 'Inverter Model', value: 'OneHo EQ-500-P (EQ 1T1)' },
  { label: 'Inverter Quantity', value: '4 (1 per panel)' },
  { label: 'Rated Output per Inverter', value: '500 W' },
  { label: 'Peak Output per Inverter', value: '550 VA' },
  { label: 'Max Input Current', value: '16 A' },
  { label: 'Start-up Voltage', value: '12 V' },
  { label: 'Communication', value: 'PLC' },
  { label: 'Inverter Weight', value: '1.48 kg per unit' },
  { label: 'Inverter Warranty', value: '25 years' },
  { label: 'Architecture', value: 'Module-level MPPT' },
  { label: 'Module Efficiency', value: '22.2%' },
  { label: 'Grid Connection', value: 'Single-phase 230 V / 50 Hz' },
  { label: 'Best For', value: 'First-time residential solar buyers' },
];

export function TechnicalSnapshot() {
  return (
    <section className="py-14 md:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-3">
              Specifications
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Technical Snapshot
            </h2>
          </div>

          <div className="border border-gray-200 rounded-2xl overflow-hidden">
            {specs.map((spec, idx) => (
              <div
                key={spec.label}
                className={`flex items-center justify-between px-6 md:px-8 py-4 ${
                  idx < specs.length - 1 ? 'border-b border-gray-100' : ''
                } ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
              >
                <span className="text-sm text-gray-500">{spec.label}</span>
                <span className="text-sm font-semibold text-gray-900 text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
