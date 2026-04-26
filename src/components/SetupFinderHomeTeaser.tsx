import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../lib/i18n';

/** Homepage Setup Finder — full-width, typography-led (no icon). */
export function SetupFinderHomeTeaser() {
  const { t } = useI18n();

  return (
    <section className="border-t border-neutral-200/70 bg-gradient-to-b from-[#fafaf8] via-white to-[#f6f7f4] font-display">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="min-w-0 max-w-2xl lg:max-w-[42rem]">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#3d8a28]">{t('setupFinderHome.badge')}</p>
            <h2 className="text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.035em] text-neutral-900 sm:text-[2rem] md:text-[2.25rem]">
              {t('setupFinderHome.title')}
            </h2>
            <p className="mt-5 text-[1.0625rem] font-normal leading-[1.75] text-neutral-500 md:text-lg md:leading-[1.7]">
              {t('setupFinderHome.subtitle')}
            </p>
          </div>
          <div className="shrink-0 lg:pl-4">
            <Link
              to="/solar-sets/setup-finder"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#3d8a28] px-8 py-4 text-[0.9375rem] font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition hover:bg-[#347522] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d8a28]"
            >
              {t('setupFinderHome.cta')}
              <ArrowRight className="h-[1.05rem] w-[1.05rem] shrink-0" strokeWidth={2.25} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
