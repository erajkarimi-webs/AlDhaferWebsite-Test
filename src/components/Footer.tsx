import React, { useState } from 'react';
import { PageRoute } from '../data/companyData';
import {
  CORPORATE_INQUIRY_EMAIL,
  submitCallbackToWeb3Forms,
  validateQuickEmail,
} from '../utils/inquiryLogic';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuote }) => {
  const [quickEmail, setQuickEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSubmitted, setEmailSubmitted] = useState<string | null>(null);

  const handleQuickSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = quickEmail.trim();
    const err = validateQuickEmail(cleaned);
    if (err) {
      setEmailError(err);
      setEmailSubmitted(null);
      return;
    }

    setEmailError(null);
    setEmailSubmitted(null);
    setIsSending(true);

    try {
      const result = await submitCallbackToWeb3Forms(cleaned);
      if (!result.success) {
        setEmailError(result.message);
        return;
      }

      setQuickEmail('');
      setEmailSubmitted(
        `Callback request sent to ${CORPORATE_INQUIRY_EMAIL} for ${cleaned}.`,
      );
    } catch {
      setEmailError(
        `Network error while sending callback request. Please contact ${CORPORATE_INQUIRY_EMAIL}.`,
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer
      id="contact-section"
      className="scroll-mt-20 bg-[#F1F5F9]/90 backdrop-blur-sm text-[#475569] border-t border-[#E2E8F0]"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand summary & Sector Credibility */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo variant="footer" />
            <p className="text-sm text-[#4B5563] leading-relaxed max-w-md">
              Multidisciplinary EPC projects, water &amp; wastewater engineering, ATEX 3D laser tank
              calibration, Automatic Tank Gauging (ATGs), and custom engineering software across Oman
              and the GCC.
            </p>
            <div className="pt-1 space-y-1.5">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#0F3D68] font-semibold">
                Sector Credibility &amp; Standards
              </p>
              <p className="text-xs text-[#1F2933] font-medium leading-relaxed">
                OOMCO · Al Maha · Shell Oman · Mazaya · ATEX Zone 0 · API MPMS
              </p>
            </div>

            <div className="pt-2">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#4B5563] mb-2.5">
                Connect With Us
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.linkedin.com/company/aldhafer-international-for-investment-and-development-llc"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Al-Dhafer International on LinkedIn"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border border-[#E2E8F0] text-[#1F2933] hover:text-[#0F3D68] hover:border-[#0F3D68] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/96891175743"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Al-Dhafer International on WhatsApp"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border border-[#E2E8F0] text-[#1F2933] hover:text-[#0F3D68] hover:border-[#0F3D68] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m5.81 13.97c-.24.68-1.41 1.3-1.95 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.68-.63-2.96-1.28-4.89-4.27-5.04-4.47-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.67-.15.27.1 1.73.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/aldhaferinternational/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Al-Dhafer International on Instagram"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border border-[#E2E8F0] text-[#1F2933] hover:text-[#B91C1C] hover:border-[#B91C1C] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61597714196904"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Al-Dhafer International on Facebook"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border border-[#E2E8F0] text-[#1F2933] hover:text-[#0F3D68] hover:border-[#0F3D68] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Essential Links (Real <a> tags with crawlable URLs) */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2933] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="text-[#4B5563] hover:text-[#0F3D68] transition-colors cursor-pointer"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/about#company-leadership"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about', 'company-leadership');
                  }}
                  className="text-[#4B5563] hover:text-[#0F3D68] transition-colors cursor-pointer"
                >
                  Our People
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('products');
                  }}
                  className="text-[#4B5563] hover:text-[#0F3D68] transition-colors cursor-pointer"
                >
                  Products (ATGs · WWTP · Apps)
                </a>
              </li>
              <li>
                <a
                  href="/#our-services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'our-services');
                  }}
                  className="text-[#4B5563] hover:text-[#0F3D68] transition-colors cursor-pointer"
                >
                  Services (EPC · Water · Calibration)
                </a>
              </li>
              <li>
                <a
                  href="/digital-tools"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('digital-tools');
                  }}
                  className="text-[#4B5563] hover:text-[#0F3D68] transition-colors cursor-pointer"
                >
                  WebApps &amp; Custom Software
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-[#4B5563] hover:text-[#0F3D68] transition-colors cursor-pointer"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('terms');
                  }}
                  className="text-[#4B5563] hover:text-[#0F3D68] transition-colors cursor-pointer"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="text-[#4B5563] hover:text-[#0F3D68] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#quote"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenQuote();
                  }}
                  className="font-semibold text-[#0F3D68] hover:text-[#165B9C] transition-colors cursor-pointer"
                >
                  Request Proposal →
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Muscat HQ Contact Details & Callback */}
          <div className="lg:col-span-4 space-y-3 text-sm">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2933] mb-4">
              Muscat Headquarters
            </h3>
            <p className="text-[#4B5563] leading-relaxed">
              Al Hail North St., Seeb, Muscat, Sultanate of Oman (Postal Code 121)
            </p>
            <div className="space-y-1.5">
              <p>
                <span className="text-[#4B5563]">Email: </span>
                <a
                  href="mailto:info@aldhaferinternational.com"
                  className="font-medium text-[#0F3D68] hover:text-[#165B9C] hover:underline"
                >
                  info@aldhaferinternational.com
                </a>
              </p>
              <p>
                <span className="text-[#4B5563]">Tel: </span>
                <a
                  href="tel:+96891175743"
                  className="font-medium text-[#1F2933] hover:text-[#0F3D68] hover:underline tabular-nums"
                >
                  +968-91175743
                </a>
              </p>
              <p className="text-xs text-[#4B5563]">Hours: Sun–Thu, 9:00 AM – 5:00 PM GST</p>
            </div>

            <form onSubmit={handleQuickSubmit} noValidate className="pt-2 space-y-2">
              <input type="hidden" name="formType" value="callback" />
              <label htmlFor="footer-email" className="sr-only">
                Business email for engineering callback
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Your email for callback"
                  className="min-w-0 flex-1 px-3 py-2 text-xs bg-white border border-[#E2E8F0] rounded-md text-[#1F2933] placeholder:text-[#4B5563]/70 focus:outline-none focus:border-[#0F3D68]"
                />
                <button
                  type="submit"
                  disabled={isSending}
                  className="px-4 py-2 text-xs font-semibold bg-[#0F3D68] hover:bg-[#165B9C] disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  {isSending ? 'Sending...' : 'Send'}
                </button>
              </div>
              {emailError && (
                <p role="alert" className="text-xs text-[#B91C1C] font-medium leading-relaxed">
                  {emailError}
                </p>
              )}
              {emailSubmitted && (
                <p role="status" className="text-xs text-[#0F3D68] font-medium leading-relaxed">
                  {emailSubmitted}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal & Location Strip */}
        <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4B5563]">
          <p>© 2026 Al-Dhafer International for Investment &amp; Development LLC (formerly Al-Dhafer Trading &amp; Construction Est., est. 2011). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('terms');
              }}
              className="hover:text-[#0F3D68] hover:underline transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="hover:text-[#0F3D68] hover:underline transition-colors"
            >
              Privacy Policy
            </a>
            <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#4B5563]">
              Muscat · Oman · GCC Operations
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
