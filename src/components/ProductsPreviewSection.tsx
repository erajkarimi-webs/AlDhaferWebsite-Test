import React from 'react';
import { ArrowRight, Cpu, Droplets, Gauge, Layers, Radio } from 'lucide-react';
import { PRODUCT_CATALOG, PageRoute } from '../data/companyData';
import { MenuSectionHeading } from './SectionHeading';

interface ProductsPreviewSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const PRODUCT_ICONS = {
  atg: Gauge,
  consoles: Layers,
  probes: Radio,
  wwtp: Droplets,
  'digital-twins': Cpu,
} as const;

const PRODUCT_COMPACT_SPECS = {
  atg: 'ATEX Zone 0 · Forecourt Instrumentation',
  consoles: 'Touchscreen · Multi-Tank SCADA',
  probes: 'RF Wireless · RS485 · EXd',
  wwtp: 'Modular Biological & Solar Reuse Systems',
  'digital-twins': 'TwinStream · FRetail · GeoEnergy',
} as const;

export const ProductsPreviewSection: React.FC<ProductsPreviewSectionProps> = ({
  onNavigate,
}) => {
  return (
    <section
      id="products-preview"
      aria-labelledby="products-preview-heading"
      className="scroll-mt-24 bg-[#F8FAFC] py-14 lg:py-20 border-y border-[#E2E8F0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <MenuSectionHeading
          index="02"
          menuTitle="Products"
          subsectionTitle="ATG Systems, MagLink Consoles, Probes & Digital Twins"
          headingId="products-preview-heading"
          rightSlot={
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Products Catalog
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT_CATALOG.map((item) => {
            const Icon = PRODUCT_ICONS[item.id];
            const shortTitle =
              item.id === 'atg'
                ? 'ATG Systems'
                : item.id === 'consoles'
                  ? 'Consoles'
                  : item.id === 'probes'
                    ? 'Probes'
                    : item.id === 'wwtp'
                      ? 'Wastewater Packages'
                      : 'Digital Twins';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('products', item.sectionId)}
                className="group text-left bg-white border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg overflow-hidden flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
              >
                <div>
                  <div
                    className={`aspect-[4/3] overflow-hidden border-b border-[#E2E8F0] ${
                      item.secondaryImage
                        ? 'bg-white p-3 flex items-center justify-center gap-3'
                        : item.imageFit === 'contain-white'
                          ? 'bg-white p-3.5'
                          : 'bg-[#1F2933]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                        item.secondaryImage
                          ? 'h-full max-w-[54%] w-auto object-contain'
                          : `w-full h-full ${
                              item.imageFit === 'contain-white' ? 'object-contain' : 'object-cover'
                            }`
                      }`}
                    />
                    {item.secondaryImage && (
                      <img
                        src={item.secondaryImage}
                        alt={item.secondaryImageAlt || item.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full max-w-[42%] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] font-[family-name:var(--font-mono)] text-[#1E5A96] uppercase tracking-wider font-semibold">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.code}</span>
                    </div>
                    <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933] group-hover:text-[#1E5A96]">
                      {shortTitle}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#4B5563] leading-snug">
                      {PRODUCT_COMPACT_SPECS[item.id]}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 border-t border-[#E2E8F0] bg-[#F1F5F9] flex items-center justify-between text-xs font-semibold text-[#1E5A96]">
                  <span>Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
