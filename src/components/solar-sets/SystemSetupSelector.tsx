import { Sun, Battery, Check, Sparkles } from 'lucide-react';

export type SystemSetup = 'solar-only' | 'solar-battery';

export interface BatteryPreset {
  id: string;
  label: string;
  description: string;
  batteries: number;
  recommended?: boolean;
}

export function getBatteryPresetsForPanelCount(panelCount: number): BatteryPreset[] {
  if (panelCount <= 4) {
    return [
      {
        id: 'starter-storage',
        label: 'Good starting storage',
        description: 'Store daytime surplus for evening use',
        batteries: 1,
        recommended: true,
      },
      {
        id: 'extended-storage',
        label: 'More evening usage',
        description: 'Extended coverage through the evening hours',
        batteries: 2,
      },
    ];
  }

  if (panelCount <= 6) {
    return [
      {
        id: 'balanced-storage',
        label: 'Balanced storage',
        description: 'Good match for everyday self-consumption',
        batteries: 1,
      },
      {
        id: 'recommended-storage',
        label: 'Recommended bundle',
        description: 'Covers most evening energy use comfortably',
        batteries: 2,
        recommended: true,
      },
      {
        id: 'extended-storage',
        label: 'Extended storage',
        description: 'Higher self-consumption on longer evenings',
        batteries: 3,
      },
    ];
  }

  if (panelCount <= 10) {
    return [
      {
        id: 'essential-storage',
        label: 'Essential storage',
        description: 'A solid baseline for evening energy use',
        batteries: 2,
      },
      {
        id: 'recommended-storage',
        label: 'Recommended bundle',
        description: 'Balanced match for your system output',
        batteries: 3,
        recommended: true,
      },
      {
        id: 'max-storage',
        label: 'Higher self-consumption',
        description: 'Maximize stored energy and minimize grid use',
        batteries: 4,
      },
    ];
  }

  return [
    {
      id: 'essential-storage',
      label: 'Essential storage',
      description: 'Good starting point for a large system',
      batteries: 3,
    },
    {
      id: 'recommended-storage',
      label: 'Recommended bundle',
      description: 'Strong match for high daily generation',
      batteries: 4,
      recommended: true,
    },
    {
      id: 'max-storage',
      label: 'Maximum independence',
      description: 'Full evening and overnight coverage',
      batteries: 5,
    },
  ];
}

interface SystemSetupSelectorProps {
  setup: SystemSetup;
  onSetupChange: (setup: SystemSetup) => void;
  panelCount: number;
  selectedPresetId: string;
  onPresetChange: (presetId: string) => void;
}

export function SystemSetupSelector({
  setup,
  onSetupChange,
  panelCount,
  selectedPresetId,
  onPresetChange,
}: SystemSetupSelectorProps) {
  const presets = getBatteryPresetsForPanelCount(panelCount);

  const activePreset = presets.find((p) => p.id === selectedPresetId) || presets.find((p) => p.recommended) || presets[0];

  return (
    <div>
      <label className="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-2.5">
        System setup
      </label>
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => onSetupChange('solar-only')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
            setup === 'solar-only'
              ? 'border-gray-900 bg-gray-900 text-white'
              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
          }`}
        >
          <Sun className="w-4 h-4" />
          Solar only
        </button>
        <button
          onClick={() => onSetupChange('solar-battery')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
            setup === 'solar-battery'
              ? 'border-gray-900 bg-gray-900 text-white'
              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
          }`}
        >
          <Battery className="w-4 h-4" />
          Solar + Battery
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          setup === 'solar-battery' ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#f5f5f0] rounded-xl border border-gray-200 p-4 mt-1">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">
              Choose your battery bundle
            </span>
            <span className="text-[10px] font-semibold text-[#3d8a28] bg-[#3d8a28]/10 px-2 py-0.5 rounded-full">
              CBE 2000 Pro &middot; 2.24 kWh each
            </span>
          </div>

          <div className="space-y-2">
            {presets.map((preset) => {
              const isActive = activePreset.id === preset.id;
              return (
                <button
                  key={preset.id}
                  onClick={() => onPresetChange(preset.id)}
                  className={`w-full text-left rounded-xl border-2 p-4 transition-all relative ${
                    isActive
                      ? 'border-gray-900 bg-white shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  {preset.recommended && (
                    <span className="absolute -top-2.5 right-3 inline-flex items-center gap-1 bg-gray-900 text-white text-[10px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      Recommended
                    </span>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        isActive ? 'border-gray-900 bg-gray-900' : 'border-gray-300'
                      }`}>
                        {isActive && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-900">{preset.label}</span>
                        <p className="text-xs text-gray-500 mt-0.5">{preset.description}</p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                      <span className="text-sm font-bold text-gray-900">
                        {preset.batteries} {preset.batteries === 1 ? 'battery' : 'batteries'}
                      </span>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {(preset.batteries * 2.24).toFixed(2)} kWh total
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
