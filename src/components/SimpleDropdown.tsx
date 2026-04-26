import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import type { DropdownConfig } from './megaMenuData';

interface SimpleDropdownProps {
  config: DropdownConfig;
  onClose: () => void;
}

export function SimpleDropdown({ config, onClose }: SimpleDropdownProps) {
  if (config.showcase) {
    return <MegaDropdown config={config} onClose={onClose} />;
  }

  return (
    <div className="absolute left-0 top-full z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-2 mt-0 w-56">
      {config.sections.map((section, si) => (
        <div key={section.heading || si}>
          {section.heading && (
            <p className="px-4 pt-1.5 pb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              {section.heading}
            </p>
          )}
          {section.links.map((link) => (
            link.download ? (
              <a
                key={link.label}
                href={link.to}
                download
                onClick={onClose}
                className="block px-4 py-1.5 text-[13px] text-gray-700 hover:text-green-700 hover:bg-gray-50 transition-colors font-medium"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.to}
                onClick={onClose}
                className="block px-4 py-1.5 text-[13px] text-gray-700 hover:text-green-700 hover:bg-gray-50 transition-colors font-medium"
              >
                {link.label}
              </Link>
            )
          ))}
        </div>
      ))}
    </div>
  );
}

function MegaDropdown({ config, onClose }: SimpleDropdownProps) {
  const { showcase } = config;
  if (!showcase) return null;

  return (
    <div className="absolute left-0 right-0 top-full z-50 w-screen" style={{ left: 'calc(-50vw + 50%)' }}>
      <div className="bg-white border-b border-gray-200 shadow-[0_16px_48px_-8px_rgba(0,0,0,0.12)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="grid grid-cols-[280px_1fr] gap-12">
            <div>
              {config.viewAllTo && (
                <Link
                  to={config.viewAllTo}
                  onClick={onClose}
                  className="group flex items-center gap-2 text-[15px] font-bold text-gray-900 hover:text-[#3d8a28] transition-colors mb-5"
                >
                  {config.viewAllLabel}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              )}

              <div className="h-px bg-gray-200 mb-4" />

              <div className="space-y-0.5">
                {config.sections.map((section, si) => (
                  <div key={section.heading || si}>
                    {section.heading && (
                      <p className="pt-2 pb-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                        {section.heading}
                      </p>
                    )}
                    {section.links.map((link) => (
                      link.download ? (
                        <a
                          key={link.label}
                          href={link.to}
                          download
                          onClick={onClose}
                          className="group flex items-center gap-3 px-3 py-3 rounded-lg text-[14px] text-gray-600 hover:text-[#3d8a28] hover:bg-[#f0f7ed] transition-colors font-medium"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#3d8a28] transition-colors" />
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          key={link.label}
                          to={link.to}
                          onClick={onClose}
                          className="group flex items-center gap-3 px-3 py-3 rounded-lg text-[14px] text-gray-600 hover:text-[#3d8a28] hover:bg-[#f0f7ed] transition-colors font-medium"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#3d8a28] transition-colors" />
                          {link.label}
                        </Link>
                      )
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 lg:gap-10 items-start">
              <div className="rounded-2xl overflow-hidden h-[280px] ring-1 ring-black/[0.06] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] bg-gray-100">
                <img
                  src={showcase.image}
                  alt={showcase.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="py-4">
                <h3 className="text-[19px] font-bold text-gray-900 leading-snug mb-3">
                  {showcase.headline}
                </h3>
                <p className="text-[14px] text-gray-500 leading-relaxed mb-6">
                  {showcase.description}
                </p>
                <div className="space-y-3">
                  {showcase.bullets.map((bullet) => (
                    <span key={bullet} className="flex items-center gap-3 text-[13.5px] text-gray-700 font-medium">
                      <span className="w-6 h-6 rounded-full bg-[#eaf5e5] flex items-center justify-center flex-shrink-0">
                        <Check className="w-3.5 h-3.5 text-[#4a9a32]" />
                      </span>
                      {bullet}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
