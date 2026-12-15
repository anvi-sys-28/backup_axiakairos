import React from "react";
import { Plus, Trash2 } from "lucide-react";

export function SectionCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[#e3e7f0] bg-white p-5 shadow-2xs sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0f7] pb-3.5">
        <div>
          <h3 className="text-[15px] font-bold text-[#0D1328]">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-[#66758A]">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function FieldInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-9 w-full rounded-lg border border-[#d9deea] bg-[#f8f9fc] px-3 text-xs text-[#0D1328] transition-colors focus:border-[#4945ff] focus:bg-white focus:outline-none"
      />
    </div>
  );
}

export function FieldTextarea({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[#d9deea] bg-[#f8f9fc] px-3 py-2 text-xs leading-relaxed text-[#0D1328] transition-colors focus:border-[#4945ff] focus:bg-white focus:outline-none"
      />
    </div>
  );
}

export function FieldSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full rounded-lg border border-[#d9deea] bg-[#f8f9fc] px-3 text-xs font-medium text-[#0D1328] transition-colors focus:border-[#4945ff] focus:bg-white focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  addLabel = "Add Item",
  multiline = false,
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
  multiline?: boolean;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#66758A]">
          {label} ({items.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 rounded-md bg-[#f0f3ff] px-2.5 py-1 text-[11px] font-semibold text-[#4945ff] hover:bg-[#e3e8ff]"
        >
          <Plus className="h-3 w-3" />
          <span>{addLabel}</span>
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2">
            {multiline ? (
              <textarea
                rows={2}
                value={item}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = e.target.value;
                  onChange(next);
                }}
                className="flex-1 rounded-lg border border-[#d9deea] bg-[#f8f9fc] px-3 py-1.5 text-xs text-[#0D1328] focus:border-[#4945ff] focus:bg-white focus:outline-none"
              />
            ) : (
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = e.target.value;
                  onChange(next);
                }}
                className="h-8 flex-1 rounded-lg border border-[#d9deea] bg-[#f8f9fc] px-3 text-xs text-[#0D1328] focus:border-[#4945ff] focus:bg-white focus:outline-none"
              />
            )}
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              aria-label="Remove item"
              className="mt-1 rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
