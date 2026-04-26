import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Menu, X, Search, User, Headphones, Star, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import { useState, useRef, useCallback, useEffect } from 'react';
import { useI18n, type Locale } from '../lib/i18n';
import { navItems } from './megaMenuData';
import { SimpleDropdown } from './SimpleDropdown';
import { useAuth } from '../context/AuthContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [customerType, setCustomerType] = useState<'private' | 'business'>('private');
  const [businessCoopOpen, setBusinessCoopOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const businessToggleDesktopRef = useRef<HTMLDivElement | null>(null);
  const businessToggleMobileRef = useRef<HTMLDivElement | null>(null);
  const { locale, setLocale, t } = useI18n();
  const { cartTargetRef, itemCount } = useCart();
  const { user, isAuthenticated, signOut } = useAuth();

  const handleMenuEnter = useCallback((label: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu(label);
  }, []);

  const handleMenuLeave = useCallback(() => {
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  }, []);

  const handleMenuClose = useCallback(() => {
    setActiveMenu(null);
  }, []);

  function handleLocale(l: Locale) {
    setLocale(l);
  }

  useEffect(() => {
    if (!businessCoopOpen) return;
    function handlePointerDown(e: PointerEvent) {
      const t = e.target as Node;
      const desktop = businessToggleDesktopRef.current;
      const mobile = businessToggleMobileRef.current;
      if (desktop?.contains(t) || mobile?.contains(t)) return;
      setBusinessCoopOpen(false);
    }
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [businessCoopOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="bg-[#3a3a3a] text-white text-xs font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2.5 min-h-[2.25rem]">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${i <= 4 ? 'fill-yellow-400 text-yellow-400' : 'fill-yellow-400/70 text-yellow-400/70'}`}
                />
              ))}
              <span className="ml-1.5 font-bold">4,66</span>
            </div>
            <span className="hidden sm:block font-medium">{t('header.returns')}</span>
            <span className="hidden md:block font-medium">{t('header.discount')}</span>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-6 py-3 min-h-[2.75rem]">
            <div className="hidden md:flex items-center shrink-0" ref={businessToggleDesktopRef}>
              <div className="relative">
                <div className="flex rounded-lg overflow-hidden border border-gray-200/90 bg-gray-50/80 text-sm shadow-[0_1px_0_rgba(0,0,0,0.03)]">
                  <button
                    type="button"
                    onClick={() => {
                      setCustomerType('private');
                      setBusinessCoopOpen(false);
                    }}
                    className={`px-5 py-2 font-semibold transition-colors ${
                      customerType === 'private'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {t('header.residential')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomerType('business');
                      setBusinessCoopOpen(true);
                    }}
                    className={`px-5 py-2 font-semibold transition-colors ${
                      customerType === 'business'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {t('header.business')}
                  </button>
                </div>
                {businessCoopOpen && (
                  <div
                    className="absolute left-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-lg border border-gray-200/90 bg-white p-3.5 text-sm leading-relaxed text-gray-700 shadow-lg"
                    role="dialog"
                    aria-label={t('header.business')}
                  >
                    <p className="text-[13px] leading-[1.5]">{t('header.businessCoopMessage')}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="hidden md:flex items-center gap-x-8 gap-y-2 text-sm shrink-0">
              <Link
                to="/contact"
                className="flex items-center gap-2 text-[#2d6b24] hover:text-[#245c1d] font-semibold transition-colors"
              >
                <FileText className="w-4 h-4 shrink-0 opacity-90" />
                {t('header.quoteContact')}
              </Link>
              <a href="#" className="flex items-center gap-2 text-[#2d6b24] hover:text-[#245c1d] font-semibold transition-colors">
                <Headphones className="w-4 h-4 shrink-0 opacity-90" />
                {t('header.customerService')}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 py-4 min-h-[4.5rem] md:gap-8 lg:gap-10">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img src="/logo.png" alt="Zonvia" className="h-[3.25rem] w-auto md:h-14" />
            </Link>

            <div className="hidden md:flex flex-1 justify-center min-w-0 max-w-xl lg:max-w-2xl px-2">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder={t('header.search')}
                  className="w-full h-11 pl-4 pr-12 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 bg-gray-50/50 transition-shadow focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#3d8a28]/25 focus:border-[#3d8a28]/50"
                />
                <button
                  type="button"
                  className="absolute right-1 top-1 bottom-1 w-9 flex items-center justify-center rounded-md text-gray-500 hover:text-gray-800 hover:bg-gray-100/80 transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-[1.15rem] h-[1.15rem]" strokeWidth={2} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1 md:gap-2 shrink-0">
              <div className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-gray-900"
                >
                  <User className="w-[1.1rem] h-[1.1rem]" strokeWidth={2} />
                  {isAuthenticated && user ? `Hi, ${user.firstName}` : 'Sign in'}
                  <ChevronDown className={`h-3.5 w-3.5 transition ${accountMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {accountMenuOpen ? (
                  <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                    {isAuthenticated ? (
                      <>
                        <Link to="/account" onClick={() => setAccountMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 hover:text-[#2d6b24]">
                          My account
                        </Link>
                        <Link to="/account" onClick={() => setAccountMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 hover:text-[#2d6b24]">
                          My orders
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            signOut();
                            setAccountMenuOpen(false);
                          }}
                          className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-700 transition hover:bg-gray-50 hover:text-red-600"
                        >
                          Sign out
                        </button>
                      </>
                    ) : (
                      <>
                        <Link to="/account/login" onClick={() => setAccountMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-50">
                          Sign in
                        </Link>
                        <Link to="/account/register" onClick={() => setAccountMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 hover:text-[#2d6b24]">
                          Create account
                        </Link>
                      </>
                    )}
                  </div>
                ) : null}
              </div>
              <Link
                to="/cart"
                aria-label="Shopping cart"
                className="inline-flex rounded-lg p-2.5 text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                <div ref={cartTargetRef} className="relative inline-flex">
                  <ShoppingCart className="w-[1.35rem] h-[1.35rem]" strokeWidth={2} />
                  {itemCount > 0 ? (
                    <span className="absolute -right-1 -top-1 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-[#3d8a28] px-0.5 text-[10px] font-bold text-white tabular-nums shadow-sm">
                      {itemCount > 99 ? '99+' : itemCount}
                    </span>
                  ) : null}
                </div>
              </Link>
              <div className="hidden md:flex items-center gap-1 pl-2 ml-1 border-l border-gray-200 text-sm text-gray-600 font-medium">
                <button
                  type="button"
                  onClick={() => handleLocale('en')}
                  className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 transition-colors ${locale === 'en' ? 'text-gray-900 font-semibold bg-gray-50' : 'hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  <span className="text-base leading-none">🇬🇧</span>
                  EN
                </button>
                <span className="text-gray-200 select-none" aria-hidden>
                  |
                </span>
                <button
                  type="button"
                  onClick={() => handleLocale('nl')}
                  className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 transition-colors ${locale === 'nl' ? 'text-gray-900 font-semibold bg-gray-50' : 'hover:text-gray-900 hover:bg-gray-50'}`}
                >
                  <span className="text-base leading-none">🇳🇱</span>
                  NL
                </button>
              </div>
              <Link
                to={isAuthenticated ? '/account' : '/account/login'}
                className="md:hidden inline-flex rounded-lg p-2.5 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <User className="w-6 h-6" />
              </Link>
              <button
                type="button"
                className="md:hidden inline-flex rounded-lg p-2.5 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <nav className="hidden md:block bg-[#fafafa] border-b border-gray-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center">
            {navItems.map((item) => {
              if (item.type === 'direct') {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="px-5 py-3.5 lg:px-6 flex items-center text-[13px] font-semibold tracking-wide text-gray-700 hover:text-gray-900 hover:bg-white/90 transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                );
              }

              const hasMega = !!item.showcase;
              return (
                <div
                  key={item.label}
                  className="relative flex"
                  onMouseEnter={() => handleMenuEnter(item.label)}
                  onMouseLeave={handleMenuLeave}
                >
                  <button
                    className={`px-5 py-3.5 lg:px-6 flex items-center gap-2 text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap ${
                      activeMenu === item.label
                        ? 'text-[#2d6b24] bg-white shadow-[inset_0_-2px_0_0_#3d8a28]'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-white/70'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 opacity-70 transition-transform ${activeMenu === item.label ? 'rotate-180' : ''}`} />
                  </button>

                  {activeMenu === item.label && !hasMega && (
                    <div
                      onMouseEnter={() => handleMenuEnter(item.label)}
                      onMouseLeave={handleMenuLeave}
                    >
                      <SimpleDropdown config={item} onClose={handleMenuClose} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {navItems.map((item) => (
          item.type === 'dropdown' && item.showcase && activeMenu === item.label ? (
            <div
              key={item.label}
              onMouseEnter={() => handleMenuEnter(item.label)}
              onMouseLeave={handleMenuLeave}
            >
              <SimpleDropdown config={item} onClose={handleMenuClose} />
            </div>
          ) : null
        ))}
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3">
            <div className="relative w-full mb-4">
              <input
                type="text"
                placeholder={t('header.search')}
                className="w-full h-10 pl-4 pr-12 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button className="absolute right-0 top-0 h-10 w-10 flex items-center justify-center text-gray-500">
                <Search className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4" ref={businessToggleMobileRef}>
              <div className="flex bg-gray-100 rounded-md overflow-hidden border border-gray-300 text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setCustomerType('private');
                    setBusinessCoopOpen(false);
                  }}
                  className={`flex-1 px-4 py-2 font-bold transition-colors ${
                    customerType === 'private'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  {t('header.residential')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCustomerType('business');
                    setBusinessCoopOpen(true);
                  }}
                  className={`flex-1 px-4 py-2 font-bold transition-colors ${
                    customerType === 'business'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  {t('header.business')}
                </button>
              </div>
              {businessCoopOpen && (
                <div
                  className="mt-2 rounded-lg border border-gray-200 bg-white p-3.5 text-sm leading-relaxed text-gray-700 shadow-md"
                  role="dialog"
                  aria-label={t('header.business')}
                >
                  <p className="text-[13px] leading-[1.5]">{t('header.businessCoopMessage')}</p>
                </div>
              )}
            </div>

            <div className="flex bg-gray-100 rounded-md overflow-hidden border border-gray-300 text-sm mb-4">
              <button
                onClick={() => handleLocale('en')}
                className={`flex-1 px-4 py-2 font-bold transition-colors ${
                  locale === 'en' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => handleLocale('nl')}
                className={`flex-1 px-4 py-2 font-bold transition-colors ${
                  locale === 'nl' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                NL
              </button>
            </div>
          </div>

          <nav className="px-4 pb-4 space-y-0.5">
            {navItems.map((item) => {
              if (item.type === 'direct') {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="block py-2.5 text-gray-700 hover:text-gray-900 font-semibold text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label}>
                  <button
                    onClick={() =>
                      setExpandedMobileMenu(expandedMobileMenu === item.label ? null : item.label)
                    }
                    className="w-full flex items-center justify-between py-2.5 text-gray-700 hover:text-gray-900 font-semibold text-sm"
                  >
                    {item.label}
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${
                        expandedMobileMenu === item.label ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {expandedMobileMenu === item.label && (
                    <div className="pl-4 pb-3 space-y-0.5">
                      {item.sections.map((section, si) => (
                        <div key={section.heading || si}>
                          {section.heading && (
                            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mt-2 mb-1.5">
                              {section.heading}
                            </p>
                          )}
                          {section.links.map((link) => (
                            link.download ? (
                              <a
                                key={link.label}
                                href={link.to}
                                download
                                className="block py-1.5 text-sm text-gray-600 hover:text-green-700"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {link.label}
                              </a>
                            ) : (
                              <Link
                                key={link.label}
                                to={link.to}
                                className="block py-1.5 text-sm text-gray-600 hover:text-green-700"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {link.label}
                              </Link>
                            )
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="border-t border-gray-200 px-4 py-3 flex flex-wrap gap-6 text-sm">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 text-green-700 font-bold"
            >
              <FileText className="w-4 h-4" />
              {t('header.quoteContact')}
            </Link>
            <a href="#" className="flex items-center gap-1.5 text-green-700 font-bold">
              <Headphones className="w-4 h-4" />
              {t('header.customerService')}
            </a>
            <Link
              to={isAuthenticated ? '/account' : '/account/login'}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 text-green-700 font-bold"
            >
              <User className="w-4 h-4" />
              {isAuthenticated ? 'My account' : 'Sign in'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
