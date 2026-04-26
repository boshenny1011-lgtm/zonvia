import { Link } from 'react-router-dom';
import { ArrowRight, Users, Zap, Home, Battery, CheckCircle2 } from 'lucide-react';
import { useState, useMemo } from 'react';

type HouseholdSize = '1-2' | '3-4' | '5+';
type AnnualUsage = 'low' | 'average' | 'high';
type RoofType = 'pitched' | 'flat' | 'ground';
type BatteryPlan = 'yes' | 'maybe' | 'no';

interface Answers {
  householdSize: HouseholdSize | null;
  annualUsage: AnnualUsage | null;
  roofType: RoofType | null;
  batteryPlan: BatteryPlan | null;
}

interface Recommendation {
  title: string;
  description: string;
  to: string;
  panels: string;
  output: string;
  reason: string;
}

function getRecommendation(answers: Answers): Recommendation | null {
  if (!answers.householdSize || !answers.annualUsage || !answers.roofType || !answers.batteryPlan) {
    return null;
  }

  const { householdSize, annualUsage } = answers;

  if (householdSize === '5+' || annualUsage === 'high') {
    return {
      title: '8-12 Panel Sets',
      description: 'Your household size and energy use call for a higher-output system. An 8-12 panel set provides serious daily generation and is the best foundation for battery storage.',
      to: '/solar-sets/8-12-panel-sets',
      panels: '8-12 panels',
      output: '3,560 - 5,340 Wp',
      reason: 'Recommended for higher consumption households',
    };
  }

  if (householdSize === '3-4' || annualUsage === 'average') {
    return {
      title: '4-6 Panel Sets',
      description: 'A 4-6 panel set is well matched to your household. It provides meaningful daily solar coverage and works well with or without battery storage.',
      to: '/solar-sets/4-6-panel-sets',
      panels: '4-6 panels',
      output: '1,780 - 2,670 Wp',
      reason: 'Recommended for average household consumption',
    };
  }

  return {
    title: 'Starter Kits',
    description: 'A 2-3 panel starter kit is a practical first step for smaller households. You get real solar output with room to expand later.',
    to: '/solar-sets/starter-kits',
    panels: '2-3 panels',
    output: '800 - 1,335 Wp',
    reason: 'Recommended for smaller households and lower usage',
  };
}

const householdOptions: { value: HouseholdSize; label: string; icon: string }[] = [
  { value: '1-2', label: '1-2 persons', icon: '1-2' },
  { value: '3-4', label: '3-4 persons', icon: '3-4' },
  { value: '5+', label: '5+ persons', icon: '5+' },
];

const usageOptions: { value: AnnualUsage; label: string; sub: string }[] = [
  { value: 'low', label: 'Low', sub: '< 2,500 kWh/yr' },
  { value: 'average', label: 'Average', sub: '2,500 - 5,000 kWh/yr' },
  { value: 'high', label: 'High', sub: '> 5,000 kWh/yr' },
];

const roofOptions: { value: RoofType; label: string }[] = [
  { value: 'pitched', label: 'Pitched roof' },
  { value: 'flat', label: 'Flat roof' },
  { value: 'ground', label: 'Garden / ground' },
];

const batteryOptions: { value: BatteryPlan; label: string }[] = [
  { value: 'yes', label: 'Yes, I plan to add storage' },
  { value: 'maybe', label: 'Maybe later' },
  { value: 'no', label: 'Not right now' },
];

export function SetupFinderPage() {
  const [answers, setAnswers] = useState<Answers>({
    householdSize: null,
    annualUsage: null,
    roofType: null,
    batteryPlan: null,
  });

  const recommendation = useMemo(() => getRecommendation(answers), [answers]);
  const answeredCount = Object.values(answers).filter(Boolean).length;
  const allAnswered = answeredCount === 4;

  function update<K extends keyof Answers>(key: K, val: Answers[K]) {
    setAnswers((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center bg-gray-900 px-4 py-1.5 rounded-full mb-4">
            <span className="text-white text-xs font-semibold tracking-widest uppercase">Setup Finder</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">
            Find your ideal solar set
          </h1>
          <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
            Answer four quick questions and we will recommend the right set size for your home.
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-gray-700" />
              </div>
              <label className="text-sm font-bold text-gray-900">How many people live in your household?</label>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {householdOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => update('householdSize', opt.value)}
                  className={`py-3.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                    answers.householdSize === opt.value
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-gray-700" />
              </div>
              <label className="text-sm font-bold text-gray-900">What is your estimated annual electricity usage?</label>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {usageOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => update('annualUsage', opt.value)}
                  className={`py-3.5 rounded-xl text-center border-2 transition-all ${
                    answers.annualUsage === opt.value
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="block text-sm font-semibold">{opt.label}</span>
                  <span className={`block text-xs mt-0.5 ${answers.annualUsage === opt.value ? 'text-gray-400' : 'text-gray-400'}`}>{opt.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Home className="w-4 h-4 text-gray-700" />
              </div>
              <label className="text-sm font-bold text-gray-900">Where will the panels be installed?</label>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {roofOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => update('roofType', opt.value)}
                  className={`py-3.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                    answers.roofType === opt.value
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Battery className="w-4 h-4 text-gray-700" />
              </div>
              <label className="text-sm font-bold text-gray-900">Are you planning to add battery storage?</label>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {batteryOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => update('batteryPlan', opt.value)}
                  className={`py-3.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                    answers.batteryPlan === opt.value
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {!allAnswered && (
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i < answeredCount ? 'w-8 bg-gray-900' : 'w-8 bg-gray-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">{answeredCount} of 4 answered</p>
          </div>
        )}

        {allAnswered && recommendation && (
          <div className="mt-10 bg-[#fafaf8] border border-gray-200 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-[#3d8a28]" />
              <span className="text-xs font-bold text-[#3d8a28] uppercase tracking-wider">Our recommendation</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{recommendation.title}</h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">{recommendation.description}</p>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="text-[11px] font-bold tracking-wider uppercase bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg">
                {recommendation.panels}
              </span>
              <span className="text-[11px] font-bold tracking-wider uppercase bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg">
                {recommendation.output}
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-6">{recommendation.reason}</p>
            <Link
              to={recommendation.to}
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-800 transition-colors"
            >
              View {recommendation.title}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
