import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useI18n } from '../lib/i18n';

const WA_HREF = 'https://wa.me/31617815338';
const EMAIL = 'info@zonvia.nl';
const PHONE_DISPLAY = '+31 6 17 81 53 38';
const PHONE_TEL = '+31617815338';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const linkClass = 'text-[13px] leading-snug text-zinc-400 transition-colors hover:text-white';
  const sectionTitle = 'mb-4 text-sm font-semibold tracking-tight text-white';

  return (
    <footer className="border-t border-white/[0.06] bg-zinc-950 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 xl:gap-10">
          {/* Brand */}
          <div>
            <div className="mb-5 inline-flex rounded-lg bg-white px-4 py-2.5 shadow-sm">
              <img src="/logo.png" alt="Zonvia" className="h-8 w-auto max-w-[160px] object-contain object-left" />
            </div>
            <p className="text-[13px] leading-relaxed text-zinc-400">{t('footer.brandLine1')}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">{t('footer.brandLine2')}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-5 text-[13px]">
              <a
                href={WA_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-300 transition-colors hover:text-white"
              >
                {t('footer.whatsapp')}
              </a>
              <span className="text-zinc-600" aria-hidden>
                ·
              </span>
              <a href={`mailto:${EMAIL}`} className="font-medium text-zinc-300 transition-colors hover:text-white">
                {t('footer.email')}
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className={sectionTitle}>{t('footer.shop')}</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/plug-and-play-solar" className={linkClass}>
                  {t('footer.plugPlay')}
                </Link>
              </li>
              <li>
                <Link to="/solar-sets" className={linkClass}>
                  {t('footer.homeSolar')}
                </Link>
              </li>
              <li>
                <Link to="/battery-storage" className={linkClass}>
                  {t('footer.batteryStorage')}
                </Link>
              </li>
              <li>
                <Link to="/product/oneho-eq-microinverter-1t1" className={linkClass}>
                  {t('footer.microinverter')}
                </Link>
              </li>
              <li>
                <Link to="/mounting-accessories" className={linkClass}>
                  {t('footer.mounting')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className={sectionTitle}>{t('footer.info')}</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className={linkClass}>
                  {t('footer.aboutUs')}
                </a>
              </li>
              <li>
                <a href="#" className={linkClass}>
                  {t('footer.faq')}
                </a>
              </li>
              <li>
                <a href="#" className={linkClass}>
                  {t('footer.shipping')}
                </a>
              </li>
              <li>
                <a href="#" className={linkClass}>
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a href="#" className={linkClass}>
                  {t('footer.terms')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={sectionTitle}>{t('footer.contact')}</h3>
            <ul className="space-y-3.5 text-[13px]">
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" strokeWidth={1.75} />
                <a href={`mailto:${EMAIL}`} className="text-zinc-300 transition-colors hover:text-white">
                  {EMAIL}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" strokeWidth={1.75} />
                <a href={`tel:${PHONE_TEL}`} className="text-zinc-300 transition-colors hover:text-white">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" strokeWidth={1.75} />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-600">
                    {t('footer.locationLine')}
                  </p>
                  <p className="mt-0.5 text-zinc-400">{t('footer.location')}</p>
                </div>
              </li>
              <li className="pt-1">
                <Link to="/contact" className="text-sm font-medium text-[#6BBF3B] transition-colors hover:text-[#7ecf4d]">
                  {t('header.quoteContact')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.06] pt-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-[13px] text-zinc-500">
              &copy; {year} Zonvia. {t('footer.rights')}
            </p>
            <p className="text-[12px] tracking-wide text-zinc-500">{t('footer.payments')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
