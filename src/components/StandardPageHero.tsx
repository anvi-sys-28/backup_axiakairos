import React, { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCMS } from "@/lib/cmsStore";
import {
  STANDARD_HERO_CONFIGS,
  type HeroBrandLogo,
  type HeroProfileItem,
  type HeroReviewCard,
  type StandardHeroPageKey,
  type StandardPageHeroConfig,
} from "@/data/heroConfigs";

export type {
  HeroReviewCard,
  HeroProfileItem,
  HeroBrandLogo,
  StandardPageHeroConfig,
  StandardHeroPageKey,
};
export { STANDARD_HERO_CONFIGS };

export interface StandardPageHeroProps {
  pageKey: StandardHeroPageKey;
}

export const StandardPageHero: React.FC<StandardPageHeroProps> = ({
  pageKey,
}) => {
  const navigate = useNavigate();
  const cms = useCMS();
  const config = cms.pageHeroes?.[pageKey] ?? STANDARD_HERO_CONFIGS[pageKey];
  const [activeSlide, setActiveSlide] = useState(0);
  const [brandSetIdx, setBrandSetIdx] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  const cards =
    config.cards.length > 0 ? config.cards : STANDARD_HERO_CONFIGS[pageKey].cards;
  const profiles =
    config.profiles.length > 0
      ? config.profiles
      : STANDARD_HERO_CONFIGS[pageKey].profiles;
  const brandSets =
    config.brandSets.length > 0
      ? config.brandSets
      : STANDARD_HERO_CONFIGS[pageKey].brandSets;

  useEffect(() => {
    setActiveSlide(0);
    setBrandSetIdx(0);
    setIsCarouselPaused(false);
  }, [pageKey]);

  /* Auto-loop phone interface cards continuously (paused while hovered or focused) */
  useEffect(() => {
    if (isCarouselPaused || cards.length <= 1) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % cards.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [cards.length, isCarouselPaused]);

  /* Auto-play client brands across the 3 bottom-right cards */
  useEffect(() => {
    if (brandSets.length <= 1) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setBrandSetIdx((prev) => (prev + 1) % brandSets.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [brandSets.length]);

  const totalSlides = cards.length;
  const safeSlide = activeSlide % totalSlides;
  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % totalSlides);

  const leftSlide =
    cards[(safeSlide - 1 + totalSlides) % totalSlides] ?? cards[0];
  const centerSlide = cards[safeSlide] ?? cards[0];
  const rightSlide = cards[(safeSlide + 1) % totalSlides] ?? cards[0];

  const activeProfile =
    profiles[safeSlide % profiles.length] ?? profiles[0];
  const activeBrands =
    brandSets[brandSetIdx % brandSets.length] ?? brandSets[0];

  const handlePrimaryCta = () => {
    if (config.ctaRoute) {
      navigate(config.ctaRoute);
      return;
    }
    if (config.ctaTargetId) {
      const target = document.getElementById(config.ctaTargetId);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, behavior: "smooth" });
        return;
      }
    }
    navigate("/contact");
  };

  const renderReviewCard = (
    card: HeroReviewCard,
    variant: "center" | "side"
  ) => (
    <div
      className={`rounded-xl border p-5 backdrop-blur-xl transition-all duration-300 sm:p-6 ${
        variant === "center"
          ? "w-full max-w-[375px] border-[#A9BDD4]/25 bg-[#17223B]/95 shadow-[0_24px_65px_rgba(5,10,24,0.85)]"
          : "w-[300px] border-[#66758A]/30 bg-[#17223B]/60 opacity-45 blur-[0.4px] select-none"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <img
          src={card.avatar}
          alt={card.author}
          className="h-10 w-10 shrink-0 rounded-md border border-[#A9BDD4]/25 bg-[#0D1328]/60 object-cover"
        />
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#A9BDD4]">
          <span className="h-1 w-1 rounded-full bg-[#A9BDD4]" />
          {card.author}
        </span>
      </div>

      <div
        className="mt-3.5 flex items-center gap-1 text-[#A9BDD4]"
        aria-label="5 out of 5 rating"
      >
        {Array.from({ length: card.stars ?? 5 }).map((_, starIdx) => (
          <Star
            key={starIdx}
            className="h-3.5 w-3.5 fill-current stroke-none"
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="mt-3 text-[13.5px] leading-[1.55] text-[#F4F6FA]">
        {card.quote}
      </p>

      <div className="mt-4 border-t border-[#A9BDD4]/15 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A9BDD4]">
        {card.category}
      </div>
    </div>
  );

  return (
    <section
      aria-label={config.badge}
      className="flex min-h-[100dvh] w-full flex-col bg-[#F4F6FA] text-[#0D1328]"
    >
      {/* Upper Midnight Navy (#0D1328) Hero Area */}
      <div className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[#0D1328] pt-[74px] pb-[46px] text-white sm:pb-[64px]">
        {/* Full-bleed Ambient Steel/Ice Blue Radial Glow & Subtle Dot Matrix */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 72% 48%, rgba(169, 189, 212, 0.16) 0%, rgba(102, 117, 138, 0.22) 38%, transparent 72%), radial-gradient(rgba(169, 189, 212, 0.08) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 24px 24px",
          }}
        />

        {/* Full-Width Inner Content Grid */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 items-center gap-6 px-6 py-2 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-3 xl:px-20">
          {/* Left Copy Column */}
          <div className="relative z-20 lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#66758A]/45 bg-[#17223B]/90 px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#A9BDD4]">
              {config.badge}
            </span>

            <h1 className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.032em] text-white sm:text-[42px] xl:text-[50px]">
              {config.headlinePrefix}{" "}
              <span className="text-[#A9BDD4]">
                {config.headlineHighlight}
              </span>
              <br />
              {config.headlineSuffix}
            </h1>

            <p className="mt-3.5 max-w-[450px] text-[14px] leading-[1.6] text-[#A9BDD4]/80 sm:text-[15px]">
              {config.description}{" "}
              <span className="border-b border-[#A9BDD4]/60 text-[#F4F6FA]">
                {config.underlinedPhrase}
              </span>
              {config.descriptionTail}
            </p>

            <button
              type="button"
              onClick={handlePrimaryCta}
              className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#A9BDD4]/35 bg-gradient-to-b from-[#66758A]/85 to-[#44546a]/95 px-6 py-3 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(244,246,250,0.22),0_12px_28px_rgba(5,10,24,0.55)] transition-all hover:border-[#A9BDD4]/60 hover:brightness-110"
            >
              <span>{config.ctaLabel}</span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#F4F6FA] text-[#0D1328]">
                <ArrowRight className="h-2.5 w-2.5" />
              </span>
            </button>
          </div>

          {/* Right Column: Tall Smartphone Wireframe + Halftone Aura + 3-Card Carousel */}
          <div
            className="relative flex flex-col items-center lg:col-span-7"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onFocus={() => setIsCarouselPaused(true)}
            onBlur={() => setIsCarouselPaused(false)}
          >
            {/* Compact Top-Right Prev/Next Arrow Controls */}
            <div className="mb-1.5 flex w-full items-center justify-end gap-1.5 pr-2 sm:pr-6">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous highlight"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#66758A]/50 bg-[#17223B]/80 text-[#A9BDD4] transition-colors hover:border-[#A9BDD4] hover:text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next highlight"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#66758A]/50 bg-[#17223B]/80 text-[#A9BDD4] transition-colors hover:border-[#A9BDD4] hover:text-white"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Smartphone Wireframe + Halftone Dot Matrix + 3-Card Stage */}
            <div
              className="relative flex min-h-[365px] w-full items-start justify-center overflow-hidden pt-[68px] sm:min-h-[400px] sm:pt-[76px]"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 12%, black 92%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 12%, black 92%, transparent 100%)",
              }}
            >
              {/* Halftone Dot Matrix Aura radiating around Phone Corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[32px] left-1/2 z-0 h-[340px] w-[410px] -translate-x-1/2"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(169, 189, 212, 0.25) 1px, transparent 1px)",
                  backgroundSize: "11px 11px",
                  maskImage:
                    "radial-gradient(ellipse at center, black 18%, transparent 72%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at center, black 18%, transparent 72%)",
                }}
              />

              {/* Tall Wireframe Phone Shell */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 z-0 flex h-[410px] w-[275px] -translate-x-1/2 flex-col items-center rounded-t-[36px] border-t border-x border-[#A9BDD4]/25 bg-gradient-to-b from-[#17223B]/55 via-[#17223B]/20 to-transparent pt-3.5 px-5 sm:h-[445px] sm:w-[300px]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 58%, transparent 98%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 58%, transparent 98%)",
                }}
              >
                {/* Dynamic Island Pill */}
                <div className="h-3.5 w-18 rounded-full border border-[#A9BDD4]/25 bg-[#0D1328]/70" />

                {/* Subtle Top App Header Row */}
                <div className="mt-3 flex w-full items-center gap-2.5 border-b border-[#A9BDD4]/15 pb-2.5 opacity-45">
                  <span className="h-2 w-2 rounded-full bg-[#A9BDD4]/60" />
                  <span className="h-1.5 flex-1 rounded-full bg-[#66758A]/50" />
                </div>

                {/* Lower Stacked Skeleton Wireframe Cards below Active Card */}
                <div className="mt-[218px] w-full space-y-2 sm:mt-[226px]">
                  <div className="rounded-xl border border-[#A9BDD4]/20 bg-[#17223B]/50 p-3">
                    <div className="h-3.5 w-6 rounded bg-[#66758A]/45" />
                    <div className="mt-2 h-1.5 w-4/5 rounded-full bg-[#A9BDD4]/30" />
                    <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-[#66758A]/35" />
                  </div>
                  <div className="rounded-xl border border-[#A9BDD4]/15 bg-[#17223B]/35 p-3 opacity-70">
                    <div className="h-3.5 w-6 rounded bg-[#66758A]/40" />
                    <div className="mt-2 h-1.5 w-2/3 rounded-full bg-[#A9BDD4]/25" />
                  </div>
                </div>
              </div>

              {/* Left Peeking Faded Card */}
              <div className="pointer-events-none absolute right-[calc(50%+200px)] top-[68px] z-10 hidden sm:top-[76px] xl:block">
                {renderReviewCard(leftSlide, "side")}
              </div>

              {/* Active Center Highlight Card */}
              <div className="relative z-20 flex w-full justify-center px-2">
                {renderReviewCard(centerSlide, "center")}
              </div>

              {/* Right Peeking Faded Card */}
              <div className="pointer-events-none absolute left-[calc(50%+200px)] top-[68px] z-10 hidden sm:top-[76px] lg:block">
                {renderReviewCard(rightSlide, "side")}
              </div>
            </div>
          </div>
        </div>

        {/* Stepped Diagonal Bottom Edge in #F4F6FA Cloud White */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[44px] w-full text-[#F4F6FA] md:h-[82px]"
        >
          <svg
            viewBox="0 0 1440 84"
            className="block h-full w-full"
            fill="currentColor"
            preserveAspectRatio="none"
          >
            <path d="M0 50 Q0 72 28 72 L540 72 Q568 72 588 52 L614 28 Q632 16 664 16 L1412 16 Q1440 16 1440 0 L1440 84 L0 84 Z" />
          </svg>
        </div>
      </div>

      {/* Bottom Cloud White (#F4F6FA) Strip: Left Profile Card | Right 3 Playing Brand Cards */}
      <div className="relative z-30 w-full border-b border-[#A9BDD4]/25 bg-[#F4F6FA] pb-3.5 pt-1 sm:pb-4">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-4 px-6 sm:px-10 md:grid-cols-12 lg:px-14 xl:px-20">
          {/* Left Side Profile + Step Progress Bar */}
          <div className="md:col-span-5 lg:col-span-5">
            <div className="flex items-center gap-3">
              <img
                key={activeProfile.avatar}
                src={activeProfile.avatar}
                alt={activeProfile.title}
                className="h-10 w-10 shrink-0 rounded-xl border border-[#A9BDD4]/40 object-cover shadow-xs transition-opacity duration-300 sm:h-11 sm:w-11"
              />
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold tracking-tight text-[#0D1328]">
                  {activeProfile.title}
                </p>
                <p className="truncate text-[12px] text-[#66758A]">
                  {activeProfile.subtitle}
                </p>
              </div>
            </div>
            <div className="mt-2.5 h-[2.5px] w-full max-w-[250px] overflow-hidden rounded-full bg-[#A9BDD4]/35">
              <div
                className="h-full bg-[#0D1328] transition-all duration-500"
                style={{
                  width: `${((activeSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Right Side 3 Playing Client Brand Cards tucked up into the stepped curve */}
          <div className="grid grid-cols-3 gap-3 md:col-span-7 md:-mt-[62px] lg:-mt-[66px] lg:gap-4">
            {activeBrands.map((brand) => (
              <div
                key={`${brandSetIdx}-${brand.name}`}
                className="flex h-[64px] items-center justify-center rounded-2xl border border-[#A9BDD4]/35 bg-white px-4 shadow-[0_6px_22px_rgba(13,19,40,0.06)] transition-all duration-500 sm:h-[72px]"
              >
                <img
                  src={brand.src}
                  alt={brand.name}
                  className="max-h-[26px] max-w-[110px] w-auto object-contain opacity-90 transition-opacity duration-300 hover:opacity-100 sm:max-h-[30px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StandardPageHero;
