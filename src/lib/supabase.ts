import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (null as unknown as ReturnType<typeof createClient>);

export type DatasheetHighlight = {
  label: string;
  value: string;
  extra?: string;
};

export type TechnicalDataRow = {
  label: string;
  value: string;
};

export type ModelsInfo = {
  model_series: string;
  variants: string[];
};

export type Product = {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  tagline: string | null;
  description: string;
  price: number;
  original_price: number | null;
  image_url: string;
  gallery_urls: string[] | null;
  capacity_kwh: number | null;
  power_output_w: number | null;
  weight_kg: number | null;
  dimensions: string | null;
  warranty_years: number;
  in_stock: boolean;
  featured: boolean;
  highlights: string[] | null;
  specs: Record<string, unknown> | null;
  sku: string | null;
  rating: number | null;
  review_count: number | null;
  tags: string[] | null;
  quote: string | null;
  key_features: { label: string; desc: string }[] | null;
  short_label: string | null;
  page_sections: PageSection[] | null;
  models_info: ModelsInfo | null;
  technical_data: TechnicalDataRow[] | null;
  datasheet_highlights: DatasheetHighlight[] | null;
  created_at: string;
  updated_at: string;
};

export type TechSnapshotGroup = {
  group: string;
  rows: { label: string; value: string }[];
};

export type PageSection =
  | { type: 'key_features'; title: string; features: { title: string; desc: string }[] }
  | { type: 'why_standout'; title: string; points: { title: string; desc: string }[] }
  | { type: 'smart_energy'; title: string; body: string; bullets: string[] }
  | { type: 'reliability'; title: string; bullets: string[]; body: string }
  | { type: 'use_cases'; title: string; cards: string[]; body: string }
  | { type: 'performance'; title: string; specs: Record<string, string> }
  | { type: 'savings'; title: string; body: string; assumptions: { label: string; value: string }[] }
  | { type: 'cta'; title: string; body: string; buttons: string[] }
  | { type: 'retrofit'; title: string; points: { title: string; desc: string }[] }
  | { type: 'lifestyle'; title: string; body: string; bullets: string[] }
  | { type: 'banner'; image: string }
  | { type: 'backup_performance'; title: string; points: { title: string; desc: string }[] }
  | { type: 'tech_snapshot'; title: string; groups: TechSnapshotGroup[] };

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
  created_at: string;
};
