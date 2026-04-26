import { ChevronDown, Info } from 'lucide-react';
import type { ChangeEvent, ReactNode } from 'react';

export const pageWrap = 'mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8';

export function formatEur(n: number) {
  return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);
}

/** Mature retail select: light border, subtle radius, custom chevron (Simply Solar–style). */
export function FieldSelect({
  id,
  label,
  required,
  showInfo,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  showInfo?: boolean;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-1.5 text-[13px] font-bold leading-none text-neutral-950">
        <span>
          {label}
          {required ? <span className="font-bold text-neutral-950"> *</span> : null}
        </span>
        {showInfo ? (
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#3d8a28] text-white" title="More information">
            <Info className="h-3 w-3" strokeWidth={2.5} aria-hidden />
          </span>
        ) : null}
      </label>
      <div className="relative mt-2">
        <select
          id={id}
          value={value}
          onChange={onChange}
          className="w-full cursor-pointer appearance-none rounded-md border border-neutral-200 bg-white py-2.5 pl-3 pr-10 text-[15px] text-neutral-900 shadow-none transition-colors hover:border-neutral-300 focus:border-neutral-400 focus:outline-none focus:ring-0"
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" aria-hidden />
      </div>
    </div>
  );
}
