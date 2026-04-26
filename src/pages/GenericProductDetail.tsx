import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { ProductSections } from '../components/ProductSections';
import { ModelsTable } from '../components/ModelsTable';
import { TechnicalDataTable } from '../components/TechnicalDataTable';
import { DatasheetHighlights } from '../components/DatasheetHighlights';
import { SavingsCalculator } from '../components/calculator/SavingsCalculator';

export function GenericProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const images = [product.image_url, ...(product.gallery_urls || [])];
  const discount = product.original_price
    ? ((product.original_price - product.price) / product.original_price * 100).toFixed(2)
    : null;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 text-sm"
        >
          &larr; Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <div
              ref={heroImageRef}
              className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 mb-4"
            >
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-contain p-4"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`flex-shrink-0 w-20 h-20 bg-gray-50 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === idx
                        ? 'border-gray-900 shadow-sm'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            {product.quote && (
              <div className="border-l-4 border-yellow-400 pl-4 mb-5">
                <p className="text-gray-700 italic leading-relaxed">
                  "{product.quote}"
                </p>
              </div>
            )}

            {(discount || product.featured) ? (
              <div className="mb-5 border-b border-neutral-200 pb-4">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-[3px] border-[#3d8a28] pl-3 text-neutral-800">
                  {discount ? (
                    <span className="text-sm font-semibold tabular-nums tracking-tight text-neutral-900">{discount}% off</span>
                  ) : null}
                  {discount && product.featured ? (
                    <span className="text-neutral-300 select-none" aria-hidden>
                      ·
                    </span>
                  ) : null}
                  {product.featured ? (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">Recommended</span>
                  ) : null}
                </p>
              </div>
            ) : null}

            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-1 tracking-[-0.02em]">
              {product.name}
            </h1>

            {product.short_label && (
              <p className="text-gray-500 text-sm mb-3 font-light">{product.short_label}</p>
            )}

            {product.key_features && product.key_features.length > 0 && (
              <div className="space-y-2 mb-8 mt-6">
                {product.key_features.map((feature, idx) => (
                  <p key={idx} className="text-gray-700 text-sm">
                    <span className="font-semibold text-gray-900">{feature.label}</span>
                    <span className="text-gray-300 mx-2">/</span>
                    <span className="font-light">{feature.desc}</span>
                  </p>
                ))}
              </div>
            )}

            {product.highlights && product.highlights.length > 0 && (
              <ul className="space-y-2 mb-8">
                {product.highlights.map((h, idx) => (
                  <li key={idx} className="text-sm text-gray-600 font-light pl-4 border-l-2 border-gray-200">
                    {h}
                  </li>
                ))}
              </ul>
            )}

            {product.sku && (
              <p className="text-xs text-gray-400 mb-4">
                SKU {product.sku}
              </p>
            )}

            {product.tags && product.tags.length > 0 && (
              <p className="mb-6 text-xs font-medium tracking-wide text-neutral-500">
                {product.tags.map((tag, i) => (
                  <span key={tag}>
                    {i > 0 ? <span className="mx-2.5 text-neutral-300">·</span> : null}
                    {tag}
                  </span>
                ))}
              </p>
            )}

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-semibold text-gray-900 tabular-nums tracking-[-0.02em]">
                EUR {product.price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
              </span>
              {product.original_price && (
                <span className="text-lg text-gray-400 line-through font-light tabular-nums">
                  EUR {product.original_price.toLocaleString('nl-NL', { minimumFractionDigits: 2 })}
                </span>
              )}
              {product.in_stock ? (
                <span className="ml-auto text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2d6b24]">In stock</span>
              ) : (
                <span className="ml-auto text-[11px] font-semibold uppercase tracking-[0.2em] text-red-600">Unavailable</span>
              )}
            </div>

            <div className="space-y-3">
              <button
                type="button"
                disabled={!product.in_stock}
                onClick={() => addToCart(product, heroImageRef.current)}
                className="w-full bg-gray-900 text-white py-4 rounded-xl font-medium text-sm tracking-wide hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button className="w-full border border-gray-200 text-gray-700 py-4 rounded-xl font-medium text-sm tracking-wide hover:border-gray-400 hover:bg-gray-50 transition-colors">
                Request Installation Quote
              </button>
            </div>
          </div>
        </div>

        {(product.datasheet_highlights || product.models_info || product.technical_data) && (
          <div className="border-t border-gray-200 pt-12 mt-12 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
              <DatasheetHighlights
                highlights={product.datasheet_highlights}
                productHighlights={product.highlights}
              />
              <div className="space-y-8">
                <ModelsTable modelsInfo={product.models_info} />
                <TechnicalDataTable technicalData={product.technical_data} />
              </div>
            </div>
          </div>
        )}
      </div>

      {product.page_sections && product.page_sections.length > 0 && (
        <ProductSections sections={product.page_sections} />
      )}

      {product.tags?.includes('Solar Kit') && <SavingsCalculator />}
    </div>
  );
}
