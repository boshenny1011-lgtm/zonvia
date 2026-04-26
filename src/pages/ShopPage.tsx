import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, Package } from 'lucide-react';
import { supabase, type Product } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

const SHOP_FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'fallback-cbe-2000-pro',
    category_id: 'battery-storage',
    name: 'CBE 2000 Pro',
    slug: 'cbe-2000-pro',
    tagline: 'Scalable Smart Home Storage',
    description: 'Smart expandable storage for advanced home energy setups.',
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
    highlights: null,
    specs: null,
    sku: 'CBE-2000-PRO',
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
    created_at: new Date(0).toISOString(),
    updated_at: new Date(0).toISOString(),
  },
  {
    id: 'fallback-lyra-2500-ac',
    category_id: 'battery-storage',
    name: 'CONOW Lyra 2500 AC',
    slug: 'lyra-2500-ac',
    tagline: 'Compact AC-Coupled Battery',
    description: 'Compact AC-coupled battery for easy retrofit.',
    price: 649,
    original_price: null,
    image_url: '/lyra_dpp1.jpg',
    gallery_urls: null,
    capacity_kwh: 2.56,
    power_output_w: 1500,
    weight_kg: 27.7,
    dimensions: '260 x 440 x 252 mm',
    warranty_years: 10,
    in_stock: true,
    featured: true,
    highlights: null,
    specs: null,
    sku: 'LYRA-2500-AC',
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
    created_at: new Date(0).toISOString(),
    updated_at: new Date(0).toISOString(),
  },
  {
    id: 'fallback-oneho-eq-microinverter-1t1',
    category_id: 'microinverter',
    name: 'OneHo EQ Microinverter 1T1',
    slug: 'oneho-eq-microinverter-1t1',
    tagline: 'Module-Level Microinverter',
    description: 'Module-level microinverter for flexible solar expansion.',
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
    highlights: null,
    specs: null,
    sku: 'ONEHO-EQ-1T1',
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
    created_at: new Date(0).toISOString(),
    updated_at: new Date(0).toISOString(),
  },
  {
    id: 'fallback-zonvia-1780w-solar-starter-kit',
    category_id: 'starter-kit',
    name: 'Zonvia 1780W Solar Starter Kit',
    slug: 'zonvia-1780w-solar-starter-kit',
    tagline: 'Starter solar + microinverter set',
    description: 'Complete starter kit with panels and microinverters.',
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
    highlights: null,
    specs: null,
    sku: 'ZONVIA-1780W-KIT',
    rating: 4.8,
    review_count: 126,
    tags: null,
    quote: null,
    key_features: null,
    short_label: null,
    page_sections: null,
    models_info: null,
    technical_data: null,
    datasheet_highlights: null,
    created_at: new Date(0).toISOString(),
    updated_at: new Date(0).toISOString(),
  },
];

export function ShopPage() {
  const location = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterInStock, setFilterInStock] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [capacityFilters, setCapacityFilters] = useState<string[]>([]);
  const [priceFilters, setPriceFilters] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  function toggleCapacity(value: string) {
    setCapacityFilters((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  function togglePrice(value: string) {
    setPriceFilters((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  useEffect(() => {
    async function loadProducts() {
      const categoryFromUrl = new URLSearchParams(location.search).get('category');
      let query = supabase.from('products').select('*').eq('visible', true);

      if (filterInStock) {
        query = query.eq('in_stock', true);
      }

      if (sortBy === 'price-asc') {
        query = query.order('price', { ascending: true });
      } else if (sortBy === 'price-desc') {
        query = query.order('price', { ascending: false });
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data, error } = await query;
      const source = error || !data || data.length === 0 ? SHOP_FALLBACK_PRODUCTS : data;
      const categoryFiltered =
        categoryFromUrl === 'battery-storage'
          ? source.filter((item) => item.slug !== 'zonvia-1780w-solar-starter-kit')
          : source;
      setProducts(categoryFiltered);
      setLoading(false);
    }
    loadProducts();
  }, [filterInStock, sortBy, location.search]);

  const activeFilterCount =
    (filterInStock ? 1 : 0) + capacityFilters.length + priceFilters.length;

  const filterSidebar = (
    <div className="space-y-6">
      <FilterSection title="Availability">
        <FilterCheckbox
          label="In Stock Only"
          checked={filterInStock}
          onChange={() => setFilterInStock(!filterInStock)}
        />
      </FilterSection>

      <FilterSection title="Capacity">
        <FilterCheckbox
          label="Under 5 kWh"
          checked={capacityFilters.includes('under5')}
          onChange={() => toggleCapacity('under5')}
        />
        <FilterCheckbox
          label="5 - 10 kWh"
          checked={capacityFilters.includes('5to10')}
          onChange={() => toggleCapacity('5to10')}
        />
        <FilterCheckbox
          label="10+ kWh"
          checked={capacityFilters.includes('10plus')}
          onChange={() => toggleCapacity('10plus')}
        />
      </FilterSection>

      <FilterSection title="Price Range">
        <FilterCheckbox
          label="Under \u20AC1,000"
          checked={priceFilters.includes('under1k')}
          onChange={() => togglePrice('under1k')}
        />
        <FilterCheckbox
          label="\u20AC1,000 - \u20AC2,000"
          checked={priceFilters.includes('1kto2k')}
          onChange={() => togglePrice('1kto2k')}
        />
        <FilterCheckbox
          label="\u20AC2,000+"
          checked={priceFilters.includes('over2k')}
          onChange={() => togglePrice('over2k')}
        />
      </FilterSection>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fafbf9]">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-[#4a9a32] text-xs font-semibold tracking-widest uppercase mb-2">
            Shop All Products
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-2">
            Battery Storage Systems
          </h1>
          <p className="text-gray-500 text-[0.95rem] max-w-xl leading-relaxed">
            Complete home energy storage solutions for independence and savings
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-60 flex-shrink-0">
            <div className="sticky top-36">
              <div className="flex items-center gap-2 mb-5">
                <SlidersHorizontal className="w-4 h-4 text-gray-500" />
                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Filters</h2>
                {activeFilterCount > 0 && (
                  <span className="ml-auto text-[11px] font-bold bg-[#4a9a32] text-white w-5 h-5 rounded-full flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              {filterSidebar}
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:border-gray-300 transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="text-[11px] font-bold bg-[#4a9a32] text-white w-5 h-5 rounded-full flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <p className="text-sm text-gray-400">
                  {loading ? 'Loading...' : `${products.length} products`}
                </p>
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none bg-white border border-gray-200 rounded-xl pl-4 pr-10 py-2 text-sm font-medium text-gray-700 focus:outline-none focus:border-[#4a9a32] focus:ring-1 focus:ring-[#4a9a32]/20 cursor-pointer"
                >
                  <option value="featured">Sort by: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {mobileFiltersOpen && (
              <div className="lg:hidden bg-white border border-gray-200 rounded-2xl p-5 mb-6">
                {filterSidebar}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-200 animate-pulse overflow-hidden">
                    <div className="aspect-[4/3] bg-gray-100" />
                    <div className="p-5 space-y-3">
                      <div className="h-3 bg-gray-100 rounded w-1/3" />
                      <div className="h-5 bg-gray-100 rounded w-3/4" />
                      <div className="h-3 bg-gray-100 rounded w-1/2" />
                      <div className="h-7 bg-gray-100 rounded w-1/3 mt-4" />
                      <div className="h-11 bg-gray-100 rounded-xl w-full mt-3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-16 text-center">
                <Package className="w-14 h-14 text-gray-200 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-1">No products found</h3>
                <p className="text-sm text-gray-500">Try adjusting your filters to see results</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="pb-5 border-b border-gray-100 last:border-0 last:pb-0">
      <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-3">
        {title}
      </h3>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <div
        className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
          checked
            ? 'bg-[#4a9a32] border-[#4a9a32]'
            : 'border-gray-300 group-hover:border-gray-400'
        }`}
      >
        {checked && (
          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
        {label}
      </span>
    </label>
  );
}
