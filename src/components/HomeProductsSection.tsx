import React, { useState } from 'react';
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
    title: 'Automatic Tank Gauging & 3D Laser Scanning',
    summary: 'Certified high-precision ATG probes, consoles, and ATEX-approved 3D laser tank scanning hardware for real-time inventory monitoring, leak detection, and volumetric calibration.',
    icon: Gauge,
    route: 'products',
    sectionId: 'product-atg',
  },
  {
    title: 'Decentralized WWT Packages',
    summary: 'Compact, modular, and skid-mounted wastewater treatment units engineered for rapid installation across residential compounds, commercial sites, and industrial facilities.',
    icon: Droplets,
    route: 'products',
    sectionId: 'product-wwtp',
  },
  {
    title: 'WebApps & Mobile Apps',
    summary: 'Custom cloud platforms, AI-backed wetstock digital twins, engineering calculation suites, and field-operations mobile applications built for energy and water workflows.',
    icon: Cpu,
    route: 'products',
    sectionId: 'product-digital-twins',
  },
];

export const HomeProductsSection: React.FC<HomeProductsSectionProps> = ({ onNavigate }) => {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleFlip = (title: string) => {
    setFlippedMap((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section
      id="our-products"
      aria-labelledby="our-products-heading"
      className="scroll-mt-24 bg-transparent border-b border-[#E2E8F0] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D68]">
            <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B91C1C]" />
            OUR PRODUCTS
          </p>
          <h2
            id="our-products-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
          >
            Certified Systems, Modular Treatment Units &amp; Software
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Hover or click any product card to view specifications and details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HOME_PRODUCTS.map((product) => {
            const IconComponent = product.icon;
            const isFlipped = !!flippedMap[product.title];
            return (
              <div
                key={product.title}
                className="h-[280px] [perspective:1000px] cursor-pointer group"
                onClick={() => toggleFlip(product.title)}
              >
                <div
                  className={`relative w-full h-full duration-500 [transform-style:preserve-3d] shadow-sm hover:shadow-md rounded-lg transition-transform ${
                    isFlipped ? '[transform:rotateY(180deg)]' : 'group-hover:[transform:rotateY(180deg)]'
                  }`}
                >
                  {/* Front Face */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white/95 border border-[#E2E8F0] rounded-lg p-7 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-md bg-[#F6F9FC] border border-[#E2E8F0] flex items-center justify-center text-[#0F3D68] mb-4">
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#1F2933] tracking-tight leading-snug">
                        {product.title}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0F3D68]">
                      <span>Hover or click to read more</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[#0F3D68] text-white rounded-lg border border-[#0F3D68] p-7 flex flex-col justify-between">
                    <div>
                      <div className="w-9 h-9 rounded-md bg-sky-900/60 border border-sky-700 flex items-center justify-center text-sky-200 mb-3">
                        <IconComponent className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white mb-2">
                        {product.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                        {product.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-sky-800">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate(product.route, product.sectionId);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-sky-200 transition-colors cursor-pointer"
                      >
                        View Products →
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
