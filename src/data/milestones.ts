/*
 * "Our Journey & Milestones" — single source of truth.
 *
 * Milestones render oldest first in the order they appear here, so adding a
 * milestone only means adding one object to this array (and keeping it in
 * chronological order).
 */

export type MilestoneStatus = 'done' | 'upcoming';

export interface Milestone {
  /** Stable key, also used as the list item id. */
  id: string;
  /** Human-readable period, e.g. "October 2024". */
  date: string;
  title: string;
  description: string;
  status: MilestoneStatus;
}

export const MILESTONES: Milestone[] = [
  {
    id: 'milestone-2024-10',
    date: 'October 2024',
    title: 'The Journey Begins',
    description:
      'We kicked off our first major engagement with a leading automobile lubricant company, laying the foundation for long-term strategic partnerships.',
    status: 'done',
  },
  {
    id: 'milestone-2025-02',
    date: 'February 2025',
    title: 'Entering Regulated Industries',
    description:
      'We onboarded our first pharma-sector client, expanding our domain footprint and strengthening our position across regulated industries.',
    status: 'done',
  },
  {
    id: 'milestone-2025-09',
    date: 'September 2025',
    title: 'Growing Across Industries',
    description:
      'We added a retail-sector client, broadening our multi-industry portfolio and enabling accelerated growth across diverse business verticals.',
    status: 'done',
  },
  {
    id: 'milestone-2025-10',
    date: 'October 2025',
    title: 'Established in India',
    description:
      'We incorporated Axia Kairos® Software Solutions Pvt. Ltd. in Bangalore, establishing our formal presence in India to drive innovation and digital excellence.',
    status: 'done',
  },
  // PLACEHOLDER — uncomment and fill in once the 2026 milestone is confirmed.
  // {
  //   id: 'milestone-2026-01',
  //   date: '[2026 milestone date]',
  //   title: '[Title]',
  //   description: '[Description]',
  //   status: 'done',
  // },
  {
    id: 'milestone-next',
    date: 'Next',
    title: "What's Next",
    description:
      'We are evaluating further expansion and will share new milestones as our roadmap is finalized.',
    status: 'upcoming',
  },
];
