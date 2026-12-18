import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { GlowingSearchBar } from './GlowingSearchBar';
import { useCMS } from '@/lib/cmsStore';

const PILLARS = [
  {
    num: '01',
    title: 'Consulting & Strategy',
    description: 'Turn ambition into measurable outcomes.',
    target: 'split',
  },
  {
    num: '02',
    title: 'Technology Solutions',
    description: 'Modernise, integrate and scale with confidence.',
    target: 'split',
  },
  {
    num: '03',
    title: 'People & Transformation',
    description: 'Enable change that lasts.',
    target: 'ourJourney',
  },
];

/* Clean, high-contrast previous enterprise client marks across 3 paginated marquee batches */
const CLIENT_PAGES: Array<Array<{ name: string; img: string }>> = [
  [
    { name: 'Chevron', img: '/logos/clients/chevron.webp' },
    { name: 'ITC', img: '/logos/clients/itc.webp' },
    { name: "Kellogg's", img: '/logos/clients/kelloggs.webp' },
    { name: 'Hitachi', img: '/logos/clients/hitachi.webp' },
    { name: 'ALDO', img: '/logos/clients/aldo.webp' },
    { name: 'Coca-Cola', img: '/logos/clients/coca_cola.webp' },
    { name: 'Honeywell', img: '/logos/clients/honeywell.webp' },
    { name: 'Heineken', img: '/logos/clients/heineken.webp' },
    { name: 'P&G', img: '/logos/clients/pg.webp' },
    { name: 'SAP', img: '/logos/clients/sap.webp' },
  ],
  [
    { name: 'PwC', img: '/logos/clients/pwc.webp' },
    { name: 'adidas', img: '/logos/clients/adidas.webp' },
    { name: 'Under Armour', img: '/logos/clients/under_armour.webp' },
    { name: 'Valvoline', img: '/logos/clients/valvoline.webp' },
    { name: 'BP', img: '/logos/clients/bp.webp' },
    { name: 'Ally', img: '/logos/clients/ally.webp' },
    { name: 'Corteva', img: '/logos/clients/corteva.webp' },
    { name: 'Lexmark', img: '/logos/clients/lexmark.webp' },
    { name: 'Moen', img: '/logos/clients/moen.webp' },
  ],
  [
    { name: 'Chedraui', img: '/logos/clients/chedraui.webp' },
    { name: 'CMPC', img: '/logos/clients/cmpc.webp' },
    { name: 'Johnsonville', img: '/logos/clients/johnsonville.webp' },
    { name: 'MEI', img: '/logos/clients/mei.webp' },
    { name: 'Novus', img: '/logos/clients/novus.webp' },
    { name: 'Pembina', img: '/logos/clients/pembina.webp' },
    { name: 'SAIL', img: '/logos/clients/sail.webp' },
    { name: 'Spectra Energy', img: '/logos/clients/spectra_energy.webp' },
    { name: 'VF Corporation', img: '/logos/clients/vf.webp' },
  ],
];

interface HeroSectionProps {
  onExploreWork?: () => void;
  onExploreServices?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onExploreServices,
}) => {
  const cms = useCMS();
  const h = cms.homePage.heroSection;
  const pillarsList = h.pillars.length > 0 ? h.pillars : PILLARS;
  const [logoPage, setLogoPage] = useState(0);

  const handleScrollTo = (id: string) => {
    if (id === 'split' || id === 'aiEnterpriseDelivery' || id === 'ourJourney') {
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

  const handlePillarClick = (target: string, index: number) => {
    if ((index === 0 || index === 1) && onExploreServices) {
      onExploreServices();
      return;
    }
    if (index === 2 && onExploreWork) {
      onExploreWork();
      return;
    }
    handleScrollTo(target);
  };

  const prevPage = () =>
    setLogoPage((p) => (p - 1 + CLIENT_PAGES.length) % CLIENT_PAGES.length);
  const nextPage = () => setLogoPage((p) => (p + 1) % CLIENT_PAGES.length);

  /* Rotate which client batch leads the marquee when the pager buttons are clicked */
  const orderedClients = useMemo(() => {
    return [
      ...CLIENT_PAGES[logoPage],
      ...CLIENT_PAGES[(logoPage + 1) % CLIENT_PAGES.length],
      ...CLIENT_PAGES[(logoPage + 2) % CLIENT_PAGES.length],
    ];
  }, [logoPage]);

  return (
    <section
      id="heroSection"
      aria-label="Axia Kairos Hero"
      className="relative flex w-full flex-col justify-between overflow-x-clip bg-white min-h-[100dvh] md:h-[100dvh] md:min-h-[680px]"
    >
      {/* Full-Bleed Architectural Hero Stage filling remaining viewport height above bottom strips */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden md:min-h-0">
        {/* Architectural Penthouse Lounge & Sunset Skyline Photo (compressed b.webp) */}
        <img
          src={h.backgroundImage || '/assets/b.webp'}
          alt=""
          aria-hidden="true"
          decoding="async"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
        />

        {/* Subtle Contrast Gradient: keeps top-right ceiling & bottom bar rich without darkening left frosted glass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 19, 43, 0.22) 0%, rgba(11, 19, 43, 0) 24%, rgba(11, 19, 43, 0.04) 72%, rgba(10, 22, 46, 0.36) 100%)',
          }}
        />

        {/* Diagonal Translucent Frosted Glass Overlay on Desktop matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden backdrop-blur-[8px] md:block"
          style={{
            clipPath: 'polygon(0 0, 53.5% 0, 44% 100%, 0 100%)',
            background:
              'linear-gradient(125deg, rgba(255, 255, 255, 0.72) 0%, rgba(248, 250, 252, 0.58) 52%, rgba(241, 245, 249, 0.44) 100%)',
          }}
        />

        {/* Mobile readable translucent backdrop removed per request */}

        {/* Right Architectural Concrete Wall Vertical Pillars (positioned over the concrete wall) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[5.5%] top-[42%] z-10 hidden -translate-y-1/2 select-none flex-col items-start gap-2.5 text-left lg:flex xl:right-[6.5%]"
        >
          {(h.verticalLabels.length > 0
            ? h.verticalLabels
            : ['INSIGHT', 'PEOPLE', 'TECHNOLOGY', 'IMPACT']
          ).map((label) => (
            <span
              key={label}
              className="text-[11px] font-medium uppercase tracking-[0.26em] text-white/75 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
            >
              {label}
            </span>
          ))}
          <span className="mt-2.5 h-px w-8 bg-white/45" />
        </div>

        {/* Main Left Hero Copy & Search Pill centered vertically within the hero stage */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-center px-6 pt-16 pb-4 sm:px-10 sm:pt-24 lg:px-14 xl:px-20">
          <div className="max-w-[700px]">
            {/* Eyebrow Label */}
            <p className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#475569] sm:text-[11px]">
              {(h.eyebrowItems.length > 0
                ? h.eyebrowItems
                : ['BUSINESS', 'TECHNOLOGY', 'PEOPLE']
              ).map((item, idx, arr) => (
                <React.Fragment key={`${item}-${idx}`}>
                  <span>{item}</span>
                  {idx < arr.length - 1 && (
                    <span aria-hidden="true" className="text-[#94A3B8]">
                      &middot;
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>

            {/* Main 2-Line Headline */}
            <h1           className="text-[clamp(2.1rem,4vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.032em] text-[#0B132B]">
              <span className="block">{h.headlineLine1}</span>
              <span className="block text-[#7A889B] sm:whitespace-nowrap">
                {h.headlineLine2}
              </span>
            </h1>

            {/* Pill Search Bar */}
            <div className="mt-7">
              <GlowingSearchBar />
            </div>

            {/* Supporting Copy */}
            <p className="mt-4 max-w-[460px] text-[14.5px] leading-[1.6] text-[#475569] sm:mt-6 sm:text-[15.5px] xl:text-[16.5px]">
              {h.supportingLine1}
              <br className="hidden sm:inline" /> {h.supportingLine2}
            </p>
          </div>
        </div>

      {/* Compact Translucent Frosted Dark-Slate 3-Card Bar (01, 02, 03) - Desktop */}
        <div className="hidden md:block relative z-10 w-full shrink-0 border-t border-white/15 bg-[#0A192F]/60 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1680px] grid-cols-3 divide-x divide-white/15 px-0 sm:px-4 lg:px-8 xl:px-12">
            {pillarsList.map((pillar, idx) => (
              <button
                key={pillar.num}
                type="button"
                onClick={() => handlePillarClick(pillar.target, idx)}
                className="group flex items-center justify-between gap-4 px-6 py-3.5 text-left transition-colors hover:bg-white/[0.06] lg:px-8 lg:py-4 xl:py-5"
              >
                <div className="min-w-0">
                  <span
                    aria-hidden="true"
                    className="mb-1.5 block h-px w-6 bg-white/30"
                  />
                  <span className="block font-mono text-[10px] font-medium tracking-[0.14em] text-white/55">
                    {pillar.num}
                  </span>
                  <h2 className="mt-1 text-[15px] font-medium tracking-[-0.01em] text-white sm:text-[16px]">
                    {pillar.title}
                  </h2>
                  <p className="mt-0.5 text-[12px] leading-[1.4] text-white/65">
                    {pillar.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 text-white/80 transition-all group-hover:translate-x-0.5 group-hover:border-white/60 group-hover:bg-white/10 group-hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile: horizontal scrollable cards (not stacked) */}
        <div className="md:hidden relative z-10 w-full shrink-0 border-t border-white/15 bg-[#0A192F]/60 backdrop-blur-md px-4 py-3">
          <div className="flex gap-2.5 overflow-x-auto snap-x snap-mandatory pb-1 no-scrollbar">
            {pillarsList.map((pillar, idx) => (
              <button
                key={pillar.num}
                type="button"
                onClick={() => handlePillarClick(pillar.target, idx)}
                className="group snap-start shrink-0 w-[84%] min-w-[240px] rounded-2xl border border-white/15 bg-white/5 p-3.5 text-left transition-colors hover:bg-white/10 active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span
                      aria-hidden="true"
                      className="mb-1.5 block h-px w-6 bg-white/30"
                    />
                    <span className="block font-mono text-[10px] font-medium tracking-[0.14em] text-white/55">
                      {pillar.num}
                    </span>
                    <h2 className="mt-1 text-[15px] font-medium tracking-[-0.01em] text-white">
                      {pillar.title}
                    </h2>
                    <p className="mt-0.5 text-[12px] leading-[1.4] text-white/65">
                      {pillar.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 text-white/80 transition-all group-hover:border-white/60 group-hover:bg-white/10 group-hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom White Strip: Compact Scrolling Previous Clients + 01 / 03 Pager (20% reduced height) */}
      <div className="hero-trusted-strip w-full shrink-0 border-b border-slate-200/80 bg-white py-1 text-[#0B132B] sm:py-2.5">
        <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-14 xl:px-20">
          <p className="mb-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
            {h.trustedHeading}
          </p>

          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            {/* Continuous Scrolling Marquee of Previous Client Brands */}
            <div className="hero-client-marquee-wrap relative min-w-0 flex-1 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent"
              />

              <div key={logoPage} className="hero-client-marquee items-center">
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    aria-hidden={dupIdx === 1}
                    className="flex shrink-0 items-center gap-9 pr-9 sm:gap-12 sm:pr-12"
                  >
                    {orderedClients.map((client) => (
                      <React.Fragment key={`${dupIdx}-${client.name}`}>
                        <div className="flex h-6 shrink-0 items-center select-none sm:h-8">
                          <img
                            src={client.img}
                            alt={client.name}
                            loading="eager"
                            decoding="async"
                            draggable={false}
                            className="h-[20px] max-w-[145px] w-auto object-contain opacity-85 transition-opacity duration-200 hover:opacity-100 sm:h-[26px]"
                          />
                        </div>
                        <span
                          aria-hidden="true"
                          className="h-4 w-px shrink-0 bg-slate-200"
                        />
                      </React.Fragment>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* 01 / 03 Pager Controls */}
            <div className="flex shrink-0 items-center gap-2.5 self-start sm:self-end lg:self-auto">
              <div className="hidden h-[1.5px] w-10 overflow-hidden bg-slate-200 sm:block" aria-hidden="true">
                <div
                  className="h-full bg-[#0B132B] transition-all duration-300"
                  style={{ width: `${((logoPage + 1) / CLIENT_PAGES.length) * 100}%` }}
                />
              </div>
              <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#475569] tabular-nums">
                {String(logoPage + 1).padStart(2, '0')} / {String(CLIENT_PAGES.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={prevPage}
                  aria-label="Previous client logos"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B132B]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={nextPage}
                  aria-label="Next client logos"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B132B]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
