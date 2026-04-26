import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SetupFinderHomeTeaser } from '../components/SetupFinderHomeTeaser';
import { HeroSection } from '../components/HeroSection';
import { HomeBatteryChapter } from '../components/home/HomeBatteryChapter';

import { useI18n } from '../lib/i18n';

export function HomePage() {
  const { t } = useI18n();

  return (
    <div>
      <HeroSection />

      <HomeBatteryChapter />

      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-14 max-w-2xl mx-auto">
            <p className="text-[#4a9a32] text-xs font-semibold tracking-widest uppercase mb-3">{t('categories.badge')}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">{t('categories.title')}</h2>
            <p className="text-gray-500 text-[0.95rem] leading-relaxed">{t('categories.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Link
              to="/plug-and-play-solar"
              className="group relative rounded-2xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-xl bg-gradient-to-br from-gray-50 to-white flex flex-col h-full"
            >
              <div className="h-1.5 bg-gradient-to-r from-gray-300 to-gray-400" />
              <div className="relative h-48 md:h-52 overflow-hidden bg-gray-100 shrink-0">
                <img
                  src="/plug-play-hero-mega.png"
                  alt=""
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-900 drop-shadow-sm">
                    {t('categories.plugPlay.eyebrow')}
                  </span>
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-gray-800 transition-colors">{t('categories.plugPlay')}</h3>
                <p className="text-gray-600 text-xs font-semibold tracking-wide uppercase mb-4">{t('categories.plugPlay.sub')}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {(['categories.plugPlay.b1', 'categories.plugPlay.b2', 'categories.plugPlay.b3', 'categories.plugPlay.b4'] as const).map((key) => (
                    <li key={key} className="flex items-start gap-2 text-sm text-gray-600 leading-snug">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                      {t(key)}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center text-gray-900 text-sm font-semibold pt-4 border-t border-gray-100">
                  {t('categories.plugPlay.cta')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            <Link
              to="/solar-sets"
              className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col h-full"
              style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #1f1f1f 100%)' }}
            >
              <div className="h-1.5 bg-gradient-to-r from-gray-600 to-gray-400" />
              <div className="relative h-48 md:h-52 overflow-hidden shrink-0">
                <img src="/rooftop.jpg" alt="" className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-95 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white drop-shadow-md">
                    {t('categories.homeSolar.eyebrow')}
                  </span>
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-gray-200 transition-colors">{t('categories.homeSolar')}</h3>
                <p className="text-gray-400 text-xs font-semibold tracking-wide uppercase mb-4">{t('categories.homeSolar.sub')}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {(['categories.homeSolar.b1', 'categories.homeSolar.b2', 'categories.homeSolar.b3', 'categories.homeSolar.b4'] as const).map((key) => (
                    <li key={key} className="flex items-start gap-2 text-sm text-gray-400 leading-snug">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6BBF3B] shrink-0" />
                      {t(key)}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center text-white text-sm font-semibold pt-4 border-t border-white/10">
                  {t('categories.homeSolar.cta')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 font-display md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3d8a28]">{t('whyZonvia.badge')}</p>
            <h2 className="text-[1.65rem] font-semibold leading-[1.2] tracking-[-0.03em] text-neutral-900 sm:text-3xl md:text-[2rem]">
              {t('whyZonvia.title')}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-10">
            <div>
              <h3 className="mb-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-neutral-900">{t('whyZonvia.routes.title')}</h3>
              <p className="text-[0.9375rem] font-normal leading-[1.75] text-neutral-500">{t('whyZonvia.routes.desc')}</p>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-neutral-900">{t('whyZonvia.battery.title')}</h3>
              <p className="text-[0.9375rem] font-normal leading-[1.75] text-neutral-500">{t('whyZonvia.battery.desc')}</p>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-neutral-900">{t('whyZonvia.oneho.title')}</h3>
              <p className="text-[0.9375rem] font-normal leading-[1.75] text-neutral-500">{t('whyZonvia.oneho.desc')}</p>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-neutral-900">{t('whyZonvia.support.title')}</h3>
              <p className="text-[0.9375rem] font-normal leading-[1.75] text-neutral-500">{t('whyZonvia.support.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      <SetupFinderHomeTeaser />

      <section className="py-8 md:py-10 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-5">{t('homeSupport.label')}</p>
          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-3 sm:gap-4 max-w-3xl mx-auto">
            <Link
              to="/product/oneho-eq-microinverter-1t1"
              className="flex-1 text-center sm:text-left rounded-xl border border-gray-200 px-5 py-4 hover:border-[#4a9a32]/40 hover:bg-[#fafdf8] transition-colors"
            >
              <span className="block text-sm font-semibold text-gray-900">{t('homeSupport.oneho')}</span>
              <span className="block text-xs text-gray-500 mt-0.5">{t('homeSupport.oneho.sub')}</span>
            </Link>
            <Link
              to="/mounting-accessories"
              className="flex-1 text-center sm:text-left rounded-xl border border-gray-200 px-5 py-4 hover:border-[#4a9a32]/40 hover:bg-[#fafdf8] transition-colors"
            >
              <span className="block text-sm font-semibold text-gray-900">{t('homeSupport.mounting')}</span>
              <span className="block text-xs text-gray-500 mt-0.5">{t('homeSupport.mounting.sub')}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#3d8a28] rounded-2xl p-8 md:p-11 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">{t('cta.title')}</h2>
            <p className="text-base md:text-lg text-white/85 mb-8 max-w-2xl mx-auto font-medium leading-relaxed">{t('cta.subtitle')}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/plug-and-play-solar"
                className="inline-flex items-center gap-2 bg-white text-[#3d8a28] px-7 py-3.5 rounded-lg font-semibold text-sm hover:bg-gray-50 transition-colors w-full sm:w-auto justify-center"
              >
                {t('cta.primary')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/solar-sets"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/25 text-white px-7 py-3.5 rounded-lg font-semibold text-sm hover:bg-white/15 transition-colors w-full sm:w-auto justify-center"
              >
                {t('cta.secondary')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
