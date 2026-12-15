import { useState } from 'react';
import { AboutCompanyPage } from './components/AboutCompanyPage';
import { ContactPage } from './components/ContactPage';
import { DigitalToolsPage } from './components/DigitalToolsPage';
import { DivisionDetailPages } from './components/DivisionDetailPages';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HomeAboutSection } from './components/HomeAboutSection';
import { HomeClientsSection } from './components/HomeClientsSection';
import { HomeLeadershipSection } from './components/HomeLeadershipSection';
import { HomeOfferingsSection } from './components/HomeOfferingsSection';
import { Navbar } from './components/Navbar';
import { PersistentThemeBackground } from './components/PersistentThemeBackground';
import { ProductsPage } from './components/ProductsPage';
import { QuoteModal } from './components/QuoteModal';
import { PageRoute } from './data/companyData';
import { ServiceDivision } from './utils/inquiryLogic';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [quoteOpen, setQuoteOpen] = useState<boolean>(false);
  const [quoteDivision, setQuoteDivision] = useState<ServiceDivision>('tank-calibration');

  const handleNavigate = (route: PageRoute, sectionId?: string) => {
    setActiveRoute(route);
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

  return (
    <>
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
            <HomeAboutSection onNavigate={handleNavigate} />
            <HomeOfferingsSection onNavigate={handleNavigate} />
            <HomeLeadershipSection onNavigate={handleNavigate} />
            <HomeClientsSection />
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
