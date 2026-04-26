export type Location = 'north' | 'middle' | 'south';
export type Orientation = 'south' | 'southeast' | 'southwest' | 'east' | 'west';

export interface CalculatorConfig {
  productName: string;
  moduleCount: number;
  modulePowerOptions: number[];
  inverterPower: number;
  hasStorage: boolean;
  storageCapacityKwh?: number;
  defaultStorageCapacity?: number;
  defaultElectricityPrice: number;
  panelWarrantyYears: number;
  inverterWarrantyYears: number;
  peakEfficiency: number;
  defaultPrice?: number;
  supportsStorageToggle?: boolean;
}

export interface SavingsInputs {
  modulePower: number;
  location: Location;
  orientation: Orientation;
  tiltAngle: number;
  electricityPrice: number;
  consumptionMode: 'persons' | 'kwh';
  householdPersons: number;
  yearlyKwh: number;
  storageEnabled: boolean;
  storageCapacityKwh: number;
}

export interface SavingsResults {
  annualYieldKwh: number;
  selfConsumptionRate: number;
  selfConsumedKwh: number;
  annualSavingsEur: number;
  paybackYears: number;
  systemSizeKwp: number;
}
