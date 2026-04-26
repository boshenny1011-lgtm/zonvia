import type { Product } from './supabase';

/** Fallback catalog + cart identity for the P1 energy meter reader. Price: €29. */
export const P1_METER_PRODUCT: Product = {
  id: 'fallback-p1-meter',
  category_id: 'accessories',
  name: 'P1 Meter',
  slug: 'p1-meter',
  tagline: 'DSMR P1 port reader',
  description:
    'Connect this reader to the P1 port (RJ12) on a compatible smart electricity meter to read live import/export, power, and other DSMR telegrams, with Wi-Fi connectivity to your app for at-a-glance energy insight.',
  price: 29,
  original_price: null,
  image_url: '/p1-meter-top.png',
  gallery_urls: ['/p1-meter-side.png'],
  capacity_kwh: null,
  power_output_w: null,
  weight_kg: 0.08,
  dimensions: 'See product sheet',
  warranty_years: 2,
  in_stock: true,
  featured: false,
  highlights: [
    'Plugs into the meter P1 (RJ12) port',
    'Wi-Fi connection for cloud / app use',
    'Suited to DSMR (e.g. NL/BE) smart meters',
  ],
  specs: {
    port: 'P1 (RJ12) DSMR',
    radio: 'Wi-Fi 2.4 GHz',
  },
  sku: 'P1-TCP-WB1',
  rating: null,
  review_count: null,
  tags: ['Energy monitoring', 'Smart meter', 'P1 / DSMR'],
  quote: 'A compact bridge between your smart meter and the rest of your home energy picture.',
  key_features: [
    { label: 'P1 connection', desc: 'Reads DSMR telegrams from the meter’s P1 port' },
    { label: 'Real-time data', desc: 'Power, import/export, and meter-reported values in the app' },
    { label: 'Simple install', desc: 'Plug the cable into the P1 socket and complete Wi-Fi setup' },
  ],
  short_label: 'Smart meter P1 reader for DSMR (e.g. Netherlands / Belgium)',
  page_sections: null,
  models_info: {
    model_series: 'P1 / TCP',
    variants: ['P1 Reader'],
  },
  technical_data: [
    { label: 'Meter interface', value: 'P1 port, RJ12 (DSMR / IEC 62056-21–style telegram)' },
    { label: 'P1 supply (from meter, typical per DSMR)', value: '5 V DC, max. 250 mA (as specified by the meter P1 port)' },
    { label: 'Wireless', value: 'Wi-Fi 2.4 GHz' },
    { label: 'Typical use', value: 'Indoor / dry location near the electricity meter' },
    { label: 'Mass (approx.)', value: '80 g' },
  ],
  datasheet_highlights: [
    { label: 'Meter port', value: 'P1 (RJ12)', extra: 'DSMR' },
    { label: 'Network', value: 'Wi-Fi 2.4 GHz' },
    { label: 'Weight (approx.)', value: '80 g' },
  ],
  created_at: new Date(0).toISOString(),
  updated_at: new Date(0).toISOString(),
};
