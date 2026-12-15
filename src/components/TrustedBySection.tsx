import React from 'react';

const CLIENTS = [
  {
    name: 'Shell Oman',
    logo: '/assets/aistudio/shell_Logo_4a8af95a.png',
  },
  {
    name: 'Al Maha Petroleum Products',
    logo: '/assets/aistudio/AlMaha_Logo_400f3f65.png',
  },
  {
    name: 'OOMCO',
    logo: '/assets/aistudio/OmanOil_Logo_3c925450.png',
  },
  {
    name: 'DYNEA Pakistan',
    logo: '/assets/aistudio/DYNEA_LOGO_37f981ac.png',
  },
  {
    name: 'Mazaya Fuel',
    logo: '/assets/aistudio/Mazaya_Fuel_Logo_b69876f5.jpg',
  },
  {
    name: 'Petrolat',
    logo: '/assets/aistudio/Petrolat_Logo_99d392fa.png',
  },
  {
    name: 'Petroley',
    logo: '/assets/aistudio/Petroley_Logo_990254fa.png',
  },
  {
    name: 'Well',
    logo: '/assets/aistudio/Well_Logo_046c3834.png',
  },
];

const METRICS = [
  { value: '2011', label: 'Company Founded' },
  { value: '2018', label: 'Fuel Station Services Active' },
  { value: '1,000+', label: 'Tanks Calibrated' },
  { value: '200–300', label: 'Fuel Stations Served' },
];

export const TrustedBySection: React.FC = () => {
  return (
    <section
      aria-labelledby="trusted-by-heading"
      className="py-14 lg:py-18 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
        <h2
          id="trusted-by-heading"
          className="text-center font-[family-name:var(--font-display)] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#4B5563] mb-10"
        >
          Trusted by GCC and Regional Energy Leaders
        </h2>

        {/* Client Logos Grid (8 clients with logo + exact name) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-center justify-items-center mb-14">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="group p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] w-full h-28 flex flex-col items-center justify-between transition-all duration-200 hover:border-[#0F3D68] hover:shadow-sm"
            >
              <div className="h-12 w-full flex items-center justify-center p-1">
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  width="100"
                  height="48"
                  className="max-h-full max-w-full object-contain filter grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
                />
              </div>
              <span className="font-[family-name:var(--font-display)] text-[11px] font-bold text-[#1F2933] group-hover:text-[#0F3D68] text-center leading-tight line-clamp-2">
                {client.name}
              </span>
            </div>
          ))}
        </div>

        {/* 4 Key Metrics Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#E2E8F0]">
          {METRICS.map((metric) => (
            <div key={metric.label} className="text-center p-4 bg-[#F8FAFC]/60 rounded-lg border border-[#E2E8F0]/60">
              <p className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F3D68] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#4B5563]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
