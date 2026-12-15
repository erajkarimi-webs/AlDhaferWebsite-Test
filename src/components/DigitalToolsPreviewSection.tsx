import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DIGITAL_TOOLS_CATALOG, PageRoute } from '../data/companyData';
import { MenuSectionHeading } from './SectionHeading';

interface DigitalToolsPreviewSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const DigitalToolsPreviewSection: React.FC<DigitalToolsPreviewSectionProps> = ({
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(DIGITAL_TOOLS_CATALOG[0].id);
  const [shotIndex, setShotIndex] = useState<number>(0);

  const activeTool =
    DIGITAL_TOOLS_CATALOG.find((item) => item.id === selectedId) ?? DIGITAL_TOOLS_CATALOG[0];
  const primaryShot = activeTool.screenshots[shotIndex] ?? activeTool.screenshots[0];

  const handleSelectTool = (toolId: string) => {
    setSelectedId(toolId);
    setShotIndex(0);
  };

  return (
    <section
      id="digital-tools-preview"
      aria-labelledby="digital-tools-preview-heading"
      className="scroll-mt-24 bg-white text-[#1F2933] py-14 lg:py-20 border-b border-[#E2E8F0] relative overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 blueprint-grid-light opacity-50 pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <MenuSectionHeading
          index="03"
          menuTitle="Technology"
          subsectionTitle="AI Digital Twins & Engineering Intelligence"
          headingId="digital-tools-preview-heading"
          rightSlot={
            <button
              type="button"
              onClick={() => onNavigate('digital-tools')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#1E5A96] hover:bg-[#154372] text-white rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All 8 Platforms
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          }
        />

        {/* Interactive Platform Selector Tabs */}
        <div
          role="tablist"
          aria-label="Al-Dhafer AI Digital Tools and Digital Twins"
          className="flex flex-wrap gap-2 pb-6 border-b border-[#E2E8F0]"
        >
          {DIGITAL_TOOLS_CATALOG.map((tool) => {
            const selected = tool.id === activeTool.id;
            return (
              <button
                key={tool.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectTool(tool.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#1E5A96] text-white border-[#1E5A96] shadow-xs'
                    : 'bg-[#F8FAFC] text-[#4B5563] border-[#E2E8F0] hover:border-[#1E5A96] hover:text-[#1F2933]'
                }`}
              >
                {tool.name}
              </button>
            );
          })}
        </div>

        {/* Visual-First Stage: 4-Col Lean Brief + 8-Col Live Screen Gallery */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8292F]">
                {activeTool.badgeLabel}
              </p>
              <h4 className="mt-2 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1F2933] leading-snug">
                {activeTool.headline}
              </h4>
              <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                {activeTool.description}
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 pt-2 border-t border-[#E2E8F0]">
              {activeTool.metrics.slice(0, 2).map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-md px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <dt className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#4B5563]">
                    {metric.label}
                  </dt>
                  <dd className="text-xs font-bold text-[#1E5A96] tabular-nums">{metric.value}</dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              onClick={() => onNavigate('digital-tools', activeTool.sectionId)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#1E5A96] text-white hover:bg-[#154372] rounded-md transition-colors cursor-pointer"
            >
              Inspect {activeTool.name} ({activeTool.screenshots.length}{' '}
              {activeTool.screenshots.length > 1 ? 'Views' : 'View'})
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-8 space-y-3">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg overflow-hidden shadow-md">
              <div className="bg-[#0F172A] overflow-hidden">
                <img
                  src={primaryShot.image}
                  alt={primaryShot.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[470px] object-contain mx-auto block"
                />
              </div>
              <div className="px-4 py-3 border-t border-[#E2E8F0] bg-[#F1F5F9] flex items-center justify-between gap-4 text-xs text-[#1F2933]">
                <span className="truncate font-semibold">{primaryShot.label}</span>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#4B5563] shrink-0 tabular-nums">
                  View {Math.min(shotIndex + 1, activeTool.screenshots.length)} /{' '}
                  {activeTool.screenshots.length}
                </span>
              </div>
            </div>

            {activeTool.screenshots.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {activeTool.screenshots.map((shot, idx) => {
                  const active = idx === shotIndex;
                  return (
                    <button
                      key={shot.label}
                      type="button"
                      onClick={() => setShotIndex(idx)}
                      className={`text-left rounded-md overflow-hidden border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1E5A96] bg-[#F8FAFC] ring-1 ring-[#1E5A96]'
                          : 'border-[#E2E8F0] bg-white opacity-80 hover:opacity-100 hover:border-[#1E5A96]/50'
                      }`}
                    >
                      <div className="aspect-[16/9] bg-[#0F172A] overflow-hidden">
                        <img
                          src={shot.image}
                          alt={shot.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <p className="px-2.5 py-1.5 text-[11px] font-medium text-[#1F2933] truncate">
                        {shot.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
