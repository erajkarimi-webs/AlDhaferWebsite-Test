import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  ADVISORY_PROGRAMS,
  ATEX_CERTIFICATION_DETAILS,
  ATG_AUDIT_EXHIBITS,
  CALIBRATION_RESULTS_EXHIBITS,
  CIVIL_WATER_PRACTICES,
  ExhibitItem,
  FEASIBILITY_TRADING_EXHIBITS,
  HYDROLOGICAL_MODELING_EXHIBITS,
  LASER_SCANNING_GALLERY,
  MULTI_ENERGY_ADVISORY_EXHIBITS,
  PageRoute,
  SITE_IMAGES,
  TANK_CALIBRATION_SPECS,
  URBAN_WATER_RESILIENCE_EXHIBITS,
} from '../data/companyData';
import { calculateVolumetricAudit, ServiceDivision } from '../utils/inquiryLogic';
import { FieldShowcaseSection } from './FieldShowcaseSection';

interface DivisionDetailPagesProps {
  route: Exclude<PageRoute, 'home' | 'about' | 'contact' | 'products' | 'digital-tools'>;
  onBackHome: () => void;
  onOpenQuote: (preselectedDivision?: ServiceDivision) => void;
}

const ExhibitCard: React.FC<{ item: ExhibitItem }> = ({ item }) => {
  const frameClass =
    item.fit === 'contain-dark'
      ? 'aspect-[4/3] bg-[#06101F] overflow-hidden'
      : item.fit === 'contain-white'
        ? 'aspect-[4/3] bg-white p-2.5 overflow-hidden'
        : item.fit === 'tin-map'
          ? 'aspect-[4/3] bg-white p-1.5 overflow-hidden'
          : 'aspect-[4/3] bg-[#1F2933] overflow-hidden';

  const imgClass =
    item.fit === 'contain-dark' || item.fit === 'contain-white' || item.fit === 'tin-map'
      ? 'w-full h-full object-contain'
      : 'w-full h-full object-cover object-[center_55%]';

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col">
      <div className={frameClass}>
        <img
          src={item.image}
          alt={item.title}
          referrerPolicy="no-referrer"
          className={imgClass}
        />
      </div>
      <div className="p-4 border-t border-[#E2E8F0] flex-1">
        <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
          {item.tag}
        </p>
        <h3 className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2933]">
          {item.title}
        </h3>
        <p className="mt-1 text-xs text-[#4B5563] leading-relaxed">{item.caption}</p>
      </div>
    </div>
  );
};

export const DivisionDetailPages: React.FC<DivisionDetailPagesProps> = ({
  route,
  onBackHome,
  onOpenQuote,
}) => {
  const [tankCount, setTankCount] = useState<number>(4);
  const [capacityLiters, setCapacityLiters] = useState<number>(50000);
  const [monthlyThroughput, setMonthlyThroughput] = useState<number>(150000);
  const [legacyErrorPct, setLegacyErrorPct] = useState<number>(0.65);

  const auditResult = useMemo(
    () =>
      calculateVolumetricAudit({
        tankCount,
        capacityLitersPerTank: capacityLiters,
        monthlyThroughputPerTankLiters: monthlyThroughput,
        nominalErrorPercent: legacyErrorPct,
        fuelPriceOmrPerLiter: 0.239,
      }),
    [tankCount, capacityLiters, monthlyThroughput, legacyErrorPct],
  );

  if (route === 'tank-calibration') {
    return (
      <div>
        {/* Page Header */}
        <section className="bg-[#F1F5F9]/55 text-[#1F2933] border-b border-[#E2E8F0] py-14 lg:py-20 relative overflow-hidden">
          <div className="relative max-w-[1340px] mx-auto px-6 lg:px-10">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E5A96] hover:text-[#154372] mb-6 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Overview
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                  <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
                  Division 01 · Petroleum Metrology &amp; Forecourt Systems
                </p>
                <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2933] text-balance">
                  DOVER FS 3D Laser Tank Calibration &amp; ATG Systems
                </h1>
                <p className="mt-4 text-base text-[#4B5563] leading-relaxed max-w-2xl">
                  Non-intrusive 3D laser calibration for UST and AST fuel tanks across Oman and Saudi
                  Arabia—delivering API MPMS strapping tables and ProGauge ATG integration at 99.95%
                  accuracy.
                </p>
                <div className="mt-7 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenQuote('tank-calibration')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#1E5A96] hover:bg-[#154372] text-white rounded-md shadow-xs transition-colors cursor-pointer"
                  >
                    Schedule Site Calibration
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E2E8F0] shadow-md bg-white grid grid-cols-12">
                  <div className="col-span-4 bg-white p-3 flex items-center justify-center border-r border-[#E2E8F0]">
                    <img
                      src={SITE_IMAGES.doverDeviceCutout}
                      alt="DOVER FS ProGauge 3D Ex laser calibration scanner mast and tripod"
                      referrerPolicy="no-referrer"
                      className="h-full max-h-[260px] object-contain"
                    />
                  </div>
                  <div className="col-span-8 bg-[#1F2933]">
                    <img
                      src={SITE_IMAGES.oomcoStation}
                      alt="OOMCO fuel station underground tank calibration with DOVER 3DLS tripod"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Complete 3D Laser Scanning Field Gallery */}
        <section
          id="3d-laser-scanning"
          className="scroll-mt-20 py-16 lg:py-20 bg-white/75 backdrop-blur-[1px] border-b border-[#E2E8F0]"
        >
          <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
            <div className="max-w-3xl mb-10">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                3D Laser Scanning · Actual Oman Site Documentation
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#1F2933]">
                DOVER FS 3DLS Hardware, Site Barricading &amp; Field Execution
              </h2>
              <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                Site preparation, ATEX barricading, and live ProGauge 3D Ex scanning across OOMCO,
                Al Maha, and Shell Oman stations.
              </p>
            </div>

            {/* 3-Stage 3D Laser Scanning Process Schematic */}
            <div className="mb-10 bg-white border border-[#E2E8F0] rounded-lg p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 space-y-2.5">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                  Non-Intrusive Methodology
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                  3-Stage Manhole Laser Calibration Workflow
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  From positioning the calibrated tripod over the tank pit, to lowering and rotating
                  the optical laser head, to capturing the complete internal 3D point cloud without
                  confined-space entry.
                </p>
              </div>
              <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-md p-2">
                <img
                  src={SITE_IMAGES.tankCalibrationProcess}
                  alt="3D Laser Scanning Process: 1. Starting Position over manhole, 2. Rotating laser scanning inside tank, 3. Complete full tank interior capture"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {LASER_SCANNING_GALLERY.map((item) => (
                <ExhibitCard key={item.title} item={item} />
              ))}
            </div>

            {/* Calibration Results & Certified DOVER FS Deliverables */}
            <div className="mt-12 pt-10 border-t border-[#E2E8F0]">
              <div className="max-w-3xl mb-6">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                  Calibration Results &amp; Certified Deliverables
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1F2933]">
                  3D Point-Cloud Cross-Sections &amp; DOVER FS Strapping Table Report
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  Immediate internal X-Z, X-Y, and Z-Y cross-sections paired with official DOVER FS
                  strapping table certificates and TQR curves.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {CALIBRATION_RESULTS_EXHIBITS.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col"
                  >
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden p-3 ${
                        item.fit === 'contain-dark' ? 'bg-[#06101F]' : 'bg-white border-b border-[#E2E8F0]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="p-5 flex-1">
                      <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
                        {item.tag}
                      </p>
                      <h4 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* HSSE & European ATEX Standards Exhibit */}
            <div className="mt-10 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                  HSSE &amp; Equipment Compliance
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                  European Standards &amp; ATEX Zone 0 Certification
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Our HSSE governance extends beyond field personnel to every metrology unit and
                  calibration rig operating on live hydrocarbon forecourts.
                </p>
                <dl className="space-y-2.5 pt-2 border-t border-[#E2E8F0] text-xs">
                  {ATEX_CERTIFICATION_DETAILS.map((row) => (
                    <div key={row.label}>
                      <dt className="font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#4B5563]">
                        {row.label}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#1F2933]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-md p-3">
                <img
                  src={SITE_IMAGES.atexCertificateTable}
                  alt="European Standards and ATEX Safety Certificate AR 17 ATEX 084 START ITALIANA for 3D laser scan machine"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 3DLS Field Execution Twin & Site Photos (Preserved from Overview) */}
        <div className="border-b border-[#E2E8F0]">
          <FieldShowcaseSection />
        </div>

        {/* Technical Spec Sheet & ATG Audits */}
        <section
          id="atg-audits"
          className="scroll-mt-20 py-16 lg:py-20 bg-transparent border-b border-[#E2E8F0]"
        >
          <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
            <div className="max-w-3xl mb-10">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                Smart Fuel Inventory Services · ATG Audits &amp; Volumetric Reconciliation
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#1F2933]">
                Smart Fuel Inventory Services, ATG Integration &amp; Audit Proof
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Technical Specifications Table */}
              <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                    Technical Specifications &amp; Compliance
                  </h3>
                  <ShieldCheck className="w-5 h-5 text-[#1E5A96]" aria-hidden="true" />
                </div>
                <dl className="divide-y divide-[#E2E8F0] mt-2">
                  {TANK_CALIBRATION_SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-sm"
                    >
                      <dt className="text-[#4B5563]">{spec.label}</dt>
                      <dd className="font-semibold text-[#1F2933] sm:text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Interactive Volumetric Loss-Exposure Estimator */}
              <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                  Station Volumetric Reconciliation Estimator
                </h3>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  Estimate annual inventory discrepancy reduction when upgrading nominal dip charts
                  to 99.95% DOVER FS 3DLS strapping tables.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="est-tanks"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Number of Storage Tanks
                    </label>
                    <input
                      id="est-tanks"
                      type="number"
                      min={1}
                      max={100}
                      value={tankCount}
                      onChange={(e) => setTankCount(Number(e.target.value) || 1)}
                      className="w-full px-3 py-2 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md font-[family-name:var(--font-mono)] tabular-nums focus:outline-none focus:border-[#1E5A96]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="est-capacity"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Tank Capacity (Liters)
                    </label>
                    <select
                      id="est-capacity"
                      value={capacityLiters}
                      onChange={(e) => setCapacityLiters(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md bg-white font-[family-name:var(--font-mono)] focus:outline-none focus:border-[#1E5A96]"
                    >
                      <option value={25000}>25,000 L (AST/UST)</option>
                      <option value={40000}>40,000 L (UST)</option>
                      <option value={50000}>50,000 L (Standard Retail)</option>
                      <option value={80000}>80,000 L (High-Volume Depot)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="est-throughput"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Monthly Throughput / Tank (L)
                    </label>
                    <input
                      id="est-throughput"
                      type="number"
                      step={10000}
                      min={10000}
                      value={monthlyThroughput}
                      onChange={(e) => setMonthlyThroughput(Number(e.target.value) || 10000)}
                      className="w-full px-3 py-2 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md font-[family-name:var(--font-mono)] tabular-nums focus:outline-none focus:border-[#1E5A96]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="est-error"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Legacy Chart Variance (%)
                    </label>
                    <input
                      id="est-error"
                      type="number"
                      step={0.05}
                      min={0.1}
                      max={3}
                      value={legacyErrorPct}
                      onChange={(e) => setLegacyErrorPct(Number(e.target.value) || 0.1)}
                      className="w-full px-3 py-2 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md font-[family-name:var(--font-mono)] tabular-nums focus:outline-none focus:border-[#1E5A96]"
                    />
                  </div>
                </div>

                <div className="mt-6 p-5 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] text-[#1F2933] grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-[#4B5563]">Recoverable Variance</p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-bold text-[#1E5A96] tabular-nums">
                      {auditResult.recoverableVarianceLiters.toLocaleString()} L/yr
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4B5563]">Est. Annual Exposure</p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-bold text-[#B8292F] tabular-nums">
                      {auditResult.estimatedAnnualExposureOmr.toLocaleString()} OMR
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4B5563]">Field Scan Window</p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-bold text-[#1F2933] tabular-nums">
                      {auditResult.estimatedScanDurationHours} Hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ProGauge MagLink LX & Magnetostrictive Probe Architecture */}
            <div className="mt-10 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-md p-2">
                <img
                  src={SITE_IMAGES.progaugeAtgSuite}
                  alt="DOVER ProGauge MagLink LX console, XMT-SI-RF, XMT-SI-RS485 and XMT-EXd magnetostrictive probes, and forecourt system architecture"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="lg:col-span-5 space-y-3">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                  ProGauge ATG Hardware Suite
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                  MagLink LX Console &amp; XMT Magnetostrictive Probes
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Real-time multi-tank fuel volume, water-bottom detection, and temperature
                  compensation via XMT-SI-RF wireless, XMT-SI-RS485, and XMT-EXd hazardous-area
                  probes integrated with 3DLS strapping charts.
                </p>
              </div>
            </div>

            {/* ATG Forecourt & Tank Riser Audit Photographs */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {ATG_AUDIT_EXHIBITS.map((item) => (
                <ExhibitCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (route === 'civil-water') {
    return (
      <div>
        <section className="bg-[#F1F5F9]/55 text-[#1F2933] border-b border-[#E2E8F0] py-14 lg:py-20 relative overflow-hidden">
          <div className="relative max-w-[1340px] mx-auto px-6 lg:px-10">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E5A96] hover:text-[#154372] mb-6 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Overview
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                  <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
                  Division 02 · Civil Hydraulics, Desalination &amp; WEFE Nexus
                </p>
                <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2933] text-balance">
                  Civil &amp; Water Resources Engineering Consultancy
                </h1>
                <p className="mt-4 text-base text-[#4B5563] leading-relaxed max-w-2xl">
                  PhD &amp; Chartered (PEng) team with 22+ years in flood modeling, dam
                  optimization, desalination, and turnkey construction via Blue Horizon International Group JV.
                </p>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onOpenQuote('civil-water')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#1E5A96] hover:bg-[#154372] text-white rounded-md shadow-xs transition-colors cursor-pointer"
                  >
                    Consult Our Engineering Team
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-video rounded-lg overflow-hidden border border-[#E2E8F0] shadow-md bg-[#1F2933]">
                  <img
                    src={SITE_IMAGES.civilWaterHeroCollage}
                    alt="Civil and water resources engineering portfolio covering stormwater culverts, watershed delineation, dams, bridges, treatment plants, pumping stations, and urban pipelines"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hydrological Modeling & Basin Maps */}
        <section
          id="hydrological-modeling"
          className="scroll-mt-20 py-16 lg:py-20 bg-transparent border-b border-[#E2E8F0]"
        >
          <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
            <div className="max-w-3xl mb-10">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                Hydrological Modeling · Wadi Dayqah Dam &amp; Catchment Studies
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#1F2933]">
                Hydrological Modeling, GIS Delineation &amp; Dam Siting Exhibits
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
              {HYDROLOGICAL_MODELING_EXHIBITS.map((item) => (
                <ExhibitCard key={item.title} item={item} />
              ))}
            </div>

            {/* Urban Water Engineering, Stormwater & River Basins */}
            <div className="max-w-3xl mb-8">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                Urban Hydraulics &amp; River Basin Infrastructure
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1F2933]">
                Stormwater Drainage Networks, Box Culverts &amp; Dam Corridors
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
              {URBAN_WATER_RESILIENCE_EXHIBITS.map((item) => (
                <ExhibitCard key={item.title} item={item} />
              ))}
            </div>

            {/* Decentralized Solar-Powered Wastewater Treatment Packages */}
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 mb-14">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 pb-5 border-b border-[#E2E8F0]">
                <div className="max-w-3xl">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                    Modular Decentralized WWTP Systems
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1F2933]">
                    Solar-Powered Wastewater Treatment &amp; Agricultural Reuse Packages
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                    Underground solar-powered biological treatment packages (UABR, bio-filtration,
                    lamella plates, ozone) engineered for agricultural and landscape reuse.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuote('civil-water')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#1E5A96] hover:bg-[#154372] text-white rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Request WWTP Sizing
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <div className="rounded-lg border border-[#E2E8F0] overflow-hidden bg-white flex flex-col">
                  <div className="aspect-video bg-[#0F172A] overflow-hidden">
                    <img
                      src={SITE_IMAGES.wastewaterPackageImg}
                      alt="Al-Dhafer Decentralized Solar-Powered Wastewater Treatment Package Cross-Section Schematic"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 border-t border-[#E2E8F0]">
                    <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
                      System Architecture Schematic
                    </p>
                    <p className="mt-1 text-xs text-[#4B5563]">
                      Complete treatment train: UABR anoxic chamber, diffusers, lamella plates,
                      ozone tank, solar PV array &amp; treated water reuse pond.
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[#E2E8F0] overflow-hidden bg-white flex flex-col">
                  <div className="aspect-video bg-[#1F2933] overflow-hidden">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={SITE_IMAGES.wastewaterPackageImg}
                      aria-label="Animated 3D process walkthrough of Al-Dhafer solar-powered wastewater treatment package"
                      className="w-full h-full object-cover"
                    >
                      <source src={SITE_IMAGES.wastewaterPackageVideo} type="video/mp4" />
                    </video>
                  </div>
                  <div className="p-4 border-t border-[#E2E8F0]">
                    <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
                      Animated 3D Process Walkthrough (Video)
                    </p>
                    <p className="mt-1 text-xs text-[#4B5563]">
                      Press play to inspect live hydraulic flow from raw sewage inflow through solar
                      PV biological treatment to irrigation reuse.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933] mb-6">
              Specialized Civil &amp; Hydraulic Practice Areas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CIVIL_WATER_PRACTICES.map((practice) => (
                <div
                  key={practice.code}
                  className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1E5A96]">
                      Practice {practice.code}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#4B5563]">
                      {practice.tools}
                    </span>
                  </div>
                  <h4 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933]">
                    {practice.title}
                  </h4>
                  <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                    {practice.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-[#F1F5F9]/55 text-[#1F2933] border-b border-[#E2E8F0] py-14 lg:py-20 relative overflow-hidden">
        <div className="relative max-w-[1340px] mx-auto px-6 lg:px-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E5A96] hover:text-[#154372] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Overview
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
                Divisions 03 &amp; 04 · Feasibility, Training &amp; Industrial Supply
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2933] text-balance">
                Advisory, Technical Training &amp; Petrochemical Trading
              </h1>
              <p className="mt-4 text-base text-[#4B5563] leading-relaxed max-w-2xl">
                Bankable infrastructure feasibility studies, corporate QHSE training, and certified
                metrology &amp; petrochemical trading across Oman, the GCC, Asia, and Africa.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onOpenQuote('advisory-training')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#1E5A96] hover:bg-[#154372] text-white rounded-md shadow-xs transition-colors cursor-pointer"
                >
                  Request Advisory or Supply Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#E2E8F0] shadow-md bg-white p-1.5">
                <img
                  src={SITE_IMAGES.advisoryHeroWorkflow}
                  alt="Engineering workflow from idea and hand calculations through 3D hydraulic modeling and construction to safer communities"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feasibility Studies, Technical Training & Industrial Supply Visual Exhibits */}
      <section
        id="feasibility-studies"
        className="scroll-mt-20 py-16 lg:py-20 bg-transparent border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-10">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
              Feasibility Studies · Capacity Building · Industrial Supply
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#1F2933]">
              Advisory Programs &amp; Technical Project Evidence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {FEASIBILITY_TRADING_EXHIBITS.map((item) => (
              <ExhibitCard key={item.title} item={item} />
            ))}
          </div>

          {/* 2030 Multi-Energy Stations & Idea-to-Future Delivery Workflow */}
          <div className="mb-12 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {MULTI_ENERGY_ADVISORY_EXHIBITS.map((item) => (
                <ExhibitCard key={item.title} item={item} />
              ))}
            </div>

            <div
              id="petrochemical-plants"
              className="scroll-mt-24 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
                <div className="max-w-3xl">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                    Industrial Plant Engineering &amp; Manufacturing Track Record
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1F2933]">
                    Petrochemical Complexes, Coal-to-Gas Power &amp; Glaze Powder Plants
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                    Beyond metrology and water systems, Al-Dhafer International brings proven
                    multi-disciplinary execution experience in designing, equipping, and delivering
                    turnkey industrial manufacturing and process facilities—spanning petrochemical
                    processing units, Coal-to-Gas plants for electricity generation, and Glaze Powder
                    &amp; ceramic minerals manufacturing plants.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuote('industrial-trading')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#1E5A96] hover:bg-[#154372] text-white rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Discuss Plant Project
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="aspect-[16/9] rounded-md overflow-hidden border border-[#E2E8F0] bg-[#1F2933]">
                <img
                  src={SITE_IMAGES.petrochemicalPlantComplex}
                  alt="Integrated petrochemical processing complex, coal-to-gas electricity generation facility, and glaze powder & ceramic minerals manufacturing plant"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-5">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
                    Process &amp; Chemical Plants
                  </p>
                  <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                    Petrochemical &amp; Base Oil Facilities
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    Process engineering, distillation &amp; fractionating towers, tank farms,
                    process piping, and utilities for petrochemical and industrial manufacturing.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-5">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
                    Power &amp; Syngas Generation
                  </p>
                  <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                    Coal-to-Gas Electricity Generation Plants
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    Coal handling, gasification trains, syngas cleaning, and combined-cycle power
                    islands engineered for reliable industrial and grid-scale electricity output.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-5">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
                    Minerals &amp; Materials Manufacturing
                  </p>
                  <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                    Glaze Powder &amp; Ceramic Plants
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    Complete turnkey lines for glaze powder production—covering raw material milling,
                    thermal processing, dust control, storage silos, and bulk dispatch logistics.
                  </p>
                </div>
              </div>
            </div>

            <div
              id="industrial-trading"
              className="scroll-mt-24 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8"
            >
              <div className="max-w-3xl mb-5">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                  Division 04 · Industrial &amp; Petrochemical Trading
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                  Precision Metrology Hardware &amp; Strategic Commodities
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  International sourcing of EN590 diesel, urea, sulphur, bitumen, and
                  petrochemicals backed by standard FCO / ICPO / LOI trade documentation, alongside
                  certified ATG &amp; oilfield equipment supply and end-to-end logistics.
                </p>
              </div>
              <div className="aspect-[16/9] rounded-md overflow-hidden border border-[#E2E8F0] bg-[#1F2933]">
                <img
                  src={SITE_IMAGES.industrialTradingGraphic}
                  alt="Al-Dhafer Precision Metrology Hardware and Strategic Commodities: Industrial & Petrochemical Trading"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
              <div className="max-w-3xl mb-5">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                  End-to-End Engineering Methodology
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                  From an Idea to a Safer Tomorrow: 5-Stage Delivery Workflow
                </h3>
              </div>
              <div className="rounded-md overflow-hidden border border-[#E2E8F0] bg-white">
                <img
                  src={SITE_IMAGES.engineeringWorkflow}
                  alt="Al-Dhafer 5-Stage Engineering Workflow: 1. Idea, 2. Design Sketches, 3. Digital Modeling & Analysis, 4. Construction, 5. Safer Future Protection"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>

          <div id="training-programs" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ADVISORY_PROGRAMS.map((program) => (
              <div
                key={program.category}
                className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933] pb-4 border-b border-[#E2E8F0]">
                    {program.category}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {program.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                        <CheckCircle2
                          className="w-4 h-4 text-[#1E5A96] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
