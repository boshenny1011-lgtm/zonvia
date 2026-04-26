import { ShopCategoryListing, type ShopListingFilterGroup, type ShopListingProduct } from '../components/shop/ShopCategoryListing';

const filterGroups: ShopListingFilterGroup[] = [
  {
    id: 'product',
    label: 'Product type',
    options: [
      { id: 'lyra', label: 'Lyra 2500 AC', count: 1 },
      { id: 'cbe', label: 'CBE 2000 Pro', count: 1 },
      { id: 'oneho', label: 'OneHo EQ 1T1', count: 1 },
    ],
  },
];

const products: ShopListingProduct[] = [
  {
    id: 'lyra',
    to: '/product/lyra-2500-ac',
    image: '/lyra_dpp1.jpg',
    imageAlt: 'Lyra 2500 AC home battery',
    title: 'Lyra 2500 AC',
    priceFrom: 649,
    filterIds: ['lyra'],
  },
  {
    id: 'cbe',
    to: '/product/cbe-2000-pro',
    image: '/CBE(1).png',
    imageAlt: 'CBE 2000 Pro battery storage',
    title: 'CBE 2000 Pro',
    priceFrom: 699,
    filterIds: ['cbe'],
  },
  {
    id: 'oneho',
    to: '/product/oneho-eq-microinverter-1t1',
    image: '/eq-1t1-showcase.png',
    imageAlt: 'OneHo EQ 1T1 microinverter',
    title: 'OneHo EQ Microinverter 1T1',
    priceFrom: 149,
    filterIds: ['oneho'],
  },
];

export function BatteryStorageHubPage() {
  return (
    <ShopCategoryListing
      breadcrumbParent="Home"
      breadcrumbParentHref="/"
      pageTitle="Battery Storage"
      filterGroups={filterGroups}
      products={products}
    />
  );
}
