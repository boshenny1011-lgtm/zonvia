import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const DESTINATION = {
  to: '/plug-and-play-solar/with-battery',
  /** Matches nav label in `megaMenuData.ts` (Plug & Play Solar → this item). */
  menuLabel: 'Plug & Play with Battery',
} as const;

const COMPARISON_ROWS: { k: string; a: string; b: string }[] = [
  { k: 'Storage', a: '2560 Wh LFP', b: '5120 Wh (2560 Wh × 2)' },
  { k: 'Inverter (cont. / peak)', a: '1500 W / 3000 W', b: '—' },
  { k: 'On-grid AC', a: '800 W / 1500 W', b: '800 W / 1500 W' },
  { k: 'Off-grid AC', a: '1500 W', b: 'up to 2400 W' },
  { k: 'Backup', a: '10 ms switchover (UPS class)', b: '—' },
  { k: 'Enclosure', a: 'IP65', b: 'IP65' },
];

/**
 * Specs: manufacturer Lyra 2500 AC (CONOW) public product page.
 * Layout: split visuals + table — distinct from the CBE "two cards + story" block.
 */
export function LyraScalabilitySection() {
  return (
    <section
      className="border-y border-black/[0.06] bg-white py-20 md:py-24"
      aria-label="Lyra single vs parallel"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <nav
          className="flex flex-wrap items-center justify-center gap-x-1.5 text-[13px] text-neutral-500"
          aria-label="Breadcrumb"
        >
          <Link to="/plug-and-play-solar" className="hover:text-neutral-800 hover:underline">
            Plug &amp; Play solar
          </Link>
          <span className="text-neutral-300" aria-hidden>
            /
          </span>
          <span className="text-neutral-700">With battery</span>
        </nav>
        <p className="mt-4 text-center text-[11px] font-medium uppercase tracking-[0.32em] text-neutral-500">
          Lyra 2500 AC · CONOW
        </p>
        <h2 className="mt-2 text-balance text-center text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.04em] text-neutral-900 sm:text-4xl md:text-[2.5rem]">
          One Lyra, or two in parallel
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-[15px] leading-relaxed text-neutral-600">
          Same listing as on the spec sheet: one unit is a complete 2560 Wh path; add a second and
          link them (parallel AC + COM) for 5120 Wh and 2400 W off-grid, coordinated in the app.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-black/[0.08] sm:grid-cols-2">
          <div className="relative aspect-[4/3] border-b border-black/[0.08] bg-gradient-to-b from-neutral-100 to-neutral-100/80 sm:aspect-auto sm:min-h-[220px] sm:border-b-0 sm:border-r">
            <img
              src="/lyra_dpp1.jpg"
              alt="One Lyra 2500 AC"
              className="h-full w-full object-contain p-5"
            />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent px-4 py-3 pt-10">
              <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-white/95">
                One unit
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] bg-gradient-to-b from-neutral-100 to-neutral-100/80 sm:aspect-auto sm:min-h-[220px]">
            <img
              src="/333.jpg"
              alt="Two Lyra 2500 AC in parallel"
              className="h-full w-full object-contain p-5"
            />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent px-4 py-3 pt-10">
              <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-white/95">
                Two in parallel
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-4xl overflow-x-auto px-4 sm:px-6">
        <div className="min-w-[320px] overflow-hidden rounded-2xl border border-black/[0.08]">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="border-b border-black/[0.08] bg-neutral-50 px-4 py-3 text-left text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              Spec comparison
            </caption>
            <thead>
              <tr className="border-b border-black/[0.08] bg-neutral-50/80 text-neutral-800">
                <th scope="col" className="w-[32%] px-4 py-3 font-medium" />
                <th scope="col" className="px-4 py-3 font-medium">
                  One Lyra
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Two (parallel)
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.k}
                  className="border-b border-black/[0.05] last:border-0 odd:bg-white even:bg-neutral-50/40"
                >
                  <th scope="row" className="px-4 py-3.5 pr-2 text-[13px] font-normal text-neutral-500">
                    {row.k}
                  </th>
                  <td className="px-2 py-3.5 text-[13px] text-neutral-800">{row.a}</td>
                  <td className="px-2 py-3.5 text-[13px] text-neutral-800">{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-2xl px-4 sm:px-6">
        <p className="text-center text-sm leading-relaxed text-neutral-600">
          <span className="font-medium text-neutral-800">Also on the sheet: </span>
          solar input up to 2400 W (Pro, per manufacturer), 230 V / 50 Hz, 260 × 440 × 252 mm, 27.7
          kg, &gt;6000 cycles at 25°C, 10-year warranty.
        </p>
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-2 px-4 sm:px-6">
        <p className="text-center text-xs text-neutral-500">
          Bundles and kit configuration for Lyra are on the same flow as the menu:
        </p>
        <Link
          to={DESTINATION.to}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          {DESTINATION.menuLabel}
          <ArrowUpRight
            className="h-4 w-4 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
            aria-hidden
          />
        </Link>
      </div>
    </section>
  );
}
