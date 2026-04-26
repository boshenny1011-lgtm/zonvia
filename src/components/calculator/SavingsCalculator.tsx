import { useState, useMemo } from 'react';
import { Sun, Battery, RotateCcw, Users, Zap, Moon, ShieldCheck } from 'lucide-react';
import { CalcSlider } from './CalcSlider';
import { CalcSelect } from './CalcSelect';
import { CalcResultsPanel } from './CalcResults';
import {
  calculate,
  type CalcInputs,
  type Location,
  type Orientation,
  type BatteryModel,
} from '../../lib/solarCalculator';

interface SavingsCalculatorProps {
  fixedPanelCount?: number;
  hideRoofArea?: boolean;
  heading?: string;
  subheading?: string;
  contextLine?: string;
}

const DEFAULTS: CalcInputs = {
  roofArea: 12,
  location: 'middle',
  orientation: 'south',
  tiltAngle: 30,
  electricityPrice: 0.35,
  householdSize: 2,
  batteryEnabled: false,
  batteryModel: 'lyra',
};

const LOCATION_OPTIONS = [
  { value: 'north', label: 'Northern Europe' },
  { value: 'middle', label: 'Central Europe' },
  { value: 'south', label: 'Southern Europe' },
];

const ORIENTATION_OPTIONS = [
  { value: 'south', label: 'South (optimal)' },
  { value: 'southeast', label: 'Southeast' },
  { value: 'southwest', label: 'Southwest' },
  { value: 'east', label: 'East' },
  { value: 'west', label: 'West' },
];

const BATTERY_OPTIONS: { id: BatteryModel; name: string; capacity: string }[] = [
  { id: 'lyra', name: 'Lyra 2500 AC', capacity: '2.56 kWh' },
  { id: 'cbe', name: 'CBE 2000 Pro', capacity: '2.0 kWh' },
];

export function SavingsCalculator({
  fixedPanelCount,
  hideRoofArea,
  heading = 'How much can you save?',
  subheading = 'Calculate your personal savings based on your roof, location, and energy usage.',
  contextLine,
}: SavingsCalculatorProps) {
  const [inputs, setInputs] = useState<CalcInputs>(DEFAULTS);

  function update<K extends keyof CalcInputs>(key: K, value: CalcInputs[K]) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  function reset() {
    setInputs(DEFAULTS);
  }

  const calcInputs = useMemo(
    () => (fixedPanelCount ? { ...inputs, fixedPanelCount } : inputs),
    [inputs, fixedPanelCount],
  );
  const results = useMemo(() => calculate(calcInputs), [calcInputs]);

  return (
    <section className="py-14 md:py-18 bg-[#fafbf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#e8f5e0] px-4 py-1.5 rounded-full mb-4">
            <Sun className="w-4 h-4 text-[#3d8a28]" />
            <span className="text-[#3d8a28] text-xs font-semibold tracking-widest uppercase">
              Savings Calculator
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">
            {heading}
          </h2>
          <p className="text-gray-500 text-[0.95rem] max-w-lg mx-auto leading-relaxed">
            {subheading}
          </p>
          {contextLine && (
            <p className="text-sm text-gray-400 max-w-xl mx-auto mt-2">
              {contextLine}
            </p>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-6 md:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-gray-100">
              <div className="flex items-center justify-between mb-7">
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#e8f5e0] flex items-center justify-center">
                    <Sun className="w-4 h-4 text-[#3d8a28]" />
                  </div>
                  Your Setup
                </h3>
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              <div className="space-y-6">
                {!hideRoofArea && (
                  <CalcSlider
                    label="Usable Roof Area"
                    value={inputs.roofArea}
                    min={4}
                    max={40}
                    step={2}
                    displayValue={`${inputs.roofArea} m\u00B2 ~ ${Math.floor(inputs.roofArea / 2)} panels`}
                    onChange={(v) => update('roofArea', v)}
                  />
                )}

                <div className="grid grid-cols-2 gap-4">
                  <CalcSelect
                    label="Location"
                    value={inputs.location}
                    options={LOCATION_OPTIONS}
                    onChange={(v) => update('location', v as Location)}
                  />
                  <CalcSelect
                    label="Orientation"
                    value={inputs.orientation}
                    options={ORIENTATION_OPTIONS}
                    onChange={(v) => update('orientation', v as Orientation)}
                  />
                </div>

                <CalcSlider
                  label="Tilt Angle"
                  value={inputs.tiltAngle}
                  min={0}
                  max={60}
                  step={5}
                  displayValue={`${inputs.tiltAngle}\u00B0`}
                  onChange={(v) => update('tiltAngle', v)}
                />

                <CalcSlider
                  label="Electricity Price"
                  value={inputs.electricityPrice}
                  min={0.2}
                  max={0.6}
                  step={0.01}
                  displayValue={`${inputs.electricityPrice.toFixed(2)} EUR/kWh`}
                  onChange={(v) => update('electricityPrice', v)}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Household Size
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <button
                        key={n}
                        onClick={() => update('householdSize', n)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          inputs.householdSize === n
                            ? 'bg-[#4a9a32] text-white shadow-sm'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <Users className="w-3.5 h-3.5 mx-auto mb-0.5" />
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className={`rounded-xl border-2 transition-all ${
                    inputs.batteryEnabled
                      ? 'border-[#4a9a32]/30 bg-[#f7fdf4]'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                            inputs.batteryEnabled ? 'bg-[#4a9a32]/10' : 'bg-gray-200/60'
                          }`}
                        >
                          <Battery
                            className={`w-4.5 h-4.5 ${
                              inputs.batteryEnabled ? 'text-[#3d8a28]' : 'text-gray-400'
                            }`}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            Add Battery Storage
                          </p>
                          <p className="text-xs text-gray-500">
                            {inputs.batteryEnabled
                              ? `${results.selfConsumptionRateWithBattery}% self-consumption`
                              : 'Boost self-consumption up to 90%'}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => update('batteryEnabled', !inputs.batteryEnabled)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          inputs.batteryEnabled ? 'bg-[#4a9a32]' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                            inputs.batteryEnabled ? 'translate-x-6' : 'translate-x-0.5'
                          }`}
                        />
                      </button>
                    </div>

                    {inputs.batteryEnabled && (
                      <div className="mt-4 space-y-3">
                        <div className="flex gap-2">
                          {BATTERY_OPTIONS.map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => update('batteryModel', opt.id)}
                              className={`flex-1 p-3 rounded-xl border-2 text-left transition-all ${
                                inputs.batteryModel === opt.id
                                  ? 'border-[#4a9a32] bg-white shadow-sm'
                                  : 'border-gray-200 bg-white hover:border-gray-300'
                              }`}
                            >
                              <p className="text-sm font-bold text-gray-900">{opt.name}</p>
                              <p className="text-xs text-gray-500">{opt.capacity}</p>
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500 pt-1">
                          <span className="flex items-center gap-1">
                            <Zap className="w-3 h-3 text-[#4a9a32]" />
                            Up to +80% self-consumption
                          </span>
                          <span className="flex items-center gap-1">
                            <Moon className="w-3 h-3 text-[#4a9a32]" />
                            Power at night
                          </span>
                          <span className="flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-[#4a9a32]" />
                            Independent
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 lg:p-10 bg-white">
              <CalcResultsPanel
                results={results}
                batteryEnabled={inputs.batteryEnabled}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
