import type { SystemSetup } from '../components/solar-sets/SystemSetupSelector';

/** Indicative unit price (EUR) for configured home solar sets — aligned with on-page “indicative” pricing. */
export function solarHomeSetUnitPrice(input: {
  tier: 'starter' | '46' | '812';
  panelCount: number;
  wattage: string;
  mounting: string;
  setup: SystemSetup;
  batteryCount: number;
}): number {
  const perPanel = input.wattage === '445W' ? 679 : 639;
  let total = input.panelCount * perPanel;
  if (input.mounting === 'Flat roof') total += Math.round(input.panelCount * 42);
  if (input.setup === 'solar-battery') {
    total += input.batteryCount * 2549;
  }
  if (input.tier === '46') total += Math.round(input.panelCount * 55);
  if (input.tier === '812') total += Math.round(input.panelCount * 110);
  return Math.round(total);
}
