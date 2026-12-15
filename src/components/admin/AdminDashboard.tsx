import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Bell,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Globe,
  Home,
  Infinity as InfinityIcon,
  KeyRound,
  Layers,
  LayoutGrid,
  Lock,
  LogOut,
  Mail,
  Map as MapIcon,
  Menu,
  Pencil,
  RotateCcw,
  Save,
  ShieldCheck,
  Sliders,
  Upload,
  UserCheck,
  Wrench,
  X,
} from "lucide-react";
import {
  exportCMSData,
  importCMSData,
  loadCMSData,
  resetCMSData,
  saveCMSData,
  useCMS,
  type CMSData,
} from "@/lib/cmsStore";
import {
  fetchAdminCMS,
  resetAdminCMS,
  saveAdminCMS,
  verifyStartEditCredentials,
  type VerifiedEditorStaff,
} from "@/lib/api";
import { LivePreviewPane } from "./LivePreviewPane";
import { GlobalChromeEditor, HomeEditor } from "./editors/HomeAndGlobalEditors";
import { AboutEditor, ContactEditor } from "./editors/AboutAndContactEditors";
import {
  BlogsEditor,
  CareersEditor,
  CaseStudiesEditor,
  ServicesEditor,
} from "./editors/CatalogCollectionEditors";
import {
  ChatbotEditor,
  IncomingRequestsPanel,
  SendNotificationPanel,
  SitemapEditor,
} from "./editors/InboxAndOpsPanels";

type AdminModuleId =
  | "home"
  | "about"
  | "services"
  | "case-studies"
  | "careers"
  | "blogs"
  | "contact"
  | "chrome"
  | "sitemaps"
  | "chatbot"
  | "requests"
  | "notifications";

interface ModuleNavItem {
  id: AdminModuleId;
  label: string;
  icon: React.FC<{ className?: string }>;
  badge?: string;
}

function routeForModule(id: AdminModuleId): string {
  switch (id) {
    case "about":
      return "/about";
    case "services":
      return "/services";
    case "case-studies":
      return "/case-studies";
    case "careers":
      return "/careers";
    case "blogs":
      return "/blogs";
    case "contact":
      return "/contact";
    default:
      return "/";
  }
}

export const AdminDashboard: React.FC<{
  token: string;
  onLogout: () => void;
}> = ({ token, onLogout }) => {
  const liveCms = useCMS();
  const [activeModule, setActiveModule] = useState<AdminModuleId>("home");
  const [draft, setDraft] = useState<CMSData>(() => loadCMSData());
  const [savedSnapshot, setSavedSnapshot] = useState<string>(() =>
    JSON.stringify(loadCMSData())
  );
  const [editorMode, setEditorMode] = useState<"visual" | "json">("visual");
  const [jsonText, setJsonText] = useState("");
  const [docStatus, setDocStatus] = useState<"draft" | "published">("published");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Edit lock + Super Admin credential gate + Split Live Preview mode
  const [isEditing, setIsEditing] = useState(false);
  const [activeEditorStaff, setActiveEditorStaff] =
    useState<VerifiedEditorStaff | null>(null);
  const [showEditAuthModal, setShowEditAuthModal] = useState(false);
  const [editStaffIdInput, setEditStaffIdInput] = useState("");
  const [editPasswordInput, setEditPasswordInput] = useState("");
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [verifyingEditAuth, setVerifyingEditAuth] = useState(false);
  const [editAuthError, setEditAuthError] = useState<string | null>(null);

  const [previewRoute, setPreviewRoute] = useState<string>("/");
  const [undoStack, setUndoStack] = useState<CMSData[]>([]);
  const [redoStack, setRedoStack] = useState<CMSData[]>([]);

  // Sidebar state: desktop shrink-to-icons vs expanded, plus mobile drawer
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<{ pages: boolean; ops: boolean }>({
    pages: true,
    ops: true,
  });

  useEffect(() => {
    let mounted = true;
    fetchAdminCMS(token)
      .then((serverCms) => {
        if (!mounted || !serverCms) return;
        const synced = saveCMSData({ ...liveCms, ...serverCms });
        setDraft(synced);
        setSavedSnapshot(JSON.stringify(synced));
        setJsonText(JSON.stringify(synced, null, 2));
      })
      .catch(() => {
        // Offline / local fallback already loaded in draft
      });
    return () => {
      mounted = false;
    };
  }, [token]);

  useEffect(() => {
    setJsonText(JSON.stringify(draft, null, 2));
  }, [draft]);

  const hasUnsavedChanges = JSON.stringify(draft) !== savedSnapshot;

  const commitDraft = (next: CMSData) => {
    setUndoStack((prev) => [...prev.slice(-29), draft]);
    setRedoStack([]);
    setDraft(next);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setRedoStack((r) => [...r, draft]);
    setDraft(prev);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((s) => [...s, draft]);
    setDraft(next);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleStartEdit = () => {
    setEditAuthError(null);
    setShowEditAuthModal(true);
  };

  const handleConfirmStartEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditAuthError(null);
    setVerifyingEditAuth(true);
    try {
      const res = await verifyStartEditCredentials(
        editStaffIdInput,
        editPasswordInput
      );
      if (!res.success || !res.staff) {
        setEditAuthError(
          res.error || "Invalid Staff ID or Password. Check Super Admin allocation."
        );
        return;
      }
      setActiveEditorStaff(res.staff);
      setShowEditAuthModal(false);
      setEditPasswordInput("");
      setIsEditing(true);
      setIsSidebarCollapsed(true);
      if (activeModule !== "chrome") {
        setPreviewRoute(routeForModule(activeModule));
      }
      showToast(
        `Edit unlocked for ${res.staff.fullName} (${res.staff.staffId}).`
      );
    } finally {
      setVerifyingEditAuth(false);
    }
  };

  // Auto-lock editor immediately if timed credentials allotted by Super Admin expire
  useEffect(() => {
    if (
      !isEditing ||
      !activeEditorStaff ||
      activeEditorStaff.validityType !== "expires_at" ||
      !activeEditorStaff.expiresAt
    ) {
      return;
    }
    const expMs = new Date(activeEditorStaff.expiresAt).getTime();
    const timer = window.setInterval(() => {
      if (Date.now() >= expMs) {
        setIsEditing(false);
        setActiveEditorStaff(null);
        setIsSidebarCollapsed(false);
        showToast("Staff edit credentials expired. Fields re-locked.");
      }
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isEditing, activeEditorStaff]);

  const handleExitEdit = (discardUnsaved = true) => {
    if (discardUnsaved && hasUnsavedChanges) {
      const reverted = loadCMSData();
      setDraft(reverted);
      setJsonText(JSON.stringify(reverted, null, 2));
      setUndoStack([]);
      setRedoStack([]);
    }
    setIsEditing(false);
    setActiveEditorStaff(null);
    setIsSidebarCollapsed(false);
  };

  const handleSaveAndPublish = async () => {
    setSaving(true);
    try {
      let payload = draft;
      if (editorMode === "json") {
        payload = JSON.parse(jsonText) as CMSData;
      }
      const nextPayload: CMSData = {
        ...payload,
        status: docStatus,
        lastPublished: new Date().toISOString(),
      };
      const localSaved = saveCMSData(nextPayload);
      setDraft(localSaved);
      setSavedSnapshot(JSON.stringify(localSaved));

      const ok = await saveAdminCMS(token, localSaved);
      if (ok) {
        showToast("Saved & published to main website + database.");
      } else {
        showToast("Saved & published live on main website (client storage).");
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Invalid JSON or save error.");
    } finally {
      setSaving(false);
    }
  };

  const handleResetAll = async () => {
    const fresh = resetCMSData();
    setDraft(fresh);
    setSavedSnapshot(JSON.stringify(fresh));
    try {
      await resetAdminCMS(token);
      showToast("Reset to factory defaults on client & server.");
    } catch {
      showToast("Reset to factory defaults locally.");
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = importCMSData(text);
      if (!imported) throw new Error("Invalid CMS JSON format.");
      setDraft(imported);
      setSavedSnapshot(JSON.stringify(imported));
      showToast("Imported CMS JSON and synced live.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to import JSON.");
    }
  };

  const PAGES_TREE: ModuleNavItem[] = [
    { id: "about", label: "About Us", icon: Building2 },
    { id: "services", label: "Services", icon: Sliders, badge: String(draft.servicesCatalog.length) },
    { id: "case-studies", label: "Case Studies", icon: FolderKanban, badge: String(draft.caseStudiesCatalog.length) },
    { id: "careers", label: "Careers", icon: Briefcase, badge: String(draft.careersCatalog.length) },
    { id: "blogs", label: "Blogs", icon: FileText, badge: String(draft.blogsCatalog.length) },
    { id: "contact", label: "Contact", icon: Mail },
    { id: "chrome", label: "Navbar & Footer", icon: LayoutGrid },
  ];

  const OPS_TREE: ModuleNavItem[] = [
    { id: "requests", label: "Incoming Requests", icon: Mail },
    { id: "sitemaps", label: "Sitemaps & SEO", icon: MapIcon },
    { id: "chatbot", label: "Chatbot & LLM", icon: Bot },
    { id: "notifications", label: "Send Notification", icon: Bell },
  ];

  const ALL_ITEMS: ModuleNavItem[] = [
    { id: "home", label: "Home Page", icon: Home },
    ...PAGES_TREE,
    ...OPS_TREE,
  ];
  const activeItemMeta =
    ALL_ITEMS.find((i) => i.id === activeModule) ?? ALL_ITEMS[0];

  const isCmsModule =
    activeModule !== "requests" && activeModule !== "notifications";

  const selectModule = (id: AdminModuleId) => {
    setActiveModule(id);
    setIsMobileSidebarOpen(false);
    if (id !== "chrome" && id !== "requests" && id !== "notifications") {
      setPreviewRoute(routeForModule(id));
    }
  };

  const handleHamburgerClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setIsMobileSidebarOpen((v) => !v);
    } else {
      setIsSidebarCollapsed((v) => !v);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-[#0D1328]">
      {/* Mobile Drawer Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-[1px] md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* FIXED LEFT SIDEBAR (Deep Navy Governance UI matching reference) */}
      <aside
        aria-label="Admin sidebar navigation"
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-white/10 bg-gradient-to-b from-[#072643] via-[#061f38] to-[#041628] text-white shadow-2xl transition-all duration-300 ease-out select-none ${
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } ${isSidebarCollapsed ? "md:w-[74px]" : "w-[272px]"}`}
      >
        {/* Top Brand Block with Three-Lines Hamburger INSIDE Sidebar */}
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-3.5">
          {isSidebarCollapsed ? (
            <button
              type="button"
              onClick={handleHamburgerClick}
              aria-label="Toggle sidebar navigation"
              title="Expand sidebar with text"
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          ) : (
            <div className="flex w-full items-center justify-between gap-2 overflow-hidden">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-xs font-extrabold tracking-tight text-white shadow-inner">
                  AK
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1 text-[12.5px] font-extrabold tracking-wide text-white">
                    <span className="truncate">AXIA KAIROS</span>
                    <span className="text-[10px] font-semibold text-[#7dd3fc]">®</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[10.5px] font-semibold text-[#cde0f5]">
                    <ShieldCheck className="h-3 w-3 shrink-0 text-[#38bdf8]" />
                    <span className="truncate">Admin Panel</span>
                  </div>
                  <div className="truncate text-[8.5px] font-semibold tracking-[0.14em] text-[#7e9ab8] uppercase">
                    Enterprise Governance
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleHamburgerClick}
                aria-label="Toggle sidebar navigation"
                title="Shrink sidebar to icons only"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-[#d1dfec] transition-colors hover:bg-white/[0.16] hover:text-white"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Navigation Content (Scrollbar Hidden) */}
        <nav className="no-scrollbar flex-1 overflow-y-auto overflow-x-hidden px-3 py-3 space-y-3">
          {/* Primary Home Pill Button */}
          <div>
            <button
              type="button"
              onClick={() => selectModule("home")}
              title="Home Page"
              className={`group flex w-full items-center transition-all ${
                isSidebarCollapsed
                  ? "justify-center rounded-xl py-2.5"
                  : "gap-3 rounded-xl px-3.5 py-2.5 text-left"
              } ${
                activeModule === "home"
                  ? "border border-white/25 bg-white/[0.11] text-white shadow-sm"
                  : "border border-transparent text-[#cbd9e8] hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <Home
                className={`h-4 w-4 shrink-0 ${
                  activeModule === "home"
                    ? "text-[#38bdf8]"
                    : "text-[#8eb1d4] group-hover:text-white"
                }`}
              />
              {!isSidebarCollapsed && (
                <span className="truncate text-[13px] font-semibold">
                  Home Page
                </span>
              )}
            </button>
          </div>

          {isSidebarCollapsed ? (
            /* ICON-ONLY MODE: Grouped compact icon buttons */
            <>
              <div className="border-t border-white/10 pt-3 space-y-1.5">
                {PAGES_TREE.map((item) => {
                  const Icon = item.icon;
                  const active = activeModule === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectModule(item.id)}
                      title={item.label}
                      className={`relative mx-auto flex h-10 w-full items-center justify-center rounded-xl transition-all ${
                        active
                          ? "border border-white/25 bg-white/[0.12] text-[#38bdf8] shadow-sm"
                          : "border border-transparent text-[#9bb8d6] hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-white/10 pt-3 space-y-1.5">
                {OPS_TREE.map((item) => {
                  const Icon = item.icon;
                  const active = activeModule === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectModule(item.id)}
                      title={item.label}
                      className={`relative mx-auto flex h-10 w-full items-center justify-center rounded-xl transition-all ${
                        active
                          ? "border border-white/25 bg-white/[0.12] text-[#38bdf8] shadow-sm"
                          : "border border-transparent text-[#9bb8d6] hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            /* EXPANDED TREE MODE: Matching Curved Tree Branch UI */
            <>
              {/* Group 1: PAGES & CONTENT */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenGroups((g) => ({ ...g, pages: !g.pages }))
                  }
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[11px] font-bold tracking-[0.1em] text-[#a7c0d8] uppercase hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-[#7ea6cc]" />
                    <span>Pages &amp; Content</span>
                  </span>
                  {openGroups.pages ? (
                    <ChevronDown className="h-3.5 w-3.5 text-[#7ea6cc]" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-[#7ea6cc]" />
                  )}
                </button>

                {openGroups.pages && (
                  <div className="mt-1 ml-4 pl-0 space-y-0.5">
                    {PAGES_TREE.map((item, idx) => {
                      const Icon = item.icon;
                      const active = activeModule === item.id;
                      const isLast = idx === PAGES_TREE.length - 1;
                      return (
                        <div key={item.id} className="relative flex items-center">
                          {/* Vertical continuation line except below the last curved branch */}
                          {!isLast && (
                            <span className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-white/15" />
                          )}
                          {/* Curved L-branch connector */}
                          <span className="pointer-events-none h-5 w-4 self-start rounded-bl-lg border-b border-l border-white/15" />

                          <button
                            type="button"
                            onClick={() => selectModule(item.id)}
                            className={`flex flex-1 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] font-medium transition-all ${
                              active
                                ? "border border-white/20 bg-white/[0.11] font-semibold text-white shadow-sm"
                                : "border border-transparent text-[#d1dfec] hover:bg-white/[0.06] hover:text-white"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 truncate">
                              <Icon
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  active ? "text-[#38bdf8]" : "text-[#8eb1d4]"
                                }`}
                              />
                              <span className="truncate">{item.label}</span>
                            </span>
                            {item.badge && (
                              <span
                                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                  active
                                    ? "bg-[#38bdf8]/20 text-[#7dd3fc]"
                                    : "bg-white/10 text-[#b7cde3]"
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Group 2: OPERATIONS & AI */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenGroups((g) => ({ ...g, ops: !g.ops }))}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[11px] font-bold tracking-[0.1em] text-[#a7c0d8] uppercase hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <Wrench className="h-4 w-4 text-[#7ea6cc]" />
                    <span>Operations &amp; AI</span>
                  </span>
                  {openGroups.ops ? (
                    <ChevronDown className="h-3.5 w-3.5 text-[#7ea6cc]" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-[#7ea6cc]" />
                  )}
                </button>

                {openGroups.ops && (
                  <div className="mt-1 ml-4 pl-0 space-y-0.5">
                    {OPS_TREE.map((item, idx) => {
                      const Icon = item.icon;
                      const active = activeModule === item.id;
                      const isLast = idx === OPS_TREE.length - 1;
                      return (
                        <div key={item.id} className="relative flex items-center">
                          {!isLast && (
                            <span className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-white/15" />
                          )}
                          <span className="pointer-events-none h-5 w-4 self-start rounded-bl-lg border-b border-l border-white/15" />

                          <button
                            type="button"
                            onClick={() => selectModule(item.id)}
                            className={`flex flex-1 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] font-medium transition-all ${
                              active
                                ? "border border-white/20 bg-white/[0.11] font-semibold text-white shadow-sm"
                                : "border border-transparent text-[#d1dfec] hover:bg-white/[0.06] hover:text-white"
                            }`}
                          >
                            <Icon
                              className={`h-3.5 w-3.5 shrink-0 ${
                                active ? "text-[#38bdf8]" : "text-[#8eb1d4]"
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </nav>

        {/* Bottom Pinned Footer: State Switcher & Sign Out */}
        <div className="shrink-0 border-t border-white/10 p-3 space-y-2.5">
          {!isSidebarCollapsed ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-bold tracking-wider text-[#9bb8d6] uppercase">
                <span>State</span>
                <span className="text-[9px] font-normal text-[#7e9ab8]">
                  {new Date(draft.lastPublished).toLocaleTimeString()}
                </span>
              </div>
              <div className="flex gap-1.5">
                {(["published", "draft"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setDocStatus(st)}
                    className={`flex-1 rounded-lg py-1 text-[10px] font-bold uppercase transition-colors ${
                      docStatus === st
                        ? "bg-[#38bdf8] text-[#041729]"
                        : "bg-white/10 text-[#cbd9e8] hover:bg-white/15"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                setDocStatus((s) => (s === "published" ? "draft" : "published"))
              }
              title={`Document state: ${docStatus} (click to toggle)`}
              className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06]"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  docStatus === "published" ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
            </button>
          )}

          <button
            type="button"
            onClick={onLogout}
            title="Sign Out Admin"
            className={`flex w-full items-center rounded-xl py-2.5 text-xs font-semibold text-[#d1dfec] transition-colors hover:bg-white/[0.08] hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-center gap-2.5 px-3"
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0 text-[#8eb1d4]" />
            {!isSidebarCollapsed && <span>Sign Out Admin</span>}
          </button>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT AREA (Offsets cleanly for fixed sidebar width) */}
      <div
        className={`flex min-h-screen flex-col transition-all duration-300 ease-out ${
          isSidebarCollapsed ? "md:pl-[74px]" : "md:pl-[272px]"
        }`}
      >
        {/* Top Action Bar */}
        <header className="sticky top-0 z-20 border-b border-[#e3e7f0] bg-white/95 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              {/* Mobile-only Hamburger Drawer Trigger (Desktop toggle stays inside sidebar) */}
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen((v) => !v)}
                aria-label="Open mobile navigation drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d9deea] bg-white text-[#0D1328] transition-colors hover:bg-[#f4f7fb] md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5">
                <h1 className="text-base font-bold text-[#0D1328]">
                  {activeItemMeta.label}
                </h1>
                <span className="hidden sm:inline-flex items-center rounded-full bg-[#e0f2fe] px-2.5 py-0.5 text-[11px] font-semibold text-[#0369a1]">
                  Admin Console
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isCmsModule && (
                <div className="inline-flex rounded-lg border border-[#d9deea] bg-[#f8f9fc] p-0.5">
                  <button
                    type="button"
                    onClick={() => setEditorMode("visual")}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                      editorMode === "visual"
                        ? "bg-white text-[#0D1328] shadow-2xs"
                        : "text-[#66758A]"
                    }`}
                  >
                    Visual Editor
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorMode("json")}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                      editorMode === "json"
                        ? "bg-white text-[#0D1328] shadow-2xs"
                        : "text-[#66758A]"
                    }`}
                  >
                    <Code2 className="h-3 w-3" /> Raw JSON
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => exportCMSData(draft)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9deea] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0D1328] hover:bg-[#f8f9fc]"
                title="Export CMS Backup JSON"
              >
                <Download className="h-3.5 w-3.5" /> Export
              </button>

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#d9deea] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0D1328] hover:bg-[#f8f9fc]">
                <Upload className="h-3.5 w-3.5" /> Import
                <input
                  type="file"
                  accept="application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9deea] bg-white px-2.5 py-1.5 text-xs font-medium text-[#66758A] hover:bg-red-50 hover:text-red-600"
                title="Reset to Factory Defaults"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>

              <a
                href={previewRoute}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9deea] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0D1328] hover:bg-[#f8f9fc]"
              >
                <Globe className="h-3.5 w-3.5" /> View Live
                <ExternalLink className="h-3 w-3 text-[#8a94a6]" />
              </a>

              {isCmsModule && !isEditing && (
                <button
                  type="button"
                  onClick={handleStartEdit}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#072643] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0d3a64]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Start Edit
                </button>
              )}

              {isCmsModule && isEditing && (
                <>
                  {activeEditorStaff && (
                    <span
                      title={
                        activeEditorStaff.validityType === "lifetime"
                          ? "Lifetime active editor access"
                          : `Expires ${activeEditorStaff.expiresAt}`
                      }
                      className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800"
                    >
                      <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{activeEditorStaff.staffId}</span>
                      {activeEditorStaff.validityType === "lifetime" ? (
                        <InfinityIcon className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-amber-600" />
                      )}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleExitEdit(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9deea] bg-white px-3 py-1.5 text-xs font-semibold text-[#455469] hover:bg-slate-100 hover:text-[#0D1328]"
                  >
                    <X className="h-3.5 w-3.5" />
                    {hasUnsavedChanges ? "Cancel Edit" : "Exit Edit"}
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveAndPublish}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#4945ff] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#3a36db] disabled:opacity-60"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {saving ? "Publishing..." : "Save & Publish"}
                  </button>
                </>
              )}
            </div>
          </div>
        </header>

        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-xs font-semibold text-emerald-700 shadow-lg">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {toast}
          </div>
        )}

        {/* Super Admin Issued Staff Credentials Modal for Start Edit */}
        {showEditAuthModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Edit Authorization Required"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#041628]/65 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#d6dce8] bg-white shadow-2xl">
              <div className="bg-gradient-to-r from-[#072643] to-[#0D1328] px-6 py-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Super Admin Governance Gate
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowEditAuthModal(false)}
                    className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="mt-3 text-lg font-bold">
                  Authorize Start Edit
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Enter the active Editor Staff ID &amp; Password allotted from the Super Admin mobile app.
                </p>
              </div>

              <form onSubmit={handleConfirmStartEdit} className="space-y-4 p-6">
                {editAuthError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    <span>{editAuthError}</span>
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#455469]">
                    Staff ID
                  </label>
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#66758A]" />
                    <input
                      type="text"
                      required
                      autoFocus
                      value={editStaffIdInput}
                      onChange={(e) => setEditStaffIdInput(e.target.value)}
                      placeholder="e.g., AK-ED-001"
                      className="h-10 w-full rounded-xl border border-[#d9deea] bg-[#f8f9fc] pl-9 pr-3 text-sm text-[#0D1328] focus:border-[#072643] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#455469]">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#66758A]" />
                    <input
                      type={showEditPassword ? "text" : "password"}
                      required
                      value={editPasswordInput}
                      onChange={(e) => setEditPasswordInput(e.target.value)}
                      placeholder="Enter staff password"
                      className="h-10 w-full rounded-xl border border-[#d9deea] bg-[#f8f9fc] pl-9 pr-10 text-sm text-[#0D1328] focus:border-[#072643] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowEditPassword((v) => !v)}
                      className="absolute right-2.5 top-2.5 rounded p-0.5 text-[#66758A] hover:text-[#0D1328]"
                    >
                      {showEditPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowEditAuthModal(false)}
                    className="rounded-xl border border-[#d9deea] px-4 py-2 text-xs font-semibold text-[#455469] hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={verifyingEditAuth}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#072643] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0d3a64] disabled:opacity-60"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {verifyingEditAuth ? "Verifying..." : "Verify & Start Edit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Main Scrollable Content (Splits Side-by-Side with Live Preview during Edit Mode) */}
        <main className="flex-1 p-4 sm:p-6">
          <div
            className={
              isCmsModule && isEditing
                ? "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
                : "mx-auto max-w-[1380px]"
            }
          >
            <div
              className={
                isCmsModule && isEditing ? "lg:col-span-6 space-y-4" : "space-y-4"
              }
            >
              {isCmsModule && !isEditing && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d9deea] bg-white px-4 py-3 shadow-2xs">
                  <div className="flex items-center gap-2.5 text-xs text-[#455469]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-[#072643]">
                      <Lock className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <span className="font-bold text-[#0D1328]">
                        Fields Locked (Read-Only)
                      </span>
                      <span className="ml-2 hidden sm:inline">
                        Press <strong>Start Edit</strong> to unlock fields, shrink navigation, and preview changes live alongside your website.
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartEdit}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#072643] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0d3a64]"
                  >
                    <Pencil className="h-3 w-3" /> Start Edit
                  </button>
                </div>
              )}

              {isCmsModule ? (
                <fieldset
                  disabled={!isEditing}
                  data-editor-locked={!isEditing ? "true" : "false"}
                  className="m-0 min-w-0 border-0 p-0"
                >
                  {editorMode === "json" ? (
                    <div className="rounded-xl border border-[#e3e7f0] bg-white p-5">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0D1328]">
                          Full CMS Document JSON (Edit &amp; Click Save &amp; Publish)
                        </span>
                      </div>
                      <textarea
                        value={jsonText}
                        onChange={(e) => setJsonText(e.target.value)}
                        rows={32}
                        className="w-full rounded-lg border border-[#d9deea] bg-[#0D1328] p-4 font-mono text-[11px] leading-relaxed text-[#e8eef8] focus:outline-none"
                      />
                    </div>
                  ) : (
                    <>
                      {activeModule === "home" && (
                        <HomeEditor cmsData={draft} onUpdate={commitDraft} />
                      )}
                      {activeModule === "about" && (
                        <AboutEditor cmsData={draft} onUpdate={commitDraft} />
                      )}
                      {activeModule === "services" && (
                        <ServicesEditor draft={draft} onChange={commitDraft} />
                      )}
                      {activeModule === "case-studies" && (
                        <CaseStudiesEditor draft={draft} onChange={commitDraft} />
                      )}
                      {activeModule === "careers" && (
                        <CareersEditor draft={draft} onChange={commitDraft} />
                      )}
                      {activeModule === "blogs" && (
                        <BlogsEditor draft={draft} onChange={commitDraft} />
                      )}
                      {activeModule === "contact" && (
                        <ContactEditor cmsData={draft} onUpdate={commitDraft} />
                      )}
                      {activeModule === "chrome" && (
                        <GlobalChromeEditor cmsData={draft} onUpdate={commitDraft} />
                      )}
                      {activeModule === "sitemaps" && (
                        <SitemapEditor draft={draft} onChange={commitDraft} />
                      )}
                      {activeModule === "chatbot" && (
                        <ChatbotEditor draft={draft} onChange={commitDraft} />
                      )}
                    </>
                  )}
                </fieldset>
              ) : (
                <>
                  {activeModule === "requests" && (
                    <IncomingRequestsPanel token={token} />
                  )}
                  {activeModule === "notifications" && (
                    <SendNotificationPanel token={token} />
                  )}
                </>
              )}
            </div>

            {/* Right Exact Website Live Preview Pane (Shown when Editing) */}
            {isCmsModule && isEditing && (
              <div className="lg:col-span-6 lg:sticky lg:top-[76px] h-[680px] lg:h-[calc(100vh-96px)]">
                <LivePreviewPane
                  draft={draft}
                  onDraftChange={commitDraft}
                  route={previewRoute}
                  onRouteChange={setPreviewRoute}
                  hasUnsavedChanges={hasUnsavedChanges}
                  onSaveAndPublish={handleSaveAndPublish}
                  saving={saving}
                  canUndo={undoStack.length > 0}
                  canRedo={redoStack.length > 0}
                  onUndo={handleUndo}
                  onRedo={handleRedo}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
