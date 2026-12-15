import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  ATEX_CERTIFICATION_DETAILS,
  PRODUCT_CATALOG,
  PageRoute,
  SITE_IMAGES,
} from '../data/companyData';
import { ServiceDivision } from '../utils/inquiryLogic';

interface ProductsPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: (preselectedDivision?: ServiceDivision) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const scrollToProduct = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Products Hero */}
      <section className="bg-[#F1F5F9]/55 text-[#1F2933] border-b border-[#E2E8F0] py-14 lg:py-20 relative overflow-hidden">
        <div className="relative max-w-[1340px] mx-auto px-6 lg:px-10">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E5A96] hover:text-[#154372] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Overview
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
                ATEX Metrology Hardware &amp; AI Software Products
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2933] text-balance">
                ATG Systems, MagLink Consoles, Probes &amp; Digital Twins
              </h1>
              <p className="mt-4 text-base text-[#4B5563] leading-relaxed max-w-2xl">
                ATEX-certified ProGauge ATG consoles and magnetostrictive probes paired with
                Al-Dhafer AI-backed Digital Twins for fuel retail networks and terminals.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {PRODUCT_CATALOG.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToProduct(item.sectionId)}
                    className="px-4 py-2 text-xs font-semibold bg-white border border-[#E2E8F0] hover:border-[#1E5A96] hover:text-[#1E5A96] rounded-md text-[#1F2933] transition-colors cursor-pointer"
                  >
                    {item.id === 'atg'
                      ? 'ATG Systems'
                      : item.id === 'consoles'
                        ? 'Consoles'
                        : item.id === 'probes'
                          ? 'Probes'
                          : item.id === 'wwtp'
                            ? 'Wastewater Packages'
                            : 'Digital Twins'}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-lg p-3 border border-[#E2E8F0] shadow-md">
                <img
                  src={SITE_IMAGES.progaugeAtgSuite}
                  alt="DOVER ProGauge MagLink LX Console, XMT-SI-RF, XMT-SI-RS485 and XMT-EXd Probes architecture"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Specifications Grid */}
      <section className="py-16 lg:py-20 bg-transparent border-b border-[#E2E8F0]">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10 space-y-10">
          {PRODUCT_CATALOG.map((product, idx) => (
            <article
              key={product.id}
              id={product.sectionId}
              className="scroll-mt-24 bg-white border border-[#E2E8F0] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                } ${
                  product.imageFit === 'contain-white'
                    ? 'bg-white border-b lg:border-b-0 lg:border-r border-[#E2E8F0] p-6 flex items-center justify-center'
                    : 'bg-[#1F2933] min-h-[280px] lg:min-h-full relative overflow-hidden'
                }`}
              >
                <div
                  className={
                    product.secondaryImage
                      ? 'w-full aspect-[16/10] flex items-center justify-center gap-4 overflow-hidden rounded-md'
                      : product.imageFit === 'contain-white'
                        ? 'w-full aspect-[16/10] overflow-hidden rounded-md flex items-center justify-center'
                        : 'w-full h-full min-h-[280px]'
                  }
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    referrerPolicy="no-referrer"
                    className={
                      product.secondaryImage
                        ? 'h-full max-w-[54%] w-auto object-contain'
                        : `w-full h-full ${
                            product.imageFit === 'contain-white'
                              ? 'object-contain'
                              : 'object-cover object-center'
                          }`
                    }
                  />
                  {product.secondaryImage && (
                    <img
                      src={product.secondaryImage}
                      alt={product.secondaryImageAlt || product.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full max-w-[42%] w-auto object-contain"
                    />
                  )}
                </div>
              </div>

              <div
                className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                    {product.code} · {product.category}
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#1F2933] tracking-tight">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#4B5563]">{product.tagline}</p>
                  <p className="mt-4 text-sm text-[#4B5563] leading-relaxed">{product.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {product.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#1F2933] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#1E5A96] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 pt-5 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {product.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#4B5563]">
                          {spec.label}
                        </dt>
                        <dd className="mt-1 text-xs font-semibold text-[#1F2933]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenQuote('industrial-trading')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#1E5A96] hover:bg-[#154372] text-white rounded-md transition-colors cursor-pointer"
                  >
                    Request Hardware / License Quote
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(product.actionRoute, product.actionSectionId)}
                    className="text-xs font-semibold text-[#1E5A96] hover:text-[#154372] cursor-pointer"
                  >
                    {product.actionLabel} →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* European Standards & ATEX Certification Band */}
      <section className="py-14 lg:py-16 bg-white/75 backdrop-blur-[1px]">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="bg-white/95 border border-[#E2E8F0] rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#1E5A96]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Hazardous-Area Metrology Compliance
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1F2933]">
                ATEX Zone 0 &amp; European EN Standards
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                All DOVER FS 3DLS scanners, ProGauge consoles, and probes comply with European
                ATEX directives for explosive hydrocarbon zones.
              </p>
              <dl className="pt-2 space-y-2 text-xs">
                {ATEX_CERTIFICATION_DETAILS.map((row) => (
                  <div key={row.label} className="border-t border-[#E2E8F0] pt-2">
                    <dt className="font-semibold text-[#1F2933]">{row.label}</dt>
                    <dd className="text-[#4B5563] font-[family-name:var(--font-mono)] mt-0.5">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-md p-3">
              <img
                src={SITE_IMAGES.atexCertificateTable}
                alt="ATEX safety certificate AR 17 ATEX 084 START ITALIANA and European Standards EN 60079 compliance table"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
