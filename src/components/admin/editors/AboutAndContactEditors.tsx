import React from "react";
import { Plus, Trash2 } from "lucide-react";
import type { CMSData } from "@/lib/cmsStore";
import { FieldInput, FieldTextarea, SectionCard } from "./EditorPrimitives";
import { PageHeroEditor } from "./PageHeroEditor";

export const AboutEditor: React.FC<{
  cmsData: CMSData;
  onUpdate: (next: CMSData) => void;
}> = ({ cmsData, onUpdate }) => {
  const ab = cmsData.aboutPage;

  const updateAbout = (patch: Partial<CMSData["aboutPage"]>) => {
    onUpdate({
      ...cmsData,
      aboutPage: { ...ab, ...patch },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeroEditor
        pageLabel="About Page"
        config={cmsData.pageHeroes.about}
        onChange={(nextHero) =>
          onUpdate({
            ...cmsData,
            pageHeroes: { ...cmsData.pageHeroes, about: nextHero },
          })
        }
      />

      {/* Section 2: Editorial Overview & 3 #081524 Metric Cards */}
      <SectionCard
        title="About Page — Overview Copy & Metric Cards"
        subtitle="Edit the sequential underline statement, inline photo, CTA link, and add/remove dark blue count-up boxes."
        action={
          <button
            type="button"
            onClick={() =>
              updateAbout({
                metrics: [
                  ...ab.metrics,
                  {
                    id: `metric-${Date.now()}`,
                    target: 25,
                    suffix: "+",
                    label: "New Enterprise Metric",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Metric Box</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <FieldInput
            label="Section Pill Label"
            value={ab.pillLabel}
            onChange={(v) => updateAbout({ pillLabel: v })}
          />
          <FieldInput
            label="CTA Button Label"
            value={ab.ctaLabel}
            onChange={(v) => updateAbout({ ctaLabel: v })}
          />
          <FieldInput
            label="CTA Route"
            value={ab.ctaRoute}
            onChange={(v) => updateAbout({ ctaRoute: v })}
          />
        </div>

        <FieldTextarea
          label="Editorial Animated Headline"
          rows={2}
          value={ab.headlineText}
          onChange={(v) => updateAbout({ headlineText: v })}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FieldTextarea
            label="Right Blurb Paragraph"
            rows={2}
            value={ab.rightBlurb}
            onChange={(v) => updateAbout({ rightBlurb: v })}
          />
          <FieldInput
            label="Inline Headline Photo Path"
            value={ab.inlineImage}
            onChange={(v) => updateAbout({ inlineImage: v })}
          />
        </div>

        {/* Metric Boxes */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {ab.metrics.map((m, idx) => (
            <div
              key={m.id}
              className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#4945ff]">
                  METRIC CARD #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateAbout({
                      metrics: ab.metrics.filter((_, i) => i !== idx),
                    })
                  }
                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FieldInput
                  label="Count Number"
                  type="number"
                  value={String(m.target)}
                  onChange={(v) => {
                    const next = [...ab.metrics];
                    next[idx] = { ...m, target: Number(v) || 0 };
                    updateAbout({ metrics: next });
                  }}
                />
                <FieldInput
                  label="Suffix"
                  value={m.suffix}
                  onChange={(v) => {
                    const next = [...ab.metrics];
                    next[idx] = { ...m, suffix: v };
                    updateAbout({ metrics: next });
                  }}
                />
              </div>
              <FieldInput
                label="Metric Label"
                value={m.label}
                onChange={(v) => {
                  const next = [...ab.metrics];
                  next[idx] = { ...m, label: v };
                  updateAbout({ metrics: next });
                }}
              />
              <FieldInput
                label="Corner Pill Badge (optional)"
                value={m.badge || ""}
                onChange={(v) => {
                  const next = [...ab.metrics];
                  next[idx] = { ...m, badge: v || undefined };
                  updateAbout({ metrics: next });
                }}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Section 3: Cinematic Client Cloud & Core Services Showcase */}
      <SectionCard
        title="About Page — Client Cloud & Core Capabilities"
        subtitle="Manage enterprise brand chips, auto-looping Core Services cards, and diagonal ticker text."
        action={
          <button
            type="button"
            onClick={() =>
              updateAbout({
                capabilities: [
                  ...ab.capabilities,
                  {
                    num: `0${ab.capabilities.length + 1}`,
                    title: "New Capability",
                    image: "/1.webp",
                    summary: "Concise executive summary.",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Capability Box</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FieldInput
            label="Logo Cloud Eyebrow"
            value={ab.clientCloudEyebrow}
            onChange={(v) => updateAbout({ clientCloudEyebrow: v })}
          />
          <FieldInput
            label="Logo Cloud Description"
            value={ab.clientCloudDescription}
            onChange={(v) => updateAbout({ clientCloudDescription: v })}
          />
          <FieldInput
            label="Capabilities Top Pill"
            value={ab.capabilitiesBadge}
            onChange={(v) => updateAbout({ capabilitiesBadge: v })}
          />
          <FieldInput
            label="Year Tag"
            value={ab.capabilitiesYear}
            onChange={(v) => updateAbout({ capabilitiesYear: v })}
          />
        </div>

        {/* Client Badges Add / Delete */}
        <div className="rounded-lg border border-slate-200 bg-[#f8f9fc] p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
              Enterprise Client Names ({ab.clients.length})
            </span>
            <button
              type="button"
              onClick={() =>
                updateAbout({
                  clients: [
                    ...ab.clients,
                    {
                      name: "New Client",
                      className: "text-lg font-bold tracking-tight",
                    },
                  ],
                })
              }
              className="text-xs font-semibold text-[#4945ff] hover:underline"
            >
              + Add Client Logo
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {ab.clients.map((cl, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1"
              >
                <input
                  type="text"
                  value={cl.name}
                  onChange={(e) => {
                    const next = [...ab.clients];
                    next[idx] = { ...cl, name: e.target.value };
                    updateAbout({ clients: next });
                  }}
                  className="w-24 bg-transparent text-xs font-semibold text-[#0D1328] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateAbout({
                      clients: ab.clients.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities List */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {ab.capabilities.map((cap, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#4945ff]">
                  CAPABILITY #{cap.num}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateAbout({
                      capabilities: ab.capabilities.filter((_, i) => i !== idx),
                    })
                  }
                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <FieldInput
                  label="Num"
                  value={cap.num}
                  onChange={(v) => {
                    const next = [...ab.capabilities];
                    next[idx] = { ...cap, num: v };
                    updateAbout({ capabilities: next });
                  }}
                />
                <div className="col-span-2">
                  <FieldInput
                    label="Title"
                    value={cap.title}
                    onChange={(v) => {
                      const next = [...ab.capabilities];
                      next[idx] = { ...cap, title: v };
                      updateAbout({ capabilities: next });
                    }}
                  />
                </div>
              </div>
              <FieldInput
                label="Preview Image Path"
                value={cap.image}
                onChange={(v) => {
                  const next = [...ab.capabilities];
                  next[idx] = { ...cap, image: v };
                  updateAbout({ capabilities: next });
                }}
              />
              <FieldTextarea
                label="Summary"
                rows={2}
                value={cap.summary}
                onChange={(v) => {
                  const next = [...ab.capabilities];
                  next[idx] = { ...cap, summary: v };
                  updateAbout({ capabilities: next });
                }}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FieldInput
            label="Front Ribbon Ticker Text"
            value={ab.ribbonPrimary}
            onChange={(v) => updateAbout({ ribbonPrimary: v })}
          />
          <FieldInput
            label="Back Ribbon Ticker Text"
            value={ab.ribbonSecondary}
            onChange={(v) => updateAbout({ ribbonSecondary: v })}
          />
        </div>
      </SectionCard>
    </div>
  );
};

export const ContactEditor: React.FC<{
  cmsData: CMSData;
  onUpdate: (next: CMSData) => void;
}> = ({ cmsData, onUpdate }) => {
  const cp = cmsData.contactPage;

  const updateContact = (patch: Partial<CMSData["contactPage"]>) => {
    onUpdate({
      ...cmsData,
      contactPage: { ...cp, ...patch },
    });
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Contact Page — Hero, Emails & Phone Lines"
        subtitle="Edit all headline copy, corporate email addresses, and toll-free telephone."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FieldInput
            label="Top Eyebrow"
            value={cp.eyebrow}
            onChange={(v) => updateContact({ eyebrow: v })}
          />
          <FieldInput
            label="Page Title"
            value={cp.title}
            onChange={(v) => updateContact({ title: v })}
          />
        </div>

        <FieldTextarea
          label="Hero Description"
          rows={2}
          value={cp.description}
          onChange={(v) => updateContact({ description: v })}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <FieldInput
            label="General Email"
            value={cp.emails.general}
            onChange={(v) =>
              updateContact({ emails: { ...cp.emails, general: v } })
            }
          />
          <FieldInput
            label="Sales Email"
            value={cp.emails.sales}
            onChange={(v) =>
              updateContact({ emails: { ...cp.emails, sales: v } })
            }
          />
          <FieldInput
            label="Support Email"
            value={cp.emails.support}
            onChange={(v) =>
              updateContact({ emails: { ...cp.emails, support: v } })
            }
          />
          <FieldInput
            label="Careers Email"
            value={cp.emails.careers}
            onChange={(v) =>
              updateContact({ emails: { ...cp.emails, careers: v } })
            }
          />
          <FieldInput
            label="Info Email"
            value={cp.emails.info}
            onChange={(v) =>
              updateContact({ emails: { ...cp.emails, info: v } })
            }
          />
          <FieldInput
            label="Primary Phone"
            value={cp.phones.general}
            onChange={(v) =>
              updateContact({ phones: { ...cp.phones, general: v } })
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Corporate Operating Hubs (Add / Edit / Delete Cards)"
        subtitle="Manage the office location boxes displayed on the Contact page."
        action={
          <button
            type="button"
            onClick={() =>
              updateContact({
                offices: [
                  ...cp.offices,
                  {
                    country: "New Hub",
                    flag: "🌐",
                    region: "Regional Advisory Center",
                    status: "Active Operations",
                    note: "Enterprise consulting and transformation hub.",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3b37de]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Hub Card</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <FieldInput
            label="Hubs Eyebrow"
            value={cp.hubsEyebrow}
            onChange={(v) => updateContact({ hubsEyebrow: v })}
          />
          <FieldInput
            label="Hubs Heading"
            value={cp.hubsTitle}
            onChange={(v) => updateContact({ hubsTitle: v })}
          />
          <FieldInput
            label="Hubs Subtitle"
            value={cp.hubsSubtitle}
            onChange={(v) => updateContact({ hubsSubtitle: v })}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {cp.offices.map((off, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-lg border border-slate-200 bg-[#f8f9fc] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#4945ff]">
                  OFFICE HUB #{idx + 1} · {off.country}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateContact({
                      offices: cp.offices.filter((_, i) => i !== idx),
                    })
                  }
                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <FieldInput
                  label="Country"
                  value={off.country}
                  onChange={(v) => {
                    const next = [...cp.offices];
                    next[idx] = { ...off, country: v };
                    updateContact({ offices: next });
                  }}
                />
                <FieldInput
                  label="Flag"
                  value={off.flag}
                  onChange={(v) => {
                    const next = [...cp.offices];
                    next[idx] = { ...off, flag: v };
                    updateContact({ offices: next });
                  }}
                />
                <FieldInput
                  label="Status"
                  value={off.status}
                  onChange={(v) => {
                    const next = [...cp.offices];
                    next[idx] = { ...off, status: v };
                    updateContact({ offices: next });
                  }}
                />
              </div>
              <FieldInput
                label="Region Title"
                value={off.region}
                onChange={(v) => {
                  const next = [...cp.offices];
                  next[idx] = { ...off, region: v };
                  updateContact({ offices: next });
                }}
              />
              <FieldTextarea
                label="Office Note"
                rows={2}
                value={off.note}
                onChange={(v) => {
                  const next = [...cp.offices];
                  next[idx] = { ...off, note: v };
                  updateContact({ offices: next });
                }}
              />
            </div>
          ))}
        </div>

        <FieldTextarea
          label="Footer Appointment / Address Note"
          rows={2}
          value={cp.noteOnStreetAddresses}
          onChange={(v) => updateContact({ noteOnStreetAddresses: v })}
        />
      </SectionCard>
    </div>
  );
};
