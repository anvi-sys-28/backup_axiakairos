import React, { useEffect, useState } from "react";

/*
 * Switches the hero surface between the deep teal and the navy shade by
 * flipping `data-surface` on <html>, which the --hero-surface* CSS variables
 * key off. The choice is persisted and restored before first paint by the
 * inline script in index.html.
 */

export type Surface = "teal" | "navy";
const STORAGE_KEY = "hero-surface";

function readSurface(): Surface {
  if (typeof document === "undefined") return "teal";
  return document.documentElement.dataset.surface === "navy" ? "navy" : "teal";
}

interface SurfaceToggleProps {
  className?: string;
}

export const SurfaceToggle: React.FC<SurfaceToggleProps> = ({ className = "" }) => {
  const [surface, setSurface] = useState<Surface>(readSurface);

  useEffect(() => {
    document.documentElement.dataset.surface = surface;
    try {
      localStorage.setItem(STORAGE_KEY, surface);
    } catch {
      /* storage may be unavailable; the toggle still works for this session */
    }
  }, [surface]);

  const next: Surface = surface === "teal" ? "navy" : "teal";

  return (
    <button
      type="button"
      onClick={() => setSurface(next)}
      aria-label={`Switch background shade to ${next}`}
      title={`Switch background to ${next}`}
      className={`inline-flex h-[30px] shrink-0 items-center gap-1 rounded-full border border-white/15 px-1.5 transition-colors ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-3 w-3 rounded-full ring-1 transition-all ${
          surface === "teal" ? "ring-white/80" : "ring-white/20"
        }`}
        style={{ backgroundColor: "#0c3633" }}
      />
      <span
        aria-hidden="true"
        className={`h-3 w-3 rounded-full ring-1 transition-all ${
          surface === "navy" ? "ring-white/80" : "ring-white/20"
        }`}
        style={{ backgroundColor: "#0f172a" }}
      />
    </button>
  );
};

export default SurfaceToggle;
