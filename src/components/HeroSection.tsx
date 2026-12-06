import React, { useEffect, useState } from 'react';
import { ArrowRight, BarChart3, Code2, Cpu, Layers } from 'lucide-react';
import { GlowingSearchBar } from './GlowingSearchBar';
import { OPERATING_IN } from './ui/flags';
import { TypingText } from './ui/typing-text';
import ConfluenceStreams from './ui/confluence-streams';
import { ColdEmailCrowdHero } from './ui/cold-email-crowd-hero';
import { CountUp } from './ui/count-up';

const CAPABILITIES = [
  { label: 'Strategy & Advisory', Icon: Layers },
  { label: 'Technology Solutions', Icon: Code2 },
  { label: 'AI & Data Intelligence', Icon: Cpu },
  { label: 'Business Transformation', Icon: BarChart3 },
];

const METRICS = [
  { value: 16, label: 'Years of Expertise' },
  { value: 100, label: 'Engagements' },
  { value: 12, label: 'Industries' },
];

// Sequential underline cycle: Strategy -> Technology -> Impact, one at a time.
const MARKER_CYCLE_MS = 7200;
const MARKER_SLOT_MS = MARKER_CYCLE_MS / 3;
const HERO_LINES = [
  [
    { text: 'Strategy.', delay: 0 },
    { text: 'Technology.', delay: MARKER_SLOT_MS },
  ],
  [{ text: 'Impact.', delay: MARKER_SLOT_MS * 2 }],
];

// Mirrors the rotating hero headlines from the Type One / Type Two designs.
const HERO_PHRASES = [
  'Strategy that moves you forward.',
  'Generative AI built for business.',
  'Execution that defines excellence.',
];

interface HeroSectionProps {
  onExploreWork?: () => void;
  onExploreServices?: () => void;
}

type ShowcaseStage = 'image' | 'lines' | 'crowd';

const STAGE_DURATIONS_MS: Record<ShowcaseStage, number> = {
  image: 5000,
  lines: 10000,
  crowd: 10000,
};

const NEXT_STAGE: Record<ShowcaseStage, ShowcaseStage> = {
  image: 'lines',
  lines: 'crowd',
  crowd: 'image',
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onExploreServices,
}) => {
  const [boxStage, setBoxStage] = useState<ShowcaseStage>('image');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setBoxStage((prev) => NEXT_STAGE[prev]);
    }, STAGE_DURATIONS_MS[boxStage]);
    return () => window.clearTimeout(timer);
  }, [boxStage]);

  const handleScrollTo = (id: string) => {
    if (id === 'split' || id === 'aiEnterpriseDelivery') {
      const finish = (window as any).__finishStatement;
      if (finish) finish();
    }
    setTimeout(() => {
      const el = document.getElementById(id) || document.querySelector('footer');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <section
      id="heroSection"
      aria-label="Axia Kairos Hero"
      className="relative w-full pt-[74px] overflow-x-clip text-white select-none"
      style={{
        backgroundColor: 'var(--hero-surface)',
        backgroundImage:
          'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(180deg, var(--hero-surface-high) 0%, var(--hero-surface) 55%, var(--hero-surface-deep) 100%)',
        transition: 'background-color 450ms ease',
      }}
    >
      {/* One-time top-to-bottom reveal animation for center dotted divider */}
      <style>{`
        @keyframes heroDottedDropOnce {
          0% {
            clip-path: inset(0 0 100% 0);
            opacity: 0;
          }
          100% {
            clip-path: inset(0 0 0% 0);
            opacity: 0.7;
          }
        }
        .hero-dotted-once {
          opacity: 0.7;
          animation: heroDottedDropOnce 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* One underline at a time: draw under Strategy, clear, then Technology, clear, then Impact. */
        @keyframes heroMarkerCycle {
          0% { transform: scaleX(0); transform-origin: 0 50%; opacity: 0; }
          1% { opacity: 1; }
          8% { transform: scaleX(1); transform-origin: 0 50%; opacity: 1; }
          26% { transform: scaleX(1); transform-origin: 100% 50%; opacity: 1; }
          32.5% { transform: scaleX(0); transform-origin: 100% 50%; opacity: 0; }
          33.5% { transform: scaleX(0); transform-origin: 0 50%; opacity: 0; }
          100% { transform: scaleX(0); transform-origin: 0 50%; opacity: 0; }
        }
        .hero-mark {
          position: relative;
          display: inline-block;
        }
        .hero-mark::after {
          content: '';
          position: absolute;
          left: -0.03em;
          right: -0.03em;
          bottom: 0.02em;
          height: 0.085em;
          border-radius: 0.04em;
          background: rgba(32, 224, 208, 0.5);
          transform: scaleX(0);
          transform-origin: 0 50%;
          opacity: 0;
          animation: heroMarkerCycle 7200ms cubic-bezier(0.32, 0.72, 0.28, 1) infinite;
          animation-delay: var(--marker-delay, 0ms);
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-mark::after { animation: none; transform: none; opacity: 1; }
        }
      `}</style>

      {/* Subtle Matte Film Grain Overlay for Velvet / Matte Tactile Feel */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08] mix-blend-overlay"
      >
        <filter id="heroMatteGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.88"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#heroMatteGrain)" />
      </svg>

      {/* Subtle Matte Bottom Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          boxShadow: 'inset 0 -80px 120px -40px rgba(6, 30, 28, 0.5)',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Main Split Editorial Hero Band Matching Reference */}
        <div className="pt-6 sm:pt-9 pb-5">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: CONSULTING × TECHNOLOGY × AI + Strategy, Technology, Impact. + Search Bar */}
            <div className="lg:col-span-6 pr-0 lg:pr-6 flex flex-col justify-start">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.06em] uppercase text-white/88">
                  CONSULTING × TECHNOLOGY × AI
                </p>
                <div className="mt-2.5 mb-5 w-8 h-[2px] bg-[#20E0D0]" aria-hidden="true" />

                <h1
                  className="font-bold tracking-[-0.025em] leading-[1.08] text-[34px] sm:text-[44px] lg:text-[47px]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {HERO_LINES.map((line, lineIndex) => (
                    <span
                      key={lineIndex}
                      className={`block text-white ${lineIndex === 0 ? 'whitespace-nowrap' : ''}`}
                    >
                      {line.map(({ text, delay }, i) => (
                        <React.Fragment key={text}>
                          {i > 0 && ' '}
                          <span
                            className="hero-mark"
                            style={{ '--marker-delay': `${delay}ms` } as React.CSSProperties}
                          >
                            {text}
                          </span>
                        </React.Fragment>
                      ))}
                    </span>
                  ))}
                </h1>

                {/* Terminal-typed capability line, cycling like the other hero designs */}
                <TypingText
                  phrases={HERO_PHRASES}
                  className="mt-4 font-mono text-[12.5px] sm:text-[14px] leading-[1.6] tracking-[-0.01em] text-[#20E0D0]"
                />
              </div>

              {/* Search Bar Placed Left Side Below "Impact." */}
              <div className="mt-6">
                <GlowingSearchBar placeholder="Search capabilities & services..." />
              </div>
            </div>

            {/* Center Vertical Dotted Line: Drops Once from Top All the Way Down to Search Bar (70% Visible Opacity) */}
            <div
              aria-hidden="true"
              className="hidden lg:flex lg:col-span-1 justify-center self-stretch py-0.5"
            >
              <div className="relative w-[8px] h-full flex justify-center hero-dotted-once">
                <svg
                  className="h-full w-[6px]"
                  preserveAspectRatio="none"
                  viewBox="0 0 6 340"
                  fill="none"
                >
                  <line
                    x1="3"
                    y1="0"
                    x2="3"
                    y2="340"
                    stroke="rgba(255, 255, 255, 1)"
                    strokeWidth="1.35"
                    strokeDasharray="2.5 3.5"
                  />
                </svg>
              </div>
            </div>

            {/* Right Column: Value Proposition + Pills + Capabilities + Metrics */}
            <div className="relative lg:col-span-5 flex flex-col justify-center items-start lg:pl-2">
              {/* Faint concentric arcs sweeping the top-right corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 340 260"
                className="pointer-events-none absolute -right-10 -top-24 hidden h-[240px] w-[320px] lg:block"
                fill="none"
                stroke="#20E0D0"
                strokeOpacity="0.1"
                strokeWidth="1"
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <circle key={i} cx="340" cy="-20" r={90 + i * 26} />
                ))}
              </svg>
              <p className="text-[16px] sm:text-[17px] leading-[1.54] text-white/90 font-normal max-w-[440px]">
                We help businesses build, transform and scale with the right mix
                of strategy, technology and AI.
              </p>

              {/* Two Pill CTAs */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={
                    onExploreWork
                      ? onExploreWork
                      : () => handleScrollTo('horizontalStage')
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#1ED196] hover:bg-[#32DF9F] text-[#042423] font-semibold text-[13px] px-5 py-2.5 transition-all active:scale-[0.98]"
                >
                  <span>See how we work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={
                    onExploreServices
                      ? onExploreServices
                      : () => handleScrollTo('split')
                  }
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-transparent hover:bg-white/[0.08] text-white font-medium text-[13px] px-5 py-2.5 transition-all"
                >
                  Explore our work
                </button>
              </div>

              {/* Capability cards: 2x2 grid on mobile and desktop */}
              <div className="mt-6 grid w-full max-w-[470px] grid-cols-2 gap-2">
                {CAPABILITIES.map(({ label, Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => handleScrollTo('split')}
                    className="group flex items-center gap-2 sm:gap-3 rounded-[12px] border border-white/15 bg-white/[0.02] px-2.5 py-2.5 sm:px-3 sm:py-3 text-left transition-colors hover:border-[#20E0D0]/45 hover:bg-white/[0.06]"
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-[#20E0D0]" strokeWidth={1.6} />
                    <span className="h-7 sm:h-8 w-px shrink-0 bg-white/15" aria-hidden="true" />
                    <span className="min-w-0 flex-1 text-[11px] sm:text-[12.5px] font-semibold leading-[1.25] text-white">
                      {label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>

              {/* Operating-in flags + counting metrics */}
              <div className="mt-6 w-full max-w-[470px]">
                {/* Numbers on top, one row of three */}
                <div className="flex items-start">
                  {METRICS.map(({ value, label }) => (
                    <div key={label} className="flex-1 border-l border-white/15 pl-3">
                      <p className="text-[24px] font-bold leading-none tracking-[-0.02em] text-white">
                        <CountUp to={value} />+
                      </p>
                      <p className="mt-1.5 text-[11px] leading-tight text-white/60">{label}</p>
                    </div>
                  ))}
                </div>

                {/* Flags sit below the numbers */}
                <div className="mt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/45">
                    Operating in
                  </p>
                  <div
                    className="mt-2 flex items-center gap-2"
                    role="img"
                    aria-label="Operating in India, USA, Canada and UAE"
                  >
                    {OPERATING_IN.map(({ name, Flag }) => (
                      <Flag key={name} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timed Hero Showcase Box: 15s Team Image -> 5s Lines Animation -> 15s Character Crowd */}
          <div className="mt-8 sm:mt-10 pb-4">
            <div className="relative h-[380px] sm:h-[440px] lg:h-[470px] w-full overflow-hidden rounded-[2px] border border-white/15 bg-[#f6f8ef]">
              {boxStage === 'image' && (
                <img
                  src="/assets/careers_team.webp"
                  alt="Axia Kairos enterprise consulting team"
                  draggable={false}
                  className="h-full w-full select-none object-cover object-center grayscale contrast-[1.06] brightness-[0.96]"
                />
              )}
              {boxStage === 'lines' && (
                <ConfluenceStreams surface="light" accentColor="#8fb834" />
              )}
              {boxStage === 'crowd' && (
                <ColdEmailCrowdHero
                  variant="box"
                  brand="Axia Kairos"
                  showNav={false}
                />
              )}
              {boxStage !== 'image' && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-5 z-10 select-none text-[11px] font-medium uppercase tracking-[0.28em] text-[#20261a]/60"
                >
                  AXIA KAIROS
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
