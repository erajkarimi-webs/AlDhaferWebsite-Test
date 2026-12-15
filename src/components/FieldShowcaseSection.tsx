import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import tank3dCutawayImg from '../assets/images/tank_3d_laser_cutaway_1796212943124.jpg';
import { FIELD_PHOTO_GALLERY, FIRQ_EXECUTION_PHASES } from '../data/companyData';
import { SubsectionHeading } from './SectionHeading';

const MAST_STATIONS = [
  { id: 'S1', depth: '-0.85 m', cx: 424, cy: 294 },
  { id: 'S2', depth: '-1.30 m', cx: 424, cy: 336 },
  { id: 'S3', depth: '-1.75 m', cx: 423, cy: 374 },
  { id: 'S4', depth: '-2.20 m', cx: 422, cy: 408 },
  { id: 'S5', depth: '-2.65 m', cx: 422, cy: 440 },
] as const;

export const FieldShowcaseSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [sweepProgress, setSweepProgress] = useState<number>(68);

  const activePhase = FIRQ_EXECUTION_PHASES[activeIndex];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setSweepProgress((prev) => {
        if (prev >= 100) return 6;
        return prev + 1.25;
      });
    }, 65);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handlePhaseSelect = (idx: number) => {
    setActiveIndex(idx);
    if (idx === 0) setSweepProgress(12);
    if (idx === 1) setSweepProgress(45);
    if (idx === 2) setSweepProgress(68);
    if (idx === 3) setSweepProgress(100);
  };

  const handleStationSelect = (stationIndex: number) => {
    setActiveIndex(2);
    setSweepProgress((stationIndex + 0.5) * 20);
  };

  const effectiveSweep = activeIndex === 3 ? 100 : sweepProgress;

  const activeStationIdx = Math.min(
    MAST_STATIONS.length - 1,
    Math.floor((effectiveSweep / 100) * MAST_STATIONS.length)
  );
  const activeStation = MAST_STATIONS[activeStationIdx];

  const t = effectiveSweep / 100;
  const sweepX = 286 + t * 328;
  const topShellY = 374 - t * 134;
  const botShellY = 528 - t * 134;

  const t2 = (t + 0.48) % 1;
  const counterX = 286 + t2 * 328;
  const counterTopY = 374 - t2 * 134;
  const counterBotY = 528 - t2 * 134;

  const isLandscape = activePhase.photoOrientation === 'landscape';

  return (
    <section
      id="field-execution"
      aria-labelledby="field-execution-heading"
      className="scroll-mt-24 bg-white/75 backdrop-blur-[1px] py-12 lg:py-16"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
        <SubsectionHeading
          parentLabel="01 / Services · Visual Field Execution"
          title="The Tank Calibration by 3D Laser Scanning"
          headingId="field-execution-heading"
          align="center"
        />

        {/* 4-Step Execution Phase Selector */}
        <div
          role="tablist"
          aria-label="Firq Fuel Station Calibration Phases"
          className="max-w-[1180px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5"
        >
          {FIRQ_EXECUTION_PHASES.map((phase, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handlePhaseSelect(idx)}
                className={`text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96] ${
                  isSelected
                    ? 'bg-[#1E5A96] border-[#1E5A96] text-white shadow-sm'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#1F2933] hover:border-[#1E5A96]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider truncate ${
                      isSelected ? 'text-white/95' : 'text-[#1E5A96]'
                    }`}
                  >
                    {phase.telemetry.status}
                  </span>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[11px] tabular-nums shrink-0 ${
                      isSelected ? 'text-white/80' : 'text-[#4B5563]'
                    }`}
                  >
                    {phase.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold leading-snug">{phase.title}</p>
              </button>
            );
          })}
        </div>

        {/* Interactive 3D CAD Cutaway + Synchronized Oman Field Showcase */}
        <div
          data-testid="firq-interactive-showcase"
          className="max-w-[1180px] mx-auto rounded-xl bg-[#0F172A] border border-[#E2E8F0] shadow-lg overflow-hidden"
        >
          {/* Viewport Control Bar */}
          <div className="px-5 py-3 bg-[#1F2933] border-b border-slate-700 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 font-[family-name:var(--font-mono)]">
              <span className="font-semibold text-white">DOVER FS 3DLS Volumetric Twin</span>
              <span aria-hidden="true">·</span>
              <span>{activePhase.code}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-sky-300">
                {activeIndex === 2
                  ? `Emitter ${activeStation.id} (${activeStation.depth})`
                  : activePhase.telemetry.tolerance}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause laser scan motion' : 'Play laser scan motion'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium bg-[#1E5A96] text-white hover:bg-[#154372] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Animate
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(2);
                  setSweepProgress(8);
                  setIsPlaying(true);
                }}
                aria-label="Reset scan sweep"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium bg-slate-700 text-slate-200 hover:text-white hover:bg-slate-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {/* Main Stage Grid */}
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Dominant 3D CAD Tank Cutaway with Synchronized Interactive Optical Overlay */}
              <div className="lg:col-span-7 relative rounded-lg overflow-hidden border border-slate-700/80 bg-[#06101F] aspect-[4/3]">
                <img
                  src={tank3dCutawayImg}
                  alt="3D CAD cutaway of DOVER FS 3DLS tripod and telescopic laser mast scanning underground fuel storage tank interior"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    activeIndex === 0 ? 'opacity-65' : 'opacity-100'
                  }`}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#040B16]/85 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#040B16]/95 via-[#040B16]/55 to-transparent"
                />

                {/* Synchronized Vector LiDAR Sweep Overlay aligned to 800x600 CAD geometry */}
                <svg
                  viewBox="0 0 800 600"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  {activeIndex === 0 && (
                    <g>
                      <ellipse
                        cx="426"
                        cy="272"
                        rx="120"
                        ry="48"
                        fill="#B8292F"
                        fillOpacity="0.14"
                        stroke="#EF4444"
                        strokeWidth="2"
                        strokeDasharray="8 5"
                      />
                      <ellipse
                        cx="426"
                        cy="272"
                        rx="54"
                        ry="24"
                        fill="none"
                        stroke="#F8FAFC"
                        strokeWidth="1.6"
                      />
                      <line
                        x1="275"
                        y1="272"
                        x2="575"
                        y2="272"
                        stroke="#94A3B8"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <circle cx="318" cy="376" r="6" fill="#EF4444" />
                      <circle cx="530" cy="326" r="6" fill="#EF4444" />
                      <text
                        x="426"
                        y="214"
                        textAnchor="middle"
                        fill="#FCA5A5"
                        fontSize="13"
                        fontFamily="IBM Plex Mono, monospace"
                        fontWeight="600"
                      >
                        ATEX ZONE 0 · ZERO CONFINED ENTRY PERIMETER
                      </text>
                    </g>
                  )}

                  {activeIndex === 1 && (
                    <g>
                      <line
                        x1="423"
                        y1="36"
                        x2="422"
                        y2="452"
                        stroke="#38BDF8"
                        strokeWidth="2.2"
                        strokeDasharray="6 4"
                      />
                      <ellipse
                        cx="426"
                        cy="272"
                        rx="48"
                        ry="22"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="1.8"
                      />
                      {MAST_STATIONS.map((st, sIdx) => {
                        const locked =
                          sIdx <= Math.floor((sweepProgress / 100) * MAST_STATIONS.length);
                        return (
                          <g key={st.id}>
                            <circle
                              cx={st.cx}
                              cy={st.cy}
                              r={locked ? 7 : 4}
                              fill={locked ? '#38BDF8' : '#1E293B'}
                              fillOpacity={locked ? 0.3 : 0.9}
                              stroke="#7DD3FC"
                              strokeWidth="1.5"
                            />
                            <line
                              x1={st.cx + 12}
                              y1={st.cy}
                              x2={st.cx + 42}
                              y2={st.cy}
                              stroke="#7DD3FC"
                              strokeWidth="1"
                              strokeOpacity="0.8"
                            />
                            <text
                              x={st.cx + 48}
                              y={st.cy + 4}
                              fill="#E0F2FE"
                              fontSize="11"
                              fontFamily="IBM Plex Mono, monospace"
                            >
                              {st.id} ({st.depth})
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {activeIndex === 2 && (
                    <g>
                      <line
                        x1="423"
                        y1="268"
                        x2="422"
                        y2="444"
                        stroke="#7DD3FC"
                        strokeOpacity="0.45"
                        strokeWidth="1.4"
                      />
                      <polygon
                        points={`${activeStation.cx},${activeStation.cy} ${Math.max(284, sweepX - 38)},${Math.min(374, topShellY + 14)} ${Math.min(620, sweepX + 26)},${Math.max(395, botShellY - 8)}`}
                        fill="#B8292F"
                        fillOpacity="0.25"
                      />
                      <line
                        x1={activeStation.cx}
                        y1={activeStation.cy}
                        x2={sweepX}
                        y2={topShellY + 4}
                        stroke="#F87171"
                        strokeWidth="2"
                      />
                      <line
                        x1={activeStation.cx}
                        y1={activeStation.cy}
                        x2={sweepX - 8}
                        y2={botShellY - 4}
                        stroke="#EF4444"
                        strokeWidth="2"
                      />
                      <line
                        x1={activeStation.cx}
                        y1={activeStation.cy}
                        x2={counterX}
                        y2={(counterTopY + counterBotY) / 2}
                        stroke="#38BDF8"
                        strokeOpacity="0.7"
                        strokeWidth="1.4"
                        strokeDasharray="5 4"
                      />
                      <circle
                        cx={activeStation.cx}
                        cy={activeStation.cy}
                        r="11"
                        fill="#B8292F"
                        fillOpacity="0.35"
                      />
                      <circle
                        cx={activeStation.cx}
                        cy={activeStation.cy}
                        r="4.5"
                        fill="#FFFFFF"
                        stroke="#B8292F"
                        strokeWidth="2"
                      />
                    </g>
                  )}

                  {activeIndex >= 2 && (
                    <g>
                      {Array.from({ length: 18 }).map((_, ribIdx) => {
                        const rt = ribIdx / 17;
                        if (activeIndex === 2 && rt > t) return null;
                        const rx = 286 + rt * 328;
                        const ryTop = 374 - rt * 134;
                        const ryBot = 528 - rt * 134;
                        const ryMidTop = ryTop + (ryBot - ryTop) * 0.28;
                        const ryMidBot = ryTop + (ryBot - ryTop) * 0.72;
                        return (
                          <g key={rx}>
                            <circle cx={rx} cy={ryTop + 6} r="2.2" fill="#38BDF8" opacity="0.95" />
                            <circle cx={rx} cy={ryMidTop} r="1.8" fill="#BAE6FD" opacity="0.75" />
                            <circle cx={rx} cy={ryMidBot} r="1.8" fill="#BAE6FD" opacity="0.75" />
                            <circle cx={rx} cy={ryBot - 6} r="2.2" fill="#38BDF8" opacity="0.95" />
                          </g>
                        );
                      })}
                      {activeIndex === 3 && (
                        <line
                          x1="280"
                          y1="452"
                          x2="622"
                          y2="314"
                          stroke="#38BDF8"
                          strokeWidth="1.4"
                          strokeDasharray="6 4"
                          opacity="0.75"
                        />
                      )}
                    </g>
                  )}
                </svg>

                {/* Minimal Top Viewport Labels */}
                <div className="absolute top-3 inset-x-4 flex items-center justify-between gap-2 text-[11px] font-[family-name:var(--font-mono)] text-slate-300">
                  <span>ATEX Zone 0 · No Confined Entry</span>
                  <span className="tabular-nums text-white">
                    {activeIndex === 2
                      ? `${Math.round(sweepProgress)}% Point Cloud`
                      : activeIndex === 3
                        ? '100% Mesh · Strapping Table Ready'
                        : activePhase.telemetry.clearance}
                  </span>
                </div>

                {/* Interactive Bottom Elevation Station Switcher */}
                <div className="absolute bottom-3 inset-x-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-200">
                    {activeIndex === 2
                      ? 'Select mast depth station (S1–S5)'
                      : activeIndex === 3
                        ? '4.8M internal points verified · 1 mm chart generated'
                        : 'Non-Intrusive Manhole Cutaway Model'}
                  </span>
                  <div className="flex items-center gap-1" role="group" aria-label="Laser depth stations">
                    {MAST_STATIONS.map((st, idx) => {
                      const isCurrent = activeIndex === 2 && activeStationIdx === idx;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => handleStationSelect(idx)}
                          className={`px-2 py-1 rounded text-[11px] font-[family-name:var(--font-mono)] tabular-nums transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isCurrent
                              ? 'bg-[#B8292F] text-white font-semibold'
                              : 'bg-slate-900/90 text-slate-300 border border-slate-700 hover:text-white'
                          }`}
                        >
                          {st.id}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Adaptive Site Photo OR Deliverable Composite */}
              <div className="lg:col-span-5 bg-[#1F2933] border border-slate-700/80 rounded-lg p-4 sm:p-5 flex flex-col justify-between gap-4">
                {isLandscape ? (
                  <div className="flex flex-col justify-between gap-4 flex-1">
                    <div className="rounded-lg overflow-hidden border border-slate-700/80 bg-[#06101F] aspect-[16/10] relative">
                      <img
                        src={activePhase.photo}
                        alt={activePhase.photoAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain bg-[#06101F]"
                      />
                    </div>

                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-sky-300 tabular-nums">
                        {activePhase.code} · {activePhase.duration}
                      </p>
                      <h4 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-white leading-snug">
                        {activePhase.shortTitle}
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                        {activePhase.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5 border-t border-slate-700 pt-2.5">
                        {activePhase.checklist.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-slate-200 leading-snug"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 w-1.5 h-1.5 bg-[#B8292F] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch flex-1">
                    <div className="sm:col-span-5 relative rounded-lg overflow-hidden border border-slate-700/80 bg-[#06101F] min-h-[260px] sm:min-h-[300px]">
                      <img
                        src={activePhase.photo}
                        alt={activePhase.photoAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                        <p className="font-[family-name:var(--font-mono)] text-[10px] text-slate-100 leading-snug">
                          {activePhase.photoCaption}
                        </p>
                      </div>
                    </div>

                    <div className="sm:col-span-7 flex flex-col justify-between">
                      <div>
                        <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-sky-300 tabular-nums">
                          {activePhase.code} · {activePhase.duration}
                        </p>
                        <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-white leading-snug">
                          {activePhase.shortTitle}
                        </h4>
                        <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                          {activePhase.summary}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-slate-700 pt-3">
                          {activePhase.checklist.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-slate-200 leading-snug"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 w-1.5 h-1.5 bg-[#B8292F] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-700 text-[11px] font-[family-name:var(--font-mono)] text-slate-400">
                        Firq Station · Nizwa, Oman
                      </div>
                    </div>
                  </div>
                )}

                {/* Compact Bottom Tabular Telemetry Strip */}
                <dl className="grid grid-cols-2 gap-4 pt-3.5 border-t border-slate-700 text-xs">
                  <div>
                    <dt className="text-[11px] text-slate-400">Point Cloud Output</dt>
                    <dd className="mt-0.5 font-[family-name:var(--font-mono)] font-semibold text-white tabular-nums">
                      {activePhase.telemetry.pointsCollected}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Calibration Standard</dt>
                    <dd className="mt-0.5 font-[family-name:var(--font-mono)] font-semibold text-white tabular-nums">
                      {activePhase.telemetry.tolerance}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Interactive Scan Progress Scrubber */}
            <div className="mt-4 pt-3.5 border-t border-slate-700/80 flex items-center justify-between gap-4">
              <div className="flex-1 flex items-center gap-3">
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                  Scan Sweep
                </span>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={Math.round(effectiveSweep)}
                  onChange={(e) => {
                    setActiveIndex(2);
                    setIsPlaying(false);
                    setSweepProgress(Number(e.target.value));
                  }}
                  aria-label="Scrub 3D laser tank scan completion"
                  className="w-full accent-[#B8292F] cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>
              <span className="font-[family-name:var(--font-mono)] text-xs text-slate-200 tabular-nums shrink-0">
                {activePhase.telemetry.status}
              </span>
            </div>
          </div>
        </div>

        {/* Visual Evidence Strip — Real Sites & Calibration Deliverables */}
        <div className="max-w-[1180px] mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FIELD_PHOTO_GALLERY.map((item) => (
            <div
              key={item.title}
              className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col justify-between"
            >
              <div
                className={`aspect-[16/10] w-full overflow-hidden ${
                  item.fit === 'contain' ? 'bg-white p-2' : 'bg-[#1F2933]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${
                    item.fit === 'contain' ? 'object-contain' : 'object-cover object-[center_58%]'
                  }`}
                />
              </div>
              <div className="px-4 py-3 border-t border-[#E2E8F0] bg-[#F1F5F9]">
                <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2933]">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs text-[#4B5563] leading-snug">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
