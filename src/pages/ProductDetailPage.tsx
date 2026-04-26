import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase, type Product } from '../lib/supabase';
import { CbeDetailPage } from './CbeDetailPage';
import { LyraDetailPage } from './LyraDetailPage';
import { OneHoDetailPage } from './OneHoDetailPage';
import { P1MeterDetailPage } from './P1MeterDetailPage';
import { GenericProductDetail } from './GenericProductDetail';
import { P1_METER_PRODUCT } from '../lib/p1MeterProduct';

const FALLBACK_PRODUCTS: Record<string, Product> = {
  'cbe-2000-pro': {
    id: 'fallback-cbe-2000-pro',
    category_id: 'battery-storage',
    name: 'CBE 2000 Pro',
    slug: 'cbe-2000-pro',
    tagline: 'Scalable Smart Home Storage',
    description:
      'CBE 2000 Pro is a modular home storage platform built for households that want stronger self-consumption, intelligent scheduling, and room to scale over time.',
    price: 699,
    original_price: null,
    image_url: '/CBE(1).png',
    gallery_urls: null,
    capacity_kwh: 2,
    power_output_w: 2000,
    weight_kg: 29,
    dimensions: '560 x 390 x 160 mm',
    warranty_years: 10,
    in_stock: true,
    featured: true,
    highlights: ['Modular expansion', 'Smart scheduling', 'Peak shaving', 'App monitoring'],
    specs: {
      chemistry: 'LiFePO4',
      communication: 'Wi-Fi / LAN',
      ingress: 'IP65',
    },
    sku: 'CBE-2000-PRO',
    rating: null,
    review_count: null,
    tags: ['Home battery', 'Modular', 'Smart control'],
    quote: 'Built for households that want to grow from simple storage into full energy management.',
    key_features: [
      { label: '2.0 kWh modular block', desc: 'Scale capacity with stackable modules' },
      { label: '2,000 W output', desc: 'Handles evening and peak household loads' },
      { label: 'Smart schedules', desc: 'Charge/discharge by tariff and usage pattern' },
    ],
    short_label: 'Scalable smart battery storage',
    page_sections: [
      {
        type: 'key_features',
        title: 'Designed for long-term home energy planning',
        features: [
          { title: 'Stack when you need more', desc: 'Start small and add modules as demand grows.' },
          { title: 'Smart dispatch logic', desc: 'Use stored energy when grid prices are highest.' },
          { title: 'App-first control', desc: 'Track flows and tune behavior in real time.' },
        ],
      },
      {
        type: 'smart_energy',
        title: 'Smarter charging and discharging',
        body: 'CBE 2000 Pro helps shift daytime solar production into evening usage windows automatically.',
        bullets: [
          'Time-of-use aware operation',
          'Automatic backup reserve window',
          'Priority for self-consumption before export',
        ],
      },
      {
        type: 'reliability',
        title: 'Stable daily performance',
        body: 'LiFePO4 chemistry and thermal protection are optimized for daily cycling.',
        bullets: ['LiFePO4 cells', 'Cell-level balancing', 'Over-voltage protection', 'Thermal safeguards', '10-year design life'],
      },
      {
        type: 'use_cases',
        title: 'Typical use scenarios',
        body: 'Best suited for homes targeting high self-consumption and lower peak purchases.',
        cards: ['4-12 panel homes', 'Heat-pump households', 'EV evening charging', 'Tariff-optimized usage'],
      },
      {
        type: 'performance',
        title: 'Performance snapshot',
        specs: {
          'Nominal capacity': '2.0 kWh / module',
          'Output power': '2,000 W',
          'Battery chemistry': 'LiFePO4',
          Cycle: '6,000+ cycles',
          Enclosure: 'IP65',
          Communication: 'Wi-Fi / LAN',
        },
      },
    ],
    models_info: {
      model_series: 'CBE 2000 Series',
      variants: ['CBE 2000 Pro Base', 'CBE 2000 Pro + Expansion'],
    },
    technical_data: [
      { label: 'Nominal capacity', value: '2.0 kWh' },
      { label: 'Continuous output', value: '2,000 W' },
      { label: 'Chemistry', value: 'LiFePO4' },
      { label: 'Ingress protection', value: 'IP65' },
      { label: 'Warranty', value: '10 years' },
    ],
    datasheet_highlights: [
      { label: 'Capacity', value: '2.0 kWh', extra: 'per module' },
      { label: 'Output', value: '2,000 W' },
      { label: 'Cycle life', value: '6,000+' },
      { label: 'Protection', value: 'IP65' },
      { label: 'Monitoring', value: 'App + remote diagnostics' },
      { label: 'Warranty', value: '10 years' },
    ],
    created_at: new Date(0).toISOString(),
    updated_at: new Date(0).toISOString(),
  },
  'lyra-2500-ac': {
    id: 'fallback-lyra-2500-ac',
    category_id: 'battery-storage',
    name: 'CONOW Lyra 2500 AC',
    slug: 'lyra-2500-ac',
    tagline: 'AC-coupled balcony & home energy storage',
    description:
      'Lyra 2500 AC is a plug-and-play, AC-coupled battery with 2560 Wh LFP storage, 1500 W continuous (3000 W peak) output, 10 ms backup transfer, and optional two-unit parallel expansion to 5120 Wh / 2400 W (off-grid) as published in the manufacturer specification.',
    price: 649,
    original_price: null,
    image_url: '/lyra_dpp1.jpg',
    gallery_urls: null,
    capacity_kwh: 2.56,
    power_output_w: 1500,
    weight_kg: 27.7,
    dimensions: '260 x 440 x 252 mm (W x H x D)',
    warranty_years: 10,
    in_stock: true,
    featured: true,
    highlights: [
      'AC-coupled, works with plug-in microinverters',
      '10 ms handover, dual AC outlets',
      'Parallel: 2 units → 5120 Wh & 2400 W (off-grid)',
    ],
    specs: {
      chemistry: 'LFP (LiFePO4)',
      install: 'AC-coupled, plug & play',
      ingress: 'IP65',
    },
    sku: 'LYRA-2500-AC',
    rating: null,
    review_count: null,
    tags: ['Battery upgrade', 'AC coupled', 'Compact'],
    quote: 'A practical first battery step for existing rooftop or balcony solar — with a clear path to add a second Lyra in parallel when you need more storage and power.',
    key_features: [
      { label: '2560 Wh LFP', desc: '1500 W bi-directional inverter, 3000 W peak' },
      { label: 'Parallel two units', desc: '5120 Wh and up to 2400 W (off-grid) in dual-unit spec' },
      { label: '10 ms & IP65', desc: 'UPS-grade switchover, indoor and outdoor (IP65)' },
    ],
    short_label: 'Compact battery for simple solar retrofit',
    page_sections: [
      {
        type: 'key_features',
        title: 'Built for simple retrofit projects',
        features: [
          { title: 'No inverter replacement', desc: 'Integrates with existing systems through AC coupling.' },
          { title: 'Fast commissioning', desc: 'Installer-friendly wiring and startup flow.' },
          { title: 'Quiet daily operation', desc: 'Low-noise profile for residential environments.' },
        ],
      },
      {
        type: 'smart_energy',
        title: 'Use more of your own solar',
        body: 'Lyra shifts your daytime generation into evening consumption windows where it matters most.',
        bullets: [
          'Higher self-consumption rate',
          'Reduced evening grid purchase',
          'Simple app monitoring and status checks',
        ],
      },
      {
        type: 'retrofit',
        title: 'Fits common upgrade scenarios',
        points: [
          { title: 'Existing rooftop PV', desc: 'Add storage without rebuilding your full system.' },
          { title: 'Balcony solar users', desc: 'Store daytime generation for nighttime consumption.' },
          { title: 'Small-home energy plans', desc: 'Entry-level storage with practical payback.' },
        ],
      },
      {
        type: 'use_cases',
        title: 'Best fit homes',
        body: 'Lyra is ideal where simplicity and compact form factor are the top priorities.',
        cards: ['Apartments', 'Townhouses', 'Small family homes', 'First-time battery users'],
      },
      {
        type: 'performance',
        title: 'Performance snapshot',
        specs: {
          Capacity: '2560 Wh (5120 Wh in parallel)',
          'AC output (on-grid)': '800 W / 1500 W',
          'AC output (off-grid)': '1500 W (2400 W in parallel)',
          Inverter: '1500 W continuous, 3000 W peak',
          Cycles: '>6000 at 25°C',
          'Parallel link': 'AC parallel cable + COM (Ethernet) · app status',
        },
      },
    ],
    models_info: {
      model_series: 'Lyra AC Series',
      variants: ['Lyra 2500 AC'],
    },
    technical_data: [
      { label: 'Capacity', value: '2560 Wh / 5120 Wh (in parallel)' },
      { label: 'Solar input (Pro)', value: 'up to 2400 W' },
      { label: 'On-grid AC output', value: '800 W / 1500 W' },
      { label: 'Off-grid AC output', value: '1500 W / 2400 W (in parallel)' },
      { label: 'Output voltage / frequency', value: '230 V / 50 Hz' },
      { label: 'Inverter (continuous / peak)', value: '1500 W / 3000 W' },
      { label: 'Backup switchover', value: '10 ms (UPS-class, per manufacturer)' },
      { label: 'Life cycles', value: '> 6000 (25°C)' },
      { label: 'Ingress', value: 'IP65' },
      { label: 'Dimensions (W x H x D)', value: '260 x 440 x 252 mm' },
      { label: 'Weight', value: '27.7 kg' },
      { label: 'Warranty', value: '10 years' },
    ],
    datasheet_highlights: [
      { label: 'Capacity', value: '2560 Wh', extra: '5120 Wh parallel' },
      { label: 'Inverter', value: '1500 W cont.', extra: '3000 W peak' },
      { label: 'Off-grid out', value: '1500 W', extra: '2400 W parallel' },
      { label: 'Backup', value: '10 ms transfer' },
      { label: 'Life cycles', value: '> 6000 at 25°C' },
      { label: 'Enclosure & warranty', value: 'IP65, 10 years' },
    ],
    created_at: new Date(0).toISOString(),
    updated_at: new Date(0).toISOString(),
  },
  'p1-meter': P1_METER_PRODUCT,
  'oneho-eq-microinverter-1t1': {
    id: 'fallback-oneho-eq-microinverter-1t1',
    category_id: 'battery-storage',
    name: 'OneHo EQ Microinverter 1T1',
    slug: 'oneho-eq-microinverter-1t1',
    tagline: 'Module-Level Microinverter',
    description:
      'OneHo EQ Microinverter 1T1 is a module-level microinverter built for flexible, incremental solar expansion with panel-level visibility.',
    price: 149,
    original_price: null,
    image_url: '/eq-1t1-showcase.png',
    gallery_urls: null,
    capacity_kwh: null,
    power_output_w: 500,
    weight_kg: 2.1,
    dimensions: '250 x 170 x 35 mm',
    warranty_years: 10,
    in_stock: true,
    featured: true,
    highlights: ['Module-level architecture', 'Panel-level monitoring', 'Flexible expansion', 'IP67 enclosure'],
    specs: {
      ac_output: '500 W',
      mppt: 'Independent per module',
      ingress: 'IP67',
    },
    sku: 'ONEHO-EQ-1T1',
    rating: null,
    review_count: null,
    tags: ['Microinverter', 'Panel-level', 'Expandable'],
    quote: 'Add, monitor, and service one panel path at a time with no single-point inverter bottleneck.',
    key_features: [
      { label: '500 W AC output', desc: 'Optimized for modern high-efficiency modules' },
      { label: 'Per-panel MPPT', desc: 'Each panel runs independently for better yield' },
      { label: 'IP67 outdoor rating', desc: 'Weather-ready enclosure for rooftop conditions' },
    ],
    short_label: 'Module-level microinverter for flexible expansion',
    page_sections: [
      {
        type: 'key_features',
        title: 'Built for modular solar growth',
        features: [
          { title: 'One panel, one inverter path', desc: 'Add generation incrementally without full system redesign.' },
          { title: 'Independent MPPT', desc: 'Partial shading on one panel does not drag down the full array.' },
          { title: 'Service-friendly architecture', desc: 'Replace one unit without impacting the entire system.' },
        ],
      },
      {
        type: 'smart_energy',
        title: 'Panel-level intelligence',
        body: 'Monitor output per panel and identify underperforming modules quickly.',
        bullets: ['Panel-level telemetry', 'Fast fault isolation', 'Remote production visibility'],
      },
      {
        type: 'use_cases',
        title: 'Typical deployment scenarios',
        body: 'Well suited for homes that want modular expansion and transparent performance tracking.',
        cards: ['Balcony solar', 'Incremental rooftop expansion', 'Mixed roof orientations', 'Maintenance-friendly arrays'],
      },
      {
        type: 'performance',
        title: 'Performance snapshot',
        specs: {
          'Rated AC output': '500 W',
          'Topology': 'Module-level microinverter',
          MPPT: 'Per panel',
          Enclosure: 'IP67',
          Cooling: 'Passive',
          Warranty: '10 years',
        },
      },
    ],
    models_info: {
      model_series: 'OneHo EQ Series',
      variants: ['EQ-500-P 1T1'],
    },
    technical_data: [
      { label: 'Rated AC output', value: '500 W' },
      { label: 'MPPT channels', value: '1 (module-level)' },
      { label: 'Ingress protection', value: 'IP67' },
      { label: 'Cooling', value: 'Passive convection' },
      { label: 'Warranty', value: '10 years' },
    ],
    datasheet_highlights: [
      { label: 'AC Output', value: '500 W' },
      { label: 'Monitoring', value: 'Panel-level via gateway' },
      { label: 'Protection', value: 'IP67' },
      { label: 'Architecture', value: 'Module-level MPPT' },
      { label: 'Expansion', value: 'Add units incrementally' },
      { label: 'Warranty', value: '10 years' },
    ],
    created_at: new Date(0).toISOString(),
    updated_at: new Date(0).toISOString(),
  },
};

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (data) {
        setProduct(data);
      } else if (slug && FALLBACK_PRODUCTS[slug]) {
        // Keep critical product pages accessible even when remote data is unavailable.
        setProduct(FALLBACK_PRODUCTS[slug]);
      }
      setLoading(false);
    }
    loadProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gray-900 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-gray-400 font-light tracking-wide">Loading</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-4 tracking-[-0.02em]">Product Not Found</h1>
          <Link to="/shop" className="text-sm text-gray-500 hover:text-gray-900 transition-colors underline underline-offset-4">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  if (product.slug === 'cbe-2000-pro') {
    return <CbeDetailPage product={product} />;
  }

  if (product.slug === 'lyra-2500-ac') {
    return <LyraDetailPage product={product} />;
  }

  if (product.slug === 'p1-meter') {
    return <P1MeterDetailPage product={product} />;
  }

  if (product.slug === 'oneho-eq-microinverter-1t1') {
    return <OneHoDetailPage product={product} />;
  }

  return <GenericProductDetail product={product} />;
}
