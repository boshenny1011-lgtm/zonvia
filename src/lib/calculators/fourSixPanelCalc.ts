const ROOF_YIELD_FACTOR: Record<string, number> = {
  pitched: 1.0,
  flat: 0.88,
};

const FULL_LOAD_HOURS = 975;
const STORAGE_EFFICIENCY = 0.9;
const CBE_CAPACITY_KWH = 2.24;

const HOUSEHOLD_KWH: Record<number, number> = {
  1: 1500,
  2: 2500,
  3: 3500,
  4: 4250,
  5: 5000,
  6: 5800,
};

function selfConsumptionBase(annualYield: number, annualConsumption: number): number {
  if (annualConsumption <= 0 || annualYield <= 0) return 0;
  const ratio = annualYield / annualConsumption;
  if (ratio < 0.3) return 0.65;
  if (ratio < 0.5) return 0.55;
  if (ratio < 0.8) return 0.42;
  if (ratio < 1.2) return 0.32;
  return 0.25;
}

export interface MediumCalcInputs {
  panelCount: number;
  panelWattage: number;
  roofType: 'pitched' | 'flat';
  electricityPrice: number;
  householdPersons: number;
  withBattery: boolean;
  batteryCount: number;
}

export interface MediumCalcResults {
  annualYieldKwh: number;
  annualSavingsEur: number;
  selfConsumptionRate: number;
  paybackYearsLow: number;
  paybackYearsHigh: number;
  systemSizeKwp: number;
  eveningSelfConsumptionBoost: number;
}

export function calculateMediumSavings(inputs: MediumCalcInputs): MediumCalcResults {
  const systemWp = inputs.panelCount * inputs.panelWattage;
  const systemSizeKwp = systemWp / 1000;

  const roofFactor = ROOF_YIELD_FACTOR[inputs.roofType] ?? 1.0;
  const annualYieldKwh = systemSizeKwp * FULL_LOAD_HOURS * roofFactor;

  const annualConsumption = HOUSEHOLD_KWH[inputs.householdPersons] ?? 4250;

  let scRate = selfConsumptionBase(annualYieldKwh, annualConsumption);
  let eveningBoostPct = 0;

  if (inputs.withBattery && inputs.batteryCount > 0) {
    const totalStorageKwh = inputs.batteryCount * CBE_CAPACITY_KWH;
    const dailySurplus = (annualYieldKwh * (1 - scRate)) / 365;
    const dailyStorable = Math.min(dailySurplus, totalStorageKwh) * STORAGE_EFFICIENCY;
    const annualBatteryBoost = dailyStorable * 365;
    const baseConsumed = annualYieldKwh * scRate;
    const totalConsumed = baseConsumed + annualBatteryBoost;
    const newRate = Math.min(totalConsumed / annualYieldKwh, 0.90);
    eveningBoostPct = Math.round((newRate - scRate) * 100);
    scRate = newRate;
  }

  const selfConsumedKwh = annualYieldKwh * scRate;
  const annualSavingsEur = selfConsumedKwh * inputs.electricityPrice;

  const pricePerPanel = 200;
  const batteryPriceEach = 650;
  const baseCost = inputs.panelCount * pricePerPanel + (inputs.withBattery ? inputs.batteryCount * batteryPriceEach : 0);
  const costLow = baseCost * 0.85;
  const costHigh = baseCost * 1.2;

  const paybackLow = annualSavingsEur > 0 ? costLow / annualSavingsEur : 99;
  const paybackHigh = annualSavingsEur > 0 ? costHigh / annualSavingsEur : 99;

  return {
    annualYieldKwh: Math.round(annualYieldKwh),
    annualSavingsEur: Math.round(annualSavingsEur),
    selfConsumptionRate: Math.round(scRate * 100),
    paybackYearsLow: Math.round(paybackLow),
    paybackYearsHigh: Math.round(paybackHigh),
    systemSizeKwp: Math.round(systemSizeKwp * 100) / 100,
    eveningSelfConsumptionBoost: eveningBoostPct,
  };
}
