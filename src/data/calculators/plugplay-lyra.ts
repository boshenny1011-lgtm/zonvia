import type { CalculatorConfig } from './types';

export const plugplayLyraConfig: CalculatorConfig = {
  productName: 'Plug & Play + Lyra 2500 AC',
  moduleCount: 2,
  modulePowerOptions: [400, 445],
  inverterPower: 800,
  hasStorage: true,
  storageCapacityKwh: 2.56,
  defaultStorageCapacity: 2.56,
  supportsStorageToggle: false,
  panelWarrantyYears: 25,
  inverterWarrantyYears: 25,
  peakEfficiency: 98,
  defaultElectricityPrice: 0.35,
  defaultPrice: 1899,
};
