import { useEffect, useState } from 'react';
import { AboutCompanyPage } from './components/AboutCompanyPage';
import { ContactPage } from './components/ContactPage';
import { DigitalToolsPage } from './components/DigitalToolsPage';
import { DivisionDetailPages } from './components/DivisionDetailPages';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HomeLeadershipSection } from './components/HomeLeadershipSection';
import { HomeProductsSection } from './components/HomeProductsSection';
import { KeyProjectsSection } from './components/KeyProjectsSection';
import { Navbar } from './components/Navbar';
import { PersistentThemeBackground } from './components/PersistentThemeBackground';
import { ProductsPage } from './components/ProductsPage';
import { QuoteBannerSection } from './components/QuoteBannerSection';
import { QuoteModal } from './components/QuoteModal';
import { StructuredData } from './components/StructuredData';
import { TrustedBySection } from './components/TrustedBySection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { PageRoute } from './data/companyData';
import { ServiceDivision } from './utils/inquiryLogic';
import { registerCompanyWebMcpTools } from './utils/webmcp';

const BASE_URL = 'https://aldhaferinternational.com';

const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'Al-Dhafer International | Tank Calibration, ATG & Engineering in Oman',
    description:
      'Muscat-based since 2011: 3D laser tank calibration (99.95% accuracy) for Shell Oman, Al Maha and OOMCO, plus Automatic Tank Gauging, water engineering and EPC projects in Oman, the GCC and Pakistan.',
  },
  about: {
    title: 'About Al-Dhafer International | Our Story, Leadership & Partnerships',
    description:
      'Learn about our history since 2011 starting as Al-Dhafer Trading & Construction Est., executive leadership, Our Story timeline, and Group & Partnerships.',
  },
  products: {
    title: 'Products | ATGs, Wastewater Systems & Engineering WebApps',
    description:
      'Explore our certified forecourt ATG probes, MagLink consoles, decentralized wastewater treatment packages, and AI digital twin platforms.',
  },
  'tank-calibration': {
    title: '3D Laser Tank Calibration & ATG Services | Al-Dhafer International',
    description:
      'Non-intrusive DOVER 3D laser tank calibration achieving 99.95% accuracy, ATEX Zone 0 certification, and ProGauge ATG audits across Oman and Saudi Arabia.',
  },
  'civil-water': {
    title: 'Civil & Water Resources Engineering | Al-Dhafer International',
    description:
      'Hydrological flood modeling, dam optimization, desalination, and water infrastructure consultancy by chartered PEng and PhD experts.',
  },
  'advisory-trading': {
    title: 'Feasibility Studies, EPC & Industrial Trading | Al-Dhafer International',
    description:
      'Bankable GCC feasibility studies, industrial plant EPC, and international petrochemical trading under standard commercial terms.',
  },
  'digital-tools': {
    title: 'Digital Twins & Engineering Software | Al-Dhafer International',
    description:
      'Proprietary software suites including TwinStream, FRetailRisk, GeoEnergy Planner, AquaCalcs, and Quantum-QS for infrastructure engineering.',
  },
  contact: {
    title: 'Contact Us | Al-Dhafer International Muscat Headquarters',
    description:
      'Get in touch with our Muscat headquarters for engineering proposals, 3D laser calibration bookings, and technical consultations.',
  },
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [quoteOpen, setQuoteOpen] = useState<boolean>(false);
  const [quoteDivision, setQuoteDivision] = useState<ServiceDivision>('tank-calibration');

  useEffect(() => {
    const meta = PAGE_META[activeRoute] || PAGE_META.home;
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }

    const canonicalHref = activeRoute === 'home' ? `${BASE_URL}/` : `${BASE_URL}/${activeRoute}`;
    let canonicalTag = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = canonicalHref;
  }, [activeRoute]);

  useEffect(() => {
    const syncRoute = () => {
      const pathRoute = window.location.pathname.replace(/^\/+|\/+$/g, '') as PageRoute;
      const hashRoute = window.location.hash.replace('#', '') as PageRoute;
      if (PAGE_META[pathRoute]) {
        setActiveRoute(pathRoute);
      } else if (PAGE_META[hashRoute]) {
        setActiveRoute(hashRoute);
      } else {
        setActiveRoute('home');
      }
    };
    syncRoute();
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  const handleNavigate = (route: PageRoute, sectionId?: string) => {
    setActiveRoute(route);
    const nextUrl = route === 'home' ? '/' : `/${route}`;
    window.history.pushState({ route }, '', sectionId ? `${nextUrl}#${sectionId}` : nextUrl);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreServices = () => {
    const target = document.getElementById('our-services');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuote = (division: ServiceDivision = 'tank-calibration') => {
    setQuoteDivision(division);
    setQuoteOpen(true);
  };

  useEffect(() => {
    return registerCompanyWebMcpTools(handleNavigate, () =>
      handleOpenQuote('tank-calibration'),
    );
  }, []);

  return (
    <>
      <StructuredData route={activeRoute} />
      <PersistentThemeBackground />
      <div id="top" className="min-h-screen flex flex-col relative z-[1] text-[#1F2933]">
        <Navbar
          activeRoute={activeRoute}
          onNavigate={handleNavigate}
          onOpenQuote={() => handleOpenQuote('tank-calibration')}
        />

        <main className="flex-1">
          {activeRoute === 'home' ? (
            <>
              <HeroSection
                onExploreCapabilities={handleExploreServices}
                onRequestQuote={() => handleOpenQuote('tank-calibration')}
              />
              <TrustedBySection />
              <WhatWeDoSection onNavigate={handleNavigate} />
              <HomeProductsSection onNavigate={handleNavigate} />
              <KeyProjectsSection onNavigate={handleNavigate} />
              <HomeLeadershipSection onNavigate={handleNavigate} />
              <QuoteBannerSection onOpenQuote={() => handleOpenQuote('tank-calibration')} />
            </>
          ) : activeRoute === 'about' ? (
            <AboutCompanyPage
              onNavigate={handleNavigate}
              onOpenQuote={handleOpenQuote}
            />
          ) : activeRoute === 'contact' ? (
            <ContactPage
              onBackHome={() => handleNavigate('home')}
              onNavigate={handleNavigate}
            />
          ) : activeRoute === 'products' ? (
            <ProductsPage
              onNavigate={handleNavigate}
              onOpenQuote={handleOpenQuote}
            />
          ) : activeRoute === 'digital-tools' ? (
            <DigitalToolsPage
              onNavigate={handleNavigate}
              onOpenQuote={handleOpenQuote}
            />
          ) : (
            <DivisionDetailPages
              route={activeRoute}
              onBackHome={() => handleNavigate('home')}
              onOpenQuote={handleOpenQuote}
            />
          )}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenQuote={() => handleOpenQuote('tank-calibration')}
        />

        <QuoteModal
          isOpen={quoteOpen}
          initialDivision={quoteDivision}
          onClose={() => setQuoteOpen(false)}
        />
      </div>
    </>
  );
}
