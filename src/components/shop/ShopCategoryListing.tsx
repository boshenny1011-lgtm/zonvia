import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';

export interface ShopListingProduct {
  id: string;
  to: string;
  image: string;
  imageAlt: string;
  title: string;
  /** Shown as “From €…” unless null — use for non-purchase tools */
  priceFrom: number | null;
  /** Small caps line under image, e.g. ZONVIA */
  brandLine?: string;
  /** Filter option ids this row belongs to */
  filterIds: string[];
}

export interface ShopListingFilterOption {
  id: string;
  label: string;
  count: number;
}

export interface ShopListingFilterGroup {
  id: string;
  label: string;
  options: ShopListingFilterOption[];
}

function formatFromEur(n: number) {
  const s = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);
  return `From ${s}`;
}

function FilterGroupBlock({
  group,
  selected,
  onToggle,
  open,
  onOpenToggle,
}: {
  group: ShopListingFilterGroup;
  selected: Set<string>;
  onToggle: (optionId: string) => void;
  open: boolean;
  onOpenToggle: () => void;
}) {
  return (
    <div className="border-b border-neutral-200 pb-4 last:border-0 last:pb-0">
      <button
        type="button"
        onClick={onOpenToggle}
        className="flex w-full items-center justify-between py-2 text-left text-[13px] font-bold text-neutral-900"
      >
        {group.label}
        <ChevronDown className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="mt-2 space-y-2.5 pl-0.5">
          {group.options.map((opt) => {
            const checked = selected.has(opt.id);
            return (
              <li key={opt.id}>
                <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-neutral-800">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(opt.id)}
                    className="mt-0.5 h-[15px] w-[15px] shrink-0 rounded border border-neutral-300 text-[#3d8a28] focus:ring-[#3d8a28]"
                  />
                  <span>
                    {opt.label}{' '}
                    <span className="text-neutral-500">({opt.count})</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function ShopCategoryListing({
  breadcrumbParent,
  breadcrumbParentHref,
  pageTitle,
  filterGroups,
  products,
}: {
  breadcrumbParent: string;
  breadcrumbParentHref: string;
  pageTitle: string;
  filterGroups: ShopListingFilterGroup[];
  products: ShopListingProduct[];
}) {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(filterGroups.map((g) => [g.id, true])),
  );

  const visible = useMemo(() => {
    if (selected.size === 0) return products;
    return products.filter((p) => p.filterIds.some((fid) => selected.has(fid)));
  }, [products, selected]);

  function toggleOption(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <nav className="mb-6 text-[12px] text-neutral-500" aria-label="Breadcrumb">
          <Link to={breadcrumbParentHref} className="hover:text-neutral-800 hover:underline">
            {breadcrumbParent}
          </Link>
          <span className="mx-1.5 text-neutral-300">/</span>
          <span className="text-neutral-700">{pageTitle}</span>
        </nav>

        <h1 className="mb-8 text-[22px] font-bold tracking-tight text-neutral-900 sm:text-[24px]">{pageTitle}</h1>

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
          <aside className="w-full shrink-0 lg:w-[24%] lg:max-w-[280px]">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wide text-neutral-500">Filter</p>
            <div className="space-y-0 rounded-md border border-neutral-200 bg-white p-4">
              {filterGroups.map((group) => (
                <FilterGroupBlock
                  key={group.id}
                  group={group}
                  selected={selected}
                  onToggle={toggleOption}
                  open={openGroups[group.id] ?? true}
                  onOpenToggle={() =>
                    setOpenGroups((o) => ({
                      ...o,
                      [group.id]: !(o[group.id] ?? true),
                    }))
                  }
                />
              ))}
            </div>
          </aside>

          <main className="min-w-0 flex-1">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-10">
              {visible.map((p) => (
                <Link
                  key={p.id}
                  to={p.to}
                  className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d8a28] focus-visible:ring-offset-2"
                >
                  <div className="relative mb-5 flex w-full items-end justify-center px-2">
                    <div
                      className="flex h-[200px] w-full max-w-[260px] items-center justify-center bg-white sm:h-[220px]"
                      style={{
                        background:
                          'linear-gradient(to bottom, rgba(255,255,255,0) 78%, rgba(0,0,0,0.04) 100%)',
                      }}
                    >
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                  <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-500">
                    {p.brandLine ?? 'Zonvia'}
                  </p>
                  <h2 className="mb-3 max-w-[280px] text-[16px] font-bold leading-snug text-neutral-900 sm:text-[17px]">
                    {p.title}
                  </h2>
                  {p.priceFrom != null ? (
                    <p className="text-[15px] font-normal text-neutral-700">{formatFromEur(p.priceFrom)}</p>
                  ) : (
                    <p className="text-[15px] text-neutral-600">Free tool</p>
                  )}
                </Link>
              ))}
            </div>

            {visible.length === 0 && (
              <p className="py-16 text-center text-[15px] text-neutral-500">No sets match the selected filters.</p>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
