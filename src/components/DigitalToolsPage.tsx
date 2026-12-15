import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Maximize2, X } from 'lucide-react';
import {
  DIGITAL_TOOLS_CATALOG,
  DigitalToolCategory,
  DigitalToolItem,
  PageRoute,
} from '../data/companyData';
import { ServiceDivision } from '../utils/inquiryLogic';

interface DigitalToolsPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: (preselectedDivision?: ServiceDivision) => void;
}

type ToolFilter = 'all' | DigitalToolCategory;

const FILTER_TABS: { id: ToolFilter; label: string }[] = [
  { id: 'all', label: 'All Platforms (8)' },
  { id: 'digital-twins', label: 'Digital Twins' },
  { id: 'energy-planners', label: 'GeoEnergy & Energy Planners' },
  { id: 'aqua-engineering', label: 'Aqua-AI & Engineering Tools' },
  { id: 'hydro-qs', label: 'Quantum-QS & Hydro-Analyst' },
];

export const DigitalToolsPage: React.FC<DigitalToolsPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const [activeFilter, setActiveFilter] = useState<ToolFilter>('all');
  const [selectedScreenshot, setSelectedScreenshot] = useState<{
    toolName: string;
    label: string;
    image: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedScreenshot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredTools =
    activeFilter === 'all'
      ? DIGITAL_TOOLS_CATALOG
      : DIGITAL_TOOLS_CATALOG.filter((tool) => tool.category === activeFilter);

  const jumpToTool = (sectionId: string) => {
    setActiveFilter('all');
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#F1F5F9]/55 text-[#1F2933] border-b border-[#E2E8F0] py-14 lg:py-20 relative overflow-hidden">
        <div className="relative max-w-[1340px] mx-auto px-6 lg:px-10">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E5A96] hover:text-[#154372] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Overview
          </button>

          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
              Technology · AI Digital Twins &amp; Engineering Intelligence
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2933] text-balance">
              Al-Dhafer Technology: Digital Twins &amp; AI Engineering Suite
            </h1>
            <p className="mt-4 text-base text-[#4B5563] leading-relaxed max-w-3xl">
              Proprietary AI platforms spanning wetstock digital twins, fuel retail climate and
              CAPEX planners, GeoEnergy spatial siting, Aqua-AI reservoir forecasting, Quantum-QS,
              and Hydro-Analyst.
            </p>

            {/* Quick Tool Jump Strip */}
            <div className="mt-7 flex flex-wrap gap-2">
              {DIGITAL_TOOLS_CATALOG.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => jumpToTool(tool.sectionId)}
                  className="px-3.5 py-2 text-xs font-semibold text-[#1F2933] bg-white border border-[#E2E8F0] hover:border-[#1E5A96] hover:text-[#1E5A96] rounded-md transition-colors cursor-pointer"
                >
                  {tool.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Full Platform Catalog */}
      <section id="digital-twins" className="py-12 lg:py-16 bg-transparent border-b border-[#E2E8F0]">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1F2933]">
                Live Platform Interfaces &amp; Analytical Modules
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Click any platform screenshot below to inspect its interface at full resolution.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-[#E2E8F0] rounded-lg">
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1E5A96] text-white'
                        : 'text-[#4B5563] hover:text-[#1F2933] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-10">
            {filteredTools.map((tool: DigitalToolItem) => (
              <article
                key={tool.id}
                id={tool.sectionId}
                className="scroll-mt-24 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Platform Summary & Metrics */}
                  <div className="lg:col-span-5 space-y-4">
                    <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#B8292F]">
                      {tool.badgeLabel}
                    </p>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#1F2933]">
                      {tool.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#1F2933]">{tool.headline}</p>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{tool.description}</p>

                    <ul className="pt-2 space-y-2">
                      {tool.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#1E5A96] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
                      {tool.metrics.map((metric) => (
                        <div key={metric.label} className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-md p-3">
                          <dt className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#4B5563]">
                            {metric.label}
                          </dt>
                          <dd className="mt-1 text-xs font-bold text-[#1F2933] tabular-nums">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenQuote(
                            tool.category === 'digital-twins' ? 'tank-calibration' : 'civil-water',
                          )
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#1E5A96] hover:bg-[#154372] text-white rounded-md transition-colors cursor-pointer"
                      >
                        Request {tool.name} Demo / Deployment
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Right AI-Backed Screenshot Showcase */}
                  <div className="lg:col-span-7 space-y-4">
                    {tool.screenshots.length === 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedScreenshot({
                            toolName: tool.name,
                            ...tool.screenshots[0],
                          })
                        }
                        className="group w-full text-left bg-[#F1F5F9] border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg overflow-hidden transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
                      >
                        <div className="relative bg-[#0F172A] overflow-hidden">
                          <img
                            src={tool.screenshots[0].image}
                            alt={tool.screenshots[0].alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-auto max-h-[430px] object-contain mx-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                          />
                        </div>
                        <div className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-[#1F2933] bg-[#F1F5F9] border-t border-[#E2E8F0]">
                          <span className="font-semibold truncate">{tool.screenshots[0].label}</span>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-[family-name:var(--font-mono)] text-[#1E5A96] shrink-0">
                            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Inspect Full View
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="space-y-4">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedScreenshot({
                              toolName: tool.name,
                              ...tool.screenshots[0],
                            })
                          }
                          className="group w-full text-left bg-[#F1F5F9] border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg overflow-hidden transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
                        >
                          <div className="relative bg-[#0F172A] overflow-hidden">
                            <img
                              src={tool.screenshots[0].image}
                              alt={tool.screenshots[0].alt}
                              referrerPolicy="no-referrer"
                              className="w-full h-auto max-h-[430px] object-contain mx-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                            />
                          </div>
                          <div className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-[#1F2933] bg-[#F1F5F9] border-t border-[#E2E8F0]">
                            <span className="font-semibold truncate">
                              {tool.screenshots[0].label}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-[family-name:var(--font-mono)] text-[#1E5A96] shrink-0">
                              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Inspect
                            </span>
                          </div>
                        </button>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {tool.screenshots.slice(1).map((shot) => (
                            <button
                              key={shot.label}
                              type="button"
                              onClick={() =>
                                setSelectedScreenshot({
                                  toolName: tool.name,
                                  ...shot,
                                })
                              }
                              className="group w-full text-left bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg overflow-hidden transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
                            >
                              <div className="aspect-[16/9] bg-[#0F172A] overflow-hidden flex items-center justify-center">
                                <img
                                  src={shot.image}
                                  alt={shot.alt}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                                />
                              </div>
                              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-[#1F2933] border-t border-[#E2E8F0] bg-white">
                                <span className="font-semibold truncate">{shot.label}</span>
                                <Maximize2
                                  className="w-3.5 h-3.5 text-[#1E5A96] shrink-0"
                                  aria-hidden="true"
                                />
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Screenshot Inspection Lightbox */}
      {selectedScreenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedScreenshot.toolName} full screen preview`}
          className="fixed inset-0 z-50 bg-[#1F2933]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedScreenshot(null)}
        >
          <div
            className="w-full max-w-6xl bg-white rounded-lg overflow-hidden shadow-2xl border border-[#E2E8F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#F1F5F9] text-[#1F2933] border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
                  {selectedScreenshot.toolName}
                </p>
                <p className="text-sm font-semibold">{selectedScreenshot.label}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedScreenshot(null)}
                aria-label="Close platform preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#1F2933] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#0F172A] max-h-[82vh] overflow-auto">
              <img
                src={selectedScreenshot.image}
                alt={selectedScreenshot.alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
