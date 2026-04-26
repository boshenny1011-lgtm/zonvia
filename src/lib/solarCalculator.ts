export type Location = 'north' | 'middle' | 'south';
export type Orientation = 'south' | 'southeast' | 'southwest' | 'east' | 'west';
export type BatteryModel = 'lyra' | 'cbe' | 'none';

export interface CalcInputs {
  roofArea: number;
  fixedPanelCount?: number;
  location: Location;
  orientation: Orientation;
  tiltAngle: number;
  electricityPrice: number;
  householdSize: number;
  batteryEnabled: boolean;
  batteryModel: BatteryModel;
}

export interface CalcResults {
  panelCount: number;
  systemSizeKw: number;
  annualYieldKwh: number;
  selfConsumptionRate: number;
  selfConsumedKwh: number;
  yearlySavings: number;
  monthlySavings: number;
  paybackYears: number;
  savings20Years: number;
  co2SavingsKg: number;
  annualYieldWithBattery: number;
  selfConsumptionRateWithBattery: number;
  selfConsumedKwhWithBattery: number;
  yearlySavingsWithBattery: number;
  monthlySavingsWithBattery: number;
  paybackYearsWithBattery: number;
  savings20YearsWithBattery: number;
  batteryCapacityKwh: number;
  extraSavingsFromBattery: number;
}

const FULL_LOAD_HOURS: Record<Location, number> = {
  north: 920,
  middle: 1020,
  south: 1150,
};

const ORIENTATION_FACTOR: Record<Orientation, number> = {
  south: 1.0,
  southeast: 0.93,
  southwest: 0.93,
  east: 0.82,
  west: 0.82,
};

const HOUSEHOLD_CONSUMPTION: Record<number, number> = {
  1: 1500,
  2: 2500,
  3: 3500,
  4: 4250,
  5: 5000,
  6: 5800,
};

const BATTERY_CAPACITY: Record<BatteryModel, number> = {
  lyra: 2.56,
  cbe: 2.0,
  none: 0,
};

const PANEL_WP = 445;
const SQM_PER_PANEL = 2;
const CO2_PER_KWH = 0.45;
const ANNUAL_PRICE_INCREASE = 0.05;
const DEGRADATION_RATE = 0.005;
const STORAGE_EFFICIENCY = 0.9;

function tiltFactor(angle: number): number {
  if (angle >= 25 && angle <= 35) return 1.0;
  if (angle < 25) return 0.9 + 0.1 * (angle / 25);
  return 1.0 - 0.003 * (angle - 35);
}

export function calculate(inputs: CalcInputs): CalcResults {
  const panelCount = inputs.fixedPanelCount ?? Math.max(1, Math.floor(inputs.roofArea / SQM_PER_PANEL));
  const systemSizeKw = (panelCount * PANEL_WP) / 1000;

  const baseYield =
    systemSizeKw *
    FULL_LOAD_HOURS[inputs.location] *
    ORIENTATION_FACTOR[inputs.orientation] *
    tiltFactor(inputs.tiltAngle);

  const annualConsumption =
    HOUSEHOLD_CONSUMPTION[inputs.householdSize] ?? 4250;

  const baseDirectUse = Math.min(annualConsumption, baseYield * 0.35);
  const selfConsumptionRate =
    annualConsumption > 0 ? baseDirectUse / baseYield : 0;
  const yearlySavings = baseDirectUse * inputs.electricityPrice;

  const batteryCapacity =
    inputs.batteryEnabled ? BATTERY_CAPACITY[inputs.batteryModel] : 0;

  const dailySurplus = (baseYield - baseDirectUse) / 365;
  const dailyStorable = Math.min(dailySurplus, batteryCapacity) * STORAGE_EFFICIENCY;
  const annualBatteryBoost = dailyStorable * 365;

  const totalSelfConsumedWithBattery = baseDirectUse + annualBatteryBoost;
  const selfConsumptionRateWithBattery =
    baseYield > 0
      ? Math.min(totalSelfConsumedWithBattery / baseYield, 0.92)
      : 0;
  const yearlySavingsWithBattery =
    totalSelfConsumedWithBattery * inputs.electricityPrice;
  const extraFromBattery = yearlySavingsWithBattery - yearlySavings;

  const bundlePrice = inputs.batteryEnabled
    ? panelCount * 200 + (inputs.batteryModel === 'lyra' ? 1299 : 1599)
    : panelCount * 200;

  const paybackNoBatt =
    yearlySavings > 0
      ? panelCount * 200 / yearlySavings
      : 99;

  const paybackWithBatt =
    yearlySavingsWithBattery > 0
      ? bundlePrice / yearlySavingsWithBattery
      : 99;

  let savings20NoBatt = 0;
  let savings20WithBatt = 0;
  for (let y = 0; y < 20; y++) {
    const priceMult = Math.pow(1 + ANNUAL_PRICE_INCREASE, y);
    const degradeMult = Math.pow(1 - DEGRADATION_RATE, y);
    savings20NoBatt +=
      baseDirectUse * degradeMult * inputs.electricityPrice * priceMult;
    savings20WithBatt +=
      totalSelfConsumedWithBattery *
      degradeMult *
      inputs.electricityPrice *
      priceMult;
  }

  return {
    panelCount,
    systemSizeKw: Math.round(systemSizeKw * 100) / 100,
    annualYieldKwh: Math.round(baseYield),
    selfConsumptionRate: Math.round(selfConsumptionRate * 100),
    selfConsumedKwh: Math.round(baseDirectUse),
    yearlySavings: Math.round(yearlySavings),
    monthlySavings: Math.round(yearlySavings / 12),
    paybackYears: Math.round(paybackNoBatt * 10) / 10,
    savings20Years: Math.round(savings20NoBatt),
    co2SavingsKg: Math.round(baseYield * CO2_PER_KWH),
    annualYieldWithBattery: Math.round(baseYield),
    selfConsumptionRateWithBattery: Math.round(
      selfConsumptionRateWithBattery * 100,
    ),
    selfConsumedKwhWithBattery: Math.round(totalSelfConsumedWithBattery),
    yearlySavingsWithBattery: Math.round(yearlySavingsWithBattery),
    monthlySavingsWithBattery: Math.round(yearlySavingsWithBattery / 12),
    paybackYearsWithBattery: Math.round(paybackWithBatt * 10) / 10,
    savings20YearsWithBattery: Math.round(savings20WithBatt),
    batteryCapacityKwh: batteryCapacity,
    extraSavingsFromBattery: Math.round(extraFromBattery),
  };
}
