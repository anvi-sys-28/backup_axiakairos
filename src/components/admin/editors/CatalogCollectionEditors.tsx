import React, { useState } from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import type { CMSData } from "@/lib/cmsStore";
import type { CatalogServiceItem } from "@/data/servicesCatalog";
import {
  CASE_STUDY_FOCUS_AREAS,
  CASE_STUDY_INDUSTRIES,
  CASE_STUDY_OUTCOMES,
  CASE_STUDY_STACKS,
  type CatalogCaseStudyItem,
} from "@/data/caseStudiesCatalog";
import {
  CAREER_DEPARTMENT_FILTERS,
  CAREER_EXPERIENCE_FILTERS,
  CAREER_LOCATION_FILTERS,
  CAREER_TRACKS,
  type CatalogJobItem,
} from "@/data/careersCatalog";
import {
  BLOG_CATEGORY_FILTERS,
  BLOG_PUBLISHED_WINDOWS,
  BLOG_READING_TIME_FILTERS,
  BLOG_TOPIC_AREAS,
  type CatalogBlogItem,
} from "@/data/blogsCatalog";
import type { Block } from "@/data/blogs";
import { PageHeroEditor } from "./PageHeroEditor";
import {
  FieldInput,
  FieldSelect,
  FieldTextarea,
  SectionCard,
  StringListEditor,
} from "./EditorPrimitives";

const SERVICE_PRACTICE_AREAS = [
  "AI, Automation & Data",
  "SAP & Cloud Infrastructure",
  "Cybersecurity & Managed Ops",
  "Advisory & Digital Platforms",
] as const;

const SERVICE_CATEGORIES = [
  "Enterprise AI & Data",
  "SAP & ERP Architecture",
  "Cloud & Cybersecurity",
  "Managed IT Operations",
  "Advisory & Digital Products",
] as const;

const SERVICE_DELIVERY_MODELS = [
  "Turnkey Implementation",
  "24/7 Managed SLA",
  "Strategic Advisory",
  "Custom Engineering",
] as const;

const SERVICE_PLATFORMS = [
  "SAP S/4HANA & BTP",
  "AWS / Azure / GCP",
  "AI, RPA & Blockchain",
  "Zero-Trust Security",
] as const;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

/* ============================================================================
   1. SERVICES EDITOR
============================================================================ */
export const ServicesEditor: React.FC<{
  draft: CMSData;
  onChange: (next: CMSData) => void;
}> = ({ draft, onChange }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [query, setQuery] = useState("");

  const items = draft.servicesCatalog;
  const safeIdx = Math.min(selectedIdx, Math.max(0, items.length - 1));
  const current = items[safeIdx];

  const updateItem = (idx: number, nextItem: CatalogServiceItem) => {
    const next = [...items];
    next[idx] = nextItem;
    onChange({ ...draft, servicesCatalog: next });
  };

  const addService = () => {
    const n = items.length + 1;
    const slug = `new-enterprise-service-${n}`;
    const newItem: CatalogServiceItem = {
      slug,
      title: `New Enterprise Service ${n}`,
      shortDescription: "End-to-end enterprise capability built for scalable business impact.",
      practiceArea: "AI, Automation & Data",
      category: "Enterprise AI & Data",
      deliveryModel: "Turnkey Implementation",
      platform: "AI, RPA & Blockchain",
      badge: "NEW",
      image: "/assets/services/ai-blockchain-iot.webp",
      deliveryLabel: "Global 4-Hub Delivery",
      portfolioCount: 2,
      service: {
        slug,
        title: `New Enterprise Service ${n}`,
        shortDescription: "End-to-end enterprise capability built for scalable business impact.",
        seo: {
          title: `New Enterprise Service ${n} | Axia Kairos`,
          description: "Enterprise consulting and implementation service.",
        },
        hero: {
          tagline: "Strategic implementation and operational excellence at enterprise scale.",
        },
        intro: {
          paragraphs: [
            "Axia Kairos architects and delivers resilient enterprise solutions tailored to complex operational environments.",
          ],
          image: "/assets/services/ai-blockchain-iot.webp",
        },
        whyItMatters: {
          lead: "Accelerate modernization without disrupting mission-critical operations.",
          items: [
            { title: "Operational Velocity", text: "Reduce cycle times with automated workflows." },
          ],
        },
        portfolio: {
          lead: "Core capabilities delivered within this service line.",
          items: [
            {
              title: "Architecture & Blueprinting",
              text: "Comprehensive current-state discovery and target architecture design.",
              bullets: ["Roadmapping & ROI sizing", "Governance & security compliance"],
            },
          ],
        },
        methodology: {
          lead: "Proven delivery cadence across discovery, engineering, and continuous optimization.",
          steps: [
            { title: "01. Discover & Align", text: "Stakeholder workshops and technical audit." },
            { title: "02. Build & Validate", text: "Iterative engineering with automated QA." },
          ],
        },
        caseStudySlugs: [],
      },
    };
    onChange({ ...draft, servicesCatalog: [...items, newItem] });
    setSelectedIdx(items.length);
  };

  const deleteService = (idx: number) => {
    const next = items.filter((_, i) => i !== idx);
    onChange({ ...draft, servicesCatalog: next });
    setSelectedIdx(Math.max(0, Math.min(safeIdx, next.length - 1)));
  };

  const filtered = items
    .map((item, idx) => ({ item, idx }))
    .filter(
      ({ item }) =>
        !query.trim() ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.slug.toLowerCase().includes(query.toLowerCase())
    );

  return (
    <div className="space-y-6">
      <PageHeroEditor
        pageLabel="Services Page"
        config={draft.pageHeroes.services}
        onChange={(nextHero) =>
          onChange({ ...draft, pageHeroes: { ...draft.pageHeroes, services: nextHero } })
        }
      />

      <SectionCard
        title="Services Catalog — Header & Featured Banner"
        subtitle="Edit the catalog heading, search placeholder, and highlighted flagship card."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FieldInput
            label="Catalog Heading"
            value={draft.servicesPage.catalogTitle}
            onChange={(v) =>
              onChange({ ...draft, servicesPage: { ...draft.servicesPage, catalogTitle: v } })
            }
          />
          <FieldInput
            label="Search Placeholder"
            value={draft.servicesPage.searchPlaceholder}
            onChange={(v) =>
              onChange({ ...draft, servicesPage: { ...draft.servicesPage, searchPlaceholder: v } })
            }
          />
          <FieldInput
            label="Featured Card Eyebrow"
            value={draft.servicesPage.featuredEyebrow}
            onChange={(v) =>
              onChange({ ...draft, servicesPage: { ...draft.servicesPage, featuredEyebrow: v } })
            }
          />
          <FieldSelect
            label="Featured Service (Slug)"
            value={draft.servicesPage.featuredSlug}
            options={items.map((i) => i.slug)}
            onChange={(v) =>
              onChange({ ...draft, servicesPage: { ...draft.servicesPage, featuredSlug: v } })
            }
          />
        </div>
        <FieldTextarea
          label="Catalog Intro Paragraph"
          rows={2}
          value={draft.servicesPage.catalogIntro}
          onChange={(v) =>
            onChange({ ...draft, servicesPage: { ...draft.servicesPage, catalogIntro: v } })
          }
        />
      </SectionCard>

      <SectionCard
        title={`Service Cards & Detail Pages (${items.length})`}
        subtitle="Add, edit, or delete service cards and every word inside their detail pages."
        action={
          <button
            type="button"
            onClick={addService}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3a36db]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Service Card
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#8a94a6]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter services..."
                className="h-8 w-full rounded-lg border border-[#d9deea] bg-[#f8f9fc] pl-8 pr-3 text-xs focus:border-[#4945ff] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="max-h-[480px] space-y-1.5 overflow-y-auto pr-1">
              {filtered.map(({ item, idx }) => (
                <div
                  key={item.slug + idx}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs transition-colors ${
                    idx === safeIdx
                      ? "border-[#4945ff] bg-[#f0f0ff] font-semibold text-[#0D1328]"
                      : "border-[#e3e7f0] bg-[#fbfcfe] text-[#455469] hover:bg-[#f4f6fb]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className="flex-1 truncate text-left"
                  >
                    <div className="truncate">{item.title}</div>
                    <div className="text-[10px] font-normal text-[#66758A]">{item.practiceArea}</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteService(idx)}
                    className="rounded p-1 text-red-500 hover:bg-red-50"
                    title="Delete Service Card"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {current && (
            <div className="lg:col-span-8 space-y-4 rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FieldInput
                  label="Service Title"
                  value={current.title}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      title: v,
                      service: { ...current.service, title: v },
                    })
                  }
                />
                <FieldInput
                  label="URL Slug"
                  value={current.slug}
                  onChange={(v) => {
                    const s = slugify(v) || v;
                    updateItem(safeIdx, {
                      ...current,
                      slug: s,
                      service: { ...current.service, slug: s },
                    });
                  }}
                />
                <FieldSelect
                  label="Practice Area"
                  value={current.practiceArea}
                  options={SERVICE_PRACTICE_AREAS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      practiceArea: v as CatalogServiceItem["practiceArea"],
                    })
                  }
                />
                <FieldSelect
                  label="Category Filter"
                  value={current.category}
                  options={SERVICE_CATEGORIES}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      category: v as CatalogServiceItem["category"],
                    })
                  }
                />
                <FieldSelect
                  label="Delivery Model"
                  value={current.deliveryModel}
                  options={SERVICE_DELIVERY_MODELS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      deliveryModel: v as CatalogServiceItem["deliveryModel"],
                    })
                  }
                />
                <FieldSelect
                  label="Platform Ecosystem"
                  value={current.platform}
                  options={SERVICE_PLATFORMS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      platform: v as CatalogServiceItem["platform"],
                    })
                  }
                />
                <FieldInput
                  label="Primary Badge"
                  value={current.badge}
                  onChange={(v) => updateItem(safeIdx, { ...current, badge: v })}
                />
                <FieldInput
                  label="Secondary Badge (optional)"
                  value={current.badgeSecondary ?? ""}
                  onChange={(v) =>
                    updateItem(safeIdx, { ...current, badgeSecondary: v || undefined })
                  }
                />
                <FieldInput
                  label="Card Image URL / Path"
                  value={current.image}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      image: v,
                      service: {
                        ...current.service,
                        intro: { ...current.service.intro, image: v },
                      },
                    })
                  }
                />
                <FieldInput
                  label="Delivery Label (Card Footer)"
                  value={current.deliveryLabel}
                  onChange={(v) => updateItem(safeIdx, { ...current, deliveryLabel: v })}
                />
              </div>

              <FieldTextarea
                label="Short Card Description"
                rows={2}
                value={current.shortDescription}
                onChange={(v) =>
                  updateItem(safeIdx, {
                    ...current,
                    shortDescription: v,
                    service: { ...current.service, shortDescription: v },
                  })
                }
              />

              <FieldTextarea
                label="Detail Page Hero Tagline"
                rows={2}
                value={current.service.hero.tagline}
                onChange={(v) =>
                  updateItem(safeIdx, {
                    ...current,
                    service: {
                      ...current.service,
                      hero: { ...current.service.hero, tagline: v },
                    },
                  })
                }
              />

              <StringListEditor
                label="Detail Intro Paragraphs"
                items={current.service.intro.paragraphs}
                multiline
                addLabel="Add Paragraph"
                onChange={(paragraphs) =>
                  updateItem(safeIdx, {
                    ...current,
                    service: {
                      ...current.service,
                      intro: { ...current.service.intro, paragraphs },
                    },
                  })
                }
              />

              <div className="space-y-3 rounded-lg border border-[#e3e7f0] bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Why It Matters Boxes ({current.service.whyItMatters.items.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateItem(safeIdx, {
                        ...current,
                        service: {
                          ...current.service,
                          whyItMatters: {
                            ...current.service.whyItMatters,
                            items: [
                              ...current.service.whyItMatters.items,
                              { title: "New Value Pillar", text: "Key enterprise outcome." },
                            ],
                          },
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 rounded bg-[#eef2ff] px-2 py-1 text-[11px] font-semibold text-[#4945ff]"
                  >
                    <Plus className="h-3 w-3" /> Add Box
                  </button>
                </div>
                <FieldInput
                  label="Section Lead"
                  value={current.service.whyItMatters.lead}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      service: {
                        ...current.service,
                        whyItMatters: { ...current.service.whyItMatters, lead: v },
                      },
                    })
                  }
                />
                {current.service.whyItMatters.items.map((wItem, wi) => (
                  <div key={wi} className="grid grid-cols-1 gap-2 rounded border border-[#edf0f7] p-2.5 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <FieldInput
                        label="Title"
                        value={wItem.title}
                        onChange={(v) => {
                          const next = [...current.service.whyItMatters.items];
                          next[wi] = { ...wItem, title: v };
                          updateItem(safeIdx, {
                            ...current,
                            service: {
                              ...current.service,
                              whyItMatters: { ...current.service.whyItMatters, items: next },
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <FieldInput
                        label="Description"
                        value={wItem.text}
                        onChange={(v) => {
                          const next = [...current.service.whyItMatters.items];
                          next[wi] = { ...wItem, text: v };
                          updateItem(safeIdx, {
                            ...current,
                            service: {
                              ...current.service,
                              whyItMatters: { ...current.service.whyItMatters, items: next },
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="flex items-end justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => {
                          const next = current.service.whyItMatters.items.filter((_, idx) => idx !== wi);
                          updateItem(safeIdx, {
                            ...current,
                            service: {
                              ...current.service,
                              whyItMatters: { ...current.service.whyItMatters, items: next },
                            },
                          });
                        }}
                        className="rounded p-1.5 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 rounded-lg border border-[#e3e7f0] bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Service Portfolio / Offering Cards ({current.service.portfolio.items.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const nextItems = [
                        ...current.service.portfolio.items,
                        {
                          title: "New Capability Box",
                          text: "Capability overview description.",
                          bullets: ["Key deliverable 1", "Key deliverable 2"],
                        },
                      ];
                      updateItem(safeIdx, {
                        ...current,
                        portfolioCount: nextItems.length,
                        service: {
                          ...current.service,
                          portfolio: { ...current.service.portfolio, items: nextItems },
                        },
                      });
                    }}
                    className="inline-flex items-center gap-1 rounded bg-[#eef2ff] px-2 py-1 text-[11px] font-semibold text-[#4945ff]"
                  >
                    <Plus className="h-3 w-3" /> Add Portfolio Card
                  </button>
                </div>
                <FieldInput
                  label="Portfolio Lead"
                  value={current.service.portfolio.lead}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      service: {
                        ...current.service,
                        portfolio: { ...current.service.portfolio, lead: v },
                      },
                    })
                  }
                />
                {current.service.portfolio.items.map((pItem, pi) => (
                  <div key={pi} className="space-y-2 rounded border border-[#edf0f7] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#0D1328]">
                        Offering #{pi + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const nextItems = current.service.portfolio.items.filter((_, idx) => idx !== pi);
                          updateItem(safeIdx, {
                            ...current,
                            portfolioCount: nextItems.length,
                            service: {
                              ...current.service,
                              portfolio: { ...current.service.portfolio, items: nextItems },
                            },
                          });
                        }}
                        className="rounded p-1 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <FieldInput
                      label="Title"
                      value={pItem.title}
                      onChange={(v) => {
                        const next = [...current.service.portfolio.items];
                        next[pi] = { ...pItem, title: v };
                        updateItem(safeIdx, {
                          ...current,
                          service: {
                            ...current.service,
                            portfolio: { ...current.service.portfolio, items: next },
                          },
                        });
                      }}
                    />
                    <FieldTextarea
                      label="Description"
                      rows={2}
                      value={pItem.text}
                      onChange={(v) => {
                        const next = [...current.service.portfolio.items];
                        next[pi] = { ...pItem, text: v };
                        updateItem(safeIdx, {
                          ...current,
                          service: {
                            ...current.service,
                            portfolio: { ...current.service.portfolio, items: next },
                          },
                        });
                      }}
                    />
                    <StringListEditor
                      label="Bullets"
                      items={pItem.bullets}
                      addLabel="Add Bullet"
                      onChange={(bullets) => {
                        const next = [...current.service.portfolio.items];
                        next[pi] = { ...pItem, bullets };
                        updateItem(safeIdx, {
                          ...current,
                          service: {
                            ...current.service,
                            portfolio: { ...current.service.portfolio, items: next },
                          },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 rounded-lg border border-[#e3e7f0] bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Methodology Steps ({current.service.methodology.steps.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateItem(safeIdx, {
                        ...current,
                        service: {
                          ...current.service,
                          methodology: {
                            ...current.service.methodology,
                            steps: [
                              ...current.service.methodology.steps,
                              { title: "New Step", text: "Step execution details." },
                            ],
                          },
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 rounded bg-[#eef2ff] px-2 py-1 text-[11px] font-semibold text-[#4945ff]"
                  >
                    <Plus className="h-3 w-3" /> Add Step
                  </button>
                </div>
                <FieldInput
                  label="Methodology Lead"
                  value={current.service.methodology.lead ?? ""}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      service: {
                        ...current.service,
                        methodology: { ...current.service.methodology, lead: v },
                      },
                    })
                  }
                />
                {current.service.methodology.steps.map((step, si) => (
                  <div key={si} className="grid grid-cols-1 gap-2 rounded border border-[#edf0f7] p-2.5 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <FieldInput
                        label="Step Title"
                        value={step.title}
                        onChange={(v) => {
                          const next = [...current.service.methodology.steps];
                          next[si] = { ...step, title: v };
                          updateItem(safeIdx, {
                            ...current,
                            service: {
                              ...current.service,
                              methodology: { ...current.service.methodology, steps: next },
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <FieldInput
                        label="Description"
                        value={step.text}
                        onChange={(v) => {
                          const next = [...current.service.methodology.steps];
                          next[si] = { ...step, text: v };
                          updateItem(safeIdx, {
                            ...current,
                            service: {
                              ...current.service,
                              methodology: { ...current.service.methodology, steps: next },
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="flex items-end justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => {
                          const next = current.service.methodology.steps.filter((_, idx) => idx !== si);
                          updateItem(safeIdx, {
                            ...current,
                            service: {
                              ...current.service,
                              methodology: { ...current.service.methodology, steps: next },
                            },
                          });
                        }}
                        className="rounded p-1.5 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  );
};

/* ============================================================================
   2. CASE STUDIES EDITOR
============================================================================ */
export const CaseStudiesEditor: React.FC<{
  draft: CMSData;
  onChange: (next: CMSData) => void;
}> = ({ draft, onChange }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [query, setQuery] = useState("");
  const items = draft.caseStudiesCatalog;
  const safeIdx = Math.min(selectedIdx, Math.max(0, items.length - 1));
  const current = items[safeIdx];

  const updateItem = (idx: number, nextItem: CatalogCaseStudyItem) => {
    const next = [...items];
    next[idx] = nextItem;
    onChange({ ...draft, caseStudiesCatalog: next });
  };

  const addCaseStudy = () => {
    const n = items.length + 1;
    const slug = `enterprise-case-study-${n}`;
    const created: CatalogCaseStudyItem = {
      slug,
      title: `Enterprise Modernization Program ${n}`,
      shortDescription: "How Axia Kairos re-architected mission-critical enterprise workloads.",
      image: "/assets/services/sap-implementation-advisory.webp",
      focusArea: "Cloud & Data Modernization",
      industrySector: "Retail & E-Commerce",
      liveIndustryLabel: "Retail & E-Commerce",
      publishedOn: "December 2025",
      headlineMetric: "45% Faster",
      headlineMetricLabel: "45% Faster Processing",
      stacks: ["SAP S/4HANA"],
      outcomes: ["Speed & Cycle Time"],
      caseStudy: {
        slug,
        title: `Enterprise Modernization Program ${n}`,
        industry: "Retail & E-Commerce",
        publishedOn: "December 2025",
        image: "/assets/services/sap-implementation-advisory.webp",
        summary: "How Axia Kairos re-architected mission-critical enterprise workloads.",
        pullQuote: "Unified architecture delivered measurable operational velocity within 90 days.",
        seo: {
          title: `Enterprise Modernization Program ${n} | Axia Kairos`,
          description: "Enterprise transformation case study.",
        },
        introduction: [
          "Global enterprise sought to unify fragmented data pipelines and legacy ERP modules.",
        ],
        businessChallenge: {
          lead: "Siloed legacy systems constrained real-time visibility and operational speed.",
          points: ["High batch latency", "Manual reconciliation overhead"],
        },
        solution: {
          lead: "Engineered a unified architecture powered by clean-core SAP and automated governance.",
          items: [
            { title: "Automated Ingestion", text: "Real-time event streaming across hubs." },
          ],
        },
        technologies: ["SAP S/4HANA", "SAP BTP", "Cloud Telemetry"],
        results: {
          lead: "Delivered measurable SLA improvements across all regional business units.",
          items: [{ title: "45% Faster Close", text: "Automated multi-entity reporting." }],
        },
      },
    };
    onChange({ ...draft, caseStudiesCatalog: [...items, created] });
    setSelectedIdx(items.length);
  };

  const deleteCaseStudy = (idx: number) => {
    const next = items.filter((_, i) => i !== idx);
    onChange({ ...draft, caseStudiesCatalog: next });
    setSelectedIdx(Math.max(0, Math.min(safeIdx, next.length - 1)));
  };

  const filtered = items
    .map((item, idx) => ({ item, idx }))
    .filter(
      ({ item }) =>
        !query.trim() ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.slug.toLowerCase().includes(query.toLowerCase())
    );

  return (
    <div className="space-y-6">
      <PageHeroEditor
        pageLabel="Case Studies Page"
        config={draft.pageHeroes["case-studies"]}
        onChange={(nextHero) =>
          onChange({
            ...draft,
            pageHeroes: { ...draft.pageHeroes, "case-studies": nextHero },
          })
        }
      />

      <SectionCard
        title="Case Studies Catalog — Header & Featured Card"
        subtitle="Edit the heading, search box placeholder, and featured banner."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <FieldInput
            label="Catalog Title"
            value={draft.caseStudiesPage.catalogTitle}
            onChange={(v) =>
              onChange({
                ...draft,
                caseStudiesPage: { ...draft.caseStudiesPage, catalogTitle: v },
              })
            }
          />
          <FieldInput
            label="Search Placeholder"
            value={draft.caseStudiesPage.searchPlaceholder}
            onChange={(v) =>
              onChange({
                ...draft,
                caseStudiesPage: { ...draft.caseStudiesPage, searchPlaceholder: v },
              })
            }
          />
          <FieldSelect
            label="Featured Case Study"
            value={draft.caseStudiesPage.featuredSlug}
            options={items.map((i) => i.slug)}
            onChange={(v) =>
              onChange({
                ...draft,
                caseStudiesPage: { ...draft.caseStudiesPage, featuredSlug: v },
              })
            }
          />
        </div>
        <FieldTextarea
          label="Catalog Intro"
          rows={2}
          value={draft.caseStudiesPage.catalogIntro}
          onChange={(v) =>
            onChange({
              ...draft,
              caseStudiesPage: { ...draft.caseStudiesPage, catalogIntro: v },
            })
          }
        />
      </SectionCard>

      <SectionCard
        title={`Case Study Cards & Full Stories (${items.length})`}
        subtitle="Add, edit, or delete case study cards, metrics, challenges, solutions, and outcomes."
        action={
          <button
            type="button"
            onClick={addCaseStudy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3a36db]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Case Study
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter case studies..."
              className="h-8 w-full rounded-lg border border-[#d9deea] bg-[#f8f9fc] px-3 text-xs focus:border-[#4945ff] focus:bg-white focus:outline-none"
            />
            <div className="max-h-[480px] space-y-1.5 overflow-y-auto pr-1">
              {filtered.map(({ item, idx }) => (
                <div
                  key={item.slug + idx}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                    idx === safeIdx
                      ? "border-[#4945ff] bg-[#f0f0ff] font-semibold text-[#0D1328]"
                      : "border-[#e3e7f0] bg-[#fbfcfe] text-[#455469]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className="flex-1 truncate text-left"
                  >
                    <div className="truncate">{item.title}</div>
                    <div className="text-[10px] font-normal text-[#66758A]">
                      {item.industrySector} · {item.headlineMetric}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCaseStudy(idx)}
                    className="rounded p-1 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {current && (
            <div className="lg:col-span-8 space-y-4 rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FieldInput
                  label="Title"
                  value={current.title}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      title: v,
                      caseStudy: { ...current.caseStudy, title: v },
                    })
                  }
                />
                <FieldInput
                  label="Slug"
                  value={current.slug}
                  onChange={(v) => {
                    const s = slugify(v) || v;
                    updateItem(safeIdx, {
                      ...current,
                      slug: s,
                      caseStudy: { ...current.caseStudy, slug: s },
                    });
                  }}
                />
                <FieldSelect
                  label="Focus Area"
                  value={current.focusArea}
                  options={CASE_STUDY_FOCUS_AREAS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      focusArea: v as CatalogCaseStudyItem["focusArea"],
                    })
                  }
                />
                <FieldSelect
                  label="Industry Sector"
                  value={current.industrySector}
                  options={CASE_STUDY_INDUSTRIES}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      industrySector: v as CatalogCaseStudyItem["industrySector"],
                    })
                  }
                />
                <FieldInput
                  label="Industry Badge Label"
                  value={current.liveIndustryLabel}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      liveIndustryLabel: v,
                      caseStudy: { ...current.caseStudy, industry: v },
                    })
                  }
                />
                <FieldInput
                  label="Published Date Label"
                  value={current.publishedOn}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      publishedOn: v,
                      caseStudy: { ...current.caseStudy, publishedOn: v },
                    })
                  }
                />
                <FieldInput
                  label="Headline Metric"
                  value={current.headlineMetric}
                  onChange={(v) => updateItem(safeIdx, { ...current, headlineMetric: v })}
                />
                <FieldInput
                  label="Metric Card Footer Label"
                  value={current.headlineMetricLabel}
                  onChange={(v) => updateItem(safeIdx, { ...current, headlineMetricLabel: v })}
                />
                <FieldInput
                  label="Image Path / URL"
                  value={current.image}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      image: v,
                      caseStudy: { ...current.caseStudy, image: v },
                    })
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Technology Stacks
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {CASE_STUDY_STACKS.map((st) => {
                      const active = current.stacks.includes(st);
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => {
                            const next = active
                              ? current.stacks.filter((x) => x !== st)
                              : [...current.stacks, st];
                            updateItem(safeIdx, { ...current, stacks: next });
                          }}
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                            active
                              ? "border-[#4945ff] bg-[#4945ff] text-white"
                              : "border-[#d9deea] bg-white text-[#455469]"
                          }`}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Business Outcomes
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {CASE_STUDY_OUTCOMES.map((out) => {
                      const active = current.outcomes.includes(out);
                      return (
                        <button
                          key={out}
                          type="button"
                          onClick={() => {
                            const next = active
                              ? current.outcomes.filter((x) => x !== out)
                              : [...current.outcomes, out];
                            updateItem(safeIdx, { ...current, outcomes: next });
                          }}
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                            active
                              ? "border-[#4945ff] bg-[#4945ff] text-white"
                              : "border-[#d9deea] bg-white text-[#455469]"
                          }`}
                        >
                          {out}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <FieldTextarea
                label="Card Summary"
                rows={2}
                value={current.shortDescription}
                onChange={(v) =>
                  updateItem(safeIdx, {
                    ...current,
                    shortDescription: v,
                    caseStudy: { ...current.caseStudy, summary: v },
                  })
                }
              />

              <FieldTextarea
                label="Pull Quote"
                rows={2}
                value={current.caseStudy.pullQuote}
                onChange={(v) =>
                  updateItem(safeIdx, {
                    ...current,
                    caseStudy: { ...current.caseStudy, pullQuote: v },
                  })
                }
              />

              <StringListEditor
                label="Introduction Paragraphs"
                items={current.caseStudy.introduction}
                multiline
                onChange={(introduction) =>
                  updateItem(safeIdx, {
                    ...current,
                    caseStudy: { ...current.caseStudy, introduction },
                  })
                }
              />

              <FieldInput
                label="Challenge Lead"
                value={current.caseStudy.businessChallenge.lead}
                onChange={(v) =>
                  updateItem(safeIdx, {
                    ...current,
                    caseStudy: {
                      ...current.caseStudy,
                      businessChallenge: { ...current.caseStudy.businessChallenge, lead: v },
                    },
                  })
                }
              />

              <StringListEditor
                label="Challenge Points"
                items={current.caseStudy.businessChallenge.points}
                onChange={(points) =>
                  updateItem(safeIdx, {
                    ...current,
                    caseStudy: {
                      ...current.caseStudy,
                      businessChallenge: { ...current.caseStudy.businessChallenge, points },
                    },
                  })
                }
              />

              <StringListEditor
                label="Technologies Used"
                items={current.caseStudy.technologies}
                onChange={(technologies) =>
                  updateItem(safeIdx, {
                    ...current,
                    caseStudy: { ...current.caseStudy, technologies },
                  })
                }
              />

              <div className="space-y-2 rounded-lg border border-[#e3e7f0] bg-white p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Solution Blocks ({current.caseStudy.solution.items.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateItem(safeIdx, {
                        ...current,
                        caseStudy: {
                          ...current.caseStudy,
                          solution: {
                            ...current.caseStudy.solution,
                            items: [
                              ...current.caseStudy.solution.items,
                              { title: "Solution Module", text: "Implementation highlight." },
                            ],
                          },
                        },
                      })
                    }
                    className="rounded bg-[#eef2ff] px-2 py-1 text-[11px] font-semibold text-[#4945ff]"
                  >
                    + Add Solution
                  </button>
                </div>
                {current.caseStudy.solution.items.map((sol, si) => (
                  <div key={si} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <FieldInput
                        label="Title"
                        value={sol.title}
                        onChange={(v) => {
                          const next = [...current.caseStudy.solution.items];
                          next[si] = { ...sol, title: v };
                          updateItem(safeIdx, {
                            ...current,
                            caseStudy: {
                              ...current.caseStudy,
                              solution: { ...current.caseStudy.solution, items: next },
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <FieldInput
                        label="Text"
                        value={sol.text}
                        onChange={(v) => {
                          const next = [...current.caseStudy.solution.items];
                          next[si] = { ...sol, text: v };
                          updateItem(safeIdx, {
                            ...current,
                            caseStudy: {
                              ...current.caseStudy,
                              solution: { ...current.caseStudy.solution, items: next },
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="flex items-end justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => {
                          const next = current.caseStudy.solution.items.filter((_, idx) => idx !== si);
                          updateItem(safeIdx, {
                            ...current,
                            caseStudy: {
                              ...current.caseStudy,
                              solution: { ...current.caseStudy.solution, items: next },
                            },
                          });
                        }}
                        className="rounded p-1.5 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 rounded-lg border border-[#e3e7f0] bg-white p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Result Boxes ({current.caseStudy.results.items.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateItem(safeIdx, {
                        ...current,
                        caseStudy: {
                          ...current.caseStudy,
                          results: {
                            ...current.caseStudy.results,
                            items: [
                              ...current.caseStudy.results.items,
                              { title: "New Impact Metric", text: "Quantified business value." },
                            ],
                          },
                        },
                      })
                    }
                    className="rounded bg-[#eef2ff] px-2 py-1 text-[11px] font-semibold text-[#4945ff]"
                  >
                    + Add Result
                  </button>
                </div>
                {current.caseStudy.results.items.map((res, ri) => (
                  <div key={ri} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <FieldInput
                        label="Headline"
                        value={res.title}
                        onChange={(v) => {
                          const next = [...current.caseStudy.results.items];
                          next[ri] = { ...res, title: v };
                          updateItem(safeIdx, {
                            ...current,
                            caseStudy: {
                              ...current.caseStudy,
                              results: { ...current.caseStudy.results, items: next },
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <FieldInput
                        label="Detail"
                        value={res.text}
                        onChange={(v) => {
                          const next = [...current.caseStudy.results.items];
                          next[ri] = { ...res, text: v };
                          updateItem(safeIdx, {
                            ...current,
                            caseStudy: {
                              ...current.caseStudy,
                              results: { ...current.caseStudy.results, items: next },
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="flex items-end justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => {
                          const next = current.caseStudy.results.items.filter((_, idx) => idx !== ri);
                          updateItem(safeIdx, {
                            ...current,
                            caseStudy: {
                              ...current.caseStudy,
                              results: { ...current.caseStudy.results, items: next },
                            },
                          });
                        }}
                        className="rounded p-1.5 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  );
};

/* ============================================================================
   3. CAREERS EDITOR
============================================================================ */
export const CareersEditor: React.FC<{
  draft: CMSData;
  onChange: (next: CMSData) => void;
}> = ({ draft, onChange }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const items = draft.careersCatalog;
  const safeIdx = Math.min(selectedIdx, Math.max(0, items.length - 1));
  const current = items[safeIdx];

  const updateItem = (idx: number, nextItem: CatalogJobItem) => {
    const next = [...items];
    next[idx] = nextItem;
    onChange({ ...draft, careersCatalog: next });
  };

  const addJob = () => {
    const n = items.length + 1;
    const slug = `senior-enterprise-role-${n}`;
    const created: CatalogJobItem = {
      slug,
      title: `Senior Enterprise Consultant ${n}`,
      shortDescription: "Lead SAP, cloud, and AI transformation initiatives for global clients.",
      image: "/assets/careers/careers_hero.webp",
      track: "Consulting & Solutions",
      departmentFilter: "Consulting & Solutions",
      locations: ["India", "Canada"],
      experienceFilter: "5+ Years",
      experienceBadge: "5+ YEARS",
      locationLabel: "Bangalore / Toronto",
      publishedLabel: "Open Role",
      job: {
        slug,
        title: `Senior Enterprise Consultant ${n}`,
        department: "Consulting & Solutions",
        location: "Bangalore / Toronto (Hybrid)",
        employmentType: "Full-Time",
        publishedOn: "December 2025",
        summary: "Lead SAP, cloud, and AI transformation initiatives for global clients.",
        experience: "5+ Years",
        noticePeriod: "Immediate / 30 Days",
        contactEmail: "careers@axiakairos.com",
        status: "open",
        sections: [
          {
            heading: "Role Overview",
            paragraphs: ["Lead enterprise delivery engagements across cross-border pods."],
          },
          {
            heading: "Key Responsibilities",
            bullets: [
              "Architect scalable enterprise workflows.",
              "Mentor engineering and consulting teams.",
            ],
          },
        ],
      },
    };
    onChange({ ...draft, careersCatalog: [...items, created] });
    setSelectedIdx(items.length);
  };

  const deleteJob = (idx: number) => {
    const next = items.filter((_, i) => i !== idx);
    onChange({ ...draft, careersCatalog: next });
    setSelectedIdx(Math.max(0, Math.min(safeIdx, next.length - 1)));
  };

  return (
    <div className="space-y-6">
      <PageHeroEditor
        pageLabel="Careers Page"
        config={draft.pageHeroes.careers}
        onChange={(nextHero) =>
          onChange({ ...draft, pageHeroes: { ...draft.pageHeroes, careers: nextHero } })
        }
      />

      <SectionCard
        title="Careers Catalog Header & Culture Value Boxes"
        subtitle="Edit headings, featured role, culture value boxes (add/delete), and campus engagement section."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <FieldInput
            label="Catalog Title"
            value={draft.careersPage.catalogTitle}
            onChange={(v) =>
              onChange({ ...draft, careersPage: { ...draft.careersPage, catalogTitle: v } })
            }
          />
          <FieldInput
            label="Search Placeholder"
            value={draft.careersPage.searchPlaceholder}
            onChange={(v) =>
              onChange({
                ...draft,
                careersPage: { ...draft.careersPage, searchPlaceholder: v },
              })
            }
          />
          <FieldSelect
            label="Featured Job"
            value={draft.careersPage.featuredSlug}
            options={items.map((i) => i.slug)}
            onChange={(v) =>
              onChange({ ...draft, careersPage: { ...draft.careersPage, featuredSlug: v } })
            }
          />
        </div>
        <FieldTextarea
          label="Catalog Intro"
          rows={2}
          value={draft.careersPage.catalogIntro}
          onChange={(v) =>
            onChange({ ...draft, careersPage: { ...draft.careersPage, catalogIntro: v } })
          }
        />

        <div className="rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#0D1328]">
              Values & Culture Cards ({draft.careersPage.values.length})
            </span>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...draft,
                  careersPage: {
                    ...draft.careersPage,
                    values: [
                      ...draft.careersPage.values,
                      {
                        title: "New Culture Value",
                        description: "How we collaborate across global delivery hubs.",
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded bg-[#eef2ff] px-2.5 py-1 text-[11px] font-semibold text-[#4945ff]"
            >
              <Plus className="h-3 w-3" /> Add Value Box
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FieldInput
              label="Values Eyebrow"
              value={draft.careersPage.valuesEyebrow}
              onChange={(v) =>
                onChange({ ...draft, careersPage: { ...draft.careersPage, valuesEyebrow: v } })
              }
            />
            <FieldInput
              label="Values Title"
              value={draft.careersPage.valuesTitle}
              onChange={(v) =>
                onChange({ ...draft, careersPage: { ...draft.careersPage, valuesTitle: v } })
              }
            />
            <FieldInput
              label="Values Subtitle"
              value={draft.careersPage.valuesSubtitle}
              onChange={(v) =>
                onChange({
                  ...draft,
                  careersPage: { ...draft.careersPage, valuesSubtitle: v },
                })
              }
            />
          </div>
          {draft.careersPage.values.map((val, vi) => (
            <div key={vi} className="grid grid-cols-1 gap-2 rounded border border-[#e3e7f0] bg-white p-2.5 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <FieldInput
                  label="Card Title"
                  value={val.title}
                  onChange={(v) => {
                    const next = [...draft.careersPage.values];
                    next[vi] = { ...val, title: v };
                    onChange({ ...draft, careersPage: { ...draft.careersPage, values: next } });
                  }}
                />
              </div>
              <div className="sm:col-span-7">
                <FieldInput
                  label="Description"
                  value={val.description}
                  onChange={(v) => {
                    const next = [...draft.careersPage.values];
                    next[vi] = { ...val, description: v };
                    onChange({ ...draft, careersPage: { ...draft.careersPage, values: next } });
                  }}
                />
              </div>
              <div className="flex items-end justify-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() => {
                    const next = draft.careersPage.values.filter((_, idx) => idx !== vi);
                    onChange({ ...draft, careersPage: { ...draft.careersPage, values: next } });
                  }}
                  className="rounded p-1.5 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-4 space-y-3">
          <span className="text-xs font-bold text-[#0D1328]">Campus Engagement Section</span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FieldInput
              label="Badge"
              value={draft.careersPage.campusEngagement.badge}
              onChange={(v) =>
                onChange({
                  ...draft,
                  careersPage: {
                    ...draft.careersPage,
                    campusEngagement: { ...draft.careersPage.campusEngagement, badge: v },
                  },
                })
              }
            />
            <FieldInput
              label="Title"
              value={draft.careersPage.campusEngagement.title}
              onChange={(v) =>
                onChange({
                  ...draft,
                  careersPage: {
                    ...draft.careersPage,
                    campusEngagement: { ...draft.careersPage.campusEngagement, title: v },
                  },
                })
              }
            />
            <FieldInput
              label="Image Path"
              value={draft.careersPage.campusEngagement.image}
              onChange={(v) =>
                onChange({
                  ...draft,
                  careersPage: {
                    ...draft.careersPage,
                    campusEngagement: { ...draft.careersPage.campusEngagement, image: v },
                  },
                })
              }
            />
            <FieldInput
              label="Primary Button Label"
              value={draft.careersPage.campusEngagement.primaryCtaLabel}
              onChange={(v) =>
                onChange({
                  ...draft,
                  careersPage: {
                    ...draft.careersPage,
                    campusEngagement: {
                      ...draft.careersPage.campusEngagement,
                      primaryCtaLabel: v,
                    },
                  },
                })
              }
            />
          </div>
          <StringListEditor
            label="Campus Paragraphs"
            items={draft.careersPage.campusEngagement.paragraphs}
            multiline
            onChange={(paragraphs) =>
              onChange({
                ...draft,
                careersPage: {
                  ...draft.careersPage,
                  campusEngagement: { ...draft.careersPage.campusEngagement, paragraphs },
                },
              })
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        title={`Job Role Cards (${items.length})`}
        subtitle="Add, edit, or delete open roles and their job description sections."
        action={
          <button
            type="button"
            onClick={addJob}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3a36db]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Role Card
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
            {items.map((jobItem, idx) => (
              <div
                key={jobItem.slug + idx}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                  idx === safeIdx
                    ? "border-[#4945ff] bg-[#f0f0ff] font-semibold text-[#0D1328]"
                    : "border-[#e3e7f0] bg-[#fbfcfe] text-[#455469]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className="flex-1 truncate text-left"
                >
                  <div className="truncate">{jobItem.title}</div>
                  <div className="text-[10px] font-normal text-[#66758A]">
                    {jobItem.locationLabel} · {jobItem.job.status.toUpperCase()}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => deleteJob(idx)}
                  className="rounded p-1 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {current && (
            <div className="lg:col-span-8 space-y-4 rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FieldInput
                  label="Job Title"
                  value={current.title}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      title: v,
                      job: { ...current.job, title: v },
                    })
                  }
                />
                <FieldInput
                  label="URL Slug"
                  value={current.slug}
                  onChange={(v) => {
                    const s = slugify(v) || v;
                    updateItem(safeIdx, {
                      ...current,
                      slug: s,
                      job: { ...current.job, slug: s },
                    });
                  }}
                />
                <FieldSelect
                  label="Track"
                  value={current.track}
                  options={CAREER_TRACKS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      track: v as CatalogJobItem["track"],
                    })
                  }
                />
                <FieldSelect
                  label="Department Filter"
                  value={current.departmentFilter}
                  options={CAREER_DEPARTMENT_FILTERS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      departmentFilter: v as CatalogJobItem["departmentFilter"],
                      job: { ...current.job, department: v },
                    })
                  }
                />
                <FieldSelect
                  label="Experience Filter"
                  value={current.experienceFilter}
                  options={CAREER_EXPERIENCE_FILTERS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      experienceFilter: v as CatalogJobItem["experienceFilter"],
                      job: { ...current.job, experience: v },
                    })
                  }
                />
                <FieldSelect
                  label="Status"
                  value={current.job.status}
                  options={["open", "closed"]}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      job: { ...current.job, status: v as "open" | "closed" },
                    })
                  }
                />
                <FieldInput
                  label="Experience Badge"
                  value={current.experienceBadge}
                  onChange={(v) => updateItem(safeIdx, { ...current, experienceBadge: v })}
                />
                <FieldInput
                  label="Location Label"
                  value={current.locationLabel}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      locationLabel: v,
                      job: { ...current.job, location: v },
                    })
                  }
                />
                <FieldInput
                  label="Published Badge"
                  value={current.publishedLabel}
                  onChange={(v) => updateItem(safeIdx, { ...current, publishedLabel: v })}
                />
                <FieldInput
                  label="Card Image Path"
                  value={current.image}
                  onChange={(v) => updateItem(safeIdx, { ...current, image: v })}
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                  Location Filters
                </label>
                <div className="flex gap-2">
                  {CAREER_LOCATION_FILTERS.map((loc) => {
                    const active = current.locations.includes(loc);
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          const next = active
                            ? current.locations.filter((x) => x !== loc)
                            : [...current.locations, loc];
                          updateItem(safeIdx, { ...current, locations: next });
                        }}
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${
                          active
                            ? "border-[#4945ff] bg-[#4945ff] text-white"
                            : "border-[#d9deea] bg-white text-[#455469]"
                        }`}
                      >
                        {loc}
                      </button>
                    );
                  })}
                </div>
              </div>

              <FieldTextarea
                label="Role Summary"
                rows={2}
                value={current.shortDescription}
                onChange={(v) =>
                  updateItem(safeIdx, {
                    ...current,
                    shortDescription: v,
                    job: { ...current.job, summary: v },
                  })
                }
              />

              <div className="space-y-2 rounded-lg border border-[#e3e7f0] bg-white p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Job Description Sections ({current.job.sections.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateItem(safeIdx, {
                        ...current,
                        job: {
                          ...current.job,
                          sections: [
                            ...current.job.sections,
                            { heading: "New Section", bullets: ["Responsibility or requirement"] },
                          ],
                        },
                      })
                    }
                    className="rounded bg-[#eef2ff] px-2 py-1 text-[11px] font-semibold text-[#4945ff]"
                  >
                    + Add Section
                  </button>
                </div>
                {current.job.sections.map((sec, si) => (
                  <div key={si} className="space-y-2 rounded border border-[#edf0f7] p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <FieldInput
                        label="Section Heading"
                        value={sec.heading}
                        onChange={(v) => {
                          const next = [...current.job.sections];
                          next[si] = { ...sec, heading: v };
                          updateItem(safeIdx, {
                            ...current,
                            job: { ...current.job, sections: next },
                          });
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = current.job.sections.filter((_, idx) => idx !== si);
                          updateItem(safeIdx, {
                            ...current,
                            job: { ...current.job, sections: next },
                          });
                        }}
                        className="mt-4 rounded p-1.5 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <StringListEditor
                      label="Paragraphs"
                      items={sec.paragraphs ?? []}
                      multiline
                      addLabel="Add Paragraph"
                      onChange={(paragraphs) => {
                        const next = [...current.job.sections];
                        next[si] = { ...sec, paragraphs };
                        updateItem(safeIdx, {
                          ...current,
                          job: { ...current.job, sections: next },
                        });
                      }}
                    />
                    <StringListEditor
                      label="Bullet Points"
                      items={sec.bullets ?? []}
                      addLabel="Add Bullet"
                      onChange={(bullets) => {
                        const next = [...current.job.sections];
                        next[si] = { ...sec, bullets };
                        updateItem(safeIdx, {
                          ...current,
                          job: { ...current.job, sections: next },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  );
};

/* ============================================================================
   4. BLOGS EDITOR
============================================================================ */
export const BlogsEditor: React.FC<{
  draft: CMSData;
  onChange: (next: CMSData) => void;
}> = ({ draft, onChange }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const items = draft.blogsCatalog;
  const safeIdx = Math.min(selectedIdx, Math.max(0, items.length - 1));
  const current = items[safeIdx];

  const updateItem = (idx: number, nextItem: CatalogBlogItem) => {
    const next = [...items];
    next[idx] = nextItem;
    onChange({ ...draft, blogsCatalog: next });
  };

  const addBlog = () => {
    const n = items.length + 1;
    const slug = `enterprise-insights-article-${n}`;
    const created: CatalogBlogItem = {
      slug,
      title: `Enterprise Insights Article ${n}`,
      excerpt: "Executive perspectives on AI orchestration, clean-core SAP, and resilient cloud systems.",
      image: "/assets/blogs/why-managed-it-services-are-vital-for-enterprise-agility.webp",
      topicArea: "AI, Data & Emerging Tech",
      category: "AI & Automation",
      readingTimeLabel: "4 min read",
      publishedWindow: "November 2025",
      formattedDate: "December 14, 2025",
      dateTimestamp: Date.now(),
      author: "Axia Kairos Advisory",
      keywords: ["Enterprise AI", "Digital Transformation"],
      post: {
        slug,
        title: `Enterprise Insights Article ${n}`,
        date: new Date().toISOString(),
        formattedDate: "December 14, 2025",
        excerpt:
          "Executive perspectives on AI orchestration, clean-core SAP, and resilient cloud systems.",
        coverImage:
          "/assets/blogs/why-managed-it-services-are-vital-for-enterprise-agility.webp",
        readingTimeMinutes: 4,
        seo: {
          title: `Enterprise Insights Article ${n} | Axia Kairos`,
          description: "Enterprise transformation insights from Axia Kairos.",
        },
        body: [
          { type: "h2", text: "Executive Summary" },
          {
            type: "p",
            text: "Modern enterprises are shifting from isolated automation pilots to unified intelligence engines.",
          },
        ],
      },
    };
    onChange({ ...draft, blogsCatalog: [...items, created] });
    setSelectedIdx(items.length);
  };

  const deleteBlog = (idx: number) => {
    const next = items.filter((_, i) => i !== idx);
    onChange({ ...draft, blogsCatalog: next });
    setSelectedIdx(Math.max(0, Math.min(safeIdx, next.length - 1)));
  };

  return (
    <div className="space-y-6">
      <PageHeroEditor
        pageLabel="Blogs Page"
        config={draft.pageHeroes.blogs}
        onChange={(nextHero) =>
          onChange({ ...draft, pageHeroes: { ...draft.pageHeroes, blogs: nextHero } })
        }
      />

      <SectionCard
        title="Blogs Catalog Header & Featured Article"
        subtitle="Edit the heading, intro copy, search bar placeholder, and highlighted article."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <FieldInput
            label="Catalog Title"
            value={draft.blogsPage.catalogTitle}
            onChange={(v) =>
              onChange({ ...draft, blogsPage: { ...draft.blogsPage, catalogTitle: v } })
            }
          />
          <FieldInput
            label="Search Placeholder"
            value={draft.blogsPage.searchPlaceholder}
            onChange={(v) =>
              onChange({
                ...draft,
                blogsPage: { ...draft.blogsPage, searchPlaceholder: v },
              })
            }
          />
          <FieldSelect
            label="Featured Article"
            value={draft.blogsPage.featuredSlug}
            options={items.map((i) => i.slug)}
            onChange={(v) =>
              onChange({ ...draft, blogsPage: { ...draft.blogsPage, featuredSlug: v } })
            }
          />
        </div>
        <FieldTextarea
          label="Catalog Intro"
          rows={2}
          value={draft.blogsPage.catalogIntro}
          onChange={(v) =>
            onChange({ ...draft, blogsPage: { ...draft.blogsPage, catalogIntro: v } })
          }
        />
      </SectionCard>

      <SectionCard
        title={`Blog Article Cards & Content Blocks (${items.length})`}
        subtitle="Add, edit, or delete blog cards, metadata, and article headings/paragraphs/lists/quotes."
        action={
          <button
            type="button"
            onClick={addBlog}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3a36db]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Blog Article
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-1.5 max-h-[480px] overflow-y-auto pr-1">
            {items.map((postItem, idx) => (
              <div
                key={postItem.slug + idx}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                  idx === safeIdx
                    ? "border-[#4945ff] bg-[#f0f0ff] font-semibold text-[#0D1328]"
                    : "border-[#e3e7f0] bg-[#fbfcfe] text-[#455469]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className="flex-1 truncate text-left"
                >
                  <div className="truncate">{postItem.title}</div>
                  <div className="text-[10px] font-normal text-[#66758A]">
                    {postItem.category} · {postItem.formattedDate}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => deleteBlog(idx)}
                  className="rounded p-1 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {current && (
            <div className="lg:col-span-8 space-y-4 rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FieldInput
                  label="Article Title"
                  value={current.title}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      title: v,
                      post: { ...current.post, title: v },
                    })
                  }
                />
                <FieldInput
                  label="URL Slug"
                  value={current.slug}
                  onChange={(v) => {
                    const s = slugify(v) || v;
                    updateItem(safeIdx, {
                      ...current,
                      slug: s,
                      post: { ...current.post, slug: s },
                    });
                  }}
                />
                <FieldSelect
                  label="Topic Area"
                  value={current.topicArea}
                  options={BLOG_TOPIC_AREAS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      topicArea: v as CatalogBlogItem["topicArea"],
                    })
                  }
                />
                <FieldSelect
                  label="Category"
                  value={current.category}
                  options={BLOG_CATEGORY_FILTERS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      category: v as CatalogBlogItem["category"],
                    })
                  }
                />
                <FieldSelect
                  label="Reading Time"
                  value={current.readingTimeLabel}
                  options={BLOG_READING_TIME_FILTERS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      readingTimeLabel: v as CatalogBlogItem["readingTimeLabel"],
                    })
                  }
                />
                <FieldSelect
                  label="Published Window"
                  value={current.publishedWindow}
                  options={BLOG_PUBLISHED_WINDOWS}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      publishedWindow: v as CatalogBlogItem["publishedWindow"],
                    })
                  }
                />
                <FieldInput
                  label="Author"
                  value={current.author}
                  onChange={(v) => updateItem(safeIdx, { ...current, author: v })}
                />
                <FieldInput
                  label="Formatted Date"
                  value={current.formattedDate}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      formattedDate: v,
                      post: { ...current.post, formattedDate: v },
                    })
                  }
                />
                <FieldInput
                  label="Cover Image URL / Path"
                  value={current.image}
                  onChange={(v) =>
                    updateItem(safeIdx, {
                      ...current,
                      image: v,
                      post: { ...current.post, coverImage: v },
                    })
                  }
                />
              </div>

              <FieldTextarea
                label="Excerpt"
                rows={2}
                value={current.excerpt}
                onChange={(v) =>
                  updateItem(safeIdx, {
                    ...current,
                    excerpt: v,
                    post: { ...current.post, excerpt: v },
                  })
                }
              />

              <StringListEditor
                label="Keywords"
                items={current.keywords}
                addLabel="Add Keyword"
                onChange={(keywords) => updateItem(safeIdx, { ...current, keywords })}
              />

              <div className="space-y-2 rounded-lg border border-[#e3e7f0] bg-white p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
                    Article Body Blocks ({current.post.body.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(["h2", "p", "ul", "quote"] as const).map((bType) => (
                      <button
                        key={bType}
                        type="button"
                        onClick={() => {
                          const block: Block =
                            bType === "ul"
                              ? { type: "ul", items: ["Bullet point item"] }
                              : bType === "h2"
                                ? { type: "h2", text: "New Section Heading" }
                                : bType === "quote"
                                  ? { type: "quote", text: "Key executive takeaway." }
                                  : { type: "p", text: "New article paragraph." };
                          updateItem(safeIdx, {
                            ...current,
                            post: { ...current.post, body: [...current.post.body, block] },
                          });
                        }}
                        className="rounded bg-[#eef2ff] px-2 py-1 text-[10px] font-semibold uppercase text-[#4945ff]"
                      >
                        + {bType}
                      </button>
                    ))}
                  </div>
                </div>

                {current.post.body.map((blk, bi) => (
                  <div key={bi} className="rounded border border-[#edf0f7] p-2.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#f0f0ff] px-2 py-0.5 text-[10px] font-bold uppercase text-[#4945ff]">
                        {blk.type}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = current.post.body.filter((_, idx) => idx !== bi);
                          updateItem(safeIdx, {
                            ...current,
                            post: { ...current.post, body: next },
                          });
                        }}
                        className="rounded p-1 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {blk.type === "ul" || blk.type === "ol" ? (
                      <StringListEditor
                        label="List Items"
                        items={blk.items}
                        addLabel="Add Item"
                        onChange={(listItems) => {
                          const next = [...current.post.body];
                          next[bi] = { type: blk.type, items: listItems };
                          updateItem(safeIdx, {
                            ...current,
                            post: { ...current.post, body: next },
                          });
                        }}
                      />
                    ) : blk.type === "image" ? (
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <FieldInput
                          label="Image URL"
                          value={blk.src}
                          onChange={(v) => {
                            const next = [...current.post.body];
                            next[bi] = { ...blk, src: v };
                            updateItem(safeIdx, {
                              ...current,
                              post: { ...current.post, body: next },
                            });
                          }}
                        />
                        <FieldInput
                          label="Caption"
                          value={blk.caption ?? ""}
                          onChange={(v) => {
                            const next = [...current.post.body];
                            next[bi] = { ...blk, caption: v };
                            updateItem(safeIdx, {
                              ...current,
                              post: { ...current.post, body: next },
                            });
                          }}
                        />
                      </div>
                    ) : (
                      <FieldTextarea
                        label="Text Content"
                        rows={blk.type === "h2" || blk.type === "h3" ? 1 : 2}
                        value={blk.text}
                        onChange={(v) => {
                          const next = [...current.post.body];
                          next[bi] = { type: blk.type, text: v };
                          updateItem(safeIdx, {
                            ...current,
                            post: { ...current.post, body: next },
                          });
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  );
};
