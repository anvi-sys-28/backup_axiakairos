import React, { useEffect, useRef } from 'react';
import { type Milestone } from '../data/milestones';
import { useCMS } from '@/lib/cmsStore';

/*
 * Our Journey & Milestones.
 *
 * Desktop: vertical centre line with cards alternating left and right.
 * Mobile: single column with the line on the left.
 * Order is taken straight from the data array, so the list stays chronological.
 */

const MINT = '#20E0D0';
const GUIDE = 'rgba(255, 255, 255, 0.2)';
const PANEL = 'var(--hero-surface-panel)';

const Dot: React.FC<{ status: Milestone['status'] }> = ({ status }) => (
  <span
    aria-hidden="true"
    className="absolute top-6 left-4 z-10 -translate-x-1/2 md:left-1/2"
  >
    {status === 'done' ? (
      <span
        className="block h-[11px] w-[11px] rounded-full ring-4 ring-[var(--hero-surface)]"
        style={{ backgroundColor: MINT }}
      />
    ) : (
      <span
        className="block h-[13px] w-[13px] rounded-full border-2 border-dashed ring-4 ring-[var(--hero-surface)]"
        style={{ borderColor: MINT, backgroundColor: 'var(--hero-surface)' }}
      />
    )}
  </span>
);

const DateBadge: React.FC<{ date: string; status: Milestone['status'] }> = ({ date, status }) => (
  <span
    className={`inline-block rounded-[3px] border px-2 py-1 font-mono text-[10px] uppercase leading-none tracking-[0.18em] sm:text-[11px] ${
      status === 'done' ? 'border-white/25 text-white/75' : 'border-dashed border-white/25 text-white/55'
    }`}
  >
    <time>{date}</time>
  </span>
);

const MilestoneCard: React.FC<{ milestone: Milestone; align: 'left' | 'right' }> = ({
  milestone,
  align,
}) => {
  const upcoming = milestone.status === 'upcoming';

  return (
    <div
      className={`rounded-[3px] border p-5 sm:p-6 ${
        upcoming
          ? 'border-dashed border-white/20 bg-white/[0.025]'
          : 'border-white/12 bg-[var(--hero-surface-panel)]'
      } ${align === 'right' ? 'md:text-right' : ''}`}
      style={{ backgroundColor: upcoming ? undefined : PANEL }}
    >
      <DateBadge date={milestone.date} status={milestone.status} />
      <h4
        className={`mt-3 text-[17px] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] sm:text-[19px] ${
          upcoming ? 'text-white/75' : 'text-white'
        }`}
      >
        {milestone.title}
      </h4>
      <p
        className={`mt-2.5 text-[12.5px] leading-[1.65] sm:text-[13.5px] ${
          upcoming ? 'text-white/50' : 'text-white/65'
        }`}
      >
        {milestone.description}
      </p>
    </div>
  );
};

export const JourneyTimeline: React.FC<{ className?: string }> = ({ className = '' }) => {
  const cms = useCMS();
  const MILESTONES = cms.homePage.journeySection.milestones;
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const items = Array.from(list.querySelectorAll<HTMLElement>('[data-milestone]'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reduced.matches) {
      items.forEach((item) => item.classList.add('is-in'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 }
    );

    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  return (
    <ol
      ref={listRef}
      aria-label="Axia Kairos journey and milestones"
      className={`relative mx-auto mt-10 max-w-[720px] ${className}`.trim()}
    >
      <style>{`
        .tm-item {
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity 620ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 620ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        .tm-item.is-in {
          opacity: 1;
          transform: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .tm-item { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {/* Spine: left on mobile, centred from md up */}
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-4 w-px md:left-1/2"
        style={{
          backgroundImage: `linear-gradient(to bottom, ${GUIDE} 50%, transparent 50%)`,
          backgroundSize: '1px 8px',
          backgroundRepeat: 'repeat-y',
        }}
      />

      {MILESTONES.map((milestone, index) => {
        const onRight = index % 2 === 1;
        return (
          <li
            key={milestone.id}
            data-milestone=""
            className="tm-item relative mb-6 pl-10 last:mb-0 md:mb-10 md:grid md:grid-cols-2 md:gap-x-12 md:pl-0"
          >
            <Dot status={milestone.status} />
            <div
              className={
                onRight
                  ? 'md:col-start-2 md:row-start-1'
                  : 'md:col-start-1 md:row-start-1 md:justify-self-end md:w-full'
              }
            >
              <MilestoneCard milestone={milestone} align={onRight ? 'left' : 'right'} />
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default JourneyTimeline;
