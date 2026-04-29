export interface NavLink {
  label: string;
  to: string;
  download?: boolean;
}

export interface DropdownSection {
  heading?: string;
  links: NavLink[];
}

export interface MegaShowcase {
  image: string;
  imageAlt: string;
  headline: string;
  description: string;
  bullets: string[];
}

export interface DropdownConfig {
  type: 'dropdown';
  label: string;
  viewAllLabel?: string;
  viewAllTo?: string;
  sections: DropdownSection[];
  showcase?: MegaShowcase;
}

export interface DirectLinkConfig {
  type: 'direct';
  label: string;
  to: string;
}

export type NavItem = DropdownConfig | DirectLinkConfig;

export const navItems: NavItem[] = [
  {
    type: 'dropdown',
    label: 'Plug & Play Solar',
    viewAllLabel: 'View all Plug & Play Solar',
    viewAllTo: '/plug-and-play-solar',
    sections: [
      {
        links: [
          { label: '1 Panel Kits', to: '/plug-and-play-solar/1-panel-kits' },
          { label: '2 Panel Kits', to: '/plug-and-play-solar/2-panel-kits' },
          { label: 'Plug & Play with Battery', to: '/plug-and-play-solar/with-battery' },
        ],
      },
    ],
    showcase: {
      image: '/u9239834886_A_premium_realistic_residential_plug-and-play_sol_274ed24a-6995-4861-a03c-f8ed096e5087_2.png',
      imageAlt: 'Compact balcony solar kit installation',
      headline: 'Easy solar for balconies, gardens, and first-time buyers',
      description: 'Compact plug & play solar kits designed for simple setup, fast savings, and flexible installation in smaller spaces.',
      bullets: [
        'Balcony & small-space friendly',
        'Fast setup',
        'Battery-ready options available',
      ],
    },
  },
  {
    type: 'dropdown',
    label: 'Home Solar Sets',
    viewAllLabel: 'View all Home Solar Sets',
    viewAllTo: '/solar-sets',
    sections: [
      {
        links: [
          { label: 'Starter Sets', to: '/solar-sets/starter-kits' },
          { label: '4\u20136 Panel Sets', to: '/solar-sets/4-6-panel-sets' },
          { label: '8\u201312 Panel Sets', to: '/solar-sets/8-12-panel-sets' },
          { label: 'Setup Finder', to: '/solar-sets/setup-finder' },
        ],
      },
    ],
    showcase: {
      image: '/rooftop.jpg',
      imageAlt: 'Residential roof-mounted solar panel array',
      headline: 'Complete home solar systems for higher output and long-term savings',
      description: 'Residential roof-based solar packages designed for stronger daily generation, greater annual yield, and future battery expansion.',
      bullets: [
        'Roof-based residential systems',
        'Higher yearly output',
        'Battery-ready upgrade path',
      ],
    },
  },
  {
    type: 'dropdown',
    label: 'CONOW Battery Storage',
    viewAllLabel: 'Explore battery storage',
    viewAllTo: '/battery-storage',
    sections: [
      {
        links: [
          { label: 'Lyra 2500 AC', to: '/product/lyra-2500-ac' },
          { label: 'CBE 2000 Pro', to: '/product/cbe-2000-pro' },
          { label: 'P1 Meter', to: '/product/p1-meter' },
          { label: 'Compare batteries', to: '/battery-storage/compare' },
          { label: 'Upgrade for existing solar', to: '/battery-storage/upgrade' },
          { label: 'Battery setup finder', to: '/battery-storage/setup-finder' },
        ],
      },
    ],
    showcase: {
      image: '/新首页.jpg',
      imageAlt: 'Residential home with rooftop solar, ideal for adding battery storage',
      headline: 'Already have solar? Add battery storage without starting over.',
      description:
        'Retrofit-friendly AC storage from compact balcony units to expandable stacks—improve self-consumption, evening backup, and future flexibility.',
      bullets: ['Works with existing solar systems', 'Compare Lyra and CBE side by side', 'Battery setup finder for your situation'],
    },
  },
  {
    type: 'dropdown',
    label: 'Download',
    sections: [
      {
        links: [
          { label: 'CONOW Lyra 2500 AC', to: '/datasheets#lyra-2500-ac' },
          { label: 'OneHo EQ Microinverter 1T1', to: '/datasheets#oneho-eq-microinverter-1t1' },
          { label: 'CBE 2000 Pro', to: '/datasheets#cbe-2000-pro' },
          { label: 'CBE Expansion Battery', to: '/datasheets#cbe-expansion-battery' },
        ],
      },
    ],
  },
  {
    type: 'direct',
    label: '2027 Solar Storage Upgrade Advisor',
    to: '/solar-storage-advisor-2027',
  },
  {
    type: 'direct',
    label: 'Microinverter',
    to: '/product/oneho-eq-microinverter-1t1',
  },
  {
    type: 'direct',
    label: 'Accessories',
    to: '/mounting-accessories',
  },
];
