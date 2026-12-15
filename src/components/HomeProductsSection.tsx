import React from 'react';
import { ArrowRight, Cpu, Droplets, Gauge, LucideIcon } from 'lucide-react';
import { PageRoute } from '../data/companyData';

interface HomeProductsSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

interface HomeProductCard {
  title: string;
  summary: string;
  icon: LucideIcon;
  route: PageRoute;
  sectionId?: string;
}

const HOME_PRODUCTS: HomeProductCard[] = [
  {
    title: 'Automatic Tank Gauging (ATGs)',
    summary: 'Real-time fuel and liquid inventory monitoring systems.',
    icon: Gauge,
    route: 'products',
    sectionId: 'product-atg',
  },
  {
    title: 'Decentralized Wastewater Treatment Packages',
    summary: 'Compact, modular treatment units for residential, commercial, and industrial sites.',
    icon: Droplets,
    route: 'products',
    sectionId: 'product-wwtp',
  },
  {
    title: 'Software & Engineering Apps',
    summary: 'Custom digital platforms, operational twins, and engineering calculation tools.',
    icon: Cpu,
    route: 'products',
    sectionId: 'product-digital-twins',
  },
];

export const HomeProductsSection: React.FC<HomeProductsSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="our-products"
      aria-labelledby="our-products-heading"
      className="scroll-mt-24 bg-transparent border-b border-[#E2E8F0] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
            <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
            Our Products
          </p>
          <h2
            id="our-products-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
          >
            Certified Systems, Modular Treatment Units &amp; Software
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HOME_PRODUCTS.map((product) => {
            const IconComponent = product.icon;
            return (
              <article
                key={product.title}
                className="group bg-white/95 border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg p-7 shadow-2xs flex flex-col justify-between transition-colors duration-150"
              >
                <div>
                  <div className="w-11 h-11 rounded-md bg-[#F6F9FC] border border-[#E2E8F0] flex items-center justify-center text-[#1E5A96]">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#1F2933] tracking-tight leading-snug">
                    {product.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {product.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => onNavigate(product.route, product.sectionId)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
                  >
                    View Products
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
