import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Move,
  RotateCcw,
  Strikethrough,
  Underline,
  X,
} from "lucide-react";
import {
  CMS_PREVIEW_MODE_MSG,
  CMS_PREVIEW_PATCH_MSG,
  CMS_PREVIEW_SELECT_MSG,
  isLivePreviewFrame,
  useCMS,
  type VisualElementOverride,
} from "@/lib/cmsStore";

const FONT_OPTIONS = [
  { label: "Default", value: "" },
  { label: "Inter", value: "Inter, sans-serif" },
  { label: "Source Serif 4", value: '"Source Serif 4", Georgia, serif' },
  { label: "Calisto MT", value: '"Calisto MT", Georgia, serif' },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "JetBrains Mono", value: '"JetBrains Mono", monospace' },
  { label: "System Sans", value: "system-ui, -apple-system, sans-serif" },
];

const SIZE_OPTIONS = [12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 56, 64, 72, 88];

function escapeCssIdent(str: string): string {
  if (typeof CSS !== "undefined" && CSS.escape) return CSS.escape(str);
  return str.replace(/[^a-zA-Z0-9_-]/g, "\\$&");
}

function getStableSelector(el: HTMLElement): string {
  if (el.dataset.cmsField) {
    return `[data-cms-field="${el.dataset.cmsField}"]`;
  }
  const parts: string[] = [];
  let cur: HTMLElement | null = el;
  let depth = 0;

  while (cur && cur !== document.body && depth < 6) {
    if (cur.id) {
      parts.unshift(`#${escapeCssIdent(cur.id)}`);
      break;
    }
    const tag = cur.tagName.toLowerCase();
    const parent = cur.parentElement;
    if (!parent) {
      parts.unshift(tag);
      break;
    }
    const sameTagSiblings = Array.from(parent.children).filter(
      (c) => c.tagName.toLowerCase() === tag
    );
    const idx = sameTagSiblings.indexOf(cur) + 1;
    parts.unshift(
      sameTagSiblings.length > 1 ? `${tag}:nth-of-type(${idx})` : tag
    );
    cur = parent;
    depth++;
  }

  return parts.join(" > ");
}

function pickEditableTarget(raw: EventTarget | null): HTMLElement | null {
  if (!(raw instanceof HTMLElement)) return null;
  if (raw.closest("[data-visual-editor-ui='true']")) return null;

  let cur: HTMLElement | null = raw;
  // Walk out of inline icons/svg elements to their containing button/badge/text block
  while (cur && cur !== document.body) {
    const tag = cur.tagName.toLowerCase();
    if (tag === "svg" || tag === "path" || tag === "circle" || tag === "rect" || tag === "line" || tag === "polyline") {
      cur = cur.parentElement;
      continue;
    }
    if (tag === "html" || tag === "body") return null;

    // Prefer semantic leaves or card containers with concise readable content
    const semanticTags = new Set([
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "p",
      "a",
      "button",
      "span",
      "li",
      "blockquote",
      "label",
      "time",
    ]);
    if (semanticTags.has(tag)) {
      // If a small inline span inside heading/button/p sits cleanly, pick the heading/button/p if parent is tight text wrapper
      const parent = cur.parentElement;
      if (
        tag === "span" &&
        parent &&
        ["h1", "h2", "h3", "h4", "p", "button", "a"].includes(
          parent.tagName.toLowerCase()
        ) &&
        parent.children.length <= 1
      ) {
        return parent;
      }
      return cur;
    }
    if (
      cur.dataset.cmsField ||
      cur.classList.contains("rounded-xl") ||
      cur.classList.contains("rounded-2xl")
    ) {
      return cur;
    }
    cur = cur.parentElement;
  }
  return null;
}

function rgbToHex(color: string): string {
  const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return color.startsWith("#") ? color : "#0f172a";
  const hex = [m[1], m[2], m[3]]
    .map((n) => Math.max(0, Math.min(255, parseInt(n, 10))).toString(16).padStart(2, "0"))
    .join("");
  return `#${hex}`;
}

function applySingleOverride(el: HTMLElement, ov: VisualElementOverride | undefined) {
  if (!ov) {
    if (el.dataset.axiaOrigText !== undefined && el.childElementCount === 0) {
      el.textContent = el.dataset.axiaOrigText;
      delete el.dataset.axiaOrigText;
    }
    el.style.removeProperty("font-family");
    el.style.removeProperty("font-size");
    el.style.removeProperty("font-weight");
    el.style.removeProperty("font-style");
    el.style.removeProperty("text-decoration");
    el.style.removeProperty("text-align");
    el.style.removeProperty("color");
    el.style.removeProperty("background-color");
    el.style.removeProperty("translate");
    delete el.dataset.axiaStyled;
    return;
  }

  el.dataset.axiaStyled = "1";
  if (ov.text !== undefined && el.childElementCount === 0) {
    if (el.dataset.axiaOrigText === undefined) {
      el.dataset.axiaOrigText = el.textContent ?? "";
    }
    if (el.textContent !== ov.text) {
      el.textContent = ov.text;
    }
  }
  if (ov.fontFamily !== undefined) {
    if (ov.fontFamily) el.style.fontFamily = ov.fontFamily;
    else el.style.removeProperty("font-family");
  }
  if (ov.fontSize !== undefined) {
    el.style.fontSize = `${ov.fontSize}px`;
  }
  if (ov.fontWeight !== undefined) {
    el.style.fontWeight = ov.fontWeight;
  }
  if (ov.fontStyle !== undefined) {
    el.style.fontStyle = ov.fontStyle;
  }
  if (ov.underline !== undefined || ov.strikethrough !== undefined) {
    const deco = [
      ov.underline ? "underline" : "",
      ov.strikethrough ? "line-through" : "",
    ]
      .filter(Boolean)
      .join(" ");
    el.style.textDecoration = deco || "none";
  }
  if (ov.textAlign !== undefined) {
    el.style.textAlign = ov.textAlign;
  }
  if (ov.color !== undefined) {
    el.style.color = ov.color;
  }
  if (ov.backgroundColor !== undefined) {
    if (ov.backgroundColor && ov.backgroundColor !== "transparent") {
      el.style.backgroundColor = ov.backgroundColor;
    } else {
      el.style.removeProperty("background-color");
    }
  }
  if (ov.offsetX !== undefined || ov.offsetY !== undefined) {
    const x = ov.offsetX ?? 0;
    const y = ov.offsetY ?? 0;
    if (x === 0 && y === 0) {
      el.style.removeProperty("translate");
    } else {
      el.style.translate = `${x}px ${y}px`;
    }
  }
}

export const VisualEditorRuntime: React.FC = () => {
  const cms = useCMS();
  const { pathname } = useLocation();
  const isPreview = isLivePreviewFrame();

  const [designMode, setDesignMode] = useState<boolean>(true);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [hoveredRect, setHoveredRect] = useState<DOMRect | null>(null);
  const [selectedRect, setSelectedRect] = useState<DOMRect | null>(null);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [dragDelta, setDragDelta] = useState<{ x: number; y: number } | null>(null);
  const [toolbarSize, setToolbarSize] = useState<{ width: number; height: number }>({
    width: 560,
    height: 44,
  });

  const toolbarRef = useRef<HTMLDivElement | null>(null);
  const selectedElRef = useRef<HTMLElement | null>(null);
  const editingElRef = useRef<HTMLElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    key: string;
    selector: string;
    el: HTMLElement;
    startX: number;
    startY: number;
    baseOffX: number;
    baseOffY: number;
    moved: boolean;
  } | null>(null);

  const overrides = cms.visualOverrides ?? {};

  // Apply all saved/draft visual overrides cleanly for the current route
  const syncOverridesToDom = useCallback(() => {
    // Restore any previously styled elements whose keys were removed
    document.querySelectorAll<HTMLElement>("[data-axia-styled='1']").forEach((el) => {
      const sel = getStableSelector(el);
      const key = `${pathname}::${sel}`;
      if (!overrides[key]) {
        applySingleOverride(el, undefined);
      }
    });

    Object.entries(overrides).forEach(([key, ov]) => {
      if (!ov || ov.route !== pathname) return;
      try {
        const el = document.querySelector<HTMLElement>(ov.selector);
        if (el && editingElRef.current !== el) {
          applySingleOverride(el, ov);
        }
      } catch {
        // Ignore invalid CSS selector gracefully
      }
    });
  }, [overrides, pathname]);

  useEffect(() => {
    syncOverridesToDom();
    const t = window.setTimeout(syncOverridesToDom, 150);
    return () => window.clearTimeout(t);
  }, [syncOverridesToDom, cms]);

  // Listen to parent studio mode/selection sync commands when in Live Preview
  useEffect(() => {
    if (!isPreview) return;
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === CMS_PREVIEW_MODE_MSG) {
        if (typeof e.data.designMode === "boolean") {
          setDesignMode(e.data.designMode);
          if (!e.data.designMode) {
            setSelectedKey(null);
            selectedElRef.current = null;
            setSelectedRect(null);
            setHoveredRect(null);
          }
        }
        if (e.data.selectedKey === null) {
          setSelectedKey(null);
          selectedElRef.current = null;
          setSelectedRect(null);
        }
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [isPreview]);

  const refreshSelectedRect = useCallback(() => {
    if (selectedElRef.current && document.body.contains(selectedElRef.current)) {
      setSelectedRect(selectedElRef.current.getBoundingClientRect());
    } else {
      setSelectedRect(null);
    }
  }, []);

  useEffect(() => {
    if (!isPreview) return;
    refreshSelectedRect();
    window.addEventListener("scroll", refreshSelectedRect, true);
    window.addEventListener("resize", refreshSelectedRect);
    return () => {
      window.removeEventListener("scroll", refreshSelectedRect, true);
      window.removeEventListener("resize", refreshSelectedRect);
    };
  }, [isPreview, overrides, selectedKey, refreshSelectedRect]);

  const sendPatchToParent = useCallback(
    (
      key: string,
      selector: string,
      patch: Partial<VisualElementOverride> | null,
      label?: string
    ) => {
      if (!isPreview || !window.parent || window.parent === window) return;
      window.parent.postMessage(
        {
          type: CMS_PREVIEW_PATCH_MSG,
          key,
          route: pathname,
          selector,
          label,
          patch,
        },
        window.location.origin
      );
    },
    [isPreview, pathname]
  );

  const selectDomElement = useCallback(
    (el: HTMLElement) => {
      const selector = getStableSelector(el);
      const key = `${pathname}::${selector}`;
      selectedElRef.current = el;
      setSelectedKey(key);
      setSelectedRect(el.getBoundingClientRect());
      setHoveredRect(null);

      const cs = window.getComputedStyle(el);
      const existing = overrides[key];
      const textPreview = (el.innerText || el.tagName).trim().slice(0, 32);
      const label = `${el.tagName.toUpperCase()} · ${textPreview || "Element"}`;

      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          {
            type: CMS_PREVIEW_SELECT_MSG,
            key,
            route: pathname,
            selector,
            label,
            computed: {
              fontFamily: existing?.fontFamily ?? "",
              fontSize: existing?.fontSize ?? Math.round(parseFloat(cs.fontSize) || 16),
              fontWeight: existing?.fontWeight ?? cs.fontWeight,
              fontStyle: existing?.fontStyle ?? cs.fontStyle,
              underline:
                existing?.underline ?? cs.textDecorationLine.includes("underline"),
              strikethrough:
                existing?.strikethrough ??
                cs.textDecorationLine.includes("line-through"),
              textAlign:
                existing?.textAlign ??
                ((cs.textAlign === "center" || cs.textAlign === "right"
                  ? cs.textAlign
                  : "left") as "left" | "center" | "right"),
              color: existing?.color ?? rgbToHex(cs.color),
              backgroundColor:
                existing?.backgroundColor ??
                (cs.backgroundColor !== "rgba(0, 0, 0, 0)" &&
                cs.backgroundColor !== "transparent"
                  ? rgbToHex(cs.backgroundColor)
                  : "transparent"),
              offsetX: existing?.offsetX ?? 0,
              offsetY: existing?.offsetY ?? 0,
            },
          },
          window.location.origin
        );
      }
    },
    [overrides, pathname]
  );

  // Commit active inline editing safely
  const finishInlineEdit = useCallback(
    (commit: boolean) => {
      const el = editingElRef.current;
      if (!el) return;
      const selector = getStableSelector(el);
      const key = `${pathname}::${selector}`;
      el.contentEditable = "false";
      el.style.removeProperty("outline");

      if (commit) {
        const nextText = el.innerText;
        sendPatchToParent(key, selector, { text: nextText });
      }
      editingElRef.current = null;
      setEditingKey(null);
      window.setTimeout(refreshSelectedRect, 20);
    },
    [pathname, refreshSelectedRect, sendPatchToParent]
  );

  // Attach interactive Canva listeners in Design Mode
  useEffect(() => {
    if (!isPreview || !designMode) return;

    const onMouseMove = (e: MouseEvent) => {
      if (dragStateRef.current?.active || editingElRef.current) return;
      const target = pickEditableTarget(e.target);
      if (!target || target === selectedElRef.current) {
        setHoveredRect(null);
        return;
      }
      setHoveredRect(target.getBoundingClientRect());
    };

    const onClickCapture = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest("[data-visual-editor-ui='true']")) {
        return;
      }
      // Prevent links/buttons navigating away while designing in Canva mode
      e.preventDefault();
      e.stopPropagation();

      if (editingElRef.current && editingElRef.current.contains(e.target as Node)) {
        return;
      }
      if (editingElRef.current) {
        finishInlineEdit(true);
      }

      const target = pickEditableTarget(e.target);
      if (target) {
        selectDomElement(target);
      }
    };

    const onDblClickCapture = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest("[data-visual-editor-ui='true']")) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();

      const target = pickEditableTarget(e.target);
      if (!target) return;
      selectDomElement(target);

      const selector = getStableSelector(target);
      const key = `${pathname}::${selector}`;
      editingElRef.current = target;
      setEditingKey(key);
      target.contentEditable = "true";
      target.focus();

      // Place caret / select contents cleanly for easy Canva-like typing
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      sel?.removeAllRanges();
      sel?.addRange(range);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if ((e.target as HTMLElement)?.closest("[data-visual-editor-ui='true']")) {
        return;
      }
      if (editingElRef.current) return;

      const selected = selectedElRef.current;
      const target = pickEditableTarget(e.target);
      const dragTarget =
        selected && (e.target === selected || selected.contains(e.target as Node))
          ? selected
          : target;
      if (!dragTarget) return;

      const selector = getStableSelector(dragTarget);
      const key = `${pathname}::${selector}`;
      const existing = overrides[key];
      dragStateRef.current = {
        active: true,
        key,
        selector,
        el: dragTarget,
        startX: e.clientX,
        startY: e.clientY,
        baseOffX: existing?.offsetX ?? 0,
        baseOffY: existing?.offsetY ?? 0,
        moved: false,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const ds = dragStateRef.current;
      if (!ds?.active) return;
      const dx = e.clientX - ds.startX;
      const dy = e.clientY - ds.startY;
      if (!ds.moved && Math.hypot(dx, dy) < 4) return;
      ds.moved = true;

      let nx = Math.round(ds.baseOffX + dx);
      let ny = Math.round(ds.baseOffY + dy);
      if (Math.abs(nx) <= 3) nx = 0;
      if (Math.abs(ny) <= 3) ny = 0;

      ds.el.style.translate = nx === 0 && ny === 0 ? "" : `${nx}px ${ny}px`;
      setDragDelta({ x: nx, y: ny });
      setSelectedRect(ds.el.getBoundingClientRect());
    };

    const onPointerUp = (e: PointerEvent) => {
      const ds = dragStateRef.current;
      if (!ds?.active) return;
      dragStateRef.current = null;
      if (ds.moved) {
        const dx = e.clientX - ds.startX;
        const dy = e.clientY - ds.startY;
        let nx = Math.round(ds.baseOffX + dx);
        let ny = Math.round(ds.baseOffY + dy);
        if (Math.abs(nx) <= 3) nx = 0;
        if (Math.abs(ny) <= 3) ny = 0;
        selectDomElement(ds.el);
        sendPatchToParent(ds.key, ds.selector, { offsetX: nx, offsetY: ny });
      }
      setDragDelta(null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (editingElRef.current) {
        if (e.key === "Escape") {
          e.preventDefault();
          finishInlineEdit(false);
        } else if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          finishInlineEdit(true);
        }
        return;
      }

      if (selectedElRef.current && selectedKey) {
        const step = e.shiftKey ? 10 : 2;
        const existing = overrides[selectedKey];
        const cx = existing?.offsetX ?? 0;
        const cy = existing?.offsetY ?? 0;
        let nx = cx;
        let ny = cy;
        if (e.key === "ArrowLeft") nx -= step;
        else if (e.key === "ArrowRight") nx += step;
        else if (e.key === "ArrowUp") ny -= step;
        else if (e.key === "ArrowDown") ny += step;
        else if (e.key === "Escape") {
          setSelectedKey(null);
          selectedElRef.current = null;
          setSelectedRect(null);
          return;
        } else return;

        e.preventDefault();
        const selector = getStableSelector(selectedElRef.current);
        sendPatchToParent(selectedKey, selector, { offsetX: nx, offsetY: ny });
      }
    };

    document.addEventListener("mousemove", onMouseMove, true);
    document.addEventListener("click", onClickCapture, true);
    document.addEventListener("dblclick", onDblClickCapture, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("pointermove", onPointerMove, true);
    window.addEventListener("pointerup", onPointerUp, true);
    window.addEventListener("keydown", onKeyDown, true);

    return () => {
      document.removeEventListener("mousemove", onMouseMove, true);
      document.removeEventListener("click", onClickCapture, true);
      document.removeEventListener("dblclick", onDblClickCapture, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("pointermove", onPointerMove, true);
      window.removeEventListener("pointerup", onPointerUp, true);
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [
    isPreview,
    designMode,
    overrides,
    pathname,
    selectedKey,
    finishInlineEdit,
    selectDomElement,
    sendPatchToParent,
  ]);

  if (!isPreview || !designMode) return null;

  const activeOverride = selectedKey ? overrides[selectedKey] : undefined;
  const activeEl = selectedElRef.current;
  const cs = activeEl ? window.getComputedStyle(activeEl) : null;

  const currentFontFamily = activeOverride?.fontFamily ?? "";
  const currentFontSize =
    activeOverride?.fontSize ?? Math.round(parseFloat(cs?.fontSize || "16") || 16);
  const isBold =
    activeOverride?.fontWeight === "700" ||
    Number(activeOverride?.fontWeight || cs?.fontWeight) >= 600;
  const isItalic =
    (activeOverride?.fontStyle ?? cs?.fontStyle) === "italic";
  const isUnderline =
    activeOverride?.underline ??
    Boolean(cs?.textDecorationLine.includes("underline"));
  const isStrike =
    activeOverride?.strikethrough ??
    Boolean(cs?.textDecorationLine.includes("line-through"));
  const currentAlign = activeOverride?.textAlign ?? "left";
  const hasBgFill = Boolean(
    activeOverride?.backgroundColor &&
      activeOverride.backgroundColor !== "transparent"
  );
  const currentBgColor =
    activeOverride?.backgroundColor &&
    activeOverride.backgroundColor !== "transparent"
      ? activeOverride.backgroundColor
      : "#1e293b";

  const patchSelected = (patch: Partial<VisualElementOverride> | null) => {
    if (!selectedKey || !activeEl) return;
    const selector = getStableSelector(activeEl);
    sendPatchToParent(selectedKey, selector, patch);
  };

  // Start dragging specifically from the top-left Move Pill
  const startHandleDrag = (e: React.PointerEvent) => {
    if (!selectedKey || !activeEl) return;
    e.preventDefault();
    e.stopPropagation();
    const selector = getStableSelector(activeEl);
    const existing = overrides[selectedKey];
    dragStateRef.current = {
      active: true,
      key: selectedKey,
      selector,
      el: activeEl,
      startX: e.clientX,
      startY: e.clientY,
      baseOffX: existing?.offsetX ?? 0,
      baseOffY: existing?.offsetY ?? 0,
      moved: true,
    };
  };

  const deselectElement = useCallback(() => {
    if (editingElRef.current) {
      editingElRef.current.contentEditable = "false";
      editingElRef.current = null;
      setEditingKey(null);
    }
    setSelectedKey(null);
    selectedElRef.current = null;
    setSelectedRect(null);
    setHoveredRect(null);
    if (isPreview && window.parent && window.parent !== window) {
      window.parent.postMessage(
        { type: CMS_PREVIEW_SELECT_MSG, key: null },
        window.location.origin
      );
    }
  }, [isPreview]);

  useLayoutEffect(() => {
    const el = toolbarRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setToolbarSize({ width: r.width, height: r.height });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [selectedKey, hasBgFill]);

  // Position floating formatting pill with full clearance above the -top-7 Move handle (never overlapping) or flip below
  const topCandidate = selectedRect
    ? selectedRect.top - toolbarSize.height - 38
    : 12;
  const pillTop = selectedRect
    ? topCandidate >= 12
      ? topCandidate
      : Math.min(
          Math.max(12, window.innerHeight - toolbarSize.height - 12),
          selectedRect.bottom + 14
        )
    : 12;
  const pillLeft = selectedRect
    ? Math.max(
        12,
        Math.min(
          Math.max(12, window.innerWidth - toolbarSize.width - 12),
          selectedRect.left
        )
      )
    : 12;

  return (
    <div data-visual-editor-ui="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Hover Highlight Box */}
      {hoveredRect && (
        <div
          style={{
            left: `${hoveredRect.left}px`,
            top: `${hoveredRect.top}px`,
            width: `${hoveredRect.width}px`,
            height: `${hoveredRect.height}px`,
          }}
          className="fixed rounded border border-dashed border-sky-400 bg-sky-400/[0.04]"
        />
      )}

      {/* Selected Canva Bounding Frame + Corner Handles + Move Badge */}
      {selectedRect && (
        <div
          style={{
            left: `${selectedRect.left}px`,
            top: `${selectedRect.top}px`,
            width: `${selectedRect.width}px`,
            height: `${selectedRect.height}px`,
          }}
          className="fixed border-2 border-[#3b82f6] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
        >
          {/* 4 Canva Corner Anchor Handles */}
          <span className="absolute -left-1.5 -top-1.5 h-2.5 w-2.5 border border-[#3b82f6] bg-white" />
          <span className="absolute -right-1.5 -top-1.5 h-2.5 w-2.5 border border-[#3b82f6] bg-white" />
          <span className="absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 border border-[#3b82f6] bg-white" />
          <span className="absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 border border-[#3b82f6] bg-white" />

          {/* Interactive Drag Move Handle Pill */}
          <button
            type="button"
            onPointerDown={startHandleDrag}
            className="pointer-events-auto absolute -top-7 left-0 inline-flex cursor-grab items-center gap-1 whitespace-nowrap rounded bg-[#2563eb] px-2 py-0.5 text-[10px] font-semibold text-white shadow active:cursor-grabbing"
          >
            <Move className="h-2.5 w-2.5" />
            {dragDelta
              ? `X: ${dragDelta.x}px, Y: ${dragDelta.y}px`
              : editingKey === selectedKey
                ? "Editing text (Enter to apply)"
                : "Drag to move · Double-click to edit"}
          </button>
        </div>
      )}

      {/* Dark Floating Formatting Bar (clamped inside viewport, never overlaps Move handle) */}
      {selectedRect && selectedKey && (
        <div
          ref={toolbarRef}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          style={{ left: `${pillLeft}px`, top: `${pillTop}px` }}
          className="pointer-events-auto fixed flex max-w-[calc(100vw-24px)] flex-wrap items-center gap-1.5 rounded-xl border border-white/15 bg-[#1f2024]/95 px-2.5 py-1.5 text-white shadow-2xl backdrop-blur-md"
        >
          <select
            aria-label="Font family"
            value={currentFontFamily}
            onChange={(e) => patchSelected({ fontFamily: e.target.value })}
            className="h-7 rounded-md border border-white/15 bg-[#2b2c31] px-2 text-xs text-white focus:border-[#38bdf8] focus:outline-none"
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.label} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Font size"
            value={SIZE_OPTIONS.includes(currentFontSize) ? currentFontSize : ""}
            onChange={(e) => {
              const sz = parseInt(e.target.value, 10);
              if (!Number.isNaN(sz)) patchSelected({ fontSize: sz });
            }}
            className="h-7 w-14 rounded-md border border-white/15 bg-[#2b2c31] px-1.5 text-xs text-white focus:border-[#38bdf8] focus:outline-none"
          >
            {!SIZE_OPTIONS.includes(currentFontSize) && (
              <option value="">{currentFontSize}</option>
            )}
            {SIZE_OPTIONS.map((sz) => (
              <option key={sz} value={sz}>
                {sz}
              </option>
            ))}
          </select>

          <span className="mx-0.5 h-5 w-px bg-white/15" />

          <button
            type="button"
            title="Bold"
            onClick={() => patchSelected({ fontWeight: isBold ? "400" : "700" })}
            className={`flex h-7 w-7 items-center justify-center rounded-md border text-xs ${
              isBold
                ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                : "border-transparent text-white/80 hover:bg-white/10"
            }`}
          >
            <Bold className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            title="Italic"
            onClick={() => patchSelected({ fontStyle: isItalic ? "normal" : "italic" })}
            className={`flex h-7 w-7 items-center justify-center rounded-md border text-xs ${
              isItalic
                ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                : "border-transparent text-white/80 hover:bg-white/10"
            }`}
          >
            <Italic className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            title="Underline"
            onClick={() => patchSelected({ underline: !isUnderline })}
            className={`flex h-7 w-7 items-center justify-center rounded-md border text-xs ${
              isUnderline
                ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                : "border-transparent text-white/80 hover:bg-white/10"
            }`}
          >
            <Underline className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            title="Strikethrough"
            onClick={() => patchSelected({ strikethrough: !isStrike })}
            className={`flex h-7 w-7 items-center justify-center rounded-md border text-xs ${
              isStrike
                ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                : "border-transparent text-white/80 hover:bg-white/10"
            }`}
          >
            <Strikethrough className="h-3.5 w-3.5" />
          </button>

          <span className="mx-0.5 h-5 w-px bg-white/15" />

          {(
            [
              ["left", AlignLeft],
              ["center", AlignCenter],
              ["right", AlignRight],
            ] as const
          ).map(([alignKey, Icon]) => (
            <button
              key={alignKey}
              type="button"
              title={`Align ${alignKey}`}
              onClick={() => patchSelected({ textAlign: alignKey })}
              className={`flex h-7 w-7 items-center justify-center rounded-md border ${
                currentAlign === alignKey
                  ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                  : "border-transparent text-white/80 hover:bg-white/10"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}

          <span className="mx-0.5 h-5 w-px bg-white/15" />

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-[11px] font-medium text-white/90 hover:bg-white/10">
            <input
              type="checkbox"
              checked={hasBgFill}
              onChange={(e) =>
                patchSelected({
                  backgroundColor: e.target.checked ? currentBgColor : "transparent",
                })
              }
              className="h-3.5 w-3.5 rounded accent-[#38bdf8]"
            />
            <span>Background fill</span>
          </label>

          {hasBgFill && (
            <input
              type="color"
              aria-label="Fill color"
              value={currentBgColor}
              onChange={(e) => patchSelected({ backgroundColor: e.target.value })}
              className="h-6 w-6 cursor-pointer rounded border border-white/20 bg-transparent p-0"
            />
          )}

          <button
            type="button"
            title="Reset selected element styles & placement"
            onClick={() => patchSelected(null)}
            className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-md text-white/70 hover:bg-red-500/20 hover:text-red-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Close Canva toolbar"
            title="Close formatting bar (Esc)"
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              deselectElement();
            }}
            onClick={(e) => {
              e.stopPropagation();
              deselectElement();
            }}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
