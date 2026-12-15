import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../data/companyData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: () => void;
}

type DropdownKey = 'about' | 'products' | 'services' | null;

const ABOUT_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string }[] = [
  {
    label: 'Who We Are',
    sub: 'Company profile, mission, Oman & GCC footprint',
    route: 'about',
  },
  {
    label: 'Our People',
    sub: 'Leadership & engineering team',
    route: 'about',
    sectionId: 'company-leadership',
  },
];

const PRODUCT_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string }[] = [
  {
    label: 'Automatic Tank Gauging (ATGs)',
    sub: 'Gas Station & Depot Monitoring',
    route: 'products',
    sectionId: 'product-atg',
  },
  {
    label: 'Decentralized Wastewater Treatment Packages',
    sub: 'Modular biological & solar-powered reuse units',
    route: 'products',
    sectionId: 'product-wwtp',
  },
  {
    label: 'Software & Engineering Apps',
    sub: 'TwinStream, AquaCalc & Digital Platforms',
    route: 'products',
    sectionId: 'product-digital-twins',
  },
];

const SERVICE_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string }[] = [
  {
    label: 'EPC Projects (Buildings, Factories & Industrial Plants)',
    sub: 'Petrochemical, coal-to-gas power & glaze powder plants',
    route: 'advisory-trading',
    sectionId: 'petrochemical-plants',
  },
  {
    label: 'Water, Wastewater & Desalination Engineering',
    sub: 'Collection networks, dams, flood modeling & Blue Horizon JV',
    route: 'civil-water',
    sectionId: 'hydrological-modeling',
  },
  {
    label: 'Gas Station Services & 3D Laser Tank Calibration',
    sub: 'DOVER FS 3DLS · ProGauge ATG Audits · 99.95% Accuracy',
    route: 'tank-calibration',
    sectionId: '3d-laser-scanning',
  },
  {
    label: 'Contract Management, Feasibility Studies & Technical Trainings',
    sub: 'Bankable GCC advisory, industrial trading & QHSE programs',
    route: 'advisory-trading',
    sectionId: 'feasibility-studies',
  },
  {
    label: 'WebApps & Custom Software Development',
    sub: 'Operational digital twins, Aqua-AI, Quantum-QS & Hydro-Analyst',
    route: 'digital-tools',
    sectionId: 'digital-twins',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigate,
  onOpenQuote,
}) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<DropdownKey>('services');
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
        {/* Zone 1: Company Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            navigateAndClose('home');
          }}
          className="py-1.5 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5A96] rounded-sm shrink-0"
          aria-label="Al-Dhafer International Home"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Zone 2: Exact 4-Item Single-Row Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 xl:gap-10"
        >
          {/* 1. About Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((prev) => (prev === 'about' ? null : 'about'))}
              aria-expanded={openDropdown === 'about'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5A96] ${
                activeRoute === 'about' || openDropdown === 'about'
                  ? 'text-[#1E5A96] font-semibold'
                  : 'text-[#475569] hover:text-[#1F2933]'
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  activeRoute === 'about' ? 'bg-[#B8292F] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'about' && (
              <div
                role="menu"
                aria-label="About Submenu"
                className="absolute left-0 top-full mt-2 w-[320px] bg-white border border-[#E2E8F0] rounded-lg shadow-xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-[#E2E8F0]">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#475569]">
                    Company &amp; Leadership
                  </span>
                </div>
                <div className="mt-1 space-y-0.5">
                  {ABOUT_LINKS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      onClick={() => navigateAndClose(item.route, item.sectionId)}
                      className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#F6F9FC] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#1F2933] group-hover:text-[#1E5A96]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#475569] mt-0.5">{item.sub}</p>
                    </button>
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
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5A96] ${
                activeRoute === 'products' || openDropdown === 'products'
                  ? 'text-[#1E5A96] font-semibold'
                  : 'text-[#475569] hover:text-[#1F2933]'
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
                  activeRoute === 'products' ? 'bg-[#B8292F] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'products' && (
              <div
                role="menu"
                aria-label="Products Submenu"
                className="absolute left-0 top-full mt-2 w-[360px] bg-white border border-[#E2E8F0] rounded-lg shadow-xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-[#E2E8F0] flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#475569]">
                    Industrial &amp; Digital Products
                  </span>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('products')}
                    className="text-xs font-semibold text-[#1E5A96] hover:text-[#154372] hover:underline cursor-pointer"
                  >
                    Full Catalog
                  </button>
                </div>
                <div className="mt-1 space-y-0.5">
                  {PRODUCT_LINKS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      onClick={() => navigateAndClose(item.route, item.sectionId)}
                      className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#F6F9FC] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#1F2933] group-hover:text-[#1E5A96]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#475569] mt-0.5">{item.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
              }
              aria-expanded={openDropdown === 'services'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5A96] ${
                isServicesActive || openDropdown === 'services'
                  ? 'text-[#1E5A96] font-semibold'
                  : 'text-[#475569] hover:text-[#1F2933]'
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
                  isServicesActive ? 'bg-[#B8292F] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div
                role="menu"
                aria-label="Services Submenu"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[430px] bg-white border border-[#E2E8F0] rounded-lg shadow-xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-[#E2E8F0] flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#475569]">
                    Sectors &amp; Engineering Services
                  </span>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('home', 'our-services')}
                    className="text-xs font-semibold text-[#1E5A96] hover:text-[#154372] hover:underline cursor-pointer"
                  >
                    Overview
                  </button>
                </div>
                <div className="mt-1 space-y-0.5">
                  {SERVICE_LINKS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      onClick={() => navigateAndClose(item.route, item.sectionId)}
                      className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#F6F9FC] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#1F2933] group-hover:text-[#1E5A96]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#475569] mt-0.5">{item.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 4. Contact Us */}
          <button
            type="button"
            onClick={() => navigateAndClose('contact')}
            aria-current={activeRoute === 'contact' ? 'page' : undefined}
            className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5A96] ${
              activeRoute === 'contact'
                ? 'text-[#1E5A96] font-semibold'
                : 'text-[#475569] hover:text-[#1F2933]'
            }`}
          >
            Contact Us
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                activeRoute === 'contact' ? 'bg-[#B8292F] opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        </nav>

        {/* Zone 3: Primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1E5A96] hover:bg-[#154372] rounded-md shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2E8F0] text-[#1F2933] hover:bg-[#F6F9FC] cursor-pointer"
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
          {/* Mobile About */}
          <div>
            <button
              type="button"
              onClick={() => setMobileGroup((g) => (g === 'about' ? null : 'about'))}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#1F2933] min-h-[44px] cursor-pointer"
            >
              <span>About</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileGroup === 'about' ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileGroup === 'about' && (
              <div className="pl-3 space-y-1 pb-2">
                {ABOUT_LINKS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigateAndClose(item.route, item.sectionId)}
                    className="w-full text-left px-3 py-2 rounded-md text-xs text-[#475569] hover:bg-[#F6F9FC] hover:text-[#1E5A96] cursor-pointer"
                  >
                    {item.label}
                  </button>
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
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigateAndClose(item.route, item.sectionId)}
                    className="w-full text-left px-3 py-2 rounded-md text-xs text-[#475569] hover:bg-[#F6F9FC] hover:text-[#1E5A96] cursor-pointer"
                  >
                    {item.label}
                  </button>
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
                {SERVICE_LINKS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigateAndClose(item.route, item.sectionId)}
                    className="w-full text-left px-3 py-2 rounded-md text-xs text-[#475569] hover:bg-[#F6F9FC] hover:text-[#1E5A96] cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('contact')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold border-t border-[#E2E8F0] min-h-[44px] cursor-pointer ${
              activeRoute === 'contact'
                ? 'bg-[#F6F9FC] text-[#1E5A96]'
                : 'text-[#1F2933] hover:bg-[#F6F9FC]'
            }`}
          >
            Contact Us
          </button>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#1E5A96] hover:bg-[#154372] rounded-md min-h-[44px] cursor-pointer"
            >
              Request a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
