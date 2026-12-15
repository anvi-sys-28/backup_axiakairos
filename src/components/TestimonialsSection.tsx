import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCMS } from '@/lib/cmsStore';

/*
 * Client testimonials band, ported from the Type One design and re-skinned to
 * the hero's deep-teal surface so it follows the second section and leads into
 * the wordmark footer.
 */

export interface TestimonialItem {
  id: number;
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote:
      "Axia Kairos® transformed our legacy ERP workflows with zero operational downtime. Their deep SAP BTP expertise and proactive managed services allowed us to scale seamlessly across our North American hubs.",
    name: "Sarah Jenkins",
    role: "VP of Enterprise Technology",
    initials: "SJ",
  },
  {
    id: 2,
    quote:
      "The automated document AI and process cutovers reduced our invoice reconciliation time by 82%. Outstanding execution, transparent delivery, and reliable enterprise governance.",
    name: "David Chen",
    role: "Chief Operating Officer",
    initials: "DC",
  },
  {
    id: 3,
    quote:
      "From multi-cloud platform modernization to sovereign data fabric design, Axia Kairos® delivered measurable business outcomes ahead of schedule. Truly a trusted partner.",
    name: "Michael Al-Mansoor",
    role: "Head of Digital Transformation",
    initials: "MA",
  },
];

interface TestimonialsSectionProps {
  id?: string;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  id = 'testimonialsSection',
}) => {
  const cms = useCMS();
  const section = cms.homePage.testimonialsSection;
  const TESTIMONIALS = section.items.length > 0 ? section.items : [
    {
      id: 1,
      quote: "Axia Kairos® transformed our legacy ERP workflows with zero operational downtime.",
      name: "Sarah Jenkins",
      role: "VP of Enterprise Technology",
      initials: "SJ",
    },
  ];
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const count = Math.min(3, TESTIMONIALS.length);
  const visibleTestimonials = Array.from({ length: count }, (_, offset) =>
    TESTIMONIALS[(startIndex + offset) % TESTIMONIALS.length]
  );

  return (
    <section
      id={id}
      aria-label="Client testimonials and trusted partners"
      className="relative z-20 w-full border-t border-white/10 bg-[var(--hero-surface)] px-4 py-16 text-white transition-colors duration-500 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Header with carousel controls */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-center">
          <h2 className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[38px]">
            <span>{section.heading}</span>
            {section.emoji && (
              <span className="select-none text-2xl text-amber-400 sm:text-3xl" role="img" aria-label="gold star">
                {section.emoji}
              </span>
            )}
          </h2>

          <div className="flex select-none items-center gap-2.5 self-end sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              title="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-200 hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              title="Next"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-200 hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Three testimonial cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 sm:gap-8">
          {visibleTestimonials.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className={cn(
                'flex flex-col justify-between rounded-2xl border border-white/10 p-7 transition-all duration-300 sm:p-8',
                'bg-[var(--hero-surface-panel)] hover:border-white/25'
              )}
            >
              <div>
                <div className="mb-5 select-none text-[#20E0D0]">
                  <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <p className="mb-6 text-sm font-normal leading-relaxed text-white/70 sm:text-[14.5px]">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-3.5 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 shrink-0 select-none items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-xs font-bold text-white/75">
                  {item.initials}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold tracking-tight text-white">{item.name}</span>
                  <span className="text-xs font-normal text-white/45">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
