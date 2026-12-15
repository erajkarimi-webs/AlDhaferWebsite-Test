import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../data/companyData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: () => void;
}

type DropdownKey = 'company' | 'products' | 'services' | 'projects' | null;

const COMPANY_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string; href: string }[] = [
  {
    label: 'Who We Are',
    sub: 'Muscat HQ, Oman & GCC footprint, mission & HSSE compliance',
    route: 'about',
    href: '#about',
  },
  {
    label: 'Our People',
    sub: 'Executive leadership & certified field engineering team',
    route: 'about',
    sectionId: 'company-leadership',
    href: '#about-leadership',
  },
  {
    label: 'Our Story & Timeline',
    sub: 'Founded in 2011, re-registered in 2023 & regional expansion',
    route: 'about',
    sectionId: 'our-story',
    href: '#about-story',
  },
  {
    label: 'Joint Ventures & Partnerships',
    sub: 'Blue Horizon International Group & SahraKav geophysical JV',
    route: 'about',
    sectionId: 'joint-ventures',
    href: '#about-partnerships',
  },
  {
    label: 'Clients & Track Record',
    sub: 'OOMCO, Al Maha, Shell Oman, Petrolat & regional EPC partners',
    route: 'about',
    sectionId: 'our-clients',
    href: '#about-clients',
  },
];

const PRODUCT_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string; href: string }[] = [
  {
    label: 'Forecourt & Tank Equipment',
    sub: 'Wired & Wi-Fi ATGs, ultrasonic gauges, OPW nozzles & Wayne dispensers',
    route: 'products',
    sectionId: 'product-atg',
    href: '#products-atg',
  },
  {
    label: 'Packaged Water & Treatment Systems',
    sub: 'Decentralized wastewater packages & modular solar reuse units',
    route: 'products',
    sectionId: 'product-wwtp',
    href: '#products-wwtp',
  },
  {
    label: 'Software & Engineering WebApps',
    sub: 'TwinStream inventory digital twin, AquaCalc & custom platforms',
    route: 'products',
    sectionId: 'product-digital-twins',
    href: '#products-digital',
  },
];

const SERVICES_CORE_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string; href: string }[] = [
  {
    label: '3D Laser Tank Calibration',
    sub: 'Underground & aboveground fuel tank calibration (99.95% accuracy, ATEX Zone 0)',
    route: 'tank-calibration',
    sectionId: '3d-laser-scanning',
    href: '#service-calibration',
  },
  {
    label: 'ATG Supply & Audits',
    sub: 'ProGauge MagLink LX consoles, probes & wetstock reconciliation',
    route: 'tank-calibration',
    sectionId: 'atg-audits',
    href: '#service-atg',
  },
  {
    label: 'Water & Wastewater Engineering',
    sub: 'Flood risk modeling, dams, hydrology & solar wastewater reuse',
    route: 'civil-water',
    sectionId: 'hydrological-modeling',
    href: '#service-water',
  },
  {
    label: 'EPC Execution',
    sub: 'Turnkey buildings, industrial plants, petrochemicals & glaze powder factories',
    route: 'advisory-trading',
    sectionId: 'petrochemical-plants',
    href: '#service-epc',
  },
];

const SERVICES_ADVISORY_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string; href: string }[] = [
  {
    label: 'Feasibility Studies & Contract Management',
    sub: 'Bankable GCC feasibility studies, FIDIC project management & WEFE Nexus',
    route: 'advisory-trading',
    sectionId: 'feasibility-studies',
    href: '#service-feasibility',
  },
  {
    label: 'Training & Custom Software',
    sub: 'Professional engineering training, GIS WebApps & calculation tools',
    route: 'digital-tools',
    sectionId: 'digital-twins',
    href: '#service-training',
  },
];

const PROJECTS_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string; href: string }[] = [
  {
    label: 'Key Projects Track Record',
    sub: 'Shell Oman, Al Maha, OOMCO and Dynea Pakistan EPC milestones',
    route: 'advisory-trading',
    sectionId: 'petrochemical-plants',
    href: '#projects-track-record',
  },
  {
    label: 'Turnkey EPC & Industrial Plants',
    sub: 'Buildings, factories, coal-to-gas, petrochemical & water infrastructure',
    route: 'advisory-trading',
    sectionId: 'petrochemical-plants',
    href: '#projects-epc',
  },
  {
    label: 'Field Execution Gallery',
    sub: 'Forecourt 3DLS calibration & site safety photo gallery',
    route: 'tank-calibration',
    sectionId: 'field-execution',
    href: '#projects-gallery',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigate,
  onOpenQuote,
}) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<DropdownKey>('company');
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navigateAndClose = (route: PageRoute, sectionId?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  const isServicesActive =
    activeRoute === 'tank-calibration' ||
    activeRoute === 'civil-water' ||
    activeRoute === 'advisory-trading' ||
    activeRoute === 'digital-tools';

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10 h-[74px] lg:h-[80px] flex items-center justify-between gap-6 xl:gap-10">
        {/* Zone 1: Transparent Company Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            navigateAndClose('home');
          }}
          className="py-1.5 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D68] rounded-sm shrink-0"
          aria-label="Al-Dhafer International Home"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Zone 2: Structured 5-Item Single-Row Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {/* 1. Company Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((prev) => (prev === 'company' ? null : 'company'))}
              aria-expanded={openDropdown === 'company'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D68] ${
                activeRoute === 'about' || openDropdown === 'company'
                  ? 'text-[#0F3D68] font-semibold'
                  : 'text-[#4B5563] hover:text-[#0F3D68]'
              }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'company' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  activeRoute === 'about' ? 'bg-[#B91C1C] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'company' && (
              <div
                role="menu"
                aria-label="Company Submenu"
                className="absolute left-0 top-full mt-2 w-[340px] bg-white border border-[#E2E8F0] rounded-lg shadow-xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-[#E2E8F0]">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#4B5563]">
                    Corporate &amp; Governance
                  </span>
                </div>
                <div className="mt-1 space-y-0.5">
                  {COMPANY_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateAndClose(item.route, item.sectionId);
                      }}
                      className="block w-full text-left px-3 py-2.5 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#1F2933] group-hover:text-[#0F3D68]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#4B5563] mt-0.5">{item.sub}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Products Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'products' ? null : 'products'))
              }
              aria-expanded={openDropdown === 'products'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D68] ${
                activeRoute === 'products' || openDropdown === 'products'
                  ? 'text-[#0F3D68] font-semibold'
                  : 'text-[#4B5563] hover:text-[#0F3D68]'
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'products' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  activeRoute === 'products' ? 'bg-[#B91C1C] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'products' && (
              <div
                role="menu"
                aria-label="Products Submenu"
                className="absolute left-0 top-full mt-2 w-[380px] bg-white border border-[#E2E8F0] rounded-lg shadow-xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-[#E2E8F0] flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#4B5563]">
                    Hardware &amp; Digital Platforms
                  </span>
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateAndClose('products');
                    }}
                    className="text-xs font-semibold text-[#0F3D68] hover:text-[#165B9C] hover:underline cursor-pointer"
                  >
                    Full Catalog
                  </a>
                </div>
                <div className="mt-1 space-y-0.5">
                  {PRODUCT_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateAndClose(item.route, item.sectionId);
                      }}
                      className="block w-full text-left px-3 py-2.5 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#1F2933] group-hover:text-[#0F3D68]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#4B5563] mt-0.5">{item.sub}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Services Two-Column Dropdown (6 items total) */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
              }
              aria-expanded={openDropdown === 'services'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D68] ${
                isServicesActive || openDropdown === 'services'
                  ? 'text-[#0F3D68] font-semibold'
                  : 'text-[#4B5563] hover:text-[#0F3D68]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  isServicesActive ? 'bg-[#B91C1C] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div
                role="menu"
                aria-label="Services Submenu"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[720px] bg-white border border-[#E2E8F0] rounded-lg shadow-xl p-4 z-50 grid grid-cols-2 gap-6"
              >
                {/* Column 1: Core Services (4 items) */}
                <div>
                  <div className="pb-2 border-b border-[#E2E8F0] mb-2">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#0F3D68] font-semibold">
                      Core Services
                    </span>
                  </div>
                  <div className="space-y-1">
                    {SERVICES_CORE_LINKS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateAndClose(item.route, item.sectionId);
                        }}
                        className="block w-full text-left px-3 py-2 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                      >
                        <p className="text-xs sm:text-sm font-semibold text-[#1F2933] group-hover:text-[#0F3D68]">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#4B5563] mt-0.5 leading-snug">{item.sub}</p>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Column 2: Advisory & Digital (2 items) */}
                <div>
                  <div className="pb-2 border-b border-[#E2E8F0] mb-2">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#0F3D68] font-semibold">
                      Advisory &amp; Digital
                    </span>
                  </div>
                  <div className="space-y-1">
                    {SERVICES_ADVISORY_LINKS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateAndClose(item.route, item.sectionId);
                        }}
                        className="block w-full text-left px-3 py-2 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                      >
                        <p className="text-xs sm:text-sm font-semibold text-[#1F2933] group-hover:text-[#0F3D68]">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#4B5563] mt-0.5 leading-snug">{item.sub}</p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. Projects & EPC Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'projects' ? null : 'projects'))
              }
              aria-expanded={openDropdown === 'projects'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D68] ${
                openDropdown === 'projects'
                  ? 'text-[#0F3D68] font-semibold'
                  : 'text-[#4B5563] hover:text-[#0F3D68]'
              }`}
            >
              <span>Projects &amp; EPC</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'projects' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'projects' && (
              <div
                role="menu"
                aria-label="Projects Submenu"
                className="absolute left-0 top-full mt-2 w-[360px] bg-white border border-[#E2E8F0] rounded-lg shadow-xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-[#E2E8F0]">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#4B5563]">
                    EPC &amp; Case Studies
                  </span>
                </div>
                <div className="mt-1 space-y-0.5">
                  {PROJECTS_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateAndClose(item.route, item.sectionId);
                      }}
                      className="block w-full text-left px-3 py-2.5 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#1F2933] group-hover:text-[#0F3D68]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#4B5563] mt-0.5">{item.sub}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 5. Contact Us */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateAndClose('contact');
            }}
            aria-current={activeRoute === 'contact' ? 'page' : undefined}
            className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D68] ${
              activeRoute === 'contact'
                ? 'text-[#0F3D68] font-semibold'
                : 'text-[#4B5563] hover:text-[#0F3D68]'
            }`}
          >
            Contact
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                activeRoute === 'contact' ? 'bg-[#B91C1C] opacity-100' : 'opacity-0'
              }`}
            />
          </a>
        </nav>

        {/* Zone 3: High-Contrast Request a Quote CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2E8F0] text-[#1F2933] hover:bg-[#F8FAFC] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E2E8F0] bg-white px-6 py-4 space-y-2 max-h-[82vh] overflow-y-auto"
        >
          {/* Mobile Company */}
          <div>
            <button
              type="button"
              onClick={() => setMobileGroup((g) => (g === 'company' ? null : 'company'))}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#1F2933] min-h-[44px] cursor-pointer"
            >
              <span>Company</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileGroup === 'company' ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileGroup === 'company' && (
              <div className="pl-3 space-y-1 pb-2">
                {COMPANY_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateAndClose(item.route, item.sectionId);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-xs text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#0F3D68] cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Products */}
          <div className="border-t border-[#E2E8F0] pt-1">
            <button
              type="button"
              onClick={() => setMobileGroup((g) => (g === 'products' ? null : 'products'))}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#1F2933] min-h-[44px] cursor-pointer"
            >
              <span>Products</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileGroup === 'products' ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileGroup === 'products' && (
              <div className="pl-3 space-y-1 pb-2">
                {PRODUCT_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateAndClose(item.route, item.sectionId);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-xs text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#0F3D68] cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Services */}
          <div className="border-t border-[#E2E8F0] pt-1">
            <button
              type="button"
              onClick={() => setMobileGroup((g) => (g === 'services' ? null : 'services'))}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#1F2933] min-h-[44px] cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileGroup === 'services' ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileGroup === 'services' && (
              <div className="pl-3 space-y-1 pb-2">
                <p className="px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] text-[#0F3D68] uppercase">Core Services</p>
                {SERVICES_CORE_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateAndClose(item.route, item.sectionId);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-xs text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#0F3D68] cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
                <p className="px-3 py-1 mt-2 font-[family-name:var(--font-mono)] text-[10px] text-[#0F3D68] uppercase">Advisory &amp; Digital</p>
                {SERVICES_ADVISORY_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateAndClose(item.route, item.sectionId);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-xs text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#0F3D68] cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Projects & EPC */}
          <div className="border-t border-[#E2E8F0] pt-1">
            <button
              type="button"
              onClick={() => setMobileGroup((g) => (g === 'projects' ? null : 'projects'))}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#1F2933] min-h-[44px] cursor-pointer"
            >
              <span>Projects &amp; EPC</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileGroup === 'projects' ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileGroup === 'projects' && (
              <div className="pl-3 space-y-1 pb-2">
                {PROJECTS_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateAndClose(item.route, item.sectionId);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-xs text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#0F3D68] cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateAndClose('contact');
            }}
            className={`block w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold border-t border-[#E2E8F0] min-h-[44px] cursor-pointer ${
              activeRoute === 'contact'
                ? 'bg-[#F8FAFC] text-[#0F3D68]'
                : 'text-[#1F2933] hover:bg-[#F8FAFC]'
            }`}
          >
            Contact Us
          </a>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md min-h-[44px] cursor-pointer"
            >
              Request a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
