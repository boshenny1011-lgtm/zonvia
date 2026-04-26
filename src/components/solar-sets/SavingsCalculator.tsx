import { useState, useMemo } from 'react';
import { calculateMediumSavings } from '../../lib/calculators/fourSixPanelCalc';
import type { MediumCalcInputs } from '../../lib/calculators/fourSixPanelCalc';

interface SavingsCalculatorProps {
  panelCount: number;
  panelWattage: number;
  withBattery: boolean;
  batteryCount: number;
}

function fmt(n: number): string {
  return n.toLocaleString('nl-NL');
}

const PERSON_OPTIONS = [1, 2, 3, 4, 5, 6] as const;

export function SavingsCalculator({
  panelCount,
  panelWattage,
  withBattery,
  batteryCount,
}: SavingsCalculatorProps) {
  const [roofType, setRoofType] = useState<'pitched' | 'flat'>('pitched');
  const [electricityPrice, setElectricityPrice] = useState(0.40);
  const [householdPersons, setHouseholdPersons] = useState(3);

  const inputs: MediumCalcInputs = useMemo(
    () => ({
      panelCount,
      panelWattage,
      roofType,
      electricityPrice,
      householdPersons,
      withBattery,
      batteryCount,
    }),
    [panelCount, panelWattage, roofType, electricityPrice, householdPersons, withBattery, batteryCount],
  );

  const results = useMemo(() => calculateMediumSavings(inputs), [inputs]);

  function reset() {
    setRoofType('pitched');
    setElectricityPrice(0.40);
    setHouseholdPersons(3);
  }

  const pricePct = ((electricityPrice - 0.20) / (0.60 - 0.20)) * 100;

  return (
    <section className="border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex items-end justify-between mb-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.25em] text-[#3d8a28] uppercase mb-3">
              Savings Estimator
            </p>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 leading-tight tracking-[-0.02em]">
              Compare estimated savings for your setup
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mt-2 font-light">
              Adjust a few household details below to see how your selected configuration could perform. Switch between Solar only and Solar + Battery above to compare.
            </p>
          </div>
          <button
            onClick={reset}
            className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 tracking-wide uppercase"
          >
            Reset
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-[#fafbf9] border-b border-gray-100 px-6 py-3.5">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-semibold text-gray-900 tracking-[-0.01em]">
                {panelCount} x {panelWattage}W panels
              </span>
              <span className="text-[11px] font-medium text-gray-500 bg-white border border-gray-200 px-2.5 py-1 rounded-lg tracking-wide">
                {results.systemSizeKwp} kWp
              </span>
              {withBattery && (
                <span className="text-[11px] font-medium text-[#3d8a28] bg-[#e8f5e0] border border-[#d0e6c4] px-2.5 py-1 rounded-lg tracking-wide">
                  {batteryCount} x CBE 2000 Pro ({(batteryCount * 2.24).toFixed(2)} kWh)
                </span>
              )}
              {!withBattery && (
                <span className="text-[11px] font-medium text-gray-400 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-lg tracking-wide">
                  Solar only
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="lg:col-span-2 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-gray-100">
              <h3 className="text-[11px] font-medium text-gray-400 uppercase tracking-[0.2em] mb-6">
                Your details
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2.5 tracking-[-0.01em]">
                    Roof type
                  </label>
                  <div className="flex gap-2">
                    {(['pitched', 'flat'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setRoofType(t)}
                        className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all capitalize tracking-[-0.01em] ${
                          roofType === t
                            ? 'border-gray-900 bg-gray-900 text-white'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {t} roof
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 tracking-[-0.01em]">Electricity price</span>
                    <span className="text-sm font-semibold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg tabular-nums">
                      {'\u20AC'} {electricityPrice.toFixed(2)} / kWh
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.20}
                    max={0.60}
                    step={0.01}
                    value={electricityPrice}
                    onChange={(e) => setElectricityPrice(Number(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#4a9a32] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#4a9a32] [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #4a9a32 0%, #4a9a32 ${pricePct}%, #e5e7eb ${pricePct}%, #e5e7eb 100%)`,
                    }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2.5 tracking-[-0.01em]">
                    Household size
                  </label>
                  <div className="grid grid-cols-6 gap-1.5">
                    {PERSON_OPTIONS.map((n) => (
                      <button
                        key={n}
                        onClick={() => setHouseholdPersons(n)}
                        className={`py-2.5 rounded-xl text-sm font-medium transition-all tabular-nums ${
                          householdPersons === n
                            ? 'bg-[#3d8a28] text-white shadow-sm'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 p-6 md:p-8">
              <h3 className="text-[11px] font-medium text-gray-400 uppercase tracking-[0.2em] mb-6">
                Estimated results
              </h3>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-2xl bg-gray-50 border border-gray-100 p-5">
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-[0.15em] block mb-3">
                    Annual Yield
                  </span>
                  <p className="text-2xl font-semibold tracking-[-0.03em] text-gray-900 tabular-nums">
                    {fmt(results.annualYieldKwh)} kWh
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-light">
                    {panelCount} panels / {results.systemSizeKwp} kWp
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f0f9eb] border border-[#4a9a32]/20 p-5">
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-[0.15em] block mb-3">
                    Self-Consumption
                  </span>
                  <p className="text-2xl font-semibold tracking-[-0.03em] text-[#3d8a28] tabular-nums">
                    {results.selfConsumptionRate}%
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-light">of generated energy used</p>
                </div>

                <div className="rounded-2xl bg-[#f0f9eb] border border-[#4a9a32]/20 p-5">
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-[0.15em] block mb-3">
                    Annual Savings
                  </span>
                  <p className="text-2xl font-semibold tracking-[-0.03em] text-[#3d8a28] tabular-nums">
                    {'\u20AC'} {fmt(results.annualSavingsEur)}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-light">
                    ~ {'\u20AC'} {fmt(Math.round(results.annualSavingsEur / 12))} / month
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 border border-gray-100 p-5">
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-[0.15em] block mb-3">
                    Payback Range
                  </span>
                  <p className="text-2xl font-semibold tracking-[-0.03em] text-gray-900 tabular-nums">
                    {results.paybackYearsLow}–{results.paybackYearsHigh} yr
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-light">indicative range</p>
                </div>
              </div>

              {withBattery && results.eveningSelfConsumptionBoost > 0 && (
                <div className="rounded-xl bg-gradient-to-r from-[#1a2332] to-[#243244] p-5">
                  <p className="text-sm font-semibold text-white mb-1 tracking-[-0.01em]">
                    +{results.eveningSelfConsumptionBoost}% evening self-consumption
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    Your battery bundle stores daytime surplus so you use more of your own solar energy after sunset instead of drawing from the grid.
                  </p>
                </div>
              )}

              {!withBattery && (
                <div className="rounded-xl bg-gray-50 border border-gray-200 border-dashed p-5">
                  <p className="text-sm font-semibold text-gray-700 mb-1 tracking-[-0.01em]">
                    Want to use solar energy in the evening?
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    Switch to Solar + Battery above to see how a battery bundle could increase your self-consumption and savings.
                  </p>
                </div>
              )}

              <p className="text-[10px] text-gray-400 leading-relaxed mt-5 font-light">
                All values are non-binding estimates for orientation purposes only. Actual yield and savings depend on installation, weather, shading, and your energy usage pattern.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
