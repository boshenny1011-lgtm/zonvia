import type { Product } from './supabase';

/** Build a Product-shaped object for configured kits (PDP calculators) so addToCart works. */
export function syntheticKitProduct(params: {
  id: string;
  slug: string;
  name: string;
  price: number;
  image_url: string;
}): Product {
  const t = new Date().toISOString();
  return {
    id: params.id,
    category_id: 'configured-kit',
    name: params.name,
    slug: params.slug,
    tagline: null,
    description: '',
    price: params.price,
    original_price: null,
    image_url: params.image_url,
    gallery_urls: null,
    capacity_kwh: null,
    power_output_w: null,
    weight_kg: null,
    dimensions: null,
    warranty_years: 25,
    in_stock: true,
    featured: false,
    highlights: null,
    specs: null,
    sku: params.id,
    rating: null,
    review_count: null,
    tags: null,
    quote: null,
    key_features: null,
    short_label: null,
    page_sections: null,
    models_info: null,
    technical_data: null,
    datasheet_highlights: null,
    created_at: t,
    updated_at: t,
  };
}

export function kitIdSegment(s: string) {
  return s
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 48);
}
