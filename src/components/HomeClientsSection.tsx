import React from 'react';
import { CLIENT_PARTNERS } from '../data/companyData';

export const HomeClientsSection: React.FC = () => {
  return (
    <section
      id="our-clients"
      aria-labelledby="our-clients-heading"
      className="bg-transparent py-12 lg:py-16"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
              Our Clients
            </p>
            <h2
              id="our-clients-heading"
              className="mt-1.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
            >
              Trusted by Energy Leaders &amp; Infrastructure Partners
            </h2>
          </div>
          <p className="text-sm text-[#475569] leading-relaxed max-w-md">
            Delivering certified metrology, civil and water engineering, and EPC solutions across
            Oman and the GCC.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CLIENT_PARTNERS.map((client) => (
            <div
              key={client.name}
              className="bg-white/95 border border-[#E2E8F0] rounded-lg px-6 py-5 shadow-2xs flex flex-col justify-between"
            >
              <p className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#1F2933] tracking-tight">
                {client.name}
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#475569]">
                {client.sector}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
