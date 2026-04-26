import type { ModelsInfo } from '../lib/supabase';

interface ModelsTableProps {
  modelsInfo: ModelsInfo | null;
}

export function ModelsTable({ modelsInfo }: ModelsTableProps) {
  if (!modelsInfo) return null;

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">Models</h2>
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <tbody>
            <tr className="border-b border-gray-200">
              <td className="px-5 py-3.5 bg-gray-50 text-xs font-bold text-gray-700 uppercase tracking-wide w-[40%]">
                Model (Series)
              </td>
              <td className="px-5 py-3.5 text-sm text-gray-900">
                {modelsInfo.model_series}
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3.5 bg-gray-50 text-xs font-bold text-gray-700 uppercase tracking-wide align-top">
                Variants
              </td>
              <td className="px-5 py-3.5 text-sm text-gray-900">
                {modelsInfo.variants.join(' / ')}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
