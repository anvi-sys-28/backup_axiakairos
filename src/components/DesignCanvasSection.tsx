import React from "react";
import { useNavigate } from "react-router-dom";
import { PendulumWipeHero } from "./ui/pendulum-wipe-hero";
import { useCMS } from "../lib/cmsStore";

/*
 * Design-canvas band, styled in the hero's deep-teal surface:
 *  - an artboard inset well away from the screen edges, with vertical dashed
 *    rules at its sides and full-bleed horizontal rules between rows
 *  - coordinate pills where those rules intersect
 *  - flush two-cell sticky rows: copy on the left, solid tinted panel on the right
 */

const SURFACE = "var(--hero-surface)";
const MINT = "#20E0D0";
const GUIDE = "rgba(255, 255, 255, 0.22)";

/* Solid opaque tints for right cells so sticky rows never bleed through. */
const TINTS = ["#dfe8c4", "#d5e7ef", "#e6d9ec", "#e4e7dc"];

/* Full-bleed dashed rule sitting on a row boundary. */
const Rule: React.FC<{ edge: "top" | "bottom" }> = ({ edge }) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none absolute left-1/2 h-px w-screen -translate-x-1/2 border-t border-dashed ${
      edge === "top" ? "top-0" : "bottom-0"
    }`}
    style={{ borderColor: GUIDE }}
  />
);

const CoordPill: React.FC<{ label: string; className: string }> = ({ label, className }) => (
  <span
    aria-hidden="true"
    className={`absolute z-20 select-none rounded-[3px] border border-white/35 px-[4px] py-[1px] font-mono text-[9px] leading-none text-white/70 ${className}`}
    style={{ backgroundColor: SURFACE }}
  >
    {label}
  </span>
);



interface DesignCanvasSectionProps {
  isLayered?: boolean;
}

export const DesignCanvasSection: React.FC<DesignCanvasSectionProps> = ({
  isLayered = true,
}) => {
  const navigate = useNavigate();
  const cms = useCMS();
  const ac = cms.homePage.aboutUsCanvas;
  const js = cms.homePage.journeySection;
  const milestones = js.milestones;

  return (
    <section
      id="aiEnterpriseDelivery"
      aria-label="From SAP roadmap to working AI in production"
      className={`relative z-20 w-full overflow-x-clip bg-[var(--hero-surface)] pt-20 text-white transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] sm:pt-24 ${
        isLayered
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >

      {/* Inset artboard: rules are full-bleed, the frame sits away from the edges */}
      <div
        className="relative mx-auto w-full border-x border-dashed md:w-[86%] lg:w-[78%] max-w-[1140px]"
        style={{ borderColor: GUIDE }}
      >
        {/* Top band: Centered About Us header + Left About Copy & Right PendulumWipeHero Box */}
        <div className="relative px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10">
          <Rule edge="top" />
          <CoordPill label="-1" className="-left-[13px] -top-[7px]" />
          <CoordPill label="-1" className="-right-[13px] -top-[7px]" />

          {/* Centered Title Band matching Our Journey & Milestones */}
          <div className="mx-auto mb-10 max-w-[52ch] pt-4 text-center sm:mb-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55 sm:text-[11px]">
              {ac.eyebrow}
            </p>
            <h2 className="mt-2.5 text-[24px] font-extrabold uppercase leading-[1.04] tracking-[-0.02em] text-white sm:text-[32px]">
              {ac.title}
            </h2>
            <p className="mx-auto mt-2.5 max-w-[46ch] text-[13px] leading-[1.55] text-white/60 sm:text-[14.5px]">
              {ac.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Eyebrow + Two Paragraphs About Company + Key Highlights */}
            <div className="flex flex-col justify-between gap-8 text-left lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-[4px] border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20E0D0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#20E0D0]" aria-hidden="true" />
                  {ac.badgeLabel}
                </span>

                <h3 className="mt-5 text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[34px] lg:text-[38px]">
                  {ac.leftHeading}
                  <span className="text-white/45">{ac.leftHighlight}</span>
                </h3>

                <div className="mt-5 space-y-4 text-[14.5px] leading-[1.65] text-white/75 sm:text-[15.5px]">
                  <p>{ac.paragraph1}</p>
                  <p>{ac.paragraph2}</p>
                </div>
              </div>

              {/* Dynamic Multi-Column Key Delivery Strip */}
              <div className="grid grid-cols-3 border-t border-white/15 pt-5">
                {ac.stats.map((st, idx) => (
                  <div
                    key={idx}
                    className={
                      idx === 0
                        ? "pr-3"
                        : idx === ac.stats.length - 1
                        ? "border-l border-white/15 pl-3"
                        : "border-l border-white/15 px-3"
                    }
                  >
                    <p className="text-[20px] font-bold tracking-[-0.02em] text-white sm:text-[22px]">
                      {st.value}
                    </p>
                    <p className="mt-1 text-[11px] leading-[1.45] text-white/55">
                      {st.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive PendulumWipeHero Showcase Box */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[16px] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <PendulumWipeHero
                  height={480}
                  brand={ac.pendulum.brand}
                  links={ac.pendulum.links}
                  questions={ac.pendulum.questions}
                  answers={ac.pendulum.answers}
                  tagline={ac.pendulum.tagline}
                  ctaLabel={ac.pendulum.ctaLabel}
                  ctaHref="#ourJourney"
                  onSearch={() => navigate("/services")}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Our Journey & Milestones: Header stays pinned while all milestone rows stack underneath */}
        <div id="ourJourney" className="relative w-full">
          {/* Pinned Header Band */}
          <div
            className="sticky top-[74px] z-20 flex h-[164px] flex-col items-center justify-center px-5 text-center sm:h-[180px] sm:px-8"
            style={{ backgroundColor: SURFACE }}
          >
            <Rule edge="top" />
            <CoordPill label="(0)" className="-left-[13px] -top-[7px]" />
            <CoordPill label="(0)" className="-right-[13px] -top-[7px]" />

            <div className="mx-auto max-w-[52ch]">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55 sm:text-[11px]">
                {js.eyebrow}
              </p>
              <h3 className="mt-2.5 text-[24px] font-extrabold uppercase leading-[1.04] tracking-[-0.02em] text-white sm:text-[32px]">
                {js.heading}
              </h3>
              <p className="mx-auto mt-2.5 max-w-[46ch] text-[13px] leading-[1.55] text-white/60 sm:text-[14.5px]">
                {js.subtitle}
              </p>
            </div>
          </div>

          {/* Flush Sticky Milestone Rows (each pins directly beneath the pinned header) */}
          <div className="relative w-full">
            {milestones.map((milestone, i) => {
              const index = String(i + 1).padStart(2, "0");
              const pillLabel = `(${i + 1})`;
              const upcoming = milestone.status === "upcoming";
              const period = milestone.date.split(" ").pop() ?? milestone.date;
              const tint = upcoming ? "var(--hero-surface-panel)" : TINTS[i % TINTS.length];

              return (
                <div
                  key={milestone.id}
                  className="sticky top-[238px] w-full sm:top-[254px]"
                  style={{ zIndex: i + 1 }}
                >
                  <Rule edge="top" />
                  <CoordPill label={pillLabel} className="-left-[13px] top-[3px]" />
                  <CoordPill label={pillLabel} className="-right-[13px] top-[3px]" />

                  <div
                    className="grid min-h-[360px] w-full grid-cols-1 md:min-h-[410px] md:grid-cols-2"
                    style={{ backgroundColor: SURFACE }}
                  >
                    {/* Left Copy Cell: flush against outer left dashed rail */}
                    <div
                      className="relative flex flex-col justify-center px-7 py-10 sm:px-12 md:border-r md:border-dashed md:py-14 lg:px-14"
                      style={{
                        backgroundColor: SURFACE,
                        borderColor: GUIDE,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                          {upcoming ? "Upcoming milestone" : `Milestone ${index}`}
                        </span>
                        <span
                          className={`inline-block rounded-[3px] border px-2 py-0.5 font-mono text-[10px] uppercase leading-none tracking-[0.16em] ${
                            upcoming
                              ? "border-dashed border-white/25 text-white/60"
                              : "border-white/25 text-white/75"
                          }`}
                        >
                          <time>{milestone.date}</time>
                        </span>
                      </div>

                      <h4
                        className={`mt-4 text-[24px] font-extrabold uppercase leading-[1.04] tracking-[-0.02em] sm:text-[28px] lg:text-[32px] ${
                          upcoming ? "text-white/80" : "text-white"
                        }`}
                      >
                        <span style={{ color: MINT }}>// </span>
                        {milestone.title}
                      </h4>

                      <p
                        className={`mt-4 max-w-[40ch] text-[13.5px] leading-[1.65] sm:text-[14.5px] ${
                          upcoming ? "text-white/55" : "text-white/70"
                        }`}
                      >
                        {milestone.description}
                      </p>
                    </div>

                    {/* Right Solid Tinted Cell: flush against outer right dashed rail */}
                    <div
                      className="relative flex items-center justify-center border-t border-dashed px-6 py-10 sm:px-10 md:border-t-0"
                      style={{
                        backgroundColor: tint,
                        borderColor: upcoming
                          ? "rgba(255, 255, 255, 0.22)"
                          : "rgba(12, 54, 51, 0.22)",
                      }}
                    >
                      <div className="flex flex-col items-center gap-2 text-center">
                        <span
                          className="font-extrabold uppercase leading-[0.9] tracking-[-0.04em]"
                          style={{
                            color: upcoming
                              ? "rgba(255, 255, 255, 0.65)"
                              : "rgba(12, 54, 51, 0.82)",
                            fontSize: "clamp(46px, 7vw, 76px)",
                          }}
                        >
                          {period}
                        </span>
                        <span
                          className="font-mono text-[10px] uppercase tracking-[0.22em]"
                          style={{
                            color: upcoming
                              ? "rgba(255, 255, 255, 0.45)"
                              : "rgba(12, 54, 51, 0.62)",
                          }}
                        >
                          {upcoming ? "Roadmap in progress" : "Milestone reached"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Bottom closing rule + coordinate pills */}
            <div className="relative h-0 w-full" style={{ zIndex: milestones.length + 2 }}>
              <Rule edge="bottom" />
              <CoordPill
                label={`(${milestones.length + 1})`}
                className="-bottom-[7px] -left-[13px]"
              />
              <CoordPill
                label={`(${milestones.length + 1})`}
                className="-bottom-[7px] -right-[13px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignCanvasSection;
