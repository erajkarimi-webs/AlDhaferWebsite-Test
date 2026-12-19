import React from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  ATEX_CERTIFICATION_DETAILS,
  CLIENT_PARTNERS,
  COMPANY_PRODUCT_LINES,
  PageRoute,
  SITE_IMAGES,
  TEAM_LEADERSHIP,
} from '../data/companyData';
import { ServiceDivision } from '../utils/inquiryLogic';
import { FaqSection } from './FaqSection';

interface AboutCompanyPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: (preselectedDivision?: ServiceDivision) => void;
}

const TIMELINE_EVENTS = [
  {
    year: '2011',
    title: 'Company Established',
    desc: 'Established in Muscat as Al-Dhafer Trading & Construction Est.',
  },
  {
    year: '2018',
    title: 'Al Maha Petroleum Partnership',
    desc: 'Started specialized 3D laser tank calibration services for Al Maha Petroleum.',
  },
  {
    year: '2020',
    title: 'Shell Oman & OOMCO Contracts',
    desc: 'Secured major tank calibration contracts with Shell Oman and Oman Oil (OOMCO).',
  },
  {
    year: '2023',
    title: 'Re-registered as Al-Dhafer International',
    desc: 'Re-registered under its new name, Al-Dhafer International for Investment & Development LLC.',
  },
  {
    year: '2026',
    title: 'Regional EPC & Major Renewals',
    desc: 'Expanded into industrial EPC with the Dynea Glaze Powder Factory in Pakistan, and a new OOMCO calibration contract (2026–2028).',
  },
];

export const AboutCompanyPage: React.FC<AboutCompanyPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <div>
      {/* Corporate Identity Hero */}
      <section className="bg-[#F1F5F9]/55 text-[#1F2933] border-b border-[#E2E8F0] py-14 lg:py-20 relative overflow-hidden">
        <div className="relative max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D68]">
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B91C1C]" />
                Corporate Profile · Muscat, Sultanate of Oman · Since 2011
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2933] text-balance">
                Al-Dhafer International for Investment &amp; Development LLC
              </h1>
              <p className="mt-4 text-base text-[#4B5563] leading-relaxed max-w-2xl">
                Established in 2011 as Al-Dhafer Trading &amp; Construction Est. and re-registered in 2023 under our current name, we provide multidisciplinary engineering, ATEX 3D laser tank calibration, ATG systems, water resources, and turnkey EPC across Oman, the GCC and Pakistan.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onOpenQuote('tank-calibration')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0F3D68] hover:bg-[#165B9C] text-white rounded-md shadow-xs transition-colors cursor-pointer"
                >
                  Request Corporate Proposal
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tank-calibration', '3d-laser-scanning')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-white border border-[#E2E8F0] text-[#1F2933] hover:border-[#0F3D68] hover:text-[#0F3D68] rounded-md transition-colors cursor-pointer"
                >
                  Inspect 3DLS Field Gallery
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-sm p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#0F3D68]">
                    Corporate Credentials
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#0F3D68]" aria-hidden="true" />
                </div>
                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#4B5563]">ATEX Machine Cert.</dt>
                    <dd className="mt-1 font-[family-name:var(--font-mono)] font-semibold text-[#1F2933]">
                      AR 17 ATEX 084
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4B5563]">Calibrated Fleet</dt>
                    <dd className="mt-1 font-[family-name:var(--font-mono)] font-semibold text-[#B91C1C]">
                      1,000+ Fuel Tanks
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4B5563]">Civil &amp; EPC Partner</dt>
                    <dd className="mt-1 font-semibold text-[#1F2933]">Blue Horizon International Group</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4B5563]">Operations Footprint</dt>
                    <dd className="mt-1 font-semibold text-[#1F2933]">Oman, GCC &amp; Pakistan</dd>
                  </div>
                </dl>
                <p className="text-xs text-[#4B5563] leading-relaxed pt-2 border-t border-[#E2E8F0]">
                  DOVER FS ProGauge 3DLS &amp; MagLink LX specialist operating under Shell-CBRE and
                  PDO HSE compliance passports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Expertise Overview (Transferred from Homepage Hero) */}
      <section className="bg-white border-b border-[#E2E8F0] py-14 lg:py-16">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="max-w-4xl">
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0F3D68] tracking-tight leading-snug">
              Oman's Specialist in Industrial Metrology, 3D Laser Scanning, Fuel Station Services and Technology, EPC, Contract Management, and Trading
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
              Founded in 2011 and expanding into specialized fuel station services in 2018, AlDhafer International delivers underground and aboveground tank calibration, automation systems, AI and software engineering, turnkey EPC projects, feasibility studies, petrochemical trading, and engineering and management training. We operate across Oman, Saudi Arabia, and Pakistan alongside leading energy and oil &amp; gas operators including OOMCO, Al Maha Petroleum Products, Shell Oman, Mazaya Fuel, Petroley, Petrolat, Well, and DYNEA Pakistan.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Timeline Section */}
      <section
        id="our-story"
        aria-labelledby="our-story-heading"
        className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D68]">
              Milestones &amp; History
            </p>
            <h2
              id="our-story-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#1F2933]"
            >
              Our Story
            </h2>
            <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
              From our founding in Muscat in 2011 to regional expansion across Oman, the GCC and Pakistan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {TIMELINE_EVENTS.map((item, idx) => (
              <div
                key={item.year}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-5 relative flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 rounded bg-[#0F3D68] text-white font-[family-name:var(--font-mono)] text-xs font-bold mb-3">
                    {item.year}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2933]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#4B5563] leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] font-[family-name:var(--font-mono)] text-[#0F3D68]">
                  Phase 0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Group & Partnerships Section */}
      <section
        id="joint-ventures"
        aria-labelledby="group-partnerships-heading"
        className="py-16 lg:py-20 bg-[#F6F9FC] border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D68]">
              Strategic Alliances
            </p>
            <h2
              id="group-partnerships-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#1F2933]"
            >
              Our Group &amp; Partnerships
            </h2>
            <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
              Collaborative joint ventures and specialized operating divisions powering our multidisciplinary engineering and trading capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-sm">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                Blue Horizon International Group JV
              </h3>
              <p className="mt-2.5 text-xs text-[#4B5563] leading-relaxed">
                Strategic joint venture delivering residential, commercial and industrial buildings; water pipelines, drainage networks, and modular water treatment plant EPC across Oman and the GCC.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-sm">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                SahraKav JV (Geophysics &amp; Mining)
              </h3>
              <p className="mt-2.5 text-xs text-[#4B5563] leading-relaxed">
                Specialized joint venture offering advanced magnetotelluric (MT), electrical resistivity, and geophysical surveys alongside mineral and groundwater exploration.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-sm">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                Regional Operations (Oman, GCC &amp; Pakistan)
              </h3>
              <p className="mt-2.5 text-xs text-[#4B5563] leading-relaxed">
                Established project execution centers in Muscat (Oman), Saudi Arabia, and Pakistan—managing field metrology, industrial plants, and infrastructure.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-sm">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                Commodity &amp; Metrology Trading
              </h3>
              <p className="mt-2.5 text-xs text-[#4B5563] leading-relaxed">
                International supply of ProGauge ATG hardware, EN590 diesel, bitumen, base oils, petrochemicals, and agricultural bulk commodities under standard commercial terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Leadership & Key Engineering Personnel */}
      <section
        id="company-leadership"
        aria-labelledby="about-leadership-heading"
        className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D68]">
              <Users className="w-4 h-4" aria-hidden="true" />
              Executive &amp; Technical Leadership
            </div>
            <h2
              id="about-leadership-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#1F2933]"
            >
              Leadership &amp; Certified Field Supervision
            </h2>
            <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
              Mechatronics management, PhD water resources expertise, and 22+ years of Omani
              forecourt engineering supervision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {TEAM_LEADERSHIP.map((member) => (
              <article
                key={member.name}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 pb-4 border-b border-[#E2E8F0]">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#E2E8F0] bg-[#F1F5F9] shrink-0">
                      <img
                        src={member.photo}
                        alt={`${member.name} — ${member.role}`}
                        loading="lazy"
                        width="64"
                        height="64"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[#0F3D68] leading-snug">
                        {member.role}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933] leading-snug">
                        {member.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-medium text-[#4B5563] leading-relaxed">
                    {member.credentials}
                  </p>

                  <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">{member.summary}</p>

                  <ul className="mt-5 space-y-2.5 pt-4 border-t border-[#E2E8F0]">
                    {member.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-[#1F2933] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#0F3D68] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
                  <span className="font-[family-name:var(--font-mono)] text-[#4B5563]">
                    {member.safetyPassports}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products & Core Services Breakdown */}
      <section className="py-16 lg:py-20 bg-white/75 backdrop-blur-[1px] border-b border-[#E2E8F0]">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D68]">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  Products &amp; Integrated Solutions
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#1F2933]">
                  Certified Metrology Hardware &amp; Engineering Services
                </h2>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  Al-Dhafer International supplies, installs, calibrates, and audits complete
                  petroleum station inventory ecosystems alongside heavy civil and water modeling
                  consultancy.
                </p>
              </div>

              <div className="space-y-4">
                {COMPANY_PRODUCT_LINES.map((prod) => (
                  <div
                    key={prod.title}
                    className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-start justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2933]">
                        {prod.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#4B5563] leading-relaxed">
                        {prod.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(prod.route, prod.sectionId)}
                      className="text-xs font-semibold text-[#0F3D68] hover:text-[#165B9C] whitespace-nowrap shrink-0 cursor-pointer mt-0.5"
                    >
                      View &rarr;
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden p-4">
                <img
                  src={SITE_IMAGES.progaugeAtgSuite}
                  alt="DOVER ProGauge MagLink LX console, XMT-SI-RF/RS485 and XMT-EXd magnetostrictive probes, and station forecourt telemetry architecture"
                  loading="lazy"
                  width="600"
                  height="400"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain rounded"
                />
                <div className="pt-4 mt-4 border-t border-[#E2E8F0]">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#0F3D68]">
                    DOVER FS ProGauge ATG Ecosystem
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                    MagLink LX Consoles &amp; XMT Magnetostrictive Level Probes
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5563] leading-relaxed">
                    Seamless wireless (XMT-SI-RF), wired (XMT-SI-RS485), and explosion-proof
                    (XMT-EXd) tank probes paired with multi-tank MagLink LX reconciliation consoles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Stage Idea-to-Future Engineering Workflow */}
          <div className="mt-10 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <div className="max-w-3xl mb-5">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D68]">
                From Concept to Field Resilience
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                Our 5-Stage Engineering Delivery Lifecycle (Idea &rarr; Protect)
              </h3>
            </div>
            <div className="rounded-md overflow-hidden border border-[#E2E8F0] bg-white">
              <img
                src={SITE_IMAGES.engineeringWorkflow}
                alt="Al-Dhafer Engineering Lifecycle: Idea, Design, Analyze, Build, Protect"
                loading="lazy"
                width="800"
                height="400"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HSSE & European ATEX Standards + Client Footprint */}
      <section className="py-16 lg:py-20 bg-transparent">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Official ATEX Certification Exhibit */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#0F3D68]">
                  HSSE &amp; Equipment Compliance
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                  European ATEX Safety Certification (3D Laser Scanner)
                </h2>
              </div>
              <Award className="w-6 h-6 text-[#0F3D68] shrink-0" aria-hidden="true" />
            </div>

            <div className="mt-5 rounded-md border border-[#E2E8F0] bg-white p-3">
              <img
                src={SITE_IMAGES.atexCertificateTable}
                alt="European Standards and ATEX Safety Certificate AR 17 ATEX 084 START ITALIANA for 3D laser scan machine"
                loading="lazy"
                width="600"
                height="400"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>

            <dl className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#E2E8F0] text-xs">
              {ATEX_CERTIFICATION_DETAILS.map((row) => (
                <div key={row.label}>
                  <dt className="font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#4B5563]">
                    {row.label}
                  </dt>
                  <dd className="mt-1 font-semibold text-[#1F2933] leading-relaxed">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Clients & Services Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933]">
                  Trusted Regional Energy &amp; JV Partners
                </h3>
                <Building2 className="w-4 h-4 text-[#0F3D68]" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CLIENT_PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="p-3 rounded-md bg-[#F1F5F9] border border-[#E2E8F0]"
                  >
                    <p className="text-sm font-semibold text-[#1F2933]">{partner.name}</p>
                    <p className="mt-0.5 text-xs text-[#4B5563]">{partner.sector}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F1F5F9] border border-[#E2E8F0] text-[#1F2933] rounded-lg p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-[family-name:var(--font-mono)] font-semibold uppercase tracking-wider text-[#0F3D68]">
                <Layers className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                Headquarters · Muscat, Oman
              </div>
              <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                Al Hail North St., Seeb, Muscat, Sultanate of Oman (Postal Code 121) · Email:{' '}
                <a
                  href="mailto:info@aldhaferinternational.com"
                  className="text-[#0F3D68] hover:text-[#165B9C] font-semibold underline"
                >
                  info@aldhaferinternational.com
                </a>{' '}
                · Tel: +968-91175743
              </p>
              <button
                type="button"
                onClick={() => onOpenQuote('civil-water')}
                className="mt-5 w-full py-2.5 px-4 text-sm font-semibold bg-[#0F3D68] hover:bg-[#165B9C] text-white rounded-md transition-colors cursor-pointer"
              >
                Schedule Consultation with Our Team
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-[#E2E8F0]">
        <FaqSection />
      </div>
    </div>
  );
};
