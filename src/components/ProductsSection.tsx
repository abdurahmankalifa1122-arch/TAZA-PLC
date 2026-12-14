import { useState } from 'react';
import { ArrowUpRight, Package } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../data/companyData';
import tazaHeroImage from '../assets/official/taza-hero.png';

interface ProductsSectionProps {
  onSelectProduct: (productName: string) => void;
}

const CATEGORIES: Array<'All' | ProductItem['category']> = [
  'All',
  'Household & Surface',
  'Kitchen & Laundry',
  'Personal Hygiene',
];

export function ProductsSection({ onSelectProduct }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductItem['category']>('All');
  const [imgError, setImgError] = useState(false);

  const visibleProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <section
      id="products"
      className="bg-[#F2F7FB] border-t border-[#E3EAF1] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-semibold text-[#1976B9]">
              Product Portfolio
            </p>
            <h2 className="font-['Manrope'] text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-tight text-[#123B70]">
              Our Products
            </h2>
            <p className="text-base sm:text-lg text-[#64748B]">
              Quality cleaning solutions for everyday needs.
            </p>
          </div>

          {/* Functional Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E3EAF1] rounded-xl self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19A9D6] ${
                    isActive
                      ? 'bg-[#123B70] text-white'
                      : 'text-[#64748B] hover:text-[#123B70] hover:bg-[#F2F7FB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Image-Led Gallery Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Official Product Lineup Showcase */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-[#E3EAF1] p-3 sm:p-4">
              {!imgError ? (
                <img
                  src={tazaHeroImage}
                  alt="Complete TAZA PLC product range packaging showcase"
                  width={1229}
                  height={1280}
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-auto aspect-[1229/1280] object-contain rounded-xl bg-white"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full aspect-[1229/1280] rounded-xl bg-[#F2F7FB] flex items-center justify-center p-6 text-center">
                  <span className="font-['Manrope'] font-bold text-[#123B70]">
                    TAZA PLC Official Product Range
                  </span>
                </div>
              )}
              <div className="pt-3.5 px-1 border-t border-[#E3EAF1] mt-3 flex flex-col gap-1">
                <p className="text-xs font-semibold text-[#123B70]">
                  Official TAZA PLC Product Lineup
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Products and packaging shown directly from the supplied TAZA PLC range.
                  Verified retail and bulk pack specifications are confirmed upon inquiry.
                </p>
              </div>
            </div>
          </div>

          {/* Right Product Directory */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="bg-white rounded-xl border border-[#E3EAF1] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-[#19A9D6]"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#1976B9]">
                    {product.category}
                  </p>
                  <h3 className="font-['Manrope'] text-lg font-bold text-[#123B70] leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-[#E3EAF1]">
                  <div className="flex items-start gap-2 text-xs text-[#64748B]">
                    <Package
                      className="w-4 h-4 text-[#19A9D6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{product.availableSizes}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.name)}
                    className="w-full inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-semibold text-[#123B70] bg-[#F2F7FB] hover:bg-[#123B70] hover:text-white rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19A9D6]"
                  >
                    <span>Contact About Product</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
