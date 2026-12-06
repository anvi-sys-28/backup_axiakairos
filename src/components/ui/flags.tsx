import React from "react";

/*
 * Flag chips for the hero's "Operating in" row, using real flag artwork
 * (flagcdn PNGs in /public/flags) at their true aspect ratios rather than
 * hand-drawn SVGs.
 */

const CHIP =
  "inline-flex h-[19px] shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/15 shadow-[0_1px_2px_rgba(0,0,0,0.28)]";

const Flag: React.FC<{ code: string; label: string }> = ({ code, label }) => (
  <span className={CHIP} title={label}>
    <img
      src={`/flags/${code}.webp`}
      alt={label}
      className="block h-full w-auto select-none"
      draggable={false}
    />
  </span>
);

export const FlagIndia: React.FC = () => <Flag code="india" label="India" />;
export const FlagUSA: React.FC = () => <Flag code="usa" label="United States" />;
export const FlagCanada: React.FC = () => <Flag code="canada" label="Canada" />;
export const FlagUAE: React.FC = () => <Flag code="uae" label="United Arab Emirates" />;

export const OPERATING_IN = [
  { name: "India", Flag: FlagIndia },
  { name: "USA", Flag: FlagUSA },
  { name: "Canada", Flag: FlagCanada },
  { name: "UAE", Flag: FlagUAE },
] as const;
