import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, Download, Search } from 'lucide-react';

type DatasheetItem = {
  id: string;
  title: string;
  fileName: string;
};

const DATASHEETS: DatasheetItem[] = [
  { id: 'lyra-2500-ac', title: 'CONOW Lyra 2500 AC', fileName: 'lyra-2500-ac.pdf' },
  { id: 'oneho-eq-microinverter-1t1', title: 'OneHo-EQ Microinverter T1T1_Datasheet.pdf', fileName: 'oneho-eq-microinverter-1t1.pdf' },
  { id: 'cbe-2000-pro', title: 'CBE 2000 Pro', fileName: 'cbe-2000-pro.pdf' },
  { id: 'cbe-expansion-battery', title: 'CBE Expansion Battery', fileName: 'cbe-expansion-battery.pdf' },
];

export function DatasheetsPage() {
  const { hash } = useLocation();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!hash) return;
    const id = hash.startsWith('#') ? hash.slice(1) : hash;
    const el = document.getElementById(id);
    if (!el) return;
    // Give the browser a tick to lay out before scrolling.
    window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }, [hash]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DATASHEETS;
    return DATASHEETS.filter((d) => d.title.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="min-h-[calc(100vh-6rem)] bg-[#f7f7f7]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-[260px_1fr] gap-8 items-start">
          {/* Left Filters */}
          <aside className="w-[260px] shrink-0 rounded-2xl bg-white/80 border border-gray-200/70">
            <div className="px-7 py-6">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-gray-900">Product</div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
              <div className="mt-4 space-y-4">
                {[
                  'All',
                  'CONOW Lyra 2500 AC',
                  'OneHo EQ Microinverter 1T1',
                  'CBE 2000 Pro',
                  'CBE Expansion Battery',
                ].map((label, idx) => {
                  const checked = idx === 0;
                  return (
                    <label key={label} className="flex items-center gap-3 cursor-pointer select-none">
                      <div
                        className={[
                          'h-4 w-4 rounded border',
                          checked ? 'border-gray-300 bg-gray-200' : 'border-gray-300 bg-white',
                        ].join(' ')}
                        aria-hidden
                      />
                      <span className="text-sm text-gray-900">{label}</span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-gray-900">Document Type</div>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-gray-900">Language</div>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <section>
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm">
              {/* Search & top controls */}
              <div className="px-8 pt-6 pb-4">
                <div className="relative max-w-[520px] mx-auto">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder=""
                    className="w-full h-10 rounded-full bg-[#f5f5f5] border border-[#ececec] pl-11 pr-4 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-gray-200"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="text-sm text-gray-500">Found {filtered.length} results</div>
                  <div className="flex items-center gap-3">
                    <div className="text-sm text-gray-500">Sort</div>
                    <div className="flex items-center gap-2">
                      <select className="h-10 w-[160px] rounded-full border border-gray-200 bg-white px-4 text-sm text-gray-700">
                        <option>Select</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results list */}
              <div className="px-8 pb-8">
                <div className="space-y-2">
                  {filtered.map((item) => (
                    <div
                      key={item.id}
                      id={item.id}
                      className="flex items-center justify-between gap-6 bg-white rounded-xl px-4 py-3 border border-transparent hover:border-gray-200 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-6 w-6 rounded-sm bg-[#d9413a] grid place-items-center">
                          <div className="h-[10px] w-[8px] bg-white/90 rounded-[1px]" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-gray-900 truncate">{item.title}</div>
                        </div>
                      </div>

                      <a
                        href={`/downloads/${item.fileName}`}
                        download
                        className="flex items-center justify-center h-10 w-10 rounded-lg border border-gray-200 text-gray-900 hover:bg-gray-50 transition-colors"
                        aria-label={`Download ${item.title}`}
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

