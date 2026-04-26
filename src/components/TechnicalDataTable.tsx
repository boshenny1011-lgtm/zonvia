import type { TechnicalDataRow } from '../lib/supabase';

interface TechnicalDataTableProps {
  technicalData: TechnicalDataRow[] | null;
}

export function TechnicalDataTable({ technicalData }: TechnicalDataTableProps) {
  if (!technicalData || technicalData.length === 0) return null;

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Technical Data (Extract)
      </h2>
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <tbody>
            {technicalData.map((row, idx) => (
              <tr
                key={idx}
                className={idx < technicalData.length - 1 ? 'border-b border-gray-200' : ''}
              >
                <td className="px-5 py-3.5 bg-gray-50 text-xs font-bold text-gray-700 uppercase tracking-wide w-[40%] align-top leading-snug">
                  {row.label}
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-900">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
