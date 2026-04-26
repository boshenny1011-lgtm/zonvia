import { ShopCategoryListing, type ShopListingFilterGroup, type ShopListingProduct } from '../../components/shop/ShopCategoryListing';

const filterGroups: ShopListingFilterGroup[] = [
  {
    id: 'kit',
    label: 'Kit type',
    options: [
      { id: 'one-panel', label: '1 Panel', count: 1 },
      { id: 'two-panels', label: '2 Panels', count: 1 },
      { id: 'with-battery', label: 'Solar + battery', count: 1 },
    ],
  },
];

const products: ShopListingProduct[] = [
  {
    id: '1-panel',
    to: '/plug-and-play-solar/1-panel-kits',
    image: '/Gemini_Generated_Image_j6hqz4j6hqz4j6hq-2.png',
    imageAlt: '1 panel plug and play solar kit',
    title: '1 Panel Kits',
    priceFrom: 899,
    filterIds: ['one-panel'],
  },
  {
    id: '2-panel',
    to: '/plug-and-play-solar/2-panel-kits',
    image: '/Gemini_Generated_Image_o1jar6o1jar6o1ja.png',
    imageAlt: '2 panel plug and play solar kit',
    title: '2 Panel Kits',
    priceFrom: 1649,
    filterIds: ['two-panels'],
  },
  {
    id: 'battery',
    to: '/plug-and-play-solar/with-battery',
    image: '/Gemini_Generated_Image_mc1m1kmc1m1kmc1m.png',
    imageAlt: 'Plug and play solar with Lyra battery',
    title: 'Plug & Play with Battery',
    priceFrom: 2899,
    filterIds: ['with-battery'],
  },
];

export function PlugPlayHubPage() {
  return (
    <ShopCategoryListing
      breadcrumbParent="Home"
      breadcrumbParentHref="/"
      pageTitle="Plug & Play Solar"
      filterGroups={filterGroups}
      products={products}
    />
  );
}
