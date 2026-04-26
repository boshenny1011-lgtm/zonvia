import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

type Step = 'intro' | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'result';

interface Answers {
  hasSolar?: boolean;
  priority?: 'simplicity' | 'control' | 'savings';
  usage?: 'light' | 'moderate' | 'heavy';
  installation?: 'very' | 'somewhat' | 'not';
  scale?: 'compact' | 'scalable';
}

const LYRA = {
  name: 'CONOW Lyra 2500 AC',
  slug: 'lyra-2500-ac',
  image: '/lyra_dpp1.jpg',
};

const CBE = {
  name: 'CBE 2000 Pro',
  slug: 'cbe-2000-pro',
  image: '/CBE(1).png',
};

function scoreAnswers(answers: Answers): 'lyra' | 'cbe' {
  let lyraScore = 0;
  let cbeScore = 0;

  if (answers.hasSolar === true) lyraScore += 2;
  if (answers.hasSolar === false) cbeScore += 1;

  if (answers.priority === 'simplicity') lyraScore += 2;
  if (answers.priority === 'control') cbeScore += 2;
  if (answers.priority === 'savings') cbeScore += 1;

  if (answers.usage === 'light') lyraScore += 2;
  if (answers.usage === 'moderate') lyraScore += 1;
  if (answers.usage === 'heavy') cbeScore += 2;

  if (answers.installation === 'very') lyraScore += 2;
  if (answers.installation === 'somewhat') lyraScore += 1;
  if (answers.installation === 'not') cbeScore += 1;

  if (answers.scale === 'compact') lyraScore += 2;
  if (answers.scale === 'scalable') cbeScore += 2;

  return lyraScore >= cbeScore ? 'lyra' : 'cbe';
}

export function BatterySetupFinderPage() {
  const [step, setStep] = useState<Step>('intro');
  const [answers, setAnswers] = useState<Answers>({});
  const [transitioning, setTransitioning] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goTo = useCallback((next: Step) => {
    setVisible(false);
    setTransitioning(true);
    setTimeout(() => {
      setStep(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setTimeout(() => {
        setVisible(true);
        setTransitioning(false);
      }, 50);
    }, 400);
  }, []);

  const selectAnswer = useCallback(
    (key: keyof Answers, value: Answers[keyof Answers], next: Step) => {
      setAnswers((prev) => ({ ...prev, [key]: value }));
      goTo(next);
    },
    [goTo]
  );

  const result = scoreAnswers(answers);
  const recommended = result === 'lyra' ? LYRA : CBE;
  const other = result === 'lyra' ? CBE : LYRA;

  const stepNumber =
    step === 'q1' ? 1 : step === 'q2' ? 2 : step === 'q3' ? 3 : step === 'q4' ? 4 : step === 'q5' ? 5 : 0;
  const totalSteps = 5;

  return (
    <div className="min-h-screen bg-white">
      <div
        className={`transition-opacity duration-400 ${
          visible && !transitioning ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {step === 'intro' && <IntroSection onStart={() => goTo('q1')} />}

        {step !== 'intro' && step !== 'result' && (
          <QuestionLayout
            stepNumber={stepNumber}
            totalSteps={totalSteps}
            onBack={() => {
              const prev: Record<string, Step> = {
                q1: 'intro',
                q2: 'q1',
                q3: 'q2',
                q4: 'q3',
                q5: 'q4',
              };
              goTo(prev[step] || 'intro');
            }}
          >
            {step === 'q1' && (
              <QuestionBlock
                label="Current Setup"
                question="Do you already have solar panels installed?"
                subtitle="This helps us understand whether you need storage as an upgrade or as part of a new system."
                options={[
                  {
                    text: 'Yes, I have solar panels',
                    detail: 'I want to add battery storage to my existing setup',
                    onClick: () => selectAnswer('hasSolar', true, 'q2'),
                  },
                  {
                    text: 'No, not yet',
                    detail: 'I am planning a new solar and storage setup',
                    onClick: () => selectAnswer('hasSolar', false, 'q2'),
                  },
                ]}
              />
            )}
            {step === 'q2' && (
              <QuestionBlock
                label="Your Priority"
                question="What matters most to you?"
                subtitle="Everyone has different reasons for choosing battery storage. Pick the one closest to yours."
                options={[
                  {
                    text: 'Simplicity and ease of use',
                    detail: 'I want something that works without complexity',
                    onClick: () => selectAnswer('priority', 'simplicity', 'q3'),
                  },
                  {
                    text: 'Full control over my energy',
                    detail: 'I want smart scheduling, load management, and flexibility',
                    onClick: () => selectAnswer('priority', 'control', 'q3'),
                  },
                  {
                    text: 'Maximum cost savings',
                    detail: 'I want to reduce my electricity bill as much as possible',
                    onClick: () => selectAnswer('priority', 'savings', 'q3'),
                  },
                ]}
              />
            )}
            {step === 'q3' && (
              <QuestionBlock
                label="Energy Usage"
                question="What best describes your home energy use?"
                subtitle="This helps us match you with the right storage capacity."
                options={[
                  {
                    text: 'Light usage',
                    detail: 'Small household, 1-2 people, modest energy needs',
                    onClick: () => selectAnswer('usage', 'light', 'q4'),
                  },
                  {
                    text: 'Moderate usage',
                    detail: 'Average family home, regular appliance use',
                    onClick: () => selectAnswer('usage', 'moderate', 'q4'),
                  },
                  {
                    text: 'Heavy usage',
                    detail: 'Large household, heat pump, EV charging, or high consumption',
                    onClick: () => selectAnswer('usage', 'heavy', 'q4'),
                  },
                ]}
              />
            )}
            {step === 'q4' && (
              <QuestionBlock
                label="Installation"
                question="How important is simple installation to you?"
                subtitle="Some systems require more setup than others. This helps us find the right fit."
                options={[
                  {
                    text: 'Very important',
                    detail: 'I want plug-and-play simplicity with minimal setup',
                    onClick: () => selectAnswer('installation', 'very', 'q5'),
                  },
                  {
                    text: 'Somewhat important',
                    detail: 'I am open to a slightly more involved setup for better features',
                    onClick: () => selectAnswer('installation', 'somewhat', 'q5'),
                  },
                  {
                    text: 'Not a major concern',
                    detail: 'I am willing to invest in a proper installation for maximum benefit',
                    onClick: () => selectAnswer('installation', 'not', 'q5'),
                  },
                ]}
              />
            )}
            {step === 'q5' && (
              <QuestionBlock
                label="Storage Type"
                question="Are you looking for compact or scalable storage?"
                subtitle="This is the final step. Choose what fits your long-term energy plans."
                options={[
                  {
                    text: 'Compact and fixed',
                    detail: 'A single unit that covers my current needs',
                    onClick: () => selectAnswer('scale', 'compact', 'result'),
                  },
                  {
                    text: 'Scalable and expandable',
                    detail: 'I want to start small and add more capacity over time',
                    onClick: () => selectAnswer('scale', 'scalable', 'result'),
                  },
                ]}
              />
            )}
          </QuestionLayout>
        )}

        {step === 'result' && (
          <ResultSection
            result={result}
            recommended={recommended}
            other={other}
            answers={answers}
            onRestart={() => {
              setAnswers({});
              goTo('intro');
            }}
          />
        )}
      </div>
    </div>
  );
}

function IntroSection({ onStart }: { onStart: () => void }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28 md:pt-32 md:pb-36">
          <div className="max-w-3xl">
            <p className="text-[11px] tracking-[0.3em] uppercase text-gray-400 font-medium mb-6">
              Battery Storage
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-gray-900 tracking-[-0.04em] leading-[1.1] mb-6">
              Find the right battery setup for your home
            </h1>
            <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed max-w-2xl mb-14">
              Answer a few simple questions and get a recommended storage route for your solar setup.
            </p>

            <button
              onClick={onStart}
              className="inline-flex items-center justify-center px-10 py-4 bg-gray-900 text-white text-sm font-medium tracking-wide rounded-lg hover:bg-gray-800 transition-colors"
            >
              Start Setup Finder
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            How It Works
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-20">
            5 questions. One clear recommendation.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-0 border-t border-gray-200">
            {[
              ['Your current setup', 'We ask whether you already have solar panels installed.'],
              ['Your priorities', 'Tell us what matters most: simplicity, control, or savings.'],
              ['Your energy use', 'We match storage capacity to your household consumption.'],
              ['Installation preference', 'How much setup are you comfortable with?'],
              ['Storage type', 'Compact and fixed, or scalable for the future?'],
            ].map(([title, desc], idx) => (
              <div
                key={idx}
                className="py-10 md:px-6 border-b md:border-b-0 md:border-r border-gray-200 last:border-0"
              >
                <p className="text-[11px] text-gray-300 uppercase tracking-[0.15em] font-medium mb-4 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="text-base font-medium text-gray-900 tracking-[-0.01em] mb-2">
                  {title}
                </h3>
                <p className="text-sm text-gray-500 leading-[1.7] font-light">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[21/9] rounded-xl overflow-hidden">
            <img
              src="/u9239834886_premium_ecommerce_hero_banner_modern_european_fam_f2bd38f7-6cb0-4db7-b045-953674e47dc4_2.png"
              alt="Family with solar panels"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
                Two Routes
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
                We will recommend one of two battery options
              </h2>
              <p className="text-base text-gray-500 font-light leading-[1.8]">
                Based on your answers, we match you with the battery that best fits your current
                situation, energy goals, and installation preferences.
              </p>
            </div>

            <div className="space-y-0">
              {[
                [LYRA.name, 'Compact AC-coupled battery. Ideal for simple upgrades and smaller setups.'],
                [CBE.name, 'Scalable smart storage. Built for deeper energy independence and growing systems.'],
              ].map(([title, desc], idx) => (
                <div key={idx} className="py-8 border-b border-gray-200 last:border-0 first:border-t">
                  <p className="text-[11px] text-gray-300 uppercase tracking-[0.15em] font-medium mb-3 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-lg font-medium text-gray-900 tracking-[-0.01em] mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-[1.7] font-light">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function QuestionLayout({
  stepNumber,
  totalSteps,
  onBack,
  children,
}: {
  stepNumber: number;
  totalSteps: number;
  onBack: () => void;
  children: React.ReactNode;
}) {
  const progress = (stepNumber / totalSteps) * 100;

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-gray-100">
        <div
          className="h-full bg-gray-900 transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="text-xs text-gray-400 hover:text-gray-700 transition-colors tracking-wide uppercase font-medium"
          >
            &larr; Back
          </button>
          <span className="text-[11px] text-gray-300 tabular-nums tracking-wide font-medium">
            {stepNumber} / {totalSteps}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-32">
        {children}
      </div>
    </div>
  );
}

interface OptionDef {
  text: string;
  detail: string;
  onClick: () => void;
}

function QuestionBlock({
  label,
  question,
  subtitle,
  options,
}: {
  label: string;
  question: string;
  subtitle: string;
  options: OptionDef[];
}) {
  return (
    <div>
      <p className="text-[11px] tracking-[0.3em] uppercase text-gray-400 font-medium mb-6">
        {label}
      </p>
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-[-0.03em] leading-[1.15] mb-4">
        {question}
      </h2>
      <p className="text-base md:text-lg text-gray-500 font-light leading-relaxed mb-16 max-w-2xl">
        {subtitle}
      </p>

      <div className="space-y-0">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={opt.onClick}
            className="w-full text-left group border-b border-gray-200 first:border-t py-7 md:py-8 hover:bg-[#fafafa] transition-colors px-2 md:px-4"
          >
            <div className="flex items-start justify-between gap-8">
              <div className="flex items-start gap-6">
                <span className="text-[11px] text-gray-300 tabular-nums font-medium tracking-wide flex-shrink-0 pt-1">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="text-base md:text-lg font-medium text-gray-900 tracking-[-0.01em] mb-1 group-hover:text-gray-700 transition-colors">
                    {opt.text}
                  </p>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    {opt.detail}
                  </p>
                </div>
              </div>
              <span className="text-gray-300 group-hover:text-gray-900 group-hover:translate-x-1 transition-all flex-shrink-0 pt-1">
                &rarr;
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultSection({
  result,
  recommended,
  other,
  answers,
  onRestart,
}: {
  result: 'lyra' | 'cbe';
  recommended: typeof LYRA;
  other: typeof LYRA;
  answers: Answers;
  onRestart: () => void;
}) {
  const isLyra = result === 'lyra';

  const explanation = isLyra
    ? 'Based on your answers, the Lyra 2500 AC is the best match for your setup. It offers a simple, compact storage solution that integrates with existing solar systems with minimal effort.'
    : 'Based on your answers, the CBE 2000 Pro is the best match for your needs. It provides scalable, intelligent storage with advanced energy management for households that want deeper control and room to grow.';

  const bestFor = isLyra
    ? [
        'Homeowners with existing solar panels looking to add storage',
        'Households that value simplicity and fast installation',
        'Smaller energy setups or first-time battery buyers',
        'Anyone who wants to start storing solar energy without overhauling their system',
      ]
    : [
        'Households planning a new or growing solar installation',
        'Users who want advanced scheduling and smart load management',
        'Larger homes with higher energy consumption',
        'Anyone looking for expandable storage that scales with their needs',
      ];

  return (
    <>
      <section className="bg-[#0a0a0a] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 font-medium mb-6">
                Your Recommendation
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-white/20 font-medium mb-4">
                Best Match
              </p>
              <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-[-0.04em] leading-[1.1] mb-6">
                {recommended.name}
              </h1>
              <p className="text-base md:text-lg text-white/45 font-light leading-[1.8] mb-12 max-w-xl">
                {explanation}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to={`/product/${recommended.slug}`}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-sm font-medium tracking-wide rounded-lg hover:bg-gray-100 transition-colors"
                >
                  View {recommended.name}
                </Link>
                <Link
                  to="/battery-storage/compare"
                  className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white text-sm font-medium tracking-wide rounded-lg hover:bg-white/5 transition-colors"
                >
                  Compare Batteries
                </Link>
              </div>
            </div>

            <div className="bg-white/[0.04] rounded-xl border border-white/[0.06] overflow-hidden">
              <div className="aspect-[4/3] flex items-center justify-center p-10">
                <img
                  src={recommended.image}
                  alt={recommended.name}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            Why This Battery
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6 max-w-2xl">
            {recommended.name} is best for
          </h2>
          <p className="text-base text-gray-500 font-light leading-[1.8] max-w-2xl mb-20">
            Your answers pointed toward a battery that matches these characteristics.
          </p>

          <div className="space-y-0">
            {bestFor.map((reason, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-8 border-b border-gray-200 first:border-t"
              >
                <div className="md:col-span-1">
                  <span className="text-[11px] text-gray-300 tabular-nums font-medium tracking-wide">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="md:col-span-11">
                  <p className="text-base text-gray-900 font-light leading-relaxed">
                    {reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[21/9] rounded-xl overflow-hidden">
            <img
              src="/u9239834886_A_premium_cinematic_smart_home_battery_storage_sc_710ead9c-4ffa-47a8-a04c-9701c8e6b341_0.png"
              alt="Smart home battery storage"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <YourAnswersSummary answers={answers} />

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            Also Consider
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-20">
            The other option
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="bg-[#f5f5f5] rounded-xl overflow-hidden">
              <div className="aspect-[4/3] flex items-center justify-center p-10">
                <img
                  src={other.image}
                  alt={other.name}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 tracking-[-0.02em] mb-4">
                {other.name}
              </h3>
              <p className="text-base text-gray-500 font-light leading-[1.8] mb-10">
                {isLyra
                  ? 'If you are planning to expand your solar system in the future or want advanced energy scheduling with scalable storage, the CBE 2000 Pro offers a more powerful long-term solution.'
                  : 'If you prefer a simpler, more affordable entry into battery storage that plugs into your existing system with minimal setup, the Lyra 2500 AC is a great alternative.'}
              </p>
              <Link
                to={`/product/${other.slug}`}
                className="inline-flex items-center text-sm font-medium text-gray-900 tracking-wide hover:text-gray-600 transition-colors group"
              >
                <span>View {other.name}</span>
                <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="relative bg-[#0a0a0a] rounded-2xl overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-3xl" />
            </div>

            <div className="relative px-8 md:px-16 py-16 md:py-20">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
                <div className="max-w-xl">
                  <p className="text-[11px] tracking-[0.25em] uppercase text-white/30 font-medium mb-6">
                    Not Sure Yet?
                  </p>
                  <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-[-0.03em] mb-4">
                    Take the quiz again, or compare both batteries side by side
                  </h2>
                  <p className="text-base text-white/40 font-light leading-[1.8]">
                    Your needs might change. Feel free to retake the setup finder or explore
                    the full comparison page for a detailed breakdown.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
                  <button
                    onClick={onRestart}
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-sm font-medium tracking-wide rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Restart Setup Finder
                  </button>
                  <Link
                    to="/battery-storage/compare"
                    className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white text-sm font-medium tracking-wide rounded-lg hover:bg-white/5 transition-colors"
                  >
                    Compare Batteries
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function YourAnswersSummary({ answers }: { answers: Answers }) {
  const rows: { label: string; value: string }[] = [];

  if (answers.hasSolar !== undefined) {
    rows.push({
      label: 'Existing solar panels',
      value: answers.hasSolar ? 'Yes' : 'No',
    });
  }
  if (answers.priority) {
    const map = { simplicity: 'Simplicity and ease of use', control: 'Full control over energy', savings: 'Maximum cost savings' };
    rows.push({ label: 'Top priority', value: map[answers.priority] });
  }
  if (answers.usage) {
    const map = { light: 'Light usage', moderate: 'Moderate usage', heavy: 'Heavy usage' };
    rows.push({ label: 'Energy usage', value: map[answers.usage] });
  }
  if (answers.installation) {
    const map = { very: 'Very important', somewhat: 'Somewhat important', not: 'Not a major concern' };
    rows.push({ label: 'Simple installation', value: map[answers.installation] });
  }
  if (answers.scale) {
    const map = { compact: 'Compact and fixed', scalable: 'Scalable and expandable' };
    rows.push({ label: 'Storage type', value: map[answers.scale] });
  }

  if (rows.length === 0) return null;

  return (
    <section className="py-24 md:py-32 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
              Your Answers
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-[-0.03em] mb-6">
              Here is what you told us
            </h2>
            <p className="text-base text-gray-500 font-light leading-[1.8]">
              These are the inputs we used to generate your recommendation.
              If something does not look right, you can retake the quiz.
            </p>
          </div>

          <div>
            {rows.map((row, idx) => (
              <div
                key={idx}
                className="flex justify-between items-baseline py-5 border-b border-gray-200 first:border-t"
              >
                <span className="text-sm text-gray-500 font-light pr-6">{row.label}</span>
                <span className="text-sm font-medium text-gray-900 text-right">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
