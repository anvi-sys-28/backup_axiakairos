import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  ExternalLink,
  Italic,
  Maximize2,
  Minimize2,
  Monitor,
  MousePointerClick,
  Move,
  Palette,
  Redo2,
  RefreshCw,
  RotateCcw,
  Save,
  Smartphone,
  Sparkles,
  Strikethrough,
  Underline,
  Undo2,
  X,
} from "lucide-react";
import {
  CMS_PREVIEW_DRAFT_MSG,
  CMS_PREVIEW_FRAME_NAME,
  CMS_PREVIEW_MODE_MSG,
  CMS_PREVIEW_PATCH_MSG,
  CMS_PREVIEW_READY_MSG,
  CMS_PREVIEW_SELECT_MSG,
  type CMSData,
  type VisualElementOverride,
} from "@/lib/cmsStore";

interface SelectedMeta {
  key: string;
  route: string;
  selector: string;
  label: string;
  computed?: {
    fontFamily: string;
    fontSize: number;
    fontWeight: string;
    fontStyle: string;
    underline: boolean;
    strikethrough: boolean;
    textAlign: "left" | "center" | "right";
    color: string;
    backgroundColor: string;
    offsetX: number;
    offsetY: number;
  };
}

interface LivePreviewPaneProps {
  draft: CMSData;
  onDraftChange: (next: CMSData) => void;
  route: string;
  onRouteChange: (route: string) => void;
  hasUnsavedChanges: boolean;
  onSaveAndPublish: () => void;
  saving?: boolean;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
}

const PREVIEW_ROUTES = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Careers", path: "/careers" },
  { label: "Blogs", path: "/blogs" },
  { label: "Contact", path: "/contact" },
];

const FONT_FAMILIES = [
  { label: "Default", value: "" },
  { label: "Inter", value: "Inter, sans-serif" },
  { label: "Source Serif 4", value: '"Source Serif 4", Georgia, serif' },
  { label: "Calisto MT", value: '"Calisto MT", Georgia, serif' },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "JetBrains Mono", value: '"JetBrains Mono", monospace' },
  { label: "System Sans", value: "system-ui, -apple-system, sans-serif" },
];

const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 56, 64, 72, 88];

const SWATCH_COLORS = [
  "#0f172a",
  "#ffffff",
  "#475569",
  "#072643",
  "#38bdf8",
  "#20E0D0",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

export const LivePreviewPane: React.FC<LivePreviewPaneProps> = ({
  draft,
  onDraftChange,
  route,
  onRouteChange,
  hasUnsavedChanges,
  onSaveAndPublish,
  saving = false,
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const draftRef = useRef(draft);
  draftRef.current = draft;

  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">("desktop");
  const [stageSize, setStageSize] = useState({ width: 640, height: 680 });
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [designMode, setDesignMode] = useState(true);
  const [selectedMeta, setSelectedMeta] = useState<SelectedMeta | null>(null);

  // Measure preview container continuously (split view & fullscreen resize cleanly)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [isFullscreen]);

  const pushDraftToIframe = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      { type: CMS_PREVIEW_DRAFT_MSG, data: draftRef.current },
      window.location.origin
    );
    win.postMessage(
      { type: CMS_PREVIEW_MODE_MSG, designMode },
      window.location.origin
    );
  };

  useEffect(() => {
    pushDraftToIframe();
  }, [draft, designMode]);

  // Helper to apply a visual override patch to draft
  const applyVisualPatch = (
    key: string,
    targetRoute: string,
    selector: string,
    patch: Partial<VisualElementOverride> | null
  ) => {
    const current = draftRef.current;
    const existingMap = { ...(current.visualOverrides ?? {}) };

    if (patch === null) {
      delete existingMap[key];
      onDraftChange({ ...current, visualOverrides: existingMap });
      return;
    }

    const prevItem = existingMap[key] ?? {
      route: targetRoute,
      selector,
    };
    existingMap[key] = {
      ...prevItem,
      ...patch,
      route: targetRoute,
      selector,
    };
    onDraftChange({ ...current, visualOverrides: existingMap });
  };

  // Listen for iframe boot, selection, and inline/drag visual patches
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === CMS_PREVIEW_READY_MSG) {
        pushDraftToIframe();
      } else if (e.data?.type === CMS_PREVIEW_SELECT_MSG) {
        if (!e.data.key) {
          setSelectedMeta(null);
        } else {
          setSelectedMeta({
            key: e.data.key,
            route: e.data.route,
            selector: e.data.selector,
            label: e.data.label,
            computed: e.data.computed,
          });
        }
      } else if (e.data?.type === CMS_PREVIEW_PATCH_MSG) {
        applyVisualPatch(
          e.data.key,
          e.data.route,
          e.data.selector,
          e.data.patch
        );
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [onDraftChange]);

  const targetWidth = viewportMode === "desktop" ? 1440 : 390;
  const availableWidth = Math.max(280, stageSize.width - 16);
  const scale = Math.min(1, availableWidth / targetWidth);
  const scaledHeight = Math.max(420, (stageSize.height - 16) / scale);

  const iframeSrc = `${route}${route.includes("?") ? "&" : "?"}cmsPreview=1&_r=${reloadNonce}`;

  const activeOv = selectedMeta
    ? draft.visualOverrides?.[selectedMeta.key]
    : undefined;
  const comp = selectedMeta?.computed;

  const curFont = activeOv?.fontFamily ?? comp?.fontFamily ?? "";
  const curSize = activeOv?.fontSize ?? comp?.fontSize ?? 16;
  const curBold =
    activeOv?.fontWeight !== undefined
      ? Number(activeOv.fontWeight) >= 600
      : Number(comp?.fontWeight || 400) >= 600;
  const curItalic =
    (activeOv?.fontStyle ?? comp?.fontStyle) === "italic";
  const curUnderline = activeOv?.underline ?? comp?.underline ?? false;
  const curStrike = activeOv?.strikethrough ?? comp?.strikethrough ?? false;
  const curAlign = activeOv?.textAlign ?? comp?.textAlign ?? "left";
  const curColor = activeOv?.color ?? comp?.color ?? "#0f172a";
  const curBg =
    activeOv?.backgroundColor ?? comp?.backgroundColor ?? "transparent";
  const hasBg = curBg !== "transparent" && curBg !== "";

  const updateSelected = (patch: Partial<VisualElementOverride> | null) => {
    if (!selectedMeta) return;
    applyVisualPatch(
      selectedMeta.key,
      selectedMeta.route,
      selectedMeta.selector,
      patch
    );
  };

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  const panel = (
    <div
      aria-label="Live website preview panel"
      className={
        isFullscreen
          ? "fixed inset-0 z-[9990] flex flex-col bg-[#14161b] text-white"
          : "flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6dce8] bg-white shadow-sm"
      }
    >
      {/* Top Studio Header Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5 ${
          isFullscreen
            ? "border-white/10 bg-[#181a20] text-white"
            : "border-[#e3e7f0] bg-[#f8f9fc] text-[#0D1328]"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          {isFullscreen && (
            <span className="mr-1 inline-flex items-center gap-1.5 rounded-lg bg-[#072643] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">
              <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" />
              Canva Studio
            </span>
          )}

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
              hasUnsavedChanges
                ? "bg-amber-100 text-amber-800"
                : "bg-emerald-100 text-emerald-700"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                hasUnsavedChanges ? "bg-amber-500 animate-pulse" : "bg-emerald-500"
              }`}
            />
            {hasUnsavedChanges ? "Live Draft Preview" : "Live Published"}
          </span>

          <select
            aria-label="Preview page route"
            value={route}
            onChange={(e) => {
              setSelectedMeta(null);
              onRouteChange(e.target.value);
            }}
            className={`h-7 rounded-lg border px-2 text-[11px] font-semibold focus:border-[#4945ff] focus:outline-none ${
              isFullscreen
                ? "border-white/15 bg-[#23262f] text-white"
                : "border-[#d9deea] bg-white text-[#0D1328]"
            }`}
          >
            {PREVIEW_ROUTES.map((r) => (
              <option key={r.path} value={r.path}>
                {r.label} ({r.path})
              </option>
            ))}
          </select>

          {/* Design Mode (Double-click edit & drag) vs Browse Mode */}
          <div
            className={`inline-flex rounded-lg border p-0.5 ${
              isFullscreen
                ? "border-white/15 bg-[#23262f]"
                : "border-[#d9deea] bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setDesignMode(true)}
              title="Canva Edit Mode: Click to style, Double-click to edit text, Drag to move"
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                designMode
                  ? "bg-[#4945ff] text-white"
                  : isFullscreen
                    ? "text-white/70 hover:text-white"
                    : "text-[#66758A] hover:text-[#0D1328]"
              }`}
            >
              <Move className="h-3 w-3" />
              Canva Edit
            </button>
            <button
              type="button"
              onClick={() => setDesignMode(false)}
              title="Browse Mode: Navigate links & test interactive controls"
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                !designMode
                  ? "bg-[#072643] text-white"
                  : isFullscreen
                    ? "text-white/70 hover:text-white"
                    : "text-[#66758A] hover:text-[#0D1328]"
              }`}
            >
              <MousePointerClick className="h-3 w-3" />
              Browse
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Undo / Redo */}
          {onUndo && (
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title="Undo visual or form change"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border disabled:opacity-35 ${
                isFullscreen
                  ? "border-white/15 bg-[#23262f] text-white hover:bg-white/10"
                  : "border-[#d9deea] bg-white text-[#0D1328] hover:bg-slate-50"
              }`}
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
          )}
          {onRedo && (
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title="Redo change"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border disabled:opacity-35 ${
                isFullscreen
                  ? "border-white/15 bg-[#23262f] text-white hover:bg-white/10"
                  : "border-[#d9deea] bg-white text-[#0D1328] hover:bg-slate-50"
              }`}
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
          )}

          {/* Desktop / Mobile Viewport Toggle */}
          <div
            className={`inline-flex rounded-lg border p-0.5 ${
              isFullscreen
                ? "border-white/15 bg-[#23262f]"
                : "border-[#d9deea] bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setViewportMode("desktop")}
              title="Exact Desktop Website (1440px scaled)"
              className={`rounded-md p-1 transition-colors ${
                viewportMode === "desktop"
                  ? "bg-[#072643] text-white"
                  : isFullscreen
                    ? "text-white/60 hover:text-white"
                    : "text-[#66758A] hover:text-[#0D1328]"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewportMode("mobile")}
              title="Mobile Website (390px)"
              className={`rounded-md p-1 transition-colors ${
                viewportMode === "mobile"
                  ? "bg-[#072643] text-white"
                  : isFullscreen
                    ? "text-white/60 hover:text-white"
                    : "text-[#66758A] hover:text-[#0D1328]"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            title="Reload preview frame"
            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${
              isFullscreen
                ? "border-white/15 bg-[#23262f] text-white hover:bg-white/10"
                : "border-[#d9deea] bg-white text-[#66758A] hover:text-[#0D1328]"
            }`}
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>

          {isFullscreen && (
            <button
              type="button"
              onClick={onSaveAndPublish}
              disabled={saving}
              className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-[#4945ff] px-3 text-[11px] font-semibold text-white hover:bg-[#3a36db] disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Publishing..." : "Save & Publish"}
            </button>
          )}

          {/* Full Screen Toggle */}
          <button
            type="button"
            onClick={() => setIsFullscreen((f) => !f)}
            aria-label={isFullscreen ? "Exit Full Screen" : "Full Screen"}
            title={
              isFullscreen
                ? "Exit Full Screen preview"
                : "Expand Live Preview to Full Screen Studio"
            }
            className={`inline-flex h-7 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
              isFullscreen
                ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                : "border-[#d9deea] bg-white text-[#0D1328] hover:border-[#4945ff] hover:text-[#4945ff]"
            }`}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span>Exit Full Screen</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Full Screen</span>
              </>
            )}
          </button>

          {!isFullscreen && (
            <a
              href={route}
              target="_blank"
              rel="noreferrer"
              title="Open live website in new tab"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#d9deea] bg-white text-[#66758A] hover:text-[#0D1328]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Canva / Studio Formatting Ribbon (Matches User's Dark Studio Bar Reference) */}
      {designMode && (isFullscreen || selectedMeta) && (
        <div
          className={`flex flex-wrap items-center gap-2 border-b px-3.5 py-2 text-xs ${
            isFullscreen
              ? "border-white/10 bg-[#202229] text-white"
              : "border-[#2a2d36] bg-[#1f2024] text-white"
          }`}
        >
          <span className="max-w-[190px] truncate rounded-md border border-white/15 bg-white/[0.07] px-2 py-1 text-[11px] font-medium text-[#7dd3fc]">
            {selectedMeta
              ? selectedMeta.label
              : "Click any element · Double-click text · Drag to move"}
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            <select
              aria-label="Ribbon font family"
              disabled={!selectedMeta}
              value={curFont}
              onChange={(e) => updateSelected({ fontFamily: e.target.value })}
              className="h-7 rounded-md border border-white/15 bg-[#2b2c31] px-2 text-xs text-white disabled:opacity-40"
            >
              {FONT_FAMILIES.map((f) => (
                <option key={f.label} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Ribbon font size"
              disabled={!selectedMeta}
              value={FONT_SIZES.includes(curSize) ? curSize : ""}
              onChange={(e) => {
                const sz = parseInt(e.target.value, 10);
                if (!Number.isNaN(sz)) updateSelected({ fontSize: sz });
              }}
              className="h-7 w-14 rounded-md border border-white/15 bg-[#2b2c31] px-1.5 text-xs text-white disabled:opacity-40"
            >
              {!FONT_SIZES.includes(curSize) && (
                <option value="">{curSize}</option>
              )}
              {FONT_SIZES.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>

            <span className="mx-0.5 h-5 w-px bg-white/15" />

            <button
              type="button"
              disabled={!selectedMeta}
              title="Bold"
              onClick={() => updateSelected({ fontWeight: curBold ? "400" : "700" })}
              className={`flex h-7 w-7 items-center justify-center rounded-md border disabled:opacity-40 ${
                curBold && selectedMeta
                  ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                  : "border-transparent text-white/80 hover:bg-white/10"
              }`}
            >
              <Bold className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              disabled={!selectedMeta}
              title="Italic"
              onClick={() => updateSelected({ fontStyle: curItalic ? "normal" : "italic" })}
              className={`flex h-7 w-7 items-center justify-center rounded-md border disabled:opacity-40 ${
                curItalic && selectedMeta
                  ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                  : "border-transparent text-white/80 hover:bg-white/10"
              }`}
            >
              <Italic className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              disabled={!selectedMeta}
              title="Underline"
              onClick={() => updateSelected({ underline: !curUnderline })}
              className={`flex h-7 w-7 items-center justify-center rounded-md border disabled:opacity-40 ${
                curUnderline && selectedMeta
                  ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                  : "border-transparent text-white/80 hover:bg-white/10"
              }`}
            >
              <Underline className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              disabled={!selectedMeta}
              title="Strikethrough"
              onClick={() => updateSelected({ strikethrough: !curStrike })}
              className={`flex h-7 w-7 items-center justify-center rounded-md border disabled:opacity-40 ${
                curStrike && selectedMeta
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
            ).map(([al, Icon]) => (
              <button
                key={al}
                type="button"
                disabled={!selectedMeta}
                title={`Align ${al}`}
                onClick={() => updateSelected({ textAlign: al })}
                className={`flex h-7 w-7 items-center justify-center rounded-md border disabled:opacity-40 ${
                  curAlign === al && selectedMeta
                    ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                    : "border-transparent text-white/80 hover:bg-white/10"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}

            <span className="mx-0.5 h-5 w-px bg-white/15" />

            {/* Colours Palette */}
            <div className="flex items-center gap-1 rounded-md border border-white/10 bg-[#2b2c31] px-1.5 py-1">
              <Palette className="mr-0.5 h-3.5 w-3.5 text-white/70" />
              {SWATCH_COLORS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  disabled={!selectedMeta}
                  title={`Text color ${hex}`}
                  onClick={() => updateSelected({ color: hex })}
                  style={{ backgroundColor: hex }}
                  className={`h-4 w-4 rounded-full border transition-transform hover:scale-110 disabled:opacity-40 ${
                    curColor.toLowerCase() === hex.toLowerCase()
                      ? "border-[#38bdf8] ring-1 ring-[#38bdf8]"
                      : "border-white/30"
                  }`}
                />
              ))}
              <input
                type="color"
                aria-label="Custom text color"
                disabled={!selectedMeta}
                value={curColor.startsWith("#") ? curColor : "#0f172a"}
                onChange={(e) => updateSelected({ color: e.target.value })}
                className="ml-0.5 h-5 w-5 cursor-pointer rounded border border-white/20 bg-transparent p-0 disabled:opacity-40"
              />
            </div>

            {/* Background fill toggle + color */}
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-[#2b2c31] px-2 py-1 text-[11px] font-medium text-white/90">
              <input
                type="checkbox"
                disabled={!selectedMeta}
                checked={hasBg}
                onChange={(e) =>
                  updateSelected({
                    backgroundColor: e.target.checked
                      ? hasBg
                        ? curBg
                        : "#0f172a"
                      : "transparent",
                  })
                }
                className="h-3.5 w-3.5 accent-[#38bdf8]"
              />
              <span>Background fill</span>
            </label>
            {hasBg && (
              <input
                type="color"
                aria-label="Ribbon background fill color"
                disabled={!selectedMeta}
                value={curBg.startsWith("#") ? curBg : "#0f172a"}
                onChange={(e) => updateSelected({ backgroundColor: e.target.value })}
                className="h-6 w-6 cursor-pointer rounded border border-white/25 bg-transparent p-0"
              />
            )}

            <button
              type="button"
              disabled={!selectedMeta}
              title="Reset element position (X=0, Y=0)"
              onClick={() => updateSelected({ offsetX: 0, offsetY: 0 })}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-white/80 hover:bg-white/15 disabled:opacity-40"
            >
              Reset Move
            </button>

            <button
              type="button"
              disabled={!selectedMeta}
              title="Reset all visual edits on selected element"
              onClick={() => updateSelected(null)}
              className="inline-flex items-center gap-1 rounded-md border border-red-400/30 bg-red-500/15 px-2 py-1 text-[11px] text-red-200 hover:bg-red-500/25 disabled:opacity-40"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>

            <button
              type="button"
              disabled={!selectedMeta}
              aria-label="Close Canva selection"
              title="Close formatting toolbar & selection"
              onClick={() => {
                setSelectedMeta(null);
                iframeRef.current?.contentWindow?.postMessage(
                  { type: CMS_PREVIEW_MODE_MSG, designMode, selectedKey: null },
                  window.location.origin
                );
              }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white/85 hover:bg-white/20 disabled:opacity-35"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Scaled Real Website Iframe Stage */}
      <div
        ref={stageRef}
        className={`relative flex-1 overflow-hidden p-2 ${
          isFullscreen ? "bg-[#0d0f14]" : "bg-[#eef1f6]"
        }`}
      >
        <div
          className="mx-auto overflow-hidden rounded-xl border border-[#d9deea] bg-white shadow-inner"
          style={{
            width: `${targetWidth * scale}px`,
            height: `${stageSize.height - 16}px`,
          }}
        >
          <iframe
            ref={iframeRef}
            name={CMS_PREVIEW_FRAME_NAME}
            title="Exact Website Live Preview"
            src={iframeSrc}
            onLoad={pushDraftToIframe}
            style={{
              width: `${targetWidth}px`,
              height: `${scaledHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              border: 0,
            }}
          />
        </div>
      </div>
    </div>
  );

  if (isFullscreen && typeof document !== "undefined") {
    return createPortal(panel, document.body);
  }
  return panel;
};
