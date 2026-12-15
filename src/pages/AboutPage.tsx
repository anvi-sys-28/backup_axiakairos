import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { StandardPageHero } from "@/components/StandardPageHero";
import { Footer } from "@/components/Footer";
import { GetInTouchSection } from "@/components/ui/book-a-demo-1";
import {
  CinematicLogoCloud,
  type LogoCloudClient,
} from "@/components/ui/cinematic-logo-cloud";
import { useCMS } from "@/lib/cmsStore";

const ABOUT_CLIENTS: LogoCloudClient[] = [
  { name: "SAP", text: true, className: "text-xl font-black italic tracking-tight" },
  { name: "Chevron", text: true, className: "text-lg font-bold tracking-tight" },
  { name: "Microsoft", text: true, className: "text-xl font-semibold tracking-tight" },
  { name: "Honeywell", text: true, className: "text-lg font-extrabold tracking-tight text-red-600 dark:text-red-500" },
  { name: "HITACHI", text: true, className: "text-lg font-black tracking-wide" },
  { name: "Coca-Cola", text: true, className: "text-xl font-serif font-bold italic" },
  { name: "Heineken", text: true, className: "text-lg font-bold tracking-tight" },
  { name: "Kellogg's", text: true, className: "text-xl font-serif font-bold italic" },
  { name: "PwC", text: true, className: "text-xl font-serif font-bold lowercase" },
  { name: "P&G", text: true, className: "text-lg font-extrabold tracking-wider" },
  { name: "adidas", text: true, className: "text-lg font-bold lowercase tracking-tight" },
  { name: "UNDER ARMOUR", text: true, className: "text-base font-black tracking-wide" },
  { name: "Valvoline", text: true, className: "text-lg font-bold tracking-tight" },
  { name: "ITC", text: true, className: "text-lg font-black tracking-widest" },
];

const CORE_CAPABILITIES = [
  {
    num: "01",
    title: "SAP S/4HANA",
    image: "/2.webp",
    summary:
      "Clean-core migrations, BTP extensibility, and resilient enterprise ERP transformations engineered for zero downtime.",
  },
  {
    num: "02",
    title: "Cloud & Data",
    image: "/4.webp",
    summary:
      "Multi-cloud infrastructure modernization, FinOps governance, and real-time enterprise data fabrics built to scale.",
  },
  {
    num: "03",
    title: "Enterprise AI",
    image: "/1.webp",
    summary:
      "Sovereign generative AI, private enterprise RAG, and autonomous multi-agent workflows integrated into daily operations.",
  },
  {
    num: "04",
    title: "Advisory & AMS",
    image: "/3.webp",
    summary:
      "Strategic program leadership and 24/7 AIOps managed application support across North America, EMEA, and APAC.",
  },
];

const RIBBON_TEXT_PRIMARY =
  "From Legacy to Autonomous AI   ·   From Strategy to Execution   ·   From Legacy to Autonomous AI   ·   From Strategy to Execution   ·   ";
const RIBBON_TEXT_SECONDARY =
  "SAP S/4HANA & Cloud Modernization   ·   Trusted Enterprise Advisory   ·   SAP S/4HANA & Cloud Modernization   ·   Trusted Enterprise Advisory   ·   ";

const HEADLINE_BEFORE_IMAGE = [
  "We",
  "help",
  "enterprises",
  "scale",
  "through",
  "SAP",
  "advisory,",
  "cloud",
  "modernization,",
  "and",
];

const HEADLINE_AFTER_IMAGE = [
  "autonomous",
  "AI",
  "systems",
  "that",
  "inspire",
];

const HEADLINE_ITALIC = ["resilience", "and", "lasting", "value."];

const TOTAL_HEADLINE_WORDS =
  HEADLINE_BEFORE_IMAGE.length +
  HEADLINE_AFTER_IMAGE.length +
  HEADLINE_ITALIC.length;

function CountUpMetric({
  target,
  suffix = "+",
  durationMs = 1500,
}: {
  target: number;
  suffix?: string;
  durationMs?: number;
}) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setCount(target);
      return;
    }

    let rafId = 0;
    const startAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(target * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return (
    <span ref={elRef}>
      {count}
      {suffix}
    </span>
  );
}

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
  const cms = useCMS();
  const ab = cms.aboutPage;

  const caps =
    ab.capabilities.length > 0 ? ab.capabilities : CORE_CAPABILITIES;
  const aboutClients: LogoCloudClient[] = useMemo(
    () =>
      (ab.clients.length > 0 ? ab.clients : ABOUT_CLIENTS).map((c) => ({
        name: c.name,
        text: true,
        className: c.className || "text-lg font-bold tracking-tight",
      })),
    [ab.clients]
  );

  const words = useMemo(
    () =>
      (ab.headlineText || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean),
    [ab.headlineText]
  );
  const splitIdx = Math.min(10, Math.max(1, Math.floor(words.length / 2)));
  const italicStartIdx = Math.max(splitIdx, words.length - 4);
  const wordsBefore = words.slice(0, splitIdx);
  const wordsAfter = words.slice(splitIdx, italicStartIdx);
  const wordsItalic = words.slice(italicStartIdx);
  const totalWords = Math.max(1, words.length);

  const [activeCapability, setActiveCapability] = useState(0);
  const [isCapPaused, setIsCapPaused] = useState(false);
  const [activeWordIdx, setActiveWordIdx] = useState(0);
  const current = caps[activeCapability % caps.length] ?? caps[0];

  /* Sequential word-by-word underline animation across the editorial headline */
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveWordIdx((prev) => (prev + 1) % totalWords);
    }, 360);

    return () => window.clearInterval(timer);
  }, [totalWords]);

  /* Auto-loop across Core Services cards (pauses while hovered/focused) */
  useEffect(() => {
    if (isCapPaused || caps.length <= 1) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveCapability((prev) => (prev + 1) % caps.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isCapPaused, caps.length]);

  const renderAnimatedWord = (
    word: string,
    wordIndex: number,
    italic = false
  ) => {
    const isLit = wordIndex === activeWordIdx;
    return (
      <React.Fragment key={`${word}-${wordIndex}`}>
        <span className="relative inline-block">
          <span className={italic ? "font-serif font-normal italic text-[#1E293B]" : undefined}>
            {word}
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 right-0 -bottom-[2px] h-[3px] origin-left rounded-full bg-[#64748B] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isLit ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
            }`}
          />
        </span>{" "}
      </React.Fragment>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B132B] overflow-x-clip">
      <style>{`
        @keyframes aboutRibbonScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes aboutRibbonScrollReverse {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .about-ribbon-track {
          display: flex;
          width: max-content;
          animation: aboutRibbonScroll 28s linear infinite;
          will-change: transform;
        }
        .about-ribbon-track-rev {
          display: flex;
          width: max-content;
          animation: aboutRibbonScrollReverse 32s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-ribbon-track, .about-ribbon-track-rev { animation: none; }
        }
      `}</style>

      <Navbar />

      {/* SECTION 1: Standardized Page Hero */}
      <StandardPageHero pageKey="about" />

      {/* SECTION 2: Editorial Overview + Inline Image + 3 #081524 Count-Up Metric Cards */}
      <section
        id="aboutMetrics"
        aria-label="About Axia Kairos® Overview"
        className="w-full bg-[#F4F6FA] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          {/* Top KAIROS Slate-Blue Pill Badge */}
          <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#64748B] px-2.5 py-1 text-[11px] font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            {ab.pillLabel}
          </span>

          {/* Split Top Row: Left Wide Editorial Headline + Inline Photo | Right Blurb & Link */}
          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-7">
              <h2 className="text-[32px] font-medium leading-[1.2] tracking-[-0.03em] text-[#0B132B] sm:text-[42px] lg:text-[48px]">
                {wordsBefore.map((word, idx) =>
                  renderAnimatedWord(word, idx)
                )}
                <img
                  src={ab.inlineImage || "/assets/careers_team.webp"}
                  alt="Axia Kairos® consulting specialists collaborating"
                  className="mx-1 inline-block h-[0.88em] w-[1.48em] rounded-md object-cover align-middle shadow-xs"
                />{" "}
                {wordsAfter.map((word, idx) =>
                  renderAnimatedWord(word, wordsBefore.length + idx)
                )}
                {wordsItalic.map((word, idx) =>
                  renderAnimatedWord(
                    word,
                    wordsBefore.length + wordsAfter.length + idx,
                    true
                  )
                )}
              </h2>
            </div>

            <div className="flex flex-col items-start justify-between gap-6 lg:col-span-4 lg:col-start-9 lg:pt-1">
              <p className="text-[14px] leading-[1.65] text-slate-500">
                {ab.rightBlurb}
              </p>

              <button
                type="button"
                onClick={() => navigate(ab.ctaRoute || "/contact")}
                className="inline-flex items-center gap-2 border-b border-[#0B132B] pb-1 text-[13.5px] font-semibold text-[#0B132B] transition-opacity hover:opacity-75"
              >
                <span>{ab.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Dynamic Metric Cards in #081524 with count-up animation */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-16">
            {ab.metrics.map((metric) => (
              <div
                key={metric.id}
                className="relative flex min-h-[190px] flex-col justify-between rounded-lg bg-[#081524] p-7 text-white shadow-sm sm:min-h-[220px] sm:p-8"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-5xl font-medium tracking-[-0.04em] text-white tabular-nums sm:text-6xl">
                    <CountUpMetric target={metric.target} suffix={metric.suffix} />
                  </span>
                  {metric.badge && (
                    <span className="rounded-[3px] bg-[#64748B] px-2 py-0.5 text-[10.5px] font-semibold text-white">
                      {metric.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[12.5px] font-medium text-white/80">
                    {metric.label}
                  </p>
                  {metric.badge && (
                    <span className="h-2 w-2 bg-white" aria-hidden="true" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: CinematicLogoCloud Enterprise Roster */}
      <CinematicLogoCloud
        clients={aboutClients}
        eyebrow={ab.clientCloudEyebrow}
        description={ab.clientCloudDescription}
      />

      {/* SECTION 3: Dark Core Capabilities List + Dynamic Preview + Crossing Ribbons */}
      <section
        id="aboutCapabilities"
        aria-label="Core Services & Enterprise Capabilities"
        className="relative w-full overflow-hidden bg-[#060709] pt-16 pb-28 text-white sm:pt-20 sm:pb-36"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#64748B] px-2.5 py-1 text-[11px] font-semibold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              {ab.capabilitiesBadge}
            </span>
            <span className="font-mono text-[11px] text-white/60">
              {ab.capabilitiesYear}
            </span>
          </div>

          {/* Main 2-Column Content */}
          <div
            className="mt-14 grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-14"
            onMouseEnter={() => setIsCapPaused(true)}
            onMouseLeave={() => setIsCapPaused(false)}
          >
            {/* Left Dynamic Preview Image + Concise Copy */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-lg border border-white/15 bg-zinc-900/90 p-3">
                <img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  className="aspect-square w-full rounded-md object-contain bg-white/95 p-4 transition-all duration-500"
                />
              </div>
              <p className="mt-4 text-[12.5px] leading-[1.6] text-white/65">
                {current.summary}
              </p>
            </div>

            {/* Right Interactive Stacked List */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-white/10 border-b border-white/10">
                {caps.map((cap, idx) => {
                  const isActive = idx === activeCapability % caps.length;
                  return (
                    <button
                      key={`${cap.num}-${idx}`}
                      type="button"
                      onMouseEnter={() => setActiveCapability(idx)}
                      onFocus={() => {
                        setIsCapPaused(true);
                        setActiveCapability(idx);
                      }}
                      onBlur={() => setIsCapPaused(false)}
                      onClick={() => {
                        setActiveCapability(idx);
                        navigate("/services");
                      }}
                      className={`group flex w-full items-start justify-between py-5 text-left transition-colors duration-300 sm:py-6 ${
                        isActive
                          ? "border-b-2 border-[#64748B] text-white"
                          : "text-white/35 hover:text-white/75"
                      }`}
                    >
                      <span className="inline-flex items-start gap-2 text-3xl font-medium tracking-[-0.03em] sm:text-5xl lg:text-[54px]">
                        <span>{cap.title}</span>
                        <sup className="mt-1 font-mono text-[12px] font-medium text-white/50 sm:text-[13px]">
                          {cap.num}
                        </sup>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Crossing Diagonal Ticker Ribbons */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-16 h-24 w-full select-none sm:mt-20"
        >
          {/* Back White Ribbon */}
          <div className="absolute left-[-5%] right-[-5%] top-4 -rotate-[2deg] border-y border-black/10 bg-white py-2.5 text-black shadow-md">
            <div className="about-ribbon-track-rev text-sm font-medium tracking-[-0.01em] sm:text-base">
              <span className="whitespace-nowrap">{ab.ribbonSecondary}</span>
              <span className="whitespace-nowrap">{ab.ribbonSecondary}</span>
            </div>
          </div>

          {/* Front KAIROS Slate-Blue Ribbon */}
          <div className="absolute left-[-5%] right-[-5%] top-6 rotate-[2.2deg] bg-[#64748B] py-2.5 text-white shadow-lg">
            <div className="about-ribbon-track text-sm font-semibold tracking-[-0.01em] sm:text-base">
              <span className="whitespace-nowrap">{ab.ribbonPrimary}</span>
              <span className="whitespace-nowrap">{ab.ribbonPrimary}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Get In Touch */}
      <GetInTouchSection />

      {/* SECTION 5: Shared Wordmark Reveal Footer */}
      <Footer />
    </div>
  );
};

export default AboutPage;
