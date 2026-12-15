import React from "react";
import { Plus, Trash2 } from "lucide-react";
import type { StandardPageHeroConfig } from "@/data/heroConfigs";
import { FieldInput, FieldTextarea, SectionCard } from "./EditorPrimitives";

interface PageHeroEditorProps {
  pageLabel: string;
  config: StandardPageHeroConfig;
  onChange: (next: StandardPageHeroConfig) => void;
}

export const PageHeroEditor: React.FC<PageHeroEditorProps> = ({
  pageLabel,
  config,
  onChange,
}) => {
  const updateField = <K extends keyof StandardPageHeroConfig>(
    key: K,
    val: StandardPageHeroConfig[K]
  ) => {
    onChange({ ...config, [key]: val });
  };

  return (
    <SectionCard
      title={`${pageLabel} — Standard Hero Banner`}
      subtitle="Edit headline, highlighted text, CTA button, rotating phone showcase cards, and profile cards."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FieldInput
          label="Top Pill Badge"
          value={config.badge}
          onChange={(v) => updateField("badge", v)}
        />
        <FieldInput
          label="Headline Prefix"
          value={config.headlinePrefix}
          onChange={(v) => updateField("headlinePrefix", v)}
        />
        <FieldInput
          label="Headline Highlight (Blue)"
          value={config.headlineHighlight}
          onChange={(v) => updateField("headlineHighlight", v)}
        />
        <FieldInput
          label="Headline Suffix"
          value={config.headlineSuffix}
          onChange={(v) => updateField("headlineSuffix", v)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <FieldInput
          label="Description Prefix"
          value={config.description}
          onChange={(v) => updateField("description", v)}
        />
        <FieldInput
          label="Underlined Phrase"
          value={config.underlinedPhrase}
          onChange={(v) => updateField("underlinedPhrase", v)}
        />
        <FieldInput
          label="Description Tail"
          value={config.descriptionTail}
          onChange={(v) => updateField("descriptionTail", v)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <FieldInput
          label="Primary CTA Label"
          value={config.ctaLabel}
          onChange={(v) => updateField("ctaLabel", v)}
        />
        <FieldInput
          label="Scroll Target ID (optional)"
          value={config.ctaTargetId || ""}
          onChange={(v) => updateField("ctaTargetId", v)}
        />
      </div>

      {/* Right Phone Showcase Cards (Add / Edit / Delete) */}
      <div className="rounded-xl border border-slate-200 bg-[#f8f9fc] p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold text-[#0D1328]">
              Right Phone Carousel Cards ({config.cards.length})
            </h4>
            <p className="text-[11px] text-[#66758A]">
              Cards auto-rotate inside the smartphone showcase on desktop.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateField("cards", [
                ...config.cards,
                {
                  author: "NEW HIGHLIGHT",
                  quote: "Enter executive outcome or capability highlight.",
                  category: "CATEGORY TAG",
                  avatar: "/1.webp",
                },
              ])
            }
            className="inline-flex items-center gap-1 rounded-md bg-[#4945ff] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#3a36db]"
          >
            <Plus className="h-3 w-3" />
            <span>Add Phone Card</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {config.cards.map((card, idx) => (
            <div
              key={idx}
              className="space-y-2.5 rounded-lg border border-slate-200 bg-white p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase text-[#4945ff]">
                  Card #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateField(
                      "cards",
                      config.cards.filter((_, i) => i !== idx)
                    )
                  }
                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  title="Delete card"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FieldInput
                  label="Author / Top Tag"
                  value={card.author}
                  onChange={(v) => {
                    const next = [...config.cards];
                    next[idx] = { ...card, author: v };
                    updateField("cards", next);
                  }}
                />
                <FieldInput
                  label="Category Footer"
                  value={card.category}
                  onChange={(v) => {
                    const next = [...config.cards];
                    next[idx] = { ...card, category: v };
                    updateField("cards", next);
                  }}
                />
              </div>
              <FieldTextarea
                label="Quote / Body Copy"
                rows={2}
                value={card.quote}
                onChange={(v) => {
                  const next = [...config.cards];
                  next[idx] = { ...card, quote: v };
                  updateField("cards", next);
                }}
              />
              <FieldInput
                label="Avatar Image Path"
                value={card.avatar}
                onChange={(v) => {
                  const next = [...config.cards];
                  next[idx] = { ...card, avatar: v };
                  updateField("cards", next);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom-Left Profile Cards (Add / Edit / Delete) */}
      <div className="rounded-xl border border-slate-200 bg-[#f8f9fc] p-4">
        <div className="mb-3 flex items-center justify-between">
          <h4 className="text-xs font-bold text-[#0D1328]">
            Bottom-Left Active Profiles ({config.profiles.length})
          </h4>
          <button
            type="button"
            onClick={() =>
              updateField("profiles", [
                ...config.profiles,
                {
                  title: "New Advisory Hub",
                  subtitle: "Description subtitle",
                  avatar: "/2.webp",
                },
              ])
            }
            className="inline-flex items-center gap-1 rounded-md bg-[#4945ff] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#3a36db]"
          >
            <Plus className="h-3 w-3" />
            <span>Add Profile</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {config.profiles.map((prof, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-lg border border-slate-200 bg-white p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#66758A]">
                  Profile #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateField(
                      "profiles",
                      config.profiles.filter((_, i) => i !== idx)
                    )
                  }
                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <FieldInput
                label="Title"
                value={prof.title}
                onChange={(v) => {
                  const next = [...config.profiles];
                  next[idx] = { ...prof, title: v };
                  updateField("profiles", next);
                }}
              />
              <FieldInput
                label="Subtitle"
                value={prof.subtitle}
                onChange={(v) => {
                  const next = [...config.profiles];
                  next[idx] = { ...prof, subtitle: v };
                  updateField("profiles", next);
                }}
              />
              <FieldInput
                label="Avatar Path"
                value={prof.avatar}
                onChange={(v) => {
                  const next = [...config.profiles];
                  next[idx] = { ...prof, avatar: v };
                  updateField("profiles", next);
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
};
