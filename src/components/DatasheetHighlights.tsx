import type { DatasheetHighlight } from '../lib/supabase';

interface DatasheetHighlightsProps {
  highlights: DatasheetHighlight[] | null;
  productHighlights: string[] | null;
}

export function DatasheetHighlights({ highlights, productHighlights }: DatasheetHighlightsProps) {
  if (!highlights && !productHighlights) return null;

  return (
    <div>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 lg:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Highlights (from datasheet)
        </h2>
        {highlights && highlights.length > 0 ? (
          <div className="space-y-4">
            {highlights.map((item, idx) => (
              <div key={idx} className="leading-relaxed">
                <span className="font-semibold text-gray-900">{item.label}:</span>{' '}
                <span className="text-gray-700">{item.value}</span>
                {item.extra && (
                  <>
                    {' | '}
                    <span className="font-semibold text-gray-900">{item.extra.split(':')[0]}:</span>{' '}
                    <span className="text-gray-700">{item.extra.includes(':') ? item.extra.split(':').slice(1).join(':').trim() : item.extra}</span>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : productHighlights && productHighlights.length > 0 ? (
          <ul className="space-y-3">
            {productHighlights.map((h, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-700">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {h}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
