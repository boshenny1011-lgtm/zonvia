import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check, RotateCcw, Sun, Home, Battery, Zap } from 'lucide-react';
import { getRecommendation, type QuizAnswers, type RoofSize, type StoragePreference, type Recommendation } from '../lib/setupFinder';
import { useI18n } from '../lib/i18n';

type Step = 'solar' | 'roofSize' | 'wantsStorage' | 'storagePreference' | 'result';

interface OptionCardProps {
  icon: React.ReactNode;
  label: string;
  sublabel?: string;
  selected: boolean;
  onClick: () => void;
}

function OptionCard({ icon, label, sublabel, selected, onClick }: OptionCardProps) {
  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center text-center p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
        selected
          ? 'border-[#4a9a32] bg-[#f0f9eb] shadow-sm'
          : 'border-gray-200 bg-white hover:border-[#4a9a32]/30 hover:bg-[#fafdf8]'
      }`}
    >
      {selected && (
        <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#4a9a32] flex items-center justify-center">
          <Check className="w-3 h-3 text-white" />
        </div>
      )}
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${
        selected ? 'bg-[#4a9a32]/10' : 'bg-gray-100'
      }`}>
        {icon}
      </div>
      <span className={`text-sm font-semibold ${selected ? 'text-[#3d8a28]' : 'text-gray-900'}`}>
        {label}
      </span>
      {sublabel && (
        <span className="text-xs text-gray-500 mt-1">{sublabel}</span>
      )}
    </button>
  );
}

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5 mb-6">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-1 rounded-full transition-all duration-300 ${
            i < current
              ? 'w-8 bg-[#4a9a32]'
              : i === current
                ? 'w-8 bg-[#4a9a32]/40'
                : 'w-4 bg-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

function ResultCard({ recommendation, onRestart }: { recommendation: Recommendation; onRestart: () => void }) {
  const { t } = useI18n();

  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 bg-[#4a9a32]/10 text-[#3d8a28] text-xs font-semibold tracking-wider uppercase px-3.5 py-1.5 rounded-full mb-3">
          <Check className="w-3.5 h-3.5" />
          {t('setupFinder.result.badge')}
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">{recommendation.title}</h3>
        <p className="text-gray-500 text-sm">{recommendation.subtitle}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="w-full md:w-2/5 flex-shrink-0">
          <div className="relative bg-gradient-to-br from-[#f0f9eb] to-[#e4f2dc] rounded-xl p-4 overflow-hidden">
            <img
              src={recommendation.image}
              alt={recommendation.title}
              className="w-full h-auto max-h-[220px] object-contain mx-auto drop-shadow-lg"
            />
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1 bg-[#4a9a32] text-white text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full">
                {recommendation.badge}
              </span>
            </div>
          </div>
        </div>

        <div className="w-full md:w-3/5">
          <p className="text-gray-600 text-sm leading-relaxed mb-5">
            {recommendation.description}
          </p>
          <ul className="space-y-2.5 mb-6">
            {recommendation.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#e8f5e0] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-[#3d8a28]" />
                </div>
                <span className="text-sm text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to={recommendation.link}
              className="inline-flex items-center justify-center gap-2 bg-[#4a9a32] text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-[#3d8a28] transition-colors shadow-sm"
            >
              {t('setupFinder.result.viewProduct')}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={onRestart}
              className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-5 py-3 rounded-lg font-semibold text-sm border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t('setupFinder.result.startOver')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SetupFinder() {
  const [step, setStep] = useState<Step>('solar');
  const [answers, setAnswers] = useState<QuizAnswers>({ hasSolar: false });
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const { t } = useI18n();

  function getSteps(): Step[] {
    const steps: Step[] = ['solar'];
    if (answers.hasSolar) {
      steps.push('storagePreference');
    } else {
      steps.push('roofSize', 'wantsStorage');
      if (answers.wantsStorage && answers.roofSize !== 'under5') {
        steps.push('storagePreference');
      }
    }
    steps.push('result');
    return steps;
  }

  function getCurrentStepIndex() {
    return getSteps().indexOf(step);
  }

  function getTotalSteps() {
    return getSteps().length - 1;
  }

  function goNext() {
    const steps = getSteps();
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      const nextStep = steps[currentIndex + 1];
      if (nextStep === 'result') {
        setRecommendation(getRecommendation(answers));
      }
      setStep(nextStep);
    }
  }

  function goBack() {
    const steps = getSteps();
    const currentIndex = steps.indexOf(step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1]);
    }
  }

  function restart() {
    setStep('solar');
    setAnswers({ hasSolar: false });
    setRecommendation(null);
  }

  function handleSolar(hasSolar: boolean) {
    setAnswers({ hasSolar });
    setTimeout(goNext, 300);
  }

  function handleRoofSize(roofSize: RoofSize) {
    setAnswers((prev) => ({ ...prev, roofSize }));
    setTimeout(goNext, 300);
  }

  function handleWantsStorage(wantsStorage: boolean) {
    const updated = { ...answers, wantsStorage };
    setAnswers(updated);

    if (!wantsStorage || answers.roofSize === 'under5') {
      setTimeout(() => {
        setRecommendation(getRecommendation(updated));
        setStep('result');
      }, 300);
    } else {
      setTimeout(goNext, 300);
    }
  }

  function handleStoragePreference(storagePreference: StoragePreference) {
    const updated = { ...answers, storagePreference };
    setAnswers(updated);
    setTimeout(() => {
      setRecommendation(getRecommendation(updated));
      setStep('result');
    }, 300);
  }

  return (
    <section className="py-8 md:py-10 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-[#4a9a32] text-xs font-semibold tracking-widest uppercase mb-3">{t('setupFinder.badge')}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">{t('setupFinder.title')}</h2>
            <p className="text-gray-500 text-[0.95rem] max-w-lg mx-auto leading-relaxed">{t('setupFinder.subtitle')}</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8">
            {step !== 'result' && (
              <StepIndicator current={getCurrentStepIndex()} total={getTotalSteps()} />
            )}

            {step === 'solar' && (
              <div className="animate-fade-in-up">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{t('setupFinder.solar.title')}</h3>
                <p className="text-sm text-gray-500 mb-5">{t('setupFinder.solar.subtitle')}</p>
                <div className="grid grid-cols-2 gap-3">
                  <OptionCard
                    icon={<Sun className="w-5 h-5 text-gray-500" />}
                    label={t('setupFinder.solar.yes')}
                    sublabel={t('setupFinder.solar.yesSub')}
                    selected={false}
                    onClick={() => handleSolar(true)}
                  />
                  <OptionCard
                    icon={<Home className="w-5 h-5 text-gray-500" />}
                    label={t('setupFinder.solar.no')}
                    sublabel={t('setupFinder.solar.noSub')}
                    selected={false}
                    onClick={() => handleSolar(false)}
                  />
                </div>
              </div>
            )}

            {step === 'roofSize' && (
              <div className="animate-fade-in-up">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{t('setupFinder.roof.title')}</h3>
                <p className="text-sm text-gray-500 mb-5">{t('setupFinder.roof.subtitle')}</p>
                <div className="grid grid-cols-2 gap-3">
                  <OptionCard
                    icon={<Home className={`w-5 h-5 ${answers.roofSize === 'under5' ? 'text-[#3d8a28]' : 'text-gray-500'}`} />}
                    label={t('setupFinder.roof.small')}
                    sublabel={t('setupFinder.roof.smallSub')}
                    selected={answers.roofSize === 'under5'}
                    onClick={() => handleRoofSize('under5')}
                  />
                  <OptionCard
                    icon={<Home className={`w-5 h-5 ${answers.roofSize === '5to10' ? 'text-[#3d8a28]' : 'text-gray-500'}`} />}
                    label={t('setupFinder.roof.medium')}
                    sublabel={t('setupFinder.roof.mediumSub')}
                    selected={answers.roofSize === '5to10'}
                    onClick={() => handleRoofSize('5to10')}
                  />
                  <OptionCard
                    icon={<Home className={`w-5 h-5 ${answers.roofSize === '10to15' ? 'text-[#3d8a28]' : 'text-gray-500'}`} />}
                    label={t('setupFinder.roof.large')}
                    sublabel={t('setupFinder.roof.largeSub')}
                    selected={answers.roofSize === '10to15'}
                    onClick={() => handleRoofSize('10to15')}
                  />
                  <OptionCard
                    icon={<Home className={`w-5 h-5 ${answers.roofSize === 'over15' ? 'text-[#3d8a28]' : 'text-gray-500'}`} />}
                    label={t('setupFinder.roof.veryLarge')}
                    sublabel={t('setupFinder.roof.veryLargeSub')}
                    selected={answers.roofSize === 'over15'}
                    onClick={() => handleRoofSize('over15')}
                  />
                </div>
              </div>
            )}

            {step === 'wantsStorage' && (
              <div className="animate-fade-in-up">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{t('setupFinder.storage.title')}</h3>
                <p className="text-sm text-gray-500 mb-5">{t('setupFinder.storage.subtitle')}</p>
                <div className="grid grid-cols-2 gap-3">
                  <OptionCard
                    icon={<Battery className="w-5 h-5 text-gray-500" />}
                    label={t('setupFinder.storage.yes')}
                    sublabel={t('setupFinder.storage.yesSub')}
                    selected={false}
                    onClick={() => handleWantsStorage(true)}
                  />
                  <OptionCard
                    icon={<Sun className="w-5 h-5 text-gray-500" />}
                    label={t('setupFinder.storage.no')}
                    sublabel={t('setupFinder.storage.noSub')}
                    selected={false}
                    onClick={() => handleWantsStorage(false)}
                  />
                </div>
              </div>
            )}

            {step === 'storagePreference' && (
              <div className="animate-fade-in-up">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{t('setupFinder.pref.title')}</h3>
                <p className="text-sm text-gray-500 mb-5">{t('setupFinder.pref.subtitle')}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <OptionCard
                    icon={<Battery className={`w-5 h-5 ${answers.storagePreference === 'simple' ? 'text-[#3d8a28]' : 'text-gray-500'}`} />}
                    label={t('setupFinder.pref.simple')}
                    sublabel={t('setupFinder.pref.simpleSub')}
                    selected={answers.storagePreference === 'simple'}
                    onClick={() => handleStoragePreference('simple')}
                  />
                  <OptionCard
                    icon={<Zap className={`w-5 h-5 ${answers.storagePreference === 'expandable' ? 'text-[#3d8a28]' : 'text-gray-500'}`} />}
                    label={t('setupFinder.pref.expandable')}
                    sublabel={t('setupFinder.pref.expandableSub')}
                    selected={answers.storagePreference === 'expandable'}
                    onClick={() => handleStoragePreference('expandable')}
                  />
                </div>
              </div>
            )}

            {step === 'result' && recommendation && (
              <ResultCard recommendation={recommendation} onRestart={restart} />
            )}

            {step !== 'solar' && step !== 'result' && (
              <div className="mt-5 pt-4 border-t border-gray-100">
                <button
                  onClick={goBack}
                  className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 font-medium transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {t('setupFinder.back')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
