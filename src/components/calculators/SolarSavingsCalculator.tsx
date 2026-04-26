import { useState, useMemo } from 'react';
import { Sun, Battery, RotateCcw, Users, Zap, Clock, TrendingUp, BarChart3 } from 'lucide-react';
import { InputSlider } from './InputSlider';
import { InputSelect } from './InputSelect';
import { ResultCard } from './ResultCard';
import type { CalculatorConfig, SavingsInputs, Location, Orientation } from '../../data/calculators/types';
import { calculateSavings, getDefaultInputs } from '../../lib/calculators/solarSavings';

interface SolarSavingsCalculatorProps {
  config: CalculatorConfig;
}

const LOCATION_OPTIONS = [
  { value: 'north', label: 'Northern Netherlands' },
  { value: 'middle', label: 'Central Netherlands' },
  { value: 'south', label: 'Southern Netherlands' },
];

const ORIENTATION_OPTIONS = [
  { value: 'south', label: 'South' },
  { value: 'southeast', label: 'Southeast' },
  { value: 'southwest', label: 'Southwest' },
  { value: 'east', label: 'East' },
  { value: 'west', label: 'West' },
];

function fmt(n: number): string {
  return n.toLocaleString('nl-NL');
}

export function SolarSavingsCalculator({ config }: SolarSavingsCalculatorProps) {
  const [inputs, setInputs] = useState<SavingsInputs>(() => getDefaultInputs(config));

  function update<K extends keyof SavingsInputs>(key: K, val: SavingsInputs[K]) {
    setInputs((prev) => ({ ...prev, [key]: val }));
  }

  function reset() {
    setInputs(getDefaultInputs(config));
  }

  const results = useMemo(() => calculateSavings(config, inputs), [config, inputs]);

  const totalSystemWp = config.moduleCount * inputs.modulePower;

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#e8f5e0] px-4 py-1.5 rounded-full mb-4">
            <Sun className="w-4 h-4 text-[#3d8a28]" />
            <span className="text-[#3d8a28] text-xs font-bold tracking-widest uppercase">
              Savings Calculator
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">
            How much can you save?
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">
            Estimate your annual yield and savings based on your location, roof orientation, and energy use.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-[#fafbf9] border-b border-gray-100 px-6 md:px-8 py-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-sm font-bold text-gray-900">{config.productName}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-500 bg-white border border-gray-200 px-2.5 py-1 rounded-lg">
                    {totalSystemWp} Wp
                  </span>
                  <span className="text-[11px] font-bold text-gray-500 bg-white border border-gray-200 px-2.5 py-1 rounded-lg">
                    {config.inverterPower}W inverter
                  </span>
                  {inputs.storageEnabled && config.storageCapacityKwh && (
                    <span className="text-[11px] font-bold text-[#3d8a28] bg-[#e8f5e0] border border-[#d0e6c4] px-2.5 py-1 rounded-lg">
                      {config.storageCapacityKwh} kWh battery
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={reset}
                className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-gray-600 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="lg:col-span-3 p-6 md:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-6 flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#e8f5e0] flex items-center justify-center">
                  <Sun className="w-3.5 h-3.5 text-[#3d8a28]" />
                </div>
                Your setup
              </h3>

              <div className="space-y-6">
                {config.modulePowerOptions.length > 1 && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                      Panel wattage
                    </label>
                    <div className="flex gap-2">
                      {config.modulePowerOptions.map((wp) => (
                        <button
                          key={wp}
                          onClick={() => update('modulePower', wp)}
                          className={`px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                            inputs.modulePower === wp
                              ? 'border-gray-900 bg-gray-900 text-white'
                              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {wp}W
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputSelect
                    label="Location"
                    value={inputs.location}
                    options={LOCATION_OPTIONS}
                    onChange={(v) => update('location', v as Location)}
                  />
                  <InputSelect
                    label="Roof orientation"
                    value={inputs.orientation}
                    options={ORIENTATION_OPTIONS}
                    onChange={(v) => update('orientation', v as Orientation)}
                  />
                </div>

                <InputSlider
                  label="Tilt angle"
                  value={inputs.tiltAngle}
                  min={0}
                  max={60}
                  step={5}
                  displayValue={`${inputs.tiltAngle}\u00B0`}
                  onChange={(v) => update('tiltAngle', v)}
                />

                <InputSlider
                  label="Electricity price"
                  value={inputs.electricityPrice}
                  min={0.20}
                  max={0.60}
                  step={0.01}
                  displayValue={`\u20AC ${inputs.electricityPrice.toFixed(2)} / kWh`}
                  onChange={(v) => update('electricityPrice', v)}
                />

                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <label className="text-sm font-semibold text-gray-700">
                      Household consumption
                    </label>
                    <div className="flex bg-gray-100 rounded-lg p-0.5">
                      <button
                        onClick={() => update('consumptionMode', 'persons')}
                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                          inputs.consumptionMode === 'persons'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        Persons
                      </button>
                      <button
                        onClick={() => update('consumptionMode', 'kwh')}
                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                          inputs.consumptionMode === 'kwh'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        kWh / year
                      </button>
                    </div>
                  </div>

                  {inputs.consumptionMode === 'persons' ? (
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <button
                          key={n}
                          onClick={() => update('householdPersons', n)}
                          className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                            inputs.householdPersons === n
                              ? 'bg-[#3d8a28] text-white shadow-sm'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          <Users className="w-3.5 h-3.5 mx-auto mb-0.5" />
                          {n}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <InputSlider
                      label=""
                      value={inputs.yearlyKwh}
                      min={1000}
                      max={10000}
                      step={250}
                      displayValue={`${fmt(inputs.yearlyKwh)} kWh`}
                      onChange={(v) => update('yearlyKwh', v)}
                    />
                  )}
                </div>

                {config.supportsStorageToggle && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Storage scenario
                    </label>
                    <p className="text-xs text-gray-400 mb-2.5">
                      See how battery storage could increase self-consumption and savings.
                    </p>
                    <div className="flex bg-gray-100 rounded-lg p-0.5">
                      <button
                        onClick={() => update('storageEnabled', false)}
                        className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold transition-all ${
                          !inputs.storageEnabled
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        <Sun className="w-3.5 h-3.5" />
                        Solar only
                      </button>
                      <button
                        onClick={() => update('storageEnabled', true)}
                        className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold transition-all ${
                          inputs.storageEnabled
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        <Battery className="w-3.5 h-3.5" />
                        With storage
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-2 p-6 md:p-8 lg:p-10 bg-white">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-6 flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#4a9a32] flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 text-white" />
                </div>
                Your results
              </h3>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <ResultCard
                    icon={<Sun className="w-3.5 h-3.5 text-amber-500" />}
                    label="Annual Yield"
                    value={`${fmt(results.annualYieldKwh)} kWh`}
                    sub={`${config.moduleCount} panels / ${results.systemSizeKwp} kWp`}
                  />
                  <ResultCard
                    icon={<BarChart3 className="w-3.5 h-3.5 text-[#4a9a32]" />}
                    label="Self-Consumption"
                    value={`${results.selfConsumptionRate}%`}
                    sub={`${fmt(results.selfConsumedKwh)} kWh used`}
                    accent
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <ResultCard
                    icon={<Zap className="w-3.5 h-3.5 text-[#3d8a28]" />}
                    label="Annual Savings"
                    value={`\u20AC ${fmt(results.annualSavingsEur)}`}
                    sub={`~ \u20AC ${fmt(Math.round(results.annualSavingsEur / 12))} / month`}
                    accent
                  />
                  <ResultCard
                    icon={<Clock className="w-3.5 h-3.5 text-gray-500" />}
                    label="Payback"
                    value={`${results.paybackYears} yr`}
                    sub="estimated"
                  />
                </div>

                <div className="rounded-xl overflow-hidden border border-[#4a9a32]/20 mt-4">
                  <div className="bg-gradient-to-br from-[#3d8a28] to-[#2d6a1c] p-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
                      Estimated Annual Savings
                    </p>
                    <p className="text-3xl font-extrabold tracking-tight">
                      {'\u20AC'} {fmt(results.annualSavingsEur)}
                    </p>
                    <p className="text-sm text-white/70 mt-1">
                      ~ {'\u20AC'} {fmt(Math.round(results.annualSavingsEur / 12))} per month
                    </p>
                    {inputs.storageEnabled && (
                      <p className="text-xs text-white/60 mt-2 flex items-center gap-1.5">
                        <Battery className="w-3.5 h-3.5" />
                        With storage scenario applied
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-[10px] text-gray-400 leading-relaxed mt-5">
                All values are non-binding estimates for orientation purposes only.
                Actual yield and savings depend on installation quality, weather
                conditions, shading, and your personal energy usage pattern.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
