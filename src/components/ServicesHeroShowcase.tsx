import React, { useState } from "react";

interface ServiceHighlightItem {
  num: string;
  serviceId: number;
  title: string;
  subtitle: string;
  image: string;
  stat: string;
  statLabel: string;
}

const SERVICE_HIGHLIGHTS: ServiceHighlightItem[] = [
  {
    num: "01",
    serviceId: 1,
    title: "AI, Blockchain & IoT Integration",
    subtitle: "Autonomous workflows, smart contracts, and live edge telemetry.",
    image: "/1.webp",
    stat: "99.9%",
    statLabel: "Autonomous SLA reliability across enterprise operations",
  },
  {
    num: "02",
    serviceId: 2,
    title: "Application Managed IT Services",
    subtitle: "Complete SLA-backed governance with predictive AIOps monitoring.",
    image: "/2.webp",
    stat: "33+",
    statLabel: "Enterprise SAP & cloud rollouts delivered globally",
  },
  {
    num: "03",
    serviceId: 3,
    title: "Business Process Automation",
    subtitle: "Intelligent RPA and cognitive document AI across ERP pipelines.",
    image: "/3.webp",
    stat: "80%",
    statLabel: "Average cycle-time reduction on enterprise workflows",
  },
  {
    num: "04",
    serviceId: 4,
    title: "Cloud & Data Modernization",
    subtitle: "Multi-cloud infrastructure and unified real-time data fabrics.",
    image: "/4.webp",
    stat: "24/7",
    statLabel: "Follow-the-sun delivery across USA, Canada, India & UAE",
  },
];

export const ServicesHeroShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const current = SERVICE_HIGHLIGHTS[activeIndex] ?? SERVICE_HIGHLIGHTS[1];

  return (
    <section
      aria-label="Our Services Overview"
      className="w-full bg-white pt-14 pb-16 text-[#0B132B] dark:bg-[#141414] dark:text-slate-100 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-12">
        {/* Top Starburst Pill Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#0B132B] shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-white/15 dark:bg-zinc-900 dark:text-white">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 shrink-0 text-[#0B132B] dark:text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" />
          </svg>
          <span>Our Services</span>
        </span>

        {/* Split Header: Left Large 2-Line Headline | Right Paragraph */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-6">
            <h1 className="text-[36px] font-normal leading-[1.1] tracking-[-0.03em] text-[#0B132B] dark:text-white sm:text-[46px] lg:text-[52px]">
              Enterprise Services
              <br />
              for Every Need
            </h1>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pb-1">
            <p className="text-[14.5px] leading-[1.6] text-slate-500 dark:text-slate-400">
              Whether modernizing core SAP landscapes or deploying sovereign enterprise AI, Axia
              Kairos® provides secure, resilient engineering to simplify every transformation.
            </p>
          </div>
        </div>

        {/* Rounded Soft-Gray Two-Column Feature Showcase Card */}
        <div className="mt-10 rounded-[28px] bg-[#f4f5f6] p-4 dark:bg-zinc-900/90 sm:mt-12 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: 4 Interactive Service Rows (01..04) */}
            <div className="flex flex-col gap-2 lg:col-span-6">
              {SERVICE_HIGHLIGHTS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left transition-all duration-200 sm:px-5 sm:py-4.5 ${
                      isActive
                        ? "bg-[#0B0D0F] text-white shadow-[0_14px_30px_rgba(11,13,15,0.18)] dark:bg-black"
                        : "bg-transparent text-[#0B132B] hover:bg-white/75 dark:text-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {/* Left Rounded Square Number Badge */}
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[13px] font-semibold tabular-nums transition-colors ${
                        isActive
                          ? "bg-white text-[#0B0D0F]"
                          : "bg-white/90 text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:bg-zinc-800 dark:text-slate-300"
                      }`}
                    >
                      {item.num}
                    </span>

                    {/* Title + Concise 1-Line Subtitle */}
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-[17px] font-medium tracking-[-0.02em] sm:text-[19px] ${
                          isActive ? "text-white" : "text-[#0B132B] dark:text-white"
                        }`}
                      >
                        {item.title}
                      </div>
                      <p
                        className={`mt-0.5 truncate text-[12.5px] sm:text-[13px] ${
                          isActive
                            ? "text-white/75"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Large Rounded Image Card + Frosted Glass Stat Pill Overlay */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3.45] w-full overflow-hidden rounded-[22px] border border-slate-200/80 bg-gradient-to-br from-[#e2e8f0] via-[#eef2f6] to-[#dbe4ee] shadow-sm dark:border-white/10 dark:from-zinc-800 dark:to-zinc-900">
                <img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover object-center transition-all duration-500"
                />

                {/* Subtle bottom depth scrim so frosted glass metric card reads sharply */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#081524]/45 via-[#081524]/15 to-transparent"
                />

                {/* Frosted Glass Metric Pill Overlay matching reference "50M+" */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/30 bg-[#1e293b]/55 px-6 py-4 text-center text-white shadow-[0_12px_32px_rgba(8,21,36,0.28)] backdrop-blur-md sm:inset-x-7 sm:bottom-6 sm:py-5">
                  <div className="text-[36px] font-medium leading-none tracking-[-0.03em] tabular-nums sm:text-[44px]">
                    {current.stat}
                  </div>
                  <p className="mt-1.5 text-[12px] font-medium text-white/90 sm:text-[13px]">
                    {current.statLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHeroShowcase;
