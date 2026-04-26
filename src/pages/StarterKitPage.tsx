import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { supabase, type Product } from '../lib/supabase';
import { StarterKitHero } from '../components/starter-kit/Hero';
import { WhatsIncluded } from '../components/starter-kit/WhatsIncluded';
import { WhyThisKit } from '../components/starter-kit/WhyThisKit';
import { KitCalculatorSection } from '../components/starter-kit/KitCalculatorSection';
import { TechnicalSnapshot } from '../components/starter-kit/TechnicalSnapshot';
import { UpgradePath } from '../components/starter-kit/UpgradePath';
import { SupportSection } from '../components/starter-kit/SupportSection';

const STARTER_KIT_FALLBACK: Product = {
  id: 'fallback-zonvia-1780w-solar-starter-kit',
  category_id: 'starter-kit',
  name: 'Zonvia 1780W Solar Starter Kit',
  slug: 'zonvia-1780w-solar-starter-kit',
  tagline: 'Starter solar + microinverter set',
  description: 'A practical starter kit for lower daytime energy bills and easy battery upgrade later.',
  price: 1399,
  original_price: 1699,
  image_url: '/光伏加逆变器.jpg',
  gallery_urls: null,
  capacity_kwh: null,
  power_output_w: 1780,
  weight_kg: null,
  dimensions: null,
  warranty_years: 12,
  in_stock: true,
  featured: true,
  highlights: ['4 x 445W panels', '4 x microinverters', 'Module-level MPPT', 'Battery ready'],
  specs: null,
  sku: 'ZONVIA-1780W-KIT',
  rating: 4.8,
  review_count: 126,
  tags: ['Starter kit', 'Microinverter', 'Upgrade ready'],
  quote: null,
  key_features: null,
  short_label: null,
  page_sections: null,
  models_info: null,
  technical_data: null,
  datasheet_highlights: null,
  created_at: new Date(0).toISOString(),
  updated_at: new Date(0).toISOString(),
};

export function StarterKitPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('slug', 'zonvia-1780w-solar-starter-kit')
        .maybeSingle();
      setProduct(data ?? STARTER_KIT_FALLBACK);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/shop" className="text-gray-600 hover:text-gray-900 underline">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-700 text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>
      </div>

      <StarterKitHero product={product} />
      <WhatsIncluded />
      <WhyThisKit />
      <KitCalculatorSection />
      <TechnicalSnapshot />
      <UpgradePath />
      <SupportSection />
    </div>
  );
}
