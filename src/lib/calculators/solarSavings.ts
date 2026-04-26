import type {
  CalculatorConfig,
  SavingsInputs,
  SavingsResults,
  Location,
  Orientation,
} from '../../data/calculators/types';

const FULL_LOAD_HOURS: Record<Location, number> = {
  north: 850,
  middle: 975,
  south: 1100,
};

const ORIENTATION_FACTOR: Record<Orientation, number> = {
  south: 1.0,
  southeast: 0.93,
  southwest: 0.93,
  east: 0.82,
  west: 0.82,
};

const HOUSEHOLD_KWH: Record<number, number> = {
  1: 1500,
  2: 2500,
  3: 3500,
  4: 4250,
  5: 5000,
  6: 5800,
};

const STORAGE_EFFICIENCY = 0.9;

function tiltFactor(angle: number): number {
  const optimal = 32;
  const diff = Math.abs(angle - optimal);
  if (diff <= 5) return 1.0;
  return Math.max(0.75, 1.0 - 0.006 * (diff - 5));
}

function selfConsumptionBase(
  annualYield: number,
  annualConsumption: number,
): number {
  if (annualConsumption <= 0 || annualYield <= 0) return 0;
  const ratio = annualYield / annualConsumption;
  if (ratio < 0.3) return 0.65;
  if (ratio < 0.5) return 0.55;
  if (ratio < 0.8) return 0.42;
  if (ratio < 1.2) return 0.32;
  return 0.25;
}

export function calculateSavings(
  config: CalculatorConfig,
  inputs: SavingsInputs,
): SavingsResults {
  const systemWp = config.moduleCount * inputs.modulePower;
  const systemSizeKwp = systemWp / 1000;

  const annualYieldKwh =
    systemSizeKwp *
    FULL_LOAD_HOURS[inputs.location] *
    ORIENTATION_FACTOR[inputs.orientation] *
    tiltFactor(inputs.tiltAngle);

  const annualConsumption =
    inputs.consumptionMode === 'persons'
      ? (HOUSEHOLD_KWH[inputs.householdPersons] ?? 4250)
      : inputs.yearlyKwh;

  let scRate = selfConsumptionBase(annualYieldKwh, annualConsumption);

  if (inputs.storageEnabled && inputs.storageCapacityKwh > 0) {
    const dailySurplus = (annualYieldKwh * (1 - scRate)) / 365;
    const dailyStorable =
      Math.min(dailySurplus, inputs.storageCapacityKwh) * STORAGE_EFFICIENCY;
    const annualBatteryBoost = dailyStorable * 365;
    const totalSelfConsumed = annualYieldKwh * scRate + annualBatteryBoost;
    scRate = Math.min(totalSelfConsumed / annualYieldKwh, 0.90);
  }

  const selfConsumedKwh = Math.round(annualYieldKwh * scRate);
  const annualSavingsEur = selfConsumedKwh * inputs.electricityPrice;

  const productPrice = config.defaultPrice ?? config.moduleCount * 200;
  const paybackYears =
    annualSavingsEur > 0 ? productPrice / annualSavingsEur : 99;

  return {
    annualYieldKwh: Math.round(annualYieldKwh),
    selfConsumptionRate: Math.round(scRate * 100),
    selfConsumedKwh,
    annualSavingsEur: Math.round(annualSavingsEur),
    paybackYears: Math.round(paybackYears * 10) / 10,
    systemSizeKwp: Math.round(systemSizeKwp * 100) / 100,
  };
}

export function getDefaultInputs(config: CalculatorConfig): SavingsInputs {
  return {
    modulePower: config.modulePowerOptions[config.modulePowerOptions.length - 1],
    location: 'middle',
    orientation: 'south',
    tiltAngle: 30,
    electricityPrice: config.defaultElectricityPrice,
    consumptionMode: 'persons',
    householdPersons: 3,
    yearlyKwh: 3500,
    storageEnabled: config.hasStorage,
    storageCapacityKwh: config.storageCapacityKwh ?? 0,
  };
}
