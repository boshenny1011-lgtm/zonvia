import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../../lib/i18n';

const KWH_LEVELS = [2, 4, 8, 12] as const;
export type HomeBatteryKwh = (typeof KWH_LEVELS)[number];

const KWH_IMAGES: Record<HomeBatteryKwh, string> = {
  2: '/home-battery-2kwh.png',
  4: '/home-battery-4kwh.png',
  8: '/home-battery-8kwh.png',
  12: '/home-battery-12kwh.png',
};

/** Homepage second screen: capacity selector + per-kWh copy and imagery. */
export function HomeBatteryChapter() {
  const { t } = useI18n();
  const [kwh, setKwh] = useState<HomeBatteryKwh>(4);

  const prefix = `homeBattery.kwh.${kwh}`;

  return (
    <section className="border-b border-neutral-200/80 bg-[#fafafa]">
      <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-sm">
            <img
              key={kwh}
              src={KWH_IMAGES[kwh]}
              alt=""
              className="h-auto w-full object-contain object-center transition-opacity duration-500"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3d8a28]">{t('homeBattery.kicker')}</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">{t('homeBattery.headline')}</h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-neutral-600">{t('homeBattery.intro')}</p>

            <p className="mt-8 text-[11px] font-semibold uppercase tracking-wide text-neutral-500">{t('homeBattery.selector.label')}</p>
            <div className="mt-3 flex flex-wrap gap-2 border-b border-neutral-200 pb-px">
              {KWH_LEVELS.map((level) => {
                const active = kwh === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setKwh(level)}
                    className={`relative px-3 py-2 text-[14px] font-semibold transition-colors ${
                      active ? 'text-[#3d8a28]' : 'text-neutral-500 hover:text-neutral-800'
                    }`}
                  >
                    {t(`homeBattery.kwh.${level}.label`)}
                    {active ? <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3d8a28]" /> : null}
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-[15px] font-semibold text-neutral-900">{t(`${prefix}.tagline`)}</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-neutral-600">{t(`${prefix}.body`)}</p>
            <ul className="mt-5 space-y-2.5 text-[0.9rem] leading-snug text-neutral-700">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3d8a28]" aria-hidden />
                <span>{t(`${prefix}.b1`)}</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3d8a28]" aria-hidden />
                <span>{t(`${prefix}.b2`)}</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3d8a28]" aria-hidden />
                <span>{t(`${prefix}.b3`)}</span>
              </li>
            </ul>

            <p className="mt-6 text-[12px] leading-relaxed text-neutral-500">{t('homeBattery.disclaimer')}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Link
                to="/battery-storage/upgrade"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#3d8a28] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#347522]"
              >
                {t('homeBattery.cta.primary')}
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
              </Link>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                <Link to="/battery-storage/compare" className="text-neutral-500 transition hover:text-[#3d8a28]">
                  {t('homeBattery.link.compare')}
                </Link>
                <Link to="/battery-storage/setup-finder" className="text-neutral-500 transition hover:text-[#3d8a28]">
                  {t('homeBattery.link.finder')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
