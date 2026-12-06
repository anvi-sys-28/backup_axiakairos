import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CORPORATE_PEEPS } from './ui/corporate-crowd-avatars';
import { cn } from '@/lib/utils';

/*
 * Enterprise FAQ band, ported from the Type One design: grouped categories of
 * accordion questions, then a support card with the advisory team's avatars.
 * The accordion is local (no Radix) so the section stays dependency-free.
 */

export type FAQItem = {
  value: string;
  question: string;
  answer: string;
};

export type FAQCategory = {
  title: string;
  items: FAQItem[];
};

export const faqCategories: FAQCategory[] = [
  {
    title: 'Enterprise Transformation & SAP',
    items: [
      {
        value: 'sap-s4hana',
        question: 'How does Axia Kairos approach SAP S/4HANA migrations and modernization?',
        answer:
          'We deliver comprehensive end-to-end SAP transformations—from greenfield and brownfield migration roadmaps to automated custom code remediation and SAP BTP integration. Backed by 33+ enterprise implementations, our certified specialists ensure near-zero downtime and clear business ROI.',
      },
      {
        value: 'industries-erp',
        question: 'What industries and enterprise ERP environments do you support?',
        answer:
          'We specialize in complex operations across Energy & Utilities, Manufacturing, Retail & CPG, Healthcare, and Financial Services. Our architects hold senior certifications across SAP S/4HANA, SAP BTP, Microsoft Azure, AWS, and modern enterprise data mesh architectures.',
      },
      {
        value: 'enterprise-ai',
        question: 'How do you integrate enterprise AI and automation into existing systems?',
        answer:
          'Rather than generic chatbots, we architect domain-specific agentic workflows integrated directly into your SAP transaction layer, ERP databases, and enterprise document repositories under strict governance and auditability.',
      },
    ],
  },
  {
    title: 'Engagement Models & Governance',
    items: [
      {
        value: 'engagement-models',
        question: 'What engagement models and delivery timelines do you provide?',
        answer:
          'We offer flexible engagement models tailored to client needs: strategic advisory sprints, dedicated co-engineering pods for major implementations, and long-term Application Managed Services (AMS) with rigorous enterprise SLAs.',
      },
      {
        value: 'security-compliance',
        question: 'How do you ensure data security, privacy, and regulatory compliance?',
        answer:
          'Security and governance are embedded into every architecture. All solutions adhere to strict SOC2 Type II, SOX, and GDPR standards, featuring private VPC enclaves, role-based access control, zero-trust network boundaries, and full audit logging.',
      },
      {
        value: 'global-presence',
        question: 'Where are your consulting and delivery teams located?',
        answer:
          'Axia Kairos operates cross-border delivery hubs across Canada, the United States, and India, providing round-the-clock implementation velocity with dedicated local executive engagement.',
      },
    ],
  },
];

const SUPPORT_AVATARS = [CORPORATE_PEEPS[0], CORPORATE_PEEPS[4], CORPORATE_PEEPS[7]].filter(Boolean);

interface FAQSectionProps {
  id?: string;
  categories?: FAQCategory[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  id = 'faqSection',
  categories = faqCategories,
  eyebrow = 'Advisory & Delivery',
  title = 'Frequently Asked Questions',
  description = 'Learn more about our SAP S/4HANA migration methodology, cloud platform modernization, and global consulting delivery.',
  className = '',
}) => {
  const [openValue, setOpenValue] = useState<string | null>(null);

  const scrollToContact = () => {
    const footer = document.querySelector('footer') || document.getElementById('footer');
    if (footer) footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id={id}
      aria-label="Frequently asked questions"
      className={cn(
        'relative z-20 w-full border-t border-white/10 bg-[var(--hero-surface)] px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8',
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-10">
        {/* Header */}
        <div className="flex flex-col gap-2 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#20E0D0] sm:text-sm">
            {eyebrow}
          </p>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-white md:text-3xl xl:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">
            {description}
          </p>
        </div>

        {/* Category accordions */}
        <div className="flex w-full max-w-2xl flex-col gap-8">
          {categories.map((category) => (
            <div key={category.title} className="flex flex-col gap-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#20E0D0]/90 sm:text-sm">
                {category.title}
              </h3>

              <div className="w-full">
                {category.items.map((item) => {
                  const isOpen = openValue === item.value;
                  return (
                    <div key={item.value} className="border-b border-white/10 transition-colors">
                      <h4 className="m-0">
                        <button
                          type="button"
                          onClick={() => setOpenValue(isOpen ? null : item.value)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${item.value}`}
                          id={`faq-trigger-${item.value}`}
                          className={cn(
                            'flex w-full flex-1 items-center justify-between gap-4 py-4 text-left font-medium transition-colors',
                            isOpen ? 'text-[#20E0D0]' : 'text-zinc-100 hover:text-[#20E0D0]'
                          )}
                        >
                          <span className="text-[15px] leading-snug md:text-base">{item.question}</span>
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200',
                              isOpen && 'rotate-180'
                            )}
                          />
                        </button>
                      </h4>

                      <div
                        id={`faq-panel-${item.value}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.value}`}
                        className="grid transition-[grid-template-rows] duration-300 ease-out"
                        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-4 pt-0 text-[15px] font-normal leading-relaxed text-zinc-300 md:text-base">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Support contact card */}
        <div className="flex w-full flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#141518]/90 p-6 text-white shadow-xl backdrop-blur-md transition-colors duration-300 sm:p-8 md:flex-row">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex -space-x-3 overflow-hidden p-1">
              {SUPPORT_AVATARS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="size-11 rounded-full border-2 border-[#141518] bg-[#1c2a28] object-cover shadow-md"
                />
              ))}
            </div>
            <div>
              <h3 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                Have specific enterprise requirements?
              </h3>
              <p className="mt-1 max-w-md text-sm text-zinc-400">
                Speak directly with our senior SAP architects and technology advisory team.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-emerald-500/20 transition-all hover:bg-emerald-400 active:scale-[0.98]"
            >
              <span>Talk to our experts</span>
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
