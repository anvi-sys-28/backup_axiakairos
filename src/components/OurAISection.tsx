import React, { useState, useEffect, useRef } from "react";
import { ThinkingOrb } from "thinking-orbs";
import { Pause, Play } from "lucide-react";
import WorkflowBlueprint from "@/components/ui/interactive-workflow-blueprint";
import { graph, apps } from "@/components/ui/workflow-blueprint-data";
import { ColdEmailCrowdHero } from "@/components/ui/cold-email-crowd-hero";
import {
  SaffraMoneyRiver,
  type RiverBucket,
  type RiverPeriod,
} from "@/components/ui/money-river";
import { useCMS, type CMSData } from "@/lib/cmsStore";
import "@/styles/about-genai.css";

interface OurAISectionProps {
  id?: string;
  isLayered?: boolean;
  isDark?: boolean;
}

const FIXED_CREAM_COLOR = "#FDF6E2";

const AUTOMATE_FLOWS_STYLE: React.CSSProperties = {
  "--color-background": "#141414",
  "--color-foreground": "#f1f7ff",
  "--color-card": "#181818",
  "--color-muted-foreground": "#bfced5",
  "--color-border": "rgba(255,255,255,0.12)",
  "--color-primary": "#2ff59b",
  "--color-primary-foreground": "#08120d",
  "--color-chart-2": "#2ff59b",
  "--color-chart-3": "#e5a93c",
} as React.CSSProperties;

const LIGHT_AUTOMATE_STYLE: React.CSSProperties = {
  "--color-background": "#fbfbfa",
  "--color-foreground": "#0f172a",
  "--color-card": "#ffffff",
  "--color-muted-foreground": "#64748b",
  "--color-border": "#e2e8f0",
  "--color-primary": "#0c7075",
  "--color-primary-foreground": "#ffffff",
  "--color-chart-2": "#10b981",
  "--color-chart-3": "#059669",
} as React.CSSProperties;

/**
 * 4 sequential Thinking Orb cognitive capability states:
 * Thinking -> Searching -> Solving -> Connecting
 */
const ORB_STATES: {
  state: OrbState;
  label: string;
  desc: string;
}[] = [
  {
    state: "working",
    label: "Thinking",
    desc: "Deep cognitive neural reasoning and autonomous multi-step problem decomposition across enterprise SAP workflows",
  },
  {
    state: "searching",
    label: "Searching",
    desc: "Global enterprise knowledge graph traversal and sub-second semantic context retrieval with private RAG",
  },
  {
    state: "solving",
    label: "Solving",
    desc: "Autonomous exception resolution, intelligent document processing, and mathematical constraint optimization",
  },
  {
    state: "connecting",
    label: "Connecting",
    desc: "Multi-agent neural constellation and distributed swarm orchestration across ERP, cloud, and messaging tools",
  },
];

/* Sankey Enterprise Value Flow data aligned with Axia Kairos SAP, GenAI, Cloud & Advisory capabilities */
const AXIA_VALUE_BUCKETS: RiverBucket[] = [
  { id: "sap", label: "SAP Core", color: "var(--saffra-c2)" },
  { id: "ai", label: "GenAI & RAG", color: "var(--saffra-c1)" },
  { id: "cloud", label: "Cloud Ops", color: "var(--saffra-c3)" },
  { id: "outcome", label: "Net ROI", color: "var(--saffra-c4)" },
];

const AXIA_VALUE_PERIODS: RiverPeriod[] = [
  {
    id: "quarter",
    label: "Quarter",
    sources: [
      { id: "sap_savings", label: "SAP Automation", value: 480000, color: "var(--saffra-c1)" },
      { id: "cloud_finops", label: "Cloud FinOps", value: 310000, color: "var(--saffra-c3)" },
      { id: "doc_ai", label: "Doc AI Velocity", value: 190000, color: "var(--saffra-c5)" },
    ],
    categories: [
      { id: "s4hana", label: "S/4HANA Clean Core", bucket: "sap", value: 185000 },
      { id: "btp", label: "BTP Extensions", bucket: "sap", value: 95000 },
      { id: "rag", label: "Private RAG Index", bucket: "ai", value: 140000 },
      { id: "copilots", label: "Agentic Copilots", bucket: "ai", value: 110000 },
      { id: "k8s", label: "Multi-Cloud Mesh", bucket: "cloud", value: 135000 },
      { id: "security", label: "Zero-Trust Guardrails", bucket: "cloud", value: 75000 },
      { id: "reinvest", label: "Innovation Reserve", bucket: "outcome", value: 120000 },
    ],
  },
  {
    id: "annual",
    label: "Annual",
    sources: [
      { id: "sap_savings", label: "SAP Automation", value: 1950000, color: "var(--saffra-c1)" },
      { id: "cloud_finops", label: "Cloud FinOps", value: 1240000, color: "var(--saffra-c3)" },
      { id: "doc_ai", label: "Doc AI Velocity", value: 780000, color: "var(--saffra-c5)" },
    ],
    categories: [
      { id: "s4hana", label: "S/4HANA Clean Core", bucket: "sap", value: 720000 },
      { id: "btp", label: "BTP Extensions", bucket: "sap", value: 390000 },
      { id: "rag", label: "Private RAG Index", bucket: "ai", value: 540000 },
      { id: "copilots", label: "Agentic Copilots", bucket: "ai", value: 460000 },
      { id: "k8s", label: "Multi-Cloud Mesh", bucket: "cloud", value: 510000 },
      { id: "security", label: "Zero-Trust Guardrails", bucket: "cloud", value: 310000 },
      { id: "reinvest", label: "Innovation Reserve", bucket: "outcome", value: 520000 },
    ],
  },
  {
    id: "three_year",
    label: "3-Year",
    sources: [
      { id: "sap_savings", label: "SAP Automation", value: 6200000, color: "var(--saffra-c1)" },
      { id: "cloud_finops", label: "Cloud FinOps", value: 4100000, color: "var(--saffra-c3)" },
      { id: "doc_ai", label: "Doc AI Velocity", value: 2650000, color: "var(--saffra-c5)" },
    ],
    categories: [
      { id: "s4hana", label: "S/4HANA Clean Core", bucket: "sap", value: 2300000 },
      { id: "btp", label: "BTP Extensions", bucket: "sap", value: 1250000 },
      { id: "rag", label: "Private RAG Index", bucket: "ai", value: 1850000 },
      { id: "copilots", label: "Agentic Copilots", bucket: "ai", value: 1550000 },
      { id: "k8s", label: "Multi-Cloud Mesh", bucket: "cloud", value: 1650000 },
      { id: "security", label: "Zero-Trust Guardrails", bucket: "cloud", value: 980000 },
      { id: "reinvest", label: "Innovation Reserve", bucket: "outcome", value: 1720000 },
    ],
  },
];

class OrbErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.warn("[OrbErrorBoundary] Suppressed ThinkingOrb error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
          <div
            className="mb-3 h-16 w-16 animate-pulse rounded-full border border-teal-400/40"
            style={{
              background: "radial-gradient(circle, rgba(45,212,191,0.2) 0%, transparent 70%)",
            }}
          />
          <span className="font-mono text-xs text-teal-600">Cognitive Neural Core</span>
        </div>
      );
    }
    return this.props.children;
  }
}

function renderInterfaceStack(
  isDark: boolean,
  prefix: string,
  ie: CMSData["homePage"]["intelligenceEngine"]
) {
  return (
    <>
      {/* Interface 1: n8n Enterprise Blueprint Canvas */}
      <div className="genai-interface-block">
        <div className="genai-right-header mb-2 flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[11px] uppercase tracking-wider ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {ie.interface01Label}
          </span>
        </div>

        <div className="genai-reactflow-box">
          <WorkflowBlueprint
            key={`wf-${prefix}`}
            canvasOnly={true}
            showStack={true}
            title="Enterprise Agentic Workflow Blueprint"
            initialGraph={graph}
            apps={apps}
            style={isDark ? AUTOMATE_FLOWS_STYLE : LIGHT_AUTOMATE_STYLE}
          />
        </div>
      </div>

      {/* Interface 2: Autonomous Signal Engine (Character Crowd Animation) */}
      <div className="genai-interface-block">
        <div className="genai-right-header mb-2 flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[11px] uppercase tracking-wider ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {ie.interface02Label}
          </span>
        </div>

        <div className="genai-crowd-box">
          <ColdEmailCrowdHero
            key={`crowd-${prefix}`}
            embedded={true}
            brand="AXIA KAIROS®"
            data={ie.signals}
          />
        </div>
      </div>

      {/* Interface 3: Enterprise Value Flow (Sankey Allocation & ROI Flow) */}
      <div className="genai-interface-block">
        <div className="genai-right-header mb-2 flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[11px] uppercase tracking-wider ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {ie.interface03Label}
          </span>
        </div>

        <SaffraMoneyRiver
          key={`river-${prefix}`}
          periods={AXIA_VALUE_PERIODS}
          buckets={AXIA_VALUE_BUCKETS}
          defaultPeriod="annual"
          title={ie.riverTitle}
          subtitle={ie.riverSubtitle}
          currency="USD"
          locale="en-US"
          height={340}
        />
      </div>
    </>
  );
}

export const OurAISection: React.FC<OurAISectionProps> = ({
  id = "ourAI",
  isLayered = true,
  isDark: isDarkProp,
}) => {
  const cms = useCMS();
  const ie = cms.homePage.intelligenceEngine;
  const orbList = ie.orbStates.length > 0 ? ie.orbStates : ORB_STATES;
  const sectionRef = useRef<HTMLElement>(null);
  const loopContainerRef = useRef<HTMLDivElement>(null);
  const set1Ref = useRef<HTMLDivElement>(null);
  const set2Ref = useRef<HTMLDivElement>(null);

  const [internalDark, setInternalDark] = useState<boolean>(() => {
    if (typeof document !== "undefined") {
      return (
        document.documentElement.classList.contains("dark") ||
        localStorage.getItem("theme") === "dark"
      );
    }
    return false;
  });

  const isDark = isDarkProp !== undefined ? isDarkProp : internalDark;

  useEffect(() => {
    const updateTheme = () => {
      setInternalDark(
        document.documentElement.classList.contains("dark") ||
          localStorage.getItem("theme") === "dark"
      );
    };
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handleThemeEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ theme: string }>;
      if (customEvent.detail) {
        setInternalDark(customEvent.detail.theme === "dark");
      }
    };
    window.addEventListener("themechange", handleThemeEvent);

    return () => {
      observer.disconnect();
      window.removeEventListener("themechange", handleThemeEvent);
    };
  }, []);

  const [activeOrbIndex, setActiveOrbIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered || orbList.length <= 1) return;
    const interval = setInterval(() => {
      setActiveOrbIndex((prev) => (prev + 1) % orbList.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isHovered, orbList.length]);

  /* Seamless continuous vertical auto-scroll loop for the 3 right-side interfaces */
  const [loopManualPause, setLoopManualPause] = useState(false);
  const [inView, setInView] = useState(true);
  const floatPosRef = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const scroller = loopContainerRef.current;
    const set1 = set1Ref.current;
    const set2 = set2Ref.current;
    if (!scroller || !set1 || !set2) return;

    const mqDesktop = window.matchMedia("(min-width: 1025px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    floatPosRef.current = scroller.scrollTop;
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;

      if (
        mqDesktop.matches &&
        !mqReduced.matches &&
        inView &&
        !loopManualPause
      ) {
        const span = set2.offsetTop - set1.offsetTop;
        if (span > 0) {
          /* Sync floatPos if user scrolled manually beforehand */
          if (Math.abs(scroller.scrollTop - floatPosRef.current) > 4) {
            floatPosRef.current = scroller.scrollTop;
          }
          floatPosRef.current += 44 * dt;
          if (floatPosRef.current >= span) {
            floatPosRef.current -= span;
          }
          scroller.scrollTop = floatPosRef.current;
        }
      } else {
        floatPosRef.current = scroller.scrollTop;
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, loopManualPause]);

  const activeOrb = orbList[activeOrbIndex % orbList.length] ?? orbList[0];

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`genai-about-section ${isLayered ? "is-layered" : "is-hidden"}`}
      aria-label="Our Intelligence Engine and Enterprise AI Showcase"
    >
      <div className="genai-atmo-glow" aria-hidden="true" />

      <div className="genai-section2-layout">
        {/* LEFT COLUMN (Fixed beside the looping right showcase) */}
        <div className="genai-col-left">
          <div className="genai-about-info">
            <h2
              className={`mb-3 text-3xl font-extrabold tracking-tight transition-colors sm:text-[34px] sm:leading-[1.12] ${
                isDark ? "text-white" : "text-[#0f172a]"
              }`}
            >
              {ie.heading}
            </h2>
            <p
              className={`max-w-xl text-[15.5px] font-normal leading-relaxed transition-colors sm:text-[16.5px] ${
                isDark ? "text-slate-200" : "text-slate-600"
              }`}
            >
              {ie.description}
            </p>
          </div>

          {/* Interactive ThinkingOrb Neural Constellation */}
          <div
            className="genai-orb-chamber-wrap"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="genai-orb-chamber">
              <div className="genai-main-orb-wrapper">
                <OrbErrorBoundary>
                  <ThinkingOrb
                    key={`${activeOrb.state}-${isDark ? "dark" : "light"}`}
                    state={activeOrb.state}
                    size={64}
                    theme={isDark ? "dark" : "light"}
                    color={isDark ? FIXED_CREAM_COLOR : "#0c7075"}
                    speed={1.1}
                    gravity={true}
                  />
                </OrbErrorBoundary>
              </div>
            </div>
            <div className="mt-2 text-center">
              <span
                className={`font-mono text-[11px] uppercase tracking-wider ${
                  isDark ? "text-amber-200/80" : "text-emerald-800"
                }`}
              >
                {activeOrb.label} · Neural Constellation
              </span>
            </div>
          </div>

          {/* Active Cognitive State Details & Selectors */}
          <div className="genai-orby-text-card">
            <div className="mb-1.5 flex items-center gap-2">
              <span
                className={`h-2 w-2 animate-pulse rounded-full ${
                  isDark ? "bg-[#2ff59b]" : "bg-[#059669]"
                }`}
              />
              <span
                className={`font-mono text-[11px] uppercase tracking-widest ${
                  isDark ? "text-emerald-400" : "text-emerald-700"
                }`}
              >
                Active Cognitive State
              </span>
            </div>
            <h3
              className={`mb-2 text-2xl font-bold tracking-tight transition-all duration-300 sm:text-3xl ${
                isDark ? "text-[#FDF6E2]" : "text-[#0f172a]"
              }`}
            >
              {activeOrb.label}
            </h3>
            <p
              className={`max-w-lg text-sm leading-relaxed transition-all duration-300 sm:text-base ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {activeOrb.desc}
            </p>
            <div className="mt-3.5 flex items-center gap-2">
              {orbList.map((orb, i) => (
                <button
                  key={orb.state}
                  type="button"
                  onClick={() => setActiveOrbIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeOrbIndex
                      ? isDark
                        ? "w-8 bg-emerald-400"
                        : "w-8 bg-[#059669]"
                      : isDark
                        ? "w-2.5 bg-white/20 hover:bg-white/40"
                        : "w-2.5 bg-black/15 hover:bg-black/30"
                  }`}
                  title={`${orb.label} state`}
                  aria-label={`Switch to ${orb.label} state`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Continuous Vertical Auto-Scrolling Loop across 3 Separate Interfaces */}
        <div
          className={`genai-col-right ${isDark ? "dark" : "light"}`}
          data-theme={isDark ? "dark" : "light"}
        >
          {/* Subtle Auto-Scroll Status & Play/Pause Control */}
          <div className="mb-2 hidden items-center justify-end lg:flex">
            <button
              type="button"
              onClick={() => setLoopManualPause((p) => !p)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                isDark
                  ? "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                  : "border-slate-200 bg-white/80 text-slate-600 hover:bg-white"
              }`}
            >
              {loopManualPause ? (
                <>
                  <Play className="h-3 w-3" />
                  <span>Resume loop</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" />
                  <span>Auto-scrolling loop</span>
                </>
              )}
            </button>
          </div>

          <div
            ref={loopContainerRef}
            className="genai-right-loop"
            aria-label="Continuously scrolling AI interfaces"
          >
            <div ref={set1Ref} className="genai-interface-set">
              {renderInterfaceStack(isDark, "primary", ie)}
            </div>
            {/* Duplicate set hidden on smaller stacked screens; powers seamless vertical wrap on desktop */}
            <div
              ref={set2Ref}
              aria-hidden="true"
              className="genai-interface-set hidden lg:flex"
            >
              {renderInterfaceStack(isDark, "loop", ie)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurAISection;
