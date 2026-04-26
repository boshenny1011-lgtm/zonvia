import { Link } from 'react-router-dom';
import { Battery, Sun, ArrowUpRight } from 'lucide-react';

const SETS = [
  {
    id: 'starter',
    /** Matches `SolarSetsHubPage` / `StarterKitsPage` H1 and mega menu. */
    title: 'Starter Sets',
    eyebrow: 'Home Solar Sets',
    line1: '4 or 6 panels, pitched or flat roof',
    line2: 'Optional CBE 2000 Pro (solar + battery path)',
    price: 3499,
    /** Same as `StarterKitsPage` `PRODUCT_IMAGE` (hero) */
    image: '/smart_solar.jpg',
    to: '/solar-sets/starter-kits',
    cta: 'Starter Sets',
  },
  {
    id: 'fourSix',
    title: '4-6 Panel Sets',
    eyebrow: 'Home Solar Sets',
    line1: '4, 5 or 6 panels, higher daily yield',
    line2: 'CBE 2000 Pro in solar + battery configuration',
    price: 4299,
    /** Same as `FourSixPanelPage` `PRODUCT_IMAGE` (hero) */
    image: '/rooftop.jpg',
    to: '/solar-sets/4-6-panel-sets',
    cta: '4-6 Panel Sets',
  },
] as const;

function formatEur(n: number) {
  return n.toLocaleString('nl-NL', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

/**
 * Visual pattern: wide horizontal “strip” cards (not the same 3-up grid as Lyra’s table layout).
 * Names match destination pages and `megaMenuData` + hub listing titles.
 */
export function CbeCompleteSetsSection() {
  return (
    <section
      className="border-b border-black/[0.06] bg-stone-50/90 py-20 md:py-24"
      aria-label="CBE and Home Solar Sets"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <nav
          className="flex flex-wrap items-center justify-center gap-x-1.5 text-[13px] text-neutral-500"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="hover:text-neutral-800 hover:underline">
            Home
          </Link>
          <span className="text-neutral-300" aria-hidden>
            /
          </span>
          <span className="text-neutral-700">Home Solar Sets</span>
        </nav>
        <h2 className="mt-4 text-balance text-center text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.04em] text-neutral-900 sm:text-3xl">
          CBE 2000 Pro in Home Solar Sets
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-neutral-600">
          TUYA CBE storage pairs with the same two flows as in the top navigation—titles below match
          the pages they open.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-5xl space-y-5 px-4 sm:px-6">
        {SETS.map((set) => (
          <article
            key={set.id}
            className="group overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex flex-col md:flex-row md:items-stretch">
              <div className="relative flex aspect-[16/10] min-h-[180px] w-full items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-50 md:aspect-auto md:w-[42%] md:max-w-none md:border-r md:border-black/[0.08]">
                <img
                  src={set.image}
                  alt=""
                  className="h-full w-full object-contain p-6"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#2a6b22] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                  CBE
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-500">
                  {set.eyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-neutral-900">
                  {set.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
                  <li className="flex gap-3">
                    <Sun
                      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#2a6b22]"
                      strokeWidth={1.5}
                    />
                    {set.line1}
                  </li>
                  <li className="flex gap-3">
                    <Battery
                      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#2a6b22]"
                      strokeWidth={1.5}
                    />
                    {set.line2}
                  </li>
                </ul>
                <p className="mt-4 text-sm text-neutral-500">From approx.</p>
                <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                  <span className="text-2xl font-semibold tabular-nums text-[#b42318]">
                    {'\u20ac'}
                    {formatEur(set.price)}
                  </span>
                  <span className="text-sm text-neutral-500">(indicative on hub)</span>
                </div>
                <div className="mt-5">
                  <Link
                    to={set.to}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-900 transition hover:border-neutral-400 hover:bg-neutral-50 sm:w-auto"
                  >
                    {set.cta}
                    <ArrowUpRight
                      className="h-4 w-4 text-neutral-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
