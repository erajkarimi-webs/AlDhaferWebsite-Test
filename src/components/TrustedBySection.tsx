import React from 'react';

const CLIENTS = [
  { name: 'Shell Oman', logo: '/assets/clients/shell.webp', fallback: 'Shell Oman' },
  { name: 'Al Maha Petroleum', logo: '/assets/clients/almaha.webp', fallback: 'Al Maha' },
  { name: 'OOMCO', logo: '/assets/clients/oomco.webp', fallback: 'OOMCO' },
  { name: 'Dynea Pakistan', logo: '/assets/clients/dynea.webp', fallback: 'Dynea Pakistan' },
  { name: 'Mazaya', logo: '/assets/clients/mazaya.webp', fallback: 'Mazaya' },
  { name: 'Petrolat', logo: '/assets/clients/petrolat.webp', fallback: 'Petrolat' },
];

const METRICS = [
  { value: '15+', label: 'Years of Experience' },
  { value: '1,000+', label: 'Tanks Calibrated' },
  { value: '1,200+', label: 'Fuel Stations Served' },
  { value: '99.95%', label: 'Calibration Accuracy' },
];

export const TrustedBySection: React.FC = () => {
  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="py-12 lg:py-16 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
        <h2
          id="trusted-by-heading"
          className="text-center font-[family-name:var(--font-display)] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#4B5563] mb-8"
        >
          Trusted by Oman's Energy Leaders
        </h2>

        {/* Client Logos Grid / Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center mb-12">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="group p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] w-full h-20 flex items-center justify-center transition-all duration-200 hover:border-[#0F3D68] hover:shadow-sm"
            >
              <div className="text-center">
                <span className="font-[family-name:var(--font-display)] text-xs font-bold text-[#1F2933] group-hover:text-[#0F3D68] transition-colors">
                  {client.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Number Counters Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#E2E8F0]">
          {METRICS.map((metric) => (
            <div key={metric.label} className="text-center p-4">
              <p className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F3D68] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#4B5563]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
