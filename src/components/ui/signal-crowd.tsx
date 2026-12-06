import React from 'react';
import { CORPORATE_PEEPS } from './corporate-crowd-avatars';

/*
 * Character scene for the hero band, matching the reference artboard:
 * a mint-washed sky, a dense black-and-white crowd of stakeholders, and the
 * floating bits of enterprise UI that hang over them — a rounded logo tile,
 * thin arcs into a scheduled meeting request, a confirmation check, and an
 * avatar swatch pill.
 */

interface Figure {
  peep: number;
  left: string;
  bottom: string;
  height: string;
  z: number;
  tone: 'back' | 'mid' | 'front' | 'ink';
  delay: number;
  flip?: boolean;
}

/* Dense crowd: faded figures behind, crisp line-art figures in front. */
const FIGURES: Figure[] = [
  { peep: 0, left: '0%', bottom: '2%', height: '30%', z: 1, tone: 'back', delay: 0 },
  { peep: 1, left: '8%', bottom: '4%', height: '28%', z: 1, tone: 'back', delay: 0.4 },
  { peep: 2, left: '15%', bottom: '1%', height: '27%', z: 2, tone: 'mid', delay: 0.9 },
  { peep: 3, left: '22%', bottom: '3%', height: '31%', z: 2, tone: 'mid', delay: 1.4 },
  { peep: 4, left: '29%', bottom: '0%', height: '26%', z: 1, tone: 'back', delay: 0.2 },
  { peep: 5, left: '35%', bottom: '2%', height: '33%', z: 3, tone: 'front', delay: 1.1 },
  { peep: 6, left: '42%', bottom: '4%', height: '29%', z: 2, tone: 'mid', delay: 0.6 },
  { peep: 7, left: '48%', bottom: '1%', height: '32%', z: 2, tone: 'ink', delay: 1.6 },
  { peep: 8, left: '54%', bottom: '3%', height: '27%', z: 1, tone: 'back', delay: 0.8 },
  { peep: 9, left: '60%', bottom: '0%', height: '35%', z: 3, tone: 'front', delay: 1.9 },
  { peep: 10, left: '67%', bottom: '2%', height: '30%', z: 2, tone: 'mid', delay: 1.2 },
  { peep: 11, left: '73%', bottom: '4%', height: '26%', z: 1, tone: 'back', delay: 0.3 },
  { peep: 12, left: '79%', bottom: '0%', height: '36%', z: 3, tone: 'front', delay: 2.1 },
  { peep: 13, left: '85%', bottom: '3%', height: '31%', z: 2, tone: 'ink', delay: 1.5 },
  { peep: 14, left: '90%', bottom: '1%', height: '28%', z: 2, tone: 'mid', delay: 0.7 },
  { peep: 15, left: '95%', bottom: '4%', height: '33%', z: 3, tone: 'front', delay: 1.8 },
];

const TONE: Record<Figure['tone'], React.CSSProperties> = {
  back: { filter: 'grayscale(1) brightness(1.12) contrast(0.85) blur(1.4px)', opacity: 0.42 },
  mid: { filter: 'grayscale(1) brightness(1.06) contrast(1.1)', opacity: 0.7 },
  front: { filter: 'grayscale(1) brightness(1.04) contrast(1.35)', opacity: 1 },
  ink: { filter: 'grayscale(1) brightness(0.32) contrast(2.4)', opacity: 0.92 },
};

export const SignalCrowd: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative h-full w-full overflow-hidden ${className}`.trim()}>
    <style>{`
      @keyframes crowdSkyIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes crowdFigureIn {
        from { opacity: 0; transform: translateY(14px); }
      }
      @keyframes crowdIdle {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-1.6%); }
      }
      @keyframes crowdDrift {
        0%, 100% { transform: translateX(0); }
        50% { transform: translateX(-8px); }
      }
      @keyframes crowdArcDraw {
        from { stroke-dashoffset: var(--arc-length, 900); opacity: 0; }
        to { stroke-dashoffset: 0; opacity: 1; }
      }
      @keyframes crowdCardIn {
        0% { opacity: 0; transform: translateY(10px) scale(0.96); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes crowdPopIn {
        0% { opacity: 0; transform: scale(0.7); }
        70% { opacity: 1; transform: scale(1.06); }
        100% { opacity: 1; transform: scale(1); }
      }
      .crowd-figure {
        position: absolute;
        animation:
          crowdFigureIn 0.5s ease-out both,
          crowdIdle 3.6s ease-in-out infinite;
        will-change: transform;
      }
      .crowd-arc {
        stroke-dasharray: var(--arc-dash, 10 8);
        animation: crowdArcDraw 1.1s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .crowd-card {
        animation: crowdCardIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both;
      }
      .crowd-chip-pop {
        animation: crowdPopIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @media (prefers-reduced-motion: reduce) {
        .crowd-figure, .crowd-card, .crowd-chip-pop { animation: none !important; opacity: 1 !important; }
        .crowd-arc { animation: none !important; stroke-dashoffset: 0 !important; opacity: 1 !important; }
      }
    `}</style>

    {/* Mint sky wash, lightest behind the logo tile */}
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, #edf4ea 0%, #e8f2e4 45%, #dcecd7 78%, #d3e7ce 100%), radial-gradient(ellipse 60% 55% at 52% 22%, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0) 70%)',
        animation: 'crowdSkyIn 0.6s ease-out both',
      }}
    />

    {/* Crowd */}
    {FIGURES.map((figure, i) => (
      <span
        key={i}
        aria-hidden="true"
        className="crowd-figure"
        style={{
          left: figure.left,
          bottom: figure.bottom,
          height: figure.height,
          zIndex: figure.z,
          animationDelay: `${figure.delay}s, ${figure.delay * 0.6}s`,
        }}
      >
        <img
          src={CORPORATE_PEEPS[figure.peep % CORPORATE_PEEPS.length]}
          alt=""
          draggable={false}
          className="h-full w-auto select-none"
          style={{ ...TONE[figure.tone], transform: figure.flip ? 'scaleX(-1)' : undefined }}
        />
      </span>
    ))}

    {/* Connector arcs behind the tiles */}
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 620"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <path
        d="M 762 168 C 700 108 742 92 782 92"
        stroke="rgba(32, 45, 38, 0.42)"
        strokeWidth="1.2"
        className="crowd-arc"
        style={{ '--arc-length': '190', '--arc-dash': 'none', animationDelay: '0.2s' } as React.CSSProperties}
      />
      <path
        d="M 818 92 C 900 200 930 226 962 240"
        stroke="rgba(32, 45, 38, 0.38)"
        strokeWidth="1.2"
        className="crowd-arc"
        style={{ '--arc-length': '200', '--arc-dash': '4 9', animationDelay: '0.35s' } as React.CSSProperties}
      />
    </svg>

    {/* Logo tile at the top of the arcs */}
    <div
      aria-hidden="true"
      className="absolute left-1/2 top-[2.5%] z-20 -translate-x-1/2"
      style={{ animation: 'crowdCardIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both' }}
    >
      <div className="flex h-[54px] w-[54px] items-center justify-center rounded-[14px] bg-[#06302d] shadow-[0_16px_30px_-14px_rgba(6,48,45,0.65)]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M12 3.5 21 19.5H3L12 3.5Z" />
          <path d="M12 10.5v4.5" strokeLinecap="round" />
          <circle cx="12" cy="18.2" r="0.4" fill="#ffffff" />
        </svg>
      </div>
    </div>

    {/* Scheduled meeting request card */}
    <div
      aria-hidden="true"
      className="crowd-card absolute left-[17%] top-[29%] z-20 flex max-w-[46%] items-stretch overflow-hidden rounded-[9px] bg-white/95 shadow-[0_14px_28px_-18px_rgba(24,42,32,0.65)] ring-1 ring-black/[0.06] sm:max-w-[42%]"
    >
      <span className="flex items-center bg-[#eef1ec] px-2.5 py-2 font-mono text-[9px] font-medium uppercase tracking-[0.06em] text-[#5d6a60] sm:text-[10px]">
        Scheduled
      </span>
      <span className="flex items-center px-2.5 py-2 text-[10.5px] leading-tight text-[#25332b] sm:text-[11.5px]">
        &ldquo;Can you walk our platform team through the architecture?&rdquo;
      </span>
    </div>

    {/* Confirmation tick over a foreground stakeholder */}
    <div
      aria-hidden="true"
      className="crowd-chip-pop absolute right-[13%] top-[40%] z-20 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#22c55e] shadow-[0_8px_16px_-8px_rgba(34,197,94,0.9)]"
      style={{ animationDelay: '1.1s' }}
    >
      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 13 4 4L19 7" />
      </svg>
    </div>

    {/* Avatar swatch pill, bottom right */}
    <div
      aria-hidden="true"
      className="crowd-chip-pop absolute bottom-[7%] right-[3%] z-20 flex items-center gap-1.5 rounded-full bg-[#241f3d] px-2.5 py-2 shadow-[0_14px_26px_-16px_rgba(20,16,40,0.8)]"
      style={{ animationDelay: '1.35s' }}
    >
      <span className="h-6 w-6 rounded-full bg-[#f3f1ec] ring-1 ring-white/25" />
      <span className="h-6 w-6 rounded-full bg-[#7b5cf0] ring-1 ring-white/25" />
      <span
        className="h-6 w-6 rounded-full ring-1 ring-white/25"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, #6aa8ff 0%, #2f6bd8 40%, #1c9f6a 70%, #0f4f4a 100%)',
        }}
      />
    </div>
  </div>
);

export default SignalCrowd;
