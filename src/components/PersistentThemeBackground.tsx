import React, { useEffect, useState } from 'react';

const GEAR_TEETH_COUNT = 16;

function buildLeftGearArcPath(cx: number, cy: number, outerR: number, rootR: number): string {
  const startDeg = 104;
  const endDeg = 256;
  const step = (endDeg - startDeg) / GEAR_TEETH_COUNT;
  const points: string[] = [];

  for (let i = 0; i < GEAR_TEETH_COUNT; i++) {
    const a0 = ((startDeg + i * step) * Math.PI) / 180;
    const a1 = ((startDeg + (i + 0.24) * step) * Math.PI) / 180;
    const a2 = ((startDeg + (i + 0.42) * step) * Math.PI) / 180;
    const a3 = ((startDeg + (i + 0.72) * step) * Math.PI) / 180;
    const a4 = ((startDeg + (i + 0.9) * step) * Math.PI) / 180;

    const cmd = i === 0 ? 'M' : 'L';
    points.push(`${cmd} ${(cx + rootR * Math.cos(a0)).toFixed(1)} ${(cy + rootR * Math.sin(a0)).toFixed(1)}`);
    points.push(`L ${(cx + rootR * Math.cos(a1)).toFixed(1)} ${(cy + rootR * Math.sin(a1)).toFixed(1)}`);
    points.push(`L ${(cx + outerR * Math.cos(a2)).toFixed(1)} ${(cy + outerR * Math.sin(a2)).toFixed(1)}`);
    points.push(`L ${(cx + outerR * Math.cos(a3)).toFixed(1)} ${(cy + outerR * Math.sin(a3)).toFixed(1)}`);
    points.push(`L ${(cx + rootR * Math.cos(a4)).toFixed(1)} ${(cy + rootR * Math.sin(a4)).toFixed(1)}`);
  }

  return points.join(' ');
}

const LEFT_GEAR_PATH = buildLeftGearArcPath(195, 450, 295, 260);

export const PersistentThemeBackground: React.FC = () => {
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      setParallaxOffset(0);
      return;
    }

    let rafId = 0;
    const updateOffset = () => {
      rafId = 0;
      const scrollTop = window.scrollY || 0;
      const clamped = Math.min(20, Math.round(scrollTop * 0.008 * 10) / 10);
      setParallaxOffset(clamped);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateOffset);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#F6F9FC] select-none"
    >
      {/* Ambient soft radial depth wash in brand steel blue and mist */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 14% 18%, rgba(30, 90, 150, 0.045), transparent 46%), radial-gradient(circle at 88% 76%, rgba(184, 41, 47, 0.025), transparent 42%), radial-gradient(circle at 74% 16%, rgba(71, 85, 105, 0.03), transparent 44%)',
        }}
      />

      {/* Precision CAD hairline grid */}
      <div className="absolute inset-0 blueprint-grid-subtle opacity-60 sm:opacity-80" />

      {/* Persistent SVG Engineering & Logo Motif Layer */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-[0.72] md:opacity-100 will-change-transform"
        style={{
          transform: `translate3d(0, -${parallaxOffset}px, 0)`,
        }}
      >
        {/* 1. Left Crimson Mechanical Gear Arc Segment (echoing Al-Dhafer logo left gear) */}
        <g
          fill="none"
          stroke="#B8292F"
          className="opacity-[0.035] md:opacity-[0.055]"
        >
          <path d={LEFT_GEAR_PATH} strokeWidth="2.2" strokeLinejoin="round" />
          <path
            d="M 195 235 A 215 215 0 0 0 195 665"
            strokeWidth="1.5"
            strokeDasharray="10 8"
          />
          <circle cx="195" cy="450" r="158" strokeWidth="1" opacity="0.65" />
        </g>

        {/* 2. Elongated Horizontal Capsule / Tank Outlines (echoing Al-Dhafer logo capsule & manway hatch) */}
        <g
          fill="none"
          stroke="#1E5A96"
          className="opacity-[0.032] md:opacity-[0.05]"
        >
          {/* Upper-right primary tank capsule silhouette */}
          <rect x="860" y="102" width="460" height="176" rx="88" strokeWidth="1.8" />
          <rect x="880" y="122" width="420" height="136" rx="68" strokeWidth="1" strokeDasharray="8 6" />
          {/* Top manway collar neck */}
          <rect x="938" y="84" width="96" height="18" rx="9" strokeWidth="1.6" />

          {/* Lower-left secondary horizontal storage vessel */}
          <g className="hidden md:block">
            <rect x="118" y="694" width="380" height="142" rx="71" strokeWidth="1.5" />
            <rect x="176" y="678" width="76" height="16" rx="8" strokeWidth="1.3" />
          </g>
        </g>

        {/* 3. Gentle Concentric Circular Rings (echoing clarifier basins & metrology rings) */}
        <g
          fill="none"
          stroke="#1E5A96"
          className="opacity-[0.03] md:opacity-[0.048]"
        >
          {/* Right-middle wastewater clarifier & storage ring set */}
          <circle cx="1225" cy="595" r="185" strokeWidth="1.4" />
          <circle cx="1225" cy="595" r="136" strokeWidth="1.1" strokeDasharray="6 6" />
          <circle cx="1225" cy="595" r="84" strokeWidth="1" />
          <circle cx="1225" cy="595" r="32" stroke="#B8292F" strokeWidth="1.2" opacity="0.7" />
          <line x1="1030" y1="595" x2="1420" y2="595" strokeWidth="0.9" strokeDasharray="4 6" />
          <line x1="1225" y1="400" x2="1225" y2="790" strokeWidth="0.9" strokeDasharray="4 6" />

          {/* Upper-left subtle telemetry reticle ring (desktop) */}
          <g className="hidden md:block" stroke="#475569">
            <circle cx="515" cy="185" r="78" strokeWidth="1" strokeDasharray="5 5" />
            <circle cx="515" cy="185" r="42" strokeWidth="0.9" />
          </g>
        </g>

        {/* 4. Fine Watershed & Pipeline Flow Contours (river basins, dams, and industrial piping) */}
        <g
          fill="none"
          className="opacity-[0.03] md:opacity-[0.045]"
        >
          {/* Sweeping hydraulic flow / contour splines */}
          <path
            d="M -40 165 C 210 120, 390 250, 650 225 C 885 202, 1085 290, 1480 230"
            stroke="#1E5A96"
            strokeWidth="1.5"
          />
          <path
            d="M -40 205 C 230 165, 410 295, 675 268 C 910 244, 1110 330, 1480 274"
            stroke="#475569"
            strokeWidth="1.1"
            strokeDasharray="10 7"
          />

          {/* Orthogonal & chamfered industrial pipeline run (desktop) */}
          <g className="hidden md:block">
            <path
              d="M 410 865 L 410 742 Q 410 722 430 722 L 895 722 Q 915 722 915 702 L 915 585 Q 915 565 935 565 L 1480 565"
              stroke="#1E5A96"
              strokeWidth="1.4"
            />
            <path
              d="M 426 865 L 426 756 Q 426 738 444 738 L 912 738 Q 931 738 931 719 L 931 602 Q 931 581 952 581 L 1480 581"
              stroke="#475569"
              strokeWidth="1"
            />
            {/* Tributary drainage arc */}
            <path
              d="M 590 365 C 680 390, 745 450, 810 520 C 855 568, 915 620, 1015 645"
              stroke="#1E5A96"
              strokeWidth="1.1"
              strokeDasharray="4 6"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};
