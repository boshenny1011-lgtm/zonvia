export type RoofSize = 'under5' | '5to10' | '10to15' | 'over15';
export type StoragePreference = 'simple' | 'expandable' | 'none';

export interface QuizAnswers {
  hasSolar: boolean;
  roofSize?: RoofSize;
  wantsStorage?: boolean;
  storagePreference?: StoragePreference;
}

export interface Recommendation {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  badge: string;
  features: string[];
}

const recommendations: Record<string, Recommendation> = {
  lyra: {
    id: 'lyra',
    title: 'CONOW Lyra 2500 AC',
    subtitle: 'Plug-in balcony energy storage',
    description: 'A simple plug-in storage solution that works with your existing solar panels. Easy to install, no rewiring needed.',
    image: '/6e4b59d4f5a2c366f09046d095f9608f.png',
    link: '/shop',
    badge: 'Easy Entry',
    features: [
      '2560Wh compact storage',
      'Plug & play installation',
      '100% microinverter compatible',
      '10ms seamless backup',
    ],
  },
  atlas: {
    id: 'atlas',
    title: 'CONOW Atlas 6000 AC',
    subtitle: 'AC-coupled storage for existing solar',
    description: 'A smart upgrade for homes that already have solar panels. Expandable capacity from 6kWh to 18kWh.',
    image: '/780677156a71a405cb44e296fe466392.png',
    link: '/shop',
    badge: 'Smart Upgrade',
    features: [
      '6kWh expandable to 18kWh',
      '3000W bidirectional inverter',
      'Works with all microinverters',
      'No rewiring needed',
    ],
  },
  cbe: {
    id: 'cbe',
    title: 'CONOW CBE 2000 Pro',
    subtitle: 'AI-powered micro ESS',
    description: 'The most advanced option for homes wanting maximum flexibility and AI-driven energy management.',
    image: '/9e73e38cce8a465355611821f5cb6a1a.png',
    link: '/shop',
    badge: 'Most Advanced',
    features: [
      '2kWh to 12kWh expandable',
      'AI energy scheduling',
      '2500W bidirectional inverter',
      '4 MPPT trackers',
    ],
  },
  smartSolarBundle: {
    id: 'smartSolarBundle',
    title: 'Smart Solar Bundle',
    subtitle: 'Panels + OneHo microinverter + Lyra',
    description: 'A lighter solar + storage setup for smaller homes. Everything you need to start generating and storing your own energy.',
    image: '/smart_solar.jpg',
    link: '/shop',
    badge: 'Best for Small Homes',
    features: [
      'Solar panels included',
      'OneHo microinverter',
      'Lyra storage included',
      'Quick & easy setup',
    ],
  },
  solarStarterKit: {
    id: 'solarStarterKit',
    title: 'Zonvia 1780W Solar Starter Kit',
    subtitle: 'Solar panels + OneHo microinverter',
    description: 'A practical entry-level solar package to start generating your own power and lower your daytime electricity bills.',
    image: '/光伏加逆变器.jpg',
    link: '/shop',
    badge: 'Best for First-Time Buyers',
    features: [
      '1780W solar output',
      'OneHo microinverter included',
      'Easy rooftop installation',
      'Lower daytime bills immediately',
    ],
  },
  homeStorageBundle: {
    id: 'homeStorageBundle',
    title: 'Zonvia Home Storage Bundle',
    subtitle: 'Panels + OneHo microinverter + CBE 2000 Pro',
    description: 'A complete home energy package for households that want to use more solar power day and night, with expandable storage.',
    image: '/406eed14e8abfb6bbd266f4558ae56cf.png',
    link: '/shop',
    badge: 'Best for Everyday Home Energy',
    features: [
      'Solar panels + microinverter',
      'CBE 2000 Pro storage',
      'Expandable from 2kWh to 12kWh',
      'AI energy scheduling',
    ],
  },
  rooftopSystems: {
    id: 'rooftopSystems',
    title: 'Rooftop Systems',
    subtitle: 'Custom solar + storage solutions',
    description: 'A complete rooftop energy solution for larger homes, with professional planning and installation support tailored to your needs.',
    image: '/rooftop.jpg',
    link: '/shop',
    badge: 'Professional Setup',
    features: [
      'Custom system design',
      'Professional installation',
      'Full home energy coverage',
      'Expert planning included',
    ],
  },
};

function getPanelCount(roofSize: RoofSize): { min: number; max: number } {
  switch (roofSize) {
    case 'under5': return { min: 1, max: 2 };
    case '5to10': return { min: 2, max: 4 };
    case '10to15': return { min: 5, max: 7 };
    case 'over15': return { min: 7, max: 12 };
  }
}

export function getRecommendation(answers: QuizAnswers): Recommendation {
  if (answers.hasSolar) {
    if (answers.storagePreference === 'expandable') {
      return recommendations.cbe;
    }
    if (answers.storagePreference === 'simple') {
      return recommendations.lyra;
    }
    return recommendations.atlas;
  }

  const roofSize = answers.roofSize!;
  const panels = getPanelCount(roofSize);
  const wantsStorage = answers.wantsStorage;

  if (panels.max <= 2) {
    if (wantsStorage) return recommendations.smartSolarBundle;
    return recommendations.solarStarterKit;
  }

  if (panels.max <= 4) {
    if (!wantsStorage) return recommendations.solarStarterKit;
    if (answers.storagePreference === 'expandable') return recommendations.homeStorageBundle;
    return recommendations.smartSolarBundle;
  }

  if (panels.min >= 5 && panels.max <= 7) {
    if (wantsStorage) return recommendations.homeStorageBundle;
    return recommendations.rooftopSystems;
  }

  return recommendations.rooftopSystems;
}
