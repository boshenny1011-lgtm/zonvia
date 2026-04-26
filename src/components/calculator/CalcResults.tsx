import { TrendingUp, Sun, Battery, Leaf, ArrowRight, Zap } from 'lucide-react';
import type { CalcResults as Results } from '../../lib/solarCalculator';

interface CalcResultsProps {
  results: Results;
  batteryEnabled: boolean;
}

function fmt(n: number): string {
  return n.toLocaleString('nl-NL');
}

function ResultCard({
  icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-4 transition-all ${
        accent
          ? 'bg-[#f0f9eb] border border-[#4a9a32]/20'
          : 'bg-gray-50 border border-gray-100'
      }`}
    >
      <div className="flex items-center gap-2 mb-2">
        <div
          className={`w-7 h-7 rounded-lg flex items-center justify-center ${
            accent ? 'bg-[#4a9a32]/10' : 'bg-gray-200/60'
          }`}
        >
          {icon}
        </div>
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          {label}
        </span>
      </div>
      <p className={`text-xl font-bold ${accent ? 'text-[#3d8a28]' : 'text-gray-900'}`}>
        {value}
      </p>
      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
    </div>
  );
}

export function CalcResultsPanel({ results, batteryEnabled }: CalcResultsProps) {
  const savings = batteryEnabled ? results.yearlySavingsWithBattery : results.yearlySavings;
  const monthly = batteryEnabled ? results.monthlySavingsWithBattery : results.monthlySavings;
  const selfRate = batteryEnabled ? results.selfConsumptionRateWithBattery : results.selfConsumptionRate;
  const selfKwh = batteryEnabled ? results.selfConsumedKwhWithBattery : results.selfConsumedKwh;
  const payback = batteryEnabled ? results.paybackYearsWithBattery : results.paybackYears;
  const total20 = batteryEnabled ? results.savings20YearsWithBattery : results.savings20Years;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-xl bg-[#4a9a32] flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">Your Results</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ResultCard
          icon={<Sun className="w-3.5 h-3.5 text-amber-500" />}
          label="Annual Yield"
          value={`${fmt(results.annualYieldKwh)} kWh`}
          sub={`${results.panelCount} panels / ${results.systemSizeKw} kWp`}
        />
        <ResultCard
          icon={<Zap className="w-3.5 h-3.5 text-[#4a9a32]" />}
          label="Self-Consumption"
          value={`${selfRate}%`}
          sub={`${fmt(selfKwh)} kWh used`}
          accent
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ResultCard
          icon={<ArrowRight className="w-3.5 h-3.5 text-gray-500" />}
          label="Payback"
          value={`${payback} years`}
          sub="estimated"
        />
        <ResultCard
          icon={<Leaf className="w-3.5 h-3.5 text-emerald-500" />}
          label="CO2 Saved"
          value={`${fmt(results.co2SavingsKg)} kg`}
          sub="per year"
        />
      </div>

      <div className="rounded-xl overflow-hidden border border-[#4a9a32]/20">
        <div className="bg-gradient-to-br from-[#3d8a28] to-[#2d6a1c] p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-1">
            Average Yearly Savings
          </p>
          <p className="text-3xl font-extrabold tracking-tight">{fmt(savings)} EUR</p>
          <p className="text-sm text-white/70 mt-0.5">~ {fmt(monthly)} EUR / month</p>
          {batteryEnabled && results.extraSavingsFromBattery > 0 && (
            <p className="text-xs text-[#8fdc5a] mt-2 flex items-center gap-1.5">
              <Battery className="w-3.5 h-3.5" />
              +{fmt(results.extraSavingsFromBattery)} EUR from battery storage
            </p>
          )}
        </div>
        <div className="bg-[#f0f9eb] px-5 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                20-Year Savings
              </p>
              <p className="text-2xl font-extrabold text-[#3d8a28]">{fmt(total20)} EUR</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 leading-tight">
                incl. 5% annual<br />price increase
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-[10px] text-gray-400 leading-relaxed">
        All values are non-binding estimates for orientation purposes only. Actual yield and
        savings may vary due to shading, weather, alignment, and individual consumption.
      </p>
    </div>
  );
}
