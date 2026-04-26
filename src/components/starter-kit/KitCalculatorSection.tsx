import { SavingsCalculator } from '../calculator/SavingsCalculator';

export function KitCalculatorSection() {
  return (
    <SavingsCalculator
      fixedPanelCount={4}
      hideRoofArea
      heading="How much can this kit save you?"
      subheading="Estimate your savings based on your location, roof orientation, and energy usage."
      contextLine="Based on: Zonvia 1780W Solar Starter Kit · 4 × 445W panels · 4 × OneHo EQ 1T1 microinverters"
    />
  );
}
