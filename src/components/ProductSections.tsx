import { Sun, Zap, Battery, Wifi, Shield, TrendingUp, Lightbulb, ArrowRight, Palette, Gauge, PlugZap, Timer, Radio } from 'lucide-react';
import type { PageSection } from '../lib/supabase';

const featureIcons = [Sun, Zap, Battery, Wifi];
const standoutIcons = [TrendingUp, Lightbulb, Battery, Wifi];
const useCaseIcons = [Sun, Sun, Zap, Battery];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
      {children}
    </h2>
  );
}

function KeyFeaturesSection({ section }: { section: Extract<PageSection, { type: 'key_features' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {section.features.map((f, idx) => {
          const Icon = featureIcons[idx % featureIcons.length];
          return (
            <div key={idx} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                <Icon className="w-5 h-5 text-gray-700" />
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function WhyStandoutSection({ section }: { section: Extract<PageSection, { type: 'why_standout' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {section.points.map((p, idx) => {
          const Icon = standoutIcons[idx % standoutIcons.length];
          return (
            <div key={idx} className="flex gap-4">
              <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{p.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SmartEnergySection({ section }: { section: Extract<PageSection, { type: 'smart_energy' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <p className="text-gray-600 leading-relaxed">{section.body}</p>
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white">
          <ul className="space-y-4">
            {section.bullets.map((b, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-200">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ReliabilitySection({ section }: { section: Extract<PageSection, { type: 'reliability' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-8">
        {section.bullets.map((b, idx) => (
          <div key={idx} className="bg-gray-50 rounded-xl p-5 text-center">
            <Shield className="w-6 h-6 text-gray-700 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-800">{b}</p>
          </div>
        ))}
      </div>
      <p className="text-gray-600 leading-relaxed max-w-3xl">{section.body}</p>
    </section>
  );
}

function UseCasesSection({ section }: { section: Extract<PageSection, { type: 'use_cases' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {section.cards.map((card, idx) => {
          const Icon = useCaseIcons[idx % useCaseIcons.length];
          return (
            <div
              key={idx}
              className="bg-gray-50 rounded-2xl p-6 text-center hover:bg-gray-100 transition-colors"
            >
              <Icon className="w-8 h-8 text-gray-700 mx-auto mb-3" />
              <p className="font-medium text-gray-900 text-sm">{card}</p>
            </div>
          );
        })}
      </div>
      <p className="text-gray-600 leading-relaxed max-w-3xl">{section.body}</p>
    </section>
  );
}

function PerformanceSection({ section }: { section: Extract<PageSection, { type: 'performance' }> }) {
  const entries = Object.entries(section.specs);
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="bg-gray-50 rounded-2xl overflow-hidden">
        {entries.map(([key, value], idx) => (
          <div
            key={key}
            className={`flex justify-between items-center px-6 py-4 ${
              idx < entries.length - 1 ? 'border-b border-gray-200' : ''
            }`}
          >
            <span className="text-gray-600">{key}</span>
            <span className="font-semibold text-gray-900">{value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SavingsSection({ section }: { section: Extract<PageSection, { type: 'savings' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 mb-6">
        <p className="text-gray-700 leading-relaxed mb-6">{section.body}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {section.assumptions.map((a, idx) => (
            <div key={idx} className="bg-white rounded-xl p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500 mb-1">{a.label}</p>
              <p className="font-bold text-gray-900">{a.value}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-gray-400 italic">
        * This is an illustrative example scenario based on stated assumptions. Actual results will vary based on location, usage patterns, energy prices, and system configuration.
      </p>
    </section>
  );
}

function RetrofitSection({ section }: { section: Extract<PageSection, { type: 'retrofit' }> }) {
  const retrofitIcons = [Sun, Zap, Battery];
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {section.points.map((p, idx) => {
          const Icon = retrofitIcons[idx % retrofitIcons.length];
          return (
            <div key={idx} className="relative bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{p.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function LifestyleSection({ section }: { section: Extract<PageSection, { type: 'lifestyle' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <p className="text-gray-600 leading-relaxed">{section.body}</p>
        <div className="grid grid-cols-2 gap-4">
          {section.bullets.map((b, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl p-5 flex items-start gap-3">
              <Palette className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
              <span className="text-sm font-medium text-gray-800">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BannerSection({ section }: { section: Extract<PageSection, { type: 'banner' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <img
        src={section.image}
        alt=""
        className="w-full h-auto object-cover rounded-2xl"
      />
    </section>
  );
}

function BackupPerformanceSection({ section }: { section: Extract<PageSection, { type: 'backup_performance' }> }) {
  const perfIcons = [Gauge, PlugZap, Timer, Radio];
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {section.points.map((p, idx) => {
          const Icon = perfIcons[idx % perfIcons.length];
          return (
            <div key={idx} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{p.title}</h3>
              <p className="text-gray-600 leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function TechSnapshotSection({ section }: { section: Extract<PageSection, { type: 'tech_snapshot' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {section.groups.map((group, gIdx) => (
          <div
            key={gIdx}
            className={`bg-gray-50 rounded-2xl overflow-hidden ${
              group.rows.length > 8 ? 'md:col-span-2' : ''
            }`}
          >
            <div className="bg-gray-900 px-6 py-3">
              <h3 className="text-white font-semibold text-sm tracking-wide">{group.group}</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {group.rows.map((row, rIdx) => (
                <div key={rIdx} className="flex justify-between items-start px-6 py-3.5 gap-4">
                  <span className="text-gray-500 text-sm">{row.label}</span>
                  <span className="font-medium text-gray-900 text-sm text-right">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaSection({ section }: { section: Extract<PageSection, { type: 'cta' }> }) {
  return (
    <section className="py-16 border-t border-gray-100">
      <div className="bg-gray-900 rounded-3xl p-10 md:p-14 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{section.title}</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">{section.body}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {section.buttons.map((btn, idx) => (
            <button
              key={idx}
              className={`px-6 py-3 rounded-xl font-semibold text-sm transition-colors flex items-center gap-2 ${
                idx === 0
                  ? 'bg-white text-gray-900 hover:bg-gray-100'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {btn}
              {idx === 0 && <ArrowRight className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductSections({ sections }: { sections: PageSection[] }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {sections.map((section, idx) => {
        switch (section.type) {
          case 'key_features':
            return <KeyFeaturesSection key={idx} section={section} />;
          case 'why_standout':
            return <WhyStandoutSection key={idx} section={section} />;
          case 'smart_energy':
            return <SmartEnergySection key={idx} section={section} />;
          case 'reliability':
            return <ReliabilitySection key={idx} section={section} />;
          case 'use_cases':
            return <UseCasesSection key={idx} section={section} />;
          case 'performance':
            return <PerformanceSection key={idx} section={section} />;
          case 'savings':
            return <SavingsSection key={idx} section={section} />;
          case 'retrofit':
            return <RetrofitSection key={idx} section={section} />;
          case 'lifestyle':
            return <LifestyleSection key={idx} section={section} />;
          case 'banner':
            return <BannerSection key={idx} section={section} />;
          case 'backup_performance':
            return <BackupPerformanceSection key={idx} section={section} />;
          case 'tech_snapshot':
            return <TechSnapshotSection key={idx} section={section} />;
          case 'cta':
            return <CtaSection key={idx} section={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
