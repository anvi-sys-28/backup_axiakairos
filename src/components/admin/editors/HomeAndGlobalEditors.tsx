import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { CMSData } from "@/lib/cmsStore";
import {
  FieldInput,
  FieldSelect,
  FieldTextarea,
  SectionCard,
  StringListEditor,
} from "./EditorPrimitives";

export const HomeEditor: React.FC<{
  cmsData: CMSData;
  onUpdate: (next: CMSData) => void;
}> = ({ cmsData, onUpdate }) => {
  const [subTab, setSubTab] = useState<
    "all" | "hero" | "about" | "journey" | "intelligence" | "testimonials"
  >("all");
  const hp = cmsData.homePage;

  const updateHome = (patch: Partial<CMSData["homePage"]>) => {
    onUpdate({
      ...cmsData,
      homePage: { ...hp, ...patch },
    });
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation Filter */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", "All Sections"],
            ["hero", "Hero & Pillars"],
            ["about", "Statement & About Canvas"],
            ["journey", "Journey & Milestones"],
            ["intelligence", "Intelligence Engine"],
            ["testimonials", "Testimonials"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSubTab(key)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              subTab === key
                ? "bg-[#4945ff] text-white"
                : "border border-slate-200 bg-white text-[#4a5568] hover:bg-slate-50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. HERO SECTION */}
      {(subTab === "all" || subTab === "hero") && (
        <SectionCard
          title="1. Hero Section, Vertical Labels & 3 Pillar Cards"
          subtitle="Manage every text block on the opening hero screen and add/remove bottom pillar cards."
          action={
            <button
              type="button"
              onClick={() =>
                updateHome({
                  heroSection: {
                    ...hp.heroSection,
                    pillars: [
                      ...hp.heroSection.pillars,
                      {
                        num: `0${hp.heroSection.pillars.length + 1}`,
                        title: "New Pillar",
                        description: "Describe the strategic value.",
                        target: "split",
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Pillar Box</span>
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FieldInput
              label="Headline Line 1"
              value={hp.heroSection.headlineLine1}
              onChange={(v) =>
                updateHome({
                  heroSection: { ...hp.heroSection, headlineLine1: v },
                })
              }
            />
            <FieldInput
              label="Headline Line 2 (Muted)"
              value={hp.heroSection.headlineLine2}
              onChange={(v) =>
                updateHome({
                  heroSection: { ...hp.heroSection, headlineLine2: v },
                })
              }
            />
            <FieldInput
              label="Supporting Line 1"
              value={hp.heroSection.supportingLine1}
              onChange={(v) =>
                updateHome({
                  heroSection: { ...hp.heroSection, supportingLine1: v },
                })
              }
            />
            <FieldInput
              label="Supporting Line 2"
              value={hp.heroSection.supportingLine2}
              onChange={(v) =>
                updateHome({
                  heroSection: { ...hp.heroSection, supportingLine2: v },
                })
              }
            />
            <FieldInput
              label="Background Photo Path"
              value={hp.heroSection.backgroundImage}
              onChange={(v) =>
                updateHome({
                  heroSection: { ...hp.heroSection, backgroundImage: v },
                })
              }
            />
            <FieldInput
              label="Trusted Client Strip Heading"
              value={hp.heroSection.trustedHeading}
              onChange={(v) =>
                updateHome({
                  heroSection: { ...hp.heroSection, trustedHeading: v },
                })
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <StringListEditor
              label="Top Eyebrow Keywords"
              items={hp.heroSection.eyebrowItems}
              onChange={(next) =>
                updateHome({
                  heroSection: { ...hp.heroSection, eyebrowItems: next },
                })
              }
              addLabel="Add Keyword"
            />
            <StringListEditor
              label="Right Vertical Architectural Words"
              items={hp.heroSection.verticalLabels}
              onChange={(next) =>
                updateHome({
                  heroSection: { ...hp.heroSection, verticalLabels: next },
                })
              }
              addLabel="Add Word"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {hp.heroSection.pillars.map((pil, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#4945ff]">
                    PILLAR BOX {pil.num}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateHome({
                        heroSection: {
                          ...hp.heroSection,
                          pillars: hp.heroSection.pillars.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <FieldInput
                  label="Number"
                  value={pil.num}
                  onChange={(v) => {
                    const next = [...hp.heroSection.pillars];
                    next[idx] = { ...pil, num: v };
                    updateHome({
                      heroSection: { ...hp.heroSection, pillars: next },
                    });
                  }}
                />
                <FieldInput
                  label="Title"
                  value={pil.title}
                  onChange={(v) => {
                    const next = [...hp.heroSection.pillars];
                    next[idx] = { ...pil, title: v };
                    updateHome({
                      heroSection: { ...hp.heroSection, pillars: next },
                    });
                  }}
                />
                <FieldInput
                  label="Description"
                  value={pil.description}
                  onChange={(v) => {
                    const next = [...hp.heroSection.pillars];
                    next[idx] = { ...pil, description: v };
                    updateHome({
                      heroSection: { ...hp.heroSection, pillars: next },
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* 2. STATEMENT & ABOUT CANVAS SECTION */}
      {(subTab === "all" || subTab === "about") && (
        <SectionCard
          title="2. Section 2 — Reveal Statement & About Us Canvas"
          subtitle="Edit animated character statement, two About company paragraphs, stat boxes, and Pendulum hero box."
          action={
            <button
              type="button"
              onClick={() =>
                updateHome({
                  aboutUsCanvas: {
                    ...hp.aboutUsCanvas,
                    stats: [
                      ...hp.aboutUsCanvas.stats,
                      { value: "New Stat", description: "Delivery metric note" },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Stat Box</span>
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FieldInput
              label="Reveal Line 1"
              value={hp.statementSection.line1}
              onChange={(v) =>
                updateHome({
                  statementSection: { ...hp.statementSection, line1: v },
                })
              }
            />
            <FieldInput
              label="Reveal Line 2"
              value={hp.statementSection.line2}
              onChange={(v) =>
                updateHome({
                  statementSection: { ...hp.statementSection, line2: v },
                })
              }
            />
            <FieldInput
              label="Reveal Line 3"
              value={hp.statementSection.line3}
              onChange={(v) =>
                updateHome({
                  statementSection: { ...hp.statementSection, line3: v },
                })
              }
            />
            <FieldInput
              label="Reveal Line 4"
              value={hp.statementSection.line4}
              onChange={(v) =>
                updateHome({
                  statementSection: { ...hp.statementSection, line4: v },
                })
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FieldInput
              label="Canvas Eyebrow"
              value={hp.aboutUsCanvas.eyebrow}
              onChange={(v) =>
                updateHome({
                  aboutUsCanvas: { ...hp.aboutUsCanvas, eyebrow: v },
                })
              }
            />
            <FieldInput
              label="Canvas Section Title"
              value={hp.aboutUsCanvas.title}
              onChange={(v) =>
                updateHome({
                  aboutUsCanvas: { ...hp.aboutUsCanvas, title: v },
                })
              }
            />
            <FieldInput
              label="Canvas Subtitle"
              value={hp.aboutUsCanvas.subtitle}
              onChange={(v) =>
                updateHome({
                  aboutUsCanvas: { ...hp.aboutUsCanvas, subtitle: v },
                })
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FieldInput
              label="Left Heading"
              value={hp.aboutUsCanvas.leftHeading}
              onChange={(v) =>
                updateHome({
                  aboutUsCanvas: { ...hp.aboutUsCanvas, leftHeading: v },
                })
              }
            />
            <FieldInput
              label="Left Heading Highlight"
              value={hp.aboutUsCanvas.leftHighlight}
              onChange={(v) =>
                updateHome({
                  aboutUsCanvas: { ...hp.aboutUsCanvas, leftHighlight: v },
                })
              }
            />
            <FieldTextarea
              label="Company Paragraph 1"
              rows={3}
              value={hp.aboutUsCanvas.paragraph1}
              onChange={(v) =>
                updateHome({
                  aboutUsCanvas: { ...hp.aboutUsCanvas, paragraph1: v },
                })
              }
            />
            <FieldTextarea
              label="Company Paragraph 2"
              rows={3}
              value={hp.aboutUsCanvas.paragraph2}
              onChange={(v) =>
                updateHome({
                  aboutUsCanvas: { ...hp.aboutUsCanvas, paragraph2: v },
                })
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {hp.aboutUsCanvas.stats.map((st, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#66758A]">
                    STAT BOX #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateHome({
                        aboutUsCanvas: {
                          ...hp.aboutUsCanvas,
                          stats: hp.aboutUsCanvas.stats.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <FieldInput
                  label="Metric Value"
                  value={st.value}
                  onChange={(v) => {
                    const next = [...hp.aboutUsCanvas.stats];
                    next[idx] = { ...st, value: v };
                    updateHome({
                      aboutUsCanvas: { ...hp.aboutUsCanvas, stats: next },
                    });
                  }}
                />
                <FieldInput
                  label="Caption"
                  value={st.description}
                  onChange={(v) => {
                    const next = [...hp.aboutUsCanvas.stats];
                    next[idx] = { ...st, description: v };
                    updateHome({
                      aboutUsCanvas: { ...hp.aboutUsCanvas, stats: next },
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* 3. JOURNEY & MILESTONES STACK */}
      {(subTab === "all" || subTab === "journey") && (
        <SectionCard
          title="3. Our Journey & Milestones Stack Cards"
          subtitle="Add, edit, or delete timeline milestone cards rendered across the home sticky stack."
          action={
            <button
              type="button"
              onClick={() =>
                updateHome({
                  journeySection: {
                    ...hp.journeySection,
                    milestones: [
                      ...hp.journeySection.milestones,
                      {
                        id: `milestone-${Date.now()}`,
                        date: "2026",
                        title: "New Milestone",
                        description: "Describe this achievement or roadmap step.",
                        status: "done",
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Milestone Box</span>
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FieldInput
              label="Eyebrow"
              value={hp.journeySection.eyebrow}
              onChange={(v) =>
                updateHome({
                  journeySection: { ...hp.journeySection, eyebrow: v },
                })
              }
            />
            <FieldInput
              label="Section Heading"
              value={hp.journeySection.heading}
              onChange={(v) =>
                updateHome({
                  journeySection: { ...hp.journeySection, heading: v },
                })
              }
            />
            <FieldInput
              label="Subtitle"
              value={hp.journeySection.subtitle}
              onChange={(v) =>
                updateHome({
                  journeySection: { ...hp.journeySection, subtitle: v },
                })
              }
            />
          </div>

          <div className="space-y-3">
            {hp.journeySection.milestones.map((ms, idx) => (
              <div
                key={ms.id}
                className="space-y-2.5 rounded-lg border border-slate-200 bg-[#f8f9fc] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#4945ff]">
                    MILESTONE #{idx + 1} · {ms.date}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateHome({
                        journeySection: {
                          ...hp.journeySection,
                          milestones: hp.journeySection.milestones.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <FieldInput
                    label="Date Label"
                    value={ms.date}
                    onChange={(v) => {
                      const next = [...hp.journeySection.milestones];
                      next[idx] = { ...ms, date: v };
                      updateHome({
                        journeySection: {
                          ...hp.journeySection,
                          milestones: next,
                        },
                      });
                    }}
                  />
                  <FieldInput
                    label="Title"
                    value={ms.title}
                    onChange={(v) => {
                      const next = [...hp.journeySection.milestones];
                      next[idx] = { ...ms, title: v };
                      updateHome({
                        journeySection: {
                          ...hp.journeySection,
                          milestones: next,
                        },
                      });
                    }}
                  />
                  <FieldSelect
                    label="Status"
                    value={ms.status}
                    options={["done", "upcoming"]}
                    onChange={(v) => {
                      const next = [...hp.journeySection.milestones];
                      next[idx] = {
                        ...ms,
                        status: v as "done" | "upcoming",
                      };
                      updateHome({
                        journeySection: {
                          ...hp.journeySection,
                          milestones: next,
                        },
                      });
                    }}
                  />
                </div>
                <FieldTextarea
                  label="Description"
                  rows={2}
                  value={ms.description}
                  onChange={(v) => {
                    const next = [...hp.journeySection.milestones];
                    next[idx] = { ...ms, description: v };
                    updateHome({
                      journeySection: { ...hp.journeySection, milestones: next },
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* 4. INTELLIGENCE ENGINE */}
      {(subTab === "all" || subTab === "intelligence") && (
        <SectionCard
          title="4. Our Intelligence Engine & Crowd Signal Cards"
          subtitle="Edit left-panel headings, orb state labels, interface headers, and add/remove autonomous signal events."
          action={
            <button
              type="button"
              onClick={() =>
                updateHome({
                  intelligenceEngine: {
                    ...hp.intelligenceEngine,
                    signals: [
                      ...hp.intelligenceEngine.signals,
                      {
                        tag: "AI Agent",
                        tc: "route",
                        signal: "New real-time enterprise signal detected",
                        lab: "AI · Action",
                        line: "Executing automated workflow —",
                        rtag: "Verified",
                        rc: "route",
                        reply: "Delivered measurable outcome in under 2s",
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Signal Event</span>
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FieldInput
              label="Section Heading"
              value={hp.intelligenceEngine.heading}
              onChange={(v) =>
                updateHome({
                  intelligenceEngine: { ...hp.intelligenceEngine, heading: v },
                })
              }
            />
            <FieldInput
              label="River Chart Title"
              value={hp.intelligenceEngine.riverTitle}
              onChange={(v) =>
                updateHome({
                  intelligenceEngine: {
                    ...hp.intelligenceEngine,
                    riverTitle: v,
                  },
                })
              }
            />
          </div>

          <FieldTextarea
            label="Section Description"
            rows={2}
            value={hp.intelligenceEngine.description}
            onChange={(v) =>
              updateHome({
                intelligenceEngine: {
                  ...hp.intelligenceEngine,
                  description: v,
                },
              })
            }
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FieldInput
              label="Interface 01 Label"
              value={hp.intelligenceEngine.interface01Label}
              onChange={(v) =>
                updateHome({
                  intelligenceEngine: {
                    ...hp.intelligenceEngine,
                    interface01Label: v,
                  },
                })
              }
            />
            <FieldInput
              label="Interface 02 Label"
              value={hp.intelligenceEngine.interface02Label}
              onChange={(v) =>
                updateHome({
                  intelligenceEngine: {
                    ...hp.intelligenceEngine,
                    interface02Label: v,
                  },
                })
              }
            />
            <FieldInput
              label="Interface 03 Label"
              value={hp.intelligenceEngine.interface03Label}
              onChange={(v) =>
                updateHome({
                  intelligenceEngine: {
                    ...hp.intelligenceEngine,
                    interface03Label: v,
                  },
                })
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {hp.intelligenceEngine.signals.map((sig, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#4945ff]">
                    SIGNAL CARD #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateHome({
                        intelligenceEngine: {
                          ...hp.intelligenceEngine,
                          signals: hp.intelligenceEngine.signals.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <FieldInput
                    label="Trigger Tag"
                    value={sig.tag}
                    onChange={(v) => {
                      const next = [...hp.intelligenceEngine.signals];
                      next[idx] = { ...sig, tag: v };
                      updateHome({
                        intelligenceEngine: {
                          ...hp.intelligenceEngine,
                          signals: next,
                        },
                      });
                    }}
                  />
                  <FieldInput
                    label="Result Tag"
                    value={sig.rtag}
                    onChange={(v) => {
                      const next = [...hp.intelligenceEngine.signals];
                      next[idx] = { ...sig, rtag: v };
                      updateHome({
                        intelligenceEngine: {
                          ...hp.intelligenceEngine,
                          signals: next,
                        },
                      });
                    }}
                  />
                </div>
                <FieldInput
                  label="Signal Text"
                  value={sig.signal}
                  onChange={(v) => {
                    const next = [...hp.intelligenceEngine.signals];
                    next[idx] = { ...sig, signal: v };
                    updateHome({
                      intelligenceEngine: {
                        ...hp.intelligenceEngine,
                        signals: next,
                      },
                    });
                  }}
                />
                <FieldInput
                  label="Typed Action Line"
                  value={sig.line}
                  onChange={(v) => {
                    const next = [...hp.intelligenceEngine.signals];
                    next[idx] = { ...sig, line: v };
                    updateHome({
                      intelligenceEngine: {
                        ...hp.intelligenceEngine,
                        signals: next,
                      },
                    });
                  }}
                />
                <FieldInput
                  label="Verified Outcome Reply"
                  value={sig.reply}
                  onChange={(v) => {
                    const next = [...hp.intelligenceEngine.signals];
                    next[idx] = { ...sig, reply: v };
                    updateHome({
                      intelligenceEngine: {
                        ...hp.intelligenceEngine,
                        signals: next,
                      },
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* 5. TESTIMONIALS */}
      {(subTab === "all" || subTab === "testimonials") && (
        <SectionCard
          title="5. Client Testimonials Cards"
          subtitle="Add, edit, or delete client quote cards."
          action={
            <button
              type="button"
              onClick={() =>
                updateHome({
                  testimonialsSection: {
                    ...hp.testimonialsSection,
                    items: [
                      ...hp.testimonialsSection.items,
                      {
                        id: Date.now(),
                        quote: "Enter new executive client endorsement.",
                        name: "Client Executive",
                        role: "Chief Information Officer",
                        initials: "CE",
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Testimonial Card</span>
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div className="sm:col-span-3">
              <FieldInput
                label="Section Heading"
                value={hp.testimonialsSection.heading}
                onChange={(v) =>
                  updateHome({
                    testimonialsSection: {
                      ...hp.testimonialsSection,
                      heading: v,
                    },
                  })
                }
              />
            </div>
            <FieldInput
              label="Accent Symbol"
              value={hp.testimonialsSection.emoji}
              onChange={(v) =>
                updateHome({
                  testimonialsSection: {
                    ...hp.testimonialsSection,
                    emoji: v,
                  },
                })
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {hp.testimonialsSection.items.map((item, idx) => (
              <div
                key={item.id}
                className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#4945ff]">
                    CARD #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateHome({
                        testimonialsSection: {
                          ...hp.testimonialsSection,
                          items: hp.testimonialsSection.items.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <FieldInput
                  label="Client Name"
                  value={item.name}
                  onChange={(v) => {
                    const next = [...hp.testimonialsSection.items];
                    next[idx] = { ...item, name: v };
                    updateHome({
                      testimonialsSection: {
                        ...hp.testimonialsSection,
                        items: next,
                      },
                    });
                  }}
                />
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <FieldInput
                      label="Title / Role"
                      value={item.role}
                      onChange={(v) => {
                        const next = [...hp.testimonialsSection.items];
                        next[idx] = { ...item, role: v };
                        updateHome({
                          testimonialsSection: {
                            ...hp.testimonialsSection,
                            items: next,
                          },
                        });
                      }}
                    />
                  </div>
                  <FieldInput
                    label="Initials"
                    value={item.initials}
                    onChange={(v) => {
                      const next = [...hp.testimonialsSection.items];
                      next[idx] = { ...item, initials: v };
                      updateHome({
                        testimonialsSection: {
                          ...hp.testimonialsSection,
                          items: next,
                        },
                      });
                    }}
                  />
                </div>
                <FieldTextarea
                  label="Testimonial Quote"
                  rows={3}
                  value={item.quote}
                  onChange={(v) => {
                    const next = [...hp.testimonialsSection.items];
                    next[idx] = { ...item, quote: v };
                    updateHome({
                      testimonialsSection: {
                        ...hp.testimonialsSection,
                        items: next,
                      },
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </SectionCard>
      )}
    </div>
  );
};

export const GlobalChromeEditor: React.FC<{
  cmsData: CMSData;
  onUpdate: (next: CMSData) => void;
}> = ({ cmsData, onUpdate }) => {
  const { navbar, footer, getInTouchSection } = cmsData;

  return (
    <div className="space-y-6">
      {/* 1. NAVBAR */}
      <SectionCard
        title="Navigation Bar (Top Chrome)"
        subtitle="Edit logo wordmark lines, trademark, CTA button, and add/edit/remove navigation links."
        action={
          <button
            type="button"
            onClick={() =>
              onUpdate({
                ...cmsData,
                navbar: {
                  ...navbar,
                  navLinks: [
                    ...navbar.navLinks,
                    { label: "New Page", path: "/", darkAtTop: false },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Nav Link</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
          <FieldInput
            label="Brand Line 1"
            value={navbar.brandLine1}
            onChange={(v) =>
              onUpdate({ ...cmsData, navbar: { ...navbar, brandLine1: v } })
            }
          />
          <FieldInput
            label="Brand Line 2"
            value={navbar.brandLine2}
            onChange={(v) =>
              onUpdate({ ...cmsData, navbar: { ...navbar, brandLine2: v } })
            }
          />
          <FieldInput
            label="Trademark Symbol"
            value={navbar.trademark}
            onChange={(v) =>
              onUpdate({ ...cmsData, navbar: { ...navbar, trademark: v } })
            }
          />
          <FieldInput
            label="CTA Label"
            value={navbar.ctaLabel}
            onChange={(v) =>
              onUpdate({ ...cmsData, navbar: { ...navbar, ctaLabel: v } })
            }
          />
          <FieldInput
            label="CTA Route"
            value={navbar.ctaRoute}
            onChange={(v) =>
              onUpdate({ ...cmsData, navbar: { ...navbar, ctaRoute: v } })
            }
          />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {navbar.navLinks.map((lnk, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#66758A]">
                  LINK #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdate({
                      ...cmsData,
                      navbar: {
                        ...navbar,
                        navLinks: navbar.navLinks.filter((_, i) => i !== idx),
                      },
                    })
                  }
                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <FieldInput
                label="Label"
                value={lnk.label}
                onChange={(v) => {
                  const next = [...navbar.navLinks];
                  next[idx] = { ...lnk, label: v };
                  onUpdate({
                    ...cmsData,
                    navbar: { ...navbar, navLinks: next },
                  });
                }}
              />
              <FieldInput
                label="Route Path"
                value={lnk.path}
                onChange={(v) => {
                  const next = [...navbar.navLinks];
                  next[idx] = { ...lnk, path: v };
                  onUpdate({
                    ...cmsData,
                    navbar: { ...navbar, navLinks: next },
                  });
                }}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* 2. GET IN TOUCH SECTION */}
      <SectionCard
        title="Get In Touch Section (Shared Across Pages)"
        subtitle="Edit heading, description, reflected wordmark, checklist points, and submit CTA."
        action={
          <button
            type="button"
            onClick={() =>
              onUpdate({
                ...cmsData,
                getInTouchSection: {
                  ...getInTouchSection,
                  bullets: [
                    ...getInTouchSection.bullets,
                    { text: "New enterprise benefit ", highlight: "highlight" },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Checklist Item</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <FieldInput
            label="Main Heading"
            value={getInTouchSection.heading}
            onChange={(v) =>
              onUpdate({
                ...cmsData,
                getInTouchSection: { ...getInTouchSection, heading: v },
              })
            }
          />
          <FieldInput
            label="Sub Heading"
            value={getInTouchSection.subHeading}
            onChange={(v) =>
              onUpdate({
                ...cmsData,
                getInTouchSection: { ...getInTouchSection, subHeading: v },
              })
            }
          />
          <FieldInput
            label="Reflected Card Wordmark"
            value={getInTouchSection.wordmark}
            onChange={(v) =>
              onUpdate({
                ...cmsData,
                getInTouchSection: { ...getInTouchSection, wordmark: v },
              })
            }
          />
        </div>

        <FieldTextarea
          label="Lead Intro Paragraph"
          rows={2}
          value={getInTouchSection.leadText}
          onChange={(v) =>
            onUpdate({
              ...cmsData,
              getInTouchSection: { ...getInTouchSection, leadText: v },
            })
          }
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {getInTouchSection.bullets.map((b, idx) => (
            <div
              key={idx}
              className="flex items-end gap-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3"
            >
              <div className="flex-1 space-y-2">
                <FieldInput
                  label={`Bullet #${idx + 1} Text`}
                  value={b.text}
                  onChange={(v) => {
                    const next = [...getInTouchSection.bullets];
                    next[idx] = { ...b, text: v };
                    onUpdate({
                      ...cmsData,
                      getInTouchSection: {
                        ...getInTouchSection,
                        bullets: next,
                      },
                    });
                  }}
                />
                <FieldInput
                  label="Bold Suffix Highlight (optional)"
                  value={b.highlight}
                  onChange={(v) => {
                    const next = [...getInTouchSection.bullets];
                    next[idx] = { ...b, highlight: v };
                    onUpdate({
                      ...cmsData,
                      getInTouchSection: {
                        ...getInTouchSection,
                        bullets: next,
                      },
                    });
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdate({
                    ...cmsData,
                    getInTouchSection: {
                      ...getInTouchSection,
                      bullets: getInTouchSection.bullets.filter(
                        (_, i) => i !== idx
                      ),
                    },
                  })
                }
                className="mb-1 rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <FieldInput
              label="Privacy Policy Note"
              value={getInTouchSection.privacyNote}
              onChange={(v) =>
                onUpdate({
                  ...cmsData,
                  getInTouchSection: { ...getInTouchSection, privacyNote: v },
                })
              }
            />
          </div>
          <FieldInput
            label="Submit Button Label"
            value={getInTouchSection.submitButtonLabel}
            onChange={(v) =>
              onUpdate({
                ...cmsData,
                getInTouchSection: {
                  ...getInTouchSection,
                  submitButtonLabel: v,
                },
              })
            }
          />
        </div>
      </SectionCard>

      {/* 3. FOOTER */}
      <SectionCard
        title="Footer Wordmark, Columns & Office Clocks"
        subtitle="Edit brand blurb, giant wordmark, office cities, status line, and link columns."
        action={
          <button
            type="button"
            onClick={() =>
              onUpdate({
                ...cmsData,
                footer: {
                  ...footer,
                  offices: [
                    ...footer.offices,
                    { city: "Dubai, UAE", timeZone: "Asia/Dubai" },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Office Clock</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <FieldInput
            label="Large Wordmark"
            value={footer.wordmark}
            onChange={(v) =>
              onUpdate({ ...cmsData, footer: { ...footer, wordmark: v } })
            }
          />
          <FieldInput
            label="Brand Name"
            value={footer.brandName}
            onChange={(v) =>
              onUpdate({ ...cmsData, footer: { ...footer, brandName: v } })
            }
          />
          <FieldInput
            label="Status Line"
            value={footer.statusLabel}
            onChange={(v) =>
              onUpdate({ ...cmsData, footer: { ...footer, statusLabel: v } })
            }
          />
        </div>

        <FieldTextarea
          label="Footer Brand Blurb"
          rows={2}
          value={footer.blurb}
          onChange={(v) =>
            onUpdate({ ...cmsData, footer: { ...footer, blurb: v } })
          }
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {footer.offices.map((off, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#66758A]">
                  CLOCK #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdate({
                      ...cmsData,
                      footer: {
                        ...footer,
                        offices: footer.offices.filter((_, i) => i !== idx),
                      },
                    })
                  }
                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <FieldInput
                label="City Label"
                value={off.city}
                onChange={(v) => {
                  const next = [...footer.offices];
                  next[idx] = { ...off, city: v };
                  onUpdate({
                    ...cmsData,
                    footer: { ...footer, offices: next },
                  });
                }}
              />
              <FieldInput
                label="IANA Timezone"
                value={off.timeZone}
                onChange={(v) => {
                  const next = [...footer.offices];
                  next[idx] = { ...off, timeZone: v };
                  onUpdate({
                    ...cmsData,
                    footer: { ...footer, offices: next },
                  });
                }}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {footer.columns.map((col, cIdx) => (
            <div
              key={cIdx}
              className="space-y-2.5 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3.5"
            >
              <FieldInput
                label={`Column #${cIdx + 1} Heading`}
                value={col.title}
                onChange={(v) => {
                  const next = [...footer.columns];
                  next[cIdx] = { ...col, title: v };
                  onUpdate({ ...cmsData, footer: { ...footer, columns: next } });
                }}
              />
              {col.links.map((lnk, lIdx) => (
                <div key={lIdx} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={lnk.label}
                    onChange={(e) => {
                      const nextCols = [...footer.columns];
                      const nextLinks = [...col.links];
                      nextLinks[lIdx] = { ...lnk, label: e.target.value };
                      nextCols[cIdx] = { ...col, links: nextLinks };
                      onUpdate({
                        ...cmsData,
                        footer: { ...footer, columns: nextCols },
                      });
                    }}
                    className="h-7 flex-1 rounded border border-slate-300 bg-white px-2 text-[11px]"
                  />
                  <input
                    type="text"
                    value={lnk.href}
                    onChange={(e) => {
                      const nextCols = [...footer.columns];
                      const nextLinks = [...col.links];
                      nextLinks[lIdx] = { ...lnk, href: e.target.value };
                      nextCols[cIdx] = { ...col, links: nextLinks };
                      onUpdate({
                        ...cmsData,
                        footer: { ...footer, columns: nextCols },
                      });
                    }}
                    className="h-7 w-24 rounded border border-slate-300 bg-white px-2 font-mono text-[10px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const nextCols = [...footer.columns];
                      nextCols[cIdx] = {
                        ...col,
                        links: col.links.filter((_, i) => i !== lIdx),
                      };
                      onUpdate({
                        ...cmsData,
                        footer: { ...footer, columns: nextCols },
                      });
                    }}
                    className="p-1 text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  const nextCols = [...footer.columns];
                  nextCols[cIdx] = {
                    ...col,
                    links: [...col.links, { label: "New Link", href: "/" }],
                  };
                  onUpdate({
                    ...cmsData,
                    footer: { ...footer, columns: nextCols },
                  });
                }}
                className="text-[11px] font-semibold text-[#4945ff] hover:underline"
              >
                + Add Link
              </button>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
};
