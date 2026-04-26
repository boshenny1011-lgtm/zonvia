import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n';

const SUPPORT_EMAIL = 'info@zonvia.nl';
const mailSubject = encodeURIComponent('Quote request');

export function ContactQuotePage() {
  const { t } = useI18n();
  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${mailSubject}`;

  return (
    <div className="min-h-screen bg-white">
      <section className="border-b border-gray-100 bg-[#fafafa]">
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gray-400">{t('contact.kicker')}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-gray-900 sm:text-4xl">
            {t('contact.title')}
          </h1>
          <p className="mt-4 text-base font-light leading-relaxed text-gray-600">{t('contact.intro')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{t('contact.howTitle')}</h2>
            <p className="mt-2 text-sm font-light leading-relaxed text-gray-600">{t('contact.howBody')}</p>
          </div>
          <div className="mt-8 border-t border-gray-100 pt-8">
            <p className="text-sm font-medium text-gray-900">{t('contact.emailCta')}</p>
            <a
              href={mailto}
              className="mt-3 inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              {SUPPORT_EMAIL}
            </a>
            <p className="mt-4 text-xs font-light text-gray-500">{t('contact.responseHint')}</p>
          </div>
        </div>
        <p className="mt-10 text-center text-sm text-gray-500">
          <Link to="/" className="text-[#2d6b24] font-medium hover:underline">
            {t('contact.backHome')}
          </Link>
        </p>
      </section>
    </div>
  );
}
