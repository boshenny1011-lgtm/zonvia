import { ShopCategoryListing, type ShopListingFilterGroup, type ShopListingProduct } from '../../components/shop/ShopCategoryListing';

const filterGroups: ShopListingFilterGroup[] = [
  {
    id: 'size',
    label: 'System size',
    options: [
      { id: 'starter', label: 'Starter sets', count: 1 },
      { id: 'four-six', label: '4–6 panels', count: 1 },
      { id: 'eight-twelve', label: '8–12 panels', count: 1 },
    ],
  },
];

const products: ShopListingProduct[] = [
  {
    id: 'starter',
    to: '/solar-sets/starter-kits',
    image: '/smart_solar.jpg',
    imageAlt: 'Residential roof solar starter set',
    title: 'Starter Sets',
    priceFrom: 3499,
    filterIds: ['starter'],
  },
  {
    id: 'four-six',
    to: '/solar-sets/4-6-panel-sets',
    image: '/rooftop.jpg',
    imageAlt: '4-6 panel home solar set on roof',
    title: '4-6 Panel Sets',
    priceFrom: 4299,
    filterIds: ['four-six'],
  },
  {
    id: 'eight-twelve',
    to: '/solar-sets/8-12-panel-sets',
    image: '/rooftop.jpg',
    imageAlt: 'Large residential solar array',
    title: '8-12 Panel Sets',
    priceFrom: 6899,
    filterIds: ['eight-twelve'],
  },
];

export function SolarSetsHubPage() {
  return (
    <ShopCategoryListing
      breadcrumbParent="Home"
      breadcrumbParentHref="/"
      pageTitle="Home Solar Sets"
      filterGroups={filterGroups}
      products={products}
    />
  );
}
