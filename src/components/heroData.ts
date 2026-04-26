export type HeroProductId = 'cbe' | 'lyra';

export interface HeroProduct {
  id: HeroProductId;
  label: string;
  tagline: string;
  headlineTop: string;
  headlineBottom: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  bullets: string[];
  bgImage: string;
}

export const heroProducts: Record<HeroProductId, HeroProduct> = {
  cbe: {
    id: 'cbe',
    label: 'CONOW CBE 2000 Pro',
    tagline: 'Battery Storage for Solar Homes',
    headlineTop: 'Already have solar panels?',
    headlineBottom: 'Upgrade to smarter battery storage.',
    subtitle:
      'Store more of your own solar energy with expandable battery storage built for existing solar systems.',
    primaryCta: 'Shop CBE 2000 Pro',
    secondaryCta: 'Compare Batteries',
    bullets: ['2 kWh base', 'Expandable to 12 kWh', 'AI scheduling'],
    bgImage: '/新首页.jpg',
  },
  lyra: {
    id: 'lyra',
    label: 'CONOW Lyra 2500 AC',
    tagline: 'Compact Home Battery',
    headlineTop: 'Need a simpler battery upgrade?',
    headlineBottom: 'Start with compact home storage.',
    subtitle:
      'Lyra 2500 AC is a plug-in-ready battery solution for homes that want a simpler solar storage upgrade.',
    primaryCta: 'Shop Lyra 2500 AC',
    secondaryCta: 'Compare Batteries',
    bullets: ['2.56 kWh capacity', 'Plug & play setup', 'Microinverter compatible'],
    bgImage: '/首页首屏2页.jpg',
  },
};

export const heroProductOrder: HeroProductId[] = ['cbe', 'lyra'];

export interface HeroProductExplainer {
  title: string;
  summary: string;
  points: string[];
}

export const heroProductExplainers: Record<HeroProductId, HeroProductExplainer> = {
  cbe: {
    title: 'CBE 2000 Pro',
    summary: 'Scalable storage for homes that want stronger self-consumption and room to grow.',
    points: ['2 kWh base', 'Expandable to 12 kWh', 'Better for more complete setups'],
  },
  lyra: {
    title: 'Lyra 2500 AC',
    summary: 'A simpler and more compact route for lighter home energy needs.',
    points: ['Compact AC storage', 'Easier entry point', 'Better for smaller or simpler upgrades'],
  },
};
