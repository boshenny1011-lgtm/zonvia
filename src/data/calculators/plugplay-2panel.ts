import type { CalculatorConfig } from './types';

export const plugplay2PanelConfig: CalculatorConfig = {
  productName: '2 Panel Plug & Play Kit',
  moduleCount: 2,
  modulePowerOptions: [380, 400, 445],
  inverterPower: 800,
  hasStorage: false,
  supportsStorageToggle: true,
  storageCapacityKwh: 2.56,
  panelWarrantyYears: 25,
  inverterWarrantyYears: 25,
  peakEfficiency: 98,
  defaultElectricityPrice: 0.35,
  defaultPrice: 599,
};
