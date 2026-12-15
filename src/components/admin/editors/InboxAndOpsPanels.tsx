import React, { useEffect, useState } from "react";
import {
  Bell,
  Briefcase,
  CheckCircle2,
  Mail,
  Plus,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { CMSData } from "@/lib/cmsStore";
import {
  deleteAdminMessage,
  fetchAdminApplications,
  fetchAdminMessages,
  fetchAdminNotifications,
  seedTestInquiry,
  sendAdminNotification,
  updateAdminApplicationStatus,
  updateAdminMessageStatus,
  type ContactMessageRecord,
  type JobApplicationAdminRecord,
  type NotificationItemRecord,
} from "@/lib/api";
import {
  FieldInput,
  FieldSelect,
  FieldTextarea,
  SectionCard,
  StringListEditor,
} from "./EditorPrimitives";

/* ============================================================================
   INCOMING REQUESTS (CONTACT MESSAGES + JOB APPLICATIONS)
============================================================================ */
export const IncomingRequestsPanel: React.FC<{ token: string }> = ({ token }) => {
  const [subTab, setSubTab] = useState<"messages" | "applications">("messages");
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [applications, setApplications] = useState<JobApplicationAdminRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const loadAll = async () => {
    setLoading(true);
    setStatusNotice(null);
    try {
      const [m, a] = await Promise.all([
        fetchAdminMessages(token),
        fetchAdminApplications(token),
      ]);
      setMessages(m.messages ?? []);
      setApplications(a ?? []);
    } catch (err) {
      setStatusNotice(
        err instanceof Error ? err.message : "Failed to load backend requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [token]);

  const handleSeed = async () => {
    try {
      await seedTestInquiry(token);
      await loadAll();
      setStatusNotice("Sample inquiry seeded.");
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : "Seed failed.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e3e7f0] bg-white p-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab("messages")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              subTab === "messages"
                ? "bg-[#4945ff] text-white"
                : "bg-[#f4f6fb] text-[#455469] hover:bg-[#eaeef7]"
            }`}
          >
            <Mail className="h-3.5 w-3.5" />
            Contact & Get-In-Touch ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("applications")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              subTab === "applications"
                ? "bg-[#4945ff] text-white"
                : "bg-[#f4f6fb] text-[#455469] hover:bg-[#eaeef7]"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Job Applications ({applications.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSeed}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9deea] bg-white px-3 py-1.5 text-xs font-semibold text-[#0D1328] hover:bg-[#f8f9fc]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#4945ff]" />
            Seed Sample Inquiry
          </button>
          <button
            type="button"
            onClick={loadAll}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1328] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#172238]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {statusNotice && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-medium text-blue-800">
          {statusNotice}
        </div>
      )}

      {subTab === "messages" ? (
        <SectionCard
          title="Contact & Demo Consultation Requests"
          subtitle="All submissions from the /contact page and the Get In Touch forms across pages."
        >
          {messages.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#d9deea] p-8 text-center text-xs text-[#66758A]">
              No incoming contact messages yet. Submit the Get In Touch form or click “Seed Sample Inquiry”.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className="rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-bold text-[#0D1328]">{msg.fullName}</span>
                      <span className="ml-2 text-xs text-[#66758A]">{msg.email}</span>
                      {msg.company && (
                        <span className="ml-2 rounded bg-[#eef2ff] px-2 py-0.5 text-[10px] font-semibold text-[#4945ff]">
                          {msg.company}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={msg.status}
                        onChange={async (e) => {
                          await updateAdminMessageStatus(
                            token,
                            msg.id,
                            e.target.value as ContactMessageRecord["status"]
                          );
                          await loadAll();
                        }}
                        className="h-7 rounded border border-[#d9deea] bg-white px-2 text-[11px] font-semibold text-[#0D1328]"
                      >
                        <option value="unread">Unread</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteAdminMessage(token, msg.id);
                          await loadAll();
                        }}
                        className="rounded p-1 text-red-500 hover:bg-red-50"
                        title="Delete Message"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[#455469]">{msg.message}</p>
                  <div className="text-[10px] text-[#8a94a6]">
                    Submitted {new Date(msg.createdAt).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      ) : (
        <SectionCard
          title="Candidate Job Applications"
          subtitle="Applications submitted through /careers/:slug role detail pages."
        >
          {applications.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#d9deea] p-8 text-center text-xs text-[#66758A]">
              No job applications submitted yet.
            </div>
          ) : (
            <div className="space-y-3">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-bold text-[#0D1328]">{app.fullName}</span>
                      <span className="ml-2 text-xs text-[#66758A]">{app.email}</span>
                      <span className="ml-2 rounded bg-[#eef2ff] px-2 py-0.5 text-[10px] font-semibold text-[#4945ff]">
                        {app.jobTitle}
                      </span>
                    </div>
                    <select
                      value={app.status}
                      onChange={async (e) => {
                        await updateAdminApplicationStatus(
                          token,
                          app.id,
                          e.target.value as JobApplicationAdminRecord["status"]
                        );
                        await loadAll();
                      }}
                      className="h-7 rounded border border-[#d9deea] bg-white px-2 text-[11px] font-semibold text-[#0D1328]"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                  <div className="flex flex-wrap gap-4 text-[10px] text-[#66758A]">
                    <span>Phone: {app.phone || "N/A"}</span>
                    <span>Experience: {app.yearsOfExperience || "N/A"}</span>
                    <span>Location: {app.currentLocation || "N/A"}</span>
                    <span>Resume: {app.resumeName || "N/A"}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      )}
    </div>
  );
};

/* ============================================================================
   SITEMAPS EDITOR
============================================================================ */
export const SitemapEditor: React.FC<{
  draft: CMSData;
  onChange: (next: CMSData) => void;
}> = ({ draft, onChange }) => {
  return (
    <SectionCard
      title={`Sitemap & SEO Route Registry (${draft.sitemap.length})`}
      subtitle="Add, edit, or delete public URL routes and their SEO metadata."
      action={
        <button
          type="button"
          onClick={() =>
            onChange({
              ...draft,
              sitemap: [
                ...draft.sitemap,
                {
                  id: `route-${Date.now()}`,
                  path: "/new-route",
                  title: "New Enterprise Page",
                  description: "SEO summary for this route.",
                  priority: 0.7,
                  changefreq: "monthly",
                  enabled: true,
                },
              ],
            })
          }
          className="inline-flex items-center gap-1 rounded-lg bg-[#4945ff] px-3 py-1.5 text-xs font-semibold text-white"
        >
          <Plus className="h-3.5 w-3.5" /> Add Route
        </button>
      }
    >
      <div className="space-y-3">
        {draft.sitemap.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-xl border border-[#e3e7f0] bg-[#fbfcfe] p-3.5 space-y-2.5"
          >
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
              <div className="sm:col-span-3">
                <FieldInput
                  label="Route Path"
                  value={item.path}
                  onChange={(v) => {
                    const next = [...draft.sitemap];
                    next[idx] = { ...item, path: v };
                    onChange({ ...draft, sitemap: next });
                  }}
                />
              </div>
              <div className="sm:col-span-4">
                <FieldInput
                  label="SEO Title"
                  value={item.title}
                  onChange={(v) => {
                    const next = [...draft.sitemap];
                    next[idx] = { ...item, title: v };
                    onChange({ ...draft, sitemap: next });
                  }}
                />
              </div>
              <div className="sm:col-span-2">
                <FieldSelect
                  label="Frequency"
                  value={item.changefreq}
                  options={["daily", "weekly", "monthly"]}
                  onChange={(v) => {
                    const next = [...draft.sitemap];
                    next[idx] = {
                      ...item,
                      changefreq: v as "daily" | "weekly" | "monthly",
                    };
                    onChange({ ...draft, sitemap: next });
                  }}
                />
              </div>
              <div className="sm:col-span-2">
                <FieldInput
                  label="Priority"
                  value={String(item.priority)}
                  onChange={(v) => {
                    const num = parseFloat(v);
                    const next = [...draft.sitemap];
                    next[idx] = { ...item, priority: Number.isNaN(num) ? 0.5 : num };
                    onChange({ ...draft, sitemap: next });
                  }}
                />
              </div>
              <div className="flex items-end justify-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...draft,
                      sitemap: draft.sitemap.filter((_, i) => i !== idx),
                    })
                  }
                  className="rounded p-1.5 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <FieldInput
              label="Meta Description"
              value={item.description}
              onChange={(v) => {
                const next = [...draft.sitemap];
                next[idx] = { ...item, description: v };
                onChange({ ...draft, sitemap: next });
              }}
            />
          </div>
        ))}
      </div>
    </SectionCard>
  );
};

/* ============================================================================
   CHATBOT & LLM SETTINGS EDITOR
============================================================================ */
export const ChatbotEditor: React.FC<{
  draft: CMSData;
  onChange: (next: CMSData) => void;
}> = ({ draft, onChange }) => {
  return (
    <div className="space-y-6">
      <SectionCard
        title="AI Assistant Persona & Quick Replies"
        subtitle="Configure assistant persona name, online status, welcome copy, system prompt, and suggested replies."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FieldInput
            label="Assistant Name"
            value={draft.robot.name}
            onChange={(v) =>
              onChange({ ...draft, robot: { ...draft.robot, name: v } })
            }
          />
          <FieldSelect
            label="Operational Status"
            value={draft.robot.status}
            options={["online", "offline"]}
            onChange={(v) =>
              onChange({
                ...draft,
                robot: { ...draft.robot, status: v as "online" | "offline" },
              })
            }
          />
        </div>
        <FieldTextarea
          label="Welcome Message"
          rows={2}
          value={draft.robot.welcomeMessage}
          onChange={(v) =>
            onChange({ ...draft, robot: { ...draft.robot, welcomeMessage: v } })
          }
        />
        <FieldTextarea
          label="System Prompt"
          rows={4}
          value={draft.robot.systemPrompt}
          onChange={(v) =>
            onChange({ ...draft, robot: { ...draft.robot, systemPrompt: v } })
          }
        />
        <StringListEditor
          label="Quick Reply Pills"
          items={draft.robot.quickReplies}
          addLabel="Add Quick Reply"
          onChange={(quickReplies) =>
            onChange({ ...draft, robot: { ...draft.robot, quickReplies } })
          }
        />
      </SectionCard>

      <SectionCard
        title="LLM & Grounding Parameters"
        subtitle="Fine-tune model ID, temperature, max tokens, and citation threshold."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <FieldInput
            label="Model"
            value={draft.llm.model}
            onChange={(v) => onChange({ ...draft, llm: { ...draft.llm, model: v } })}
          />
          <FieldInput
            label="Temperature"
            value={String(draft.llm.temperature)}
            onChange={(v) =>
              onChange({
                ...draft,
                llm: { ...draft.llm, temperature: parseFloat(v) || 0.3 },
              })
            }
          />
          <FieldInput
            label="Max Tokens"
            value={String(draft.llm.maxTokens)}
            onChange={(v) =>
              onChange({
                ...draft,
                llm: { ...draft.llm, maxTokens: parseInt(v, 10) || 1024 },
              })
            }
          />
          <FieldInput
            label="Groundedness Threshold"
            value={String(draft.llm.groundednessThreshold)}
            onChange={(v) =>
              onChange({
                ...draft,
                llm: { ...draft.llm, groundednessThreshold: parseFloat(v) || 0.7 },
              })
            }
          />
        </div>
      </SectionCard>
    </div>
  );
};

/* ============================================================================
   SEND NOTIFICATION BROADCASTER
============================================================================ */
export const SendNotificationPanel: React.FC<{ token: string }> = ({ token }) => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [target, setTarget] = useState("All Enterprise Clients");
  const [notifType, setNotifType] = useState("Announcement");
  const [history, setHistory] = useState<NotificationItemRecord[]>([]);
  const [sending, setSending] = useState(false);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  const loadHistory = async () => {
    try {
      const list = await fetchAdminNotifications(token);
      setHistory(list ?? []);
    } catch {
      // backend optional offline fallback
    }
  };

  useEffect(() => {
    loadHistory();
  }, [token]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    setSending(true);
    setDoneMsg(null);
    try {
      await sendAdminNotification(token, {
        title: title.trim(),
        message: message.trim(),
        target,
        type: notifType,
        recipientsCount: 42,
      });
      setTitle("");
      setMessage("");
      setDoneMsg("Notification dispatched and logged in database.");
      await loadHistory();
    } catch (err) {
      setDoneMsg(err instanceof Error ? err.message : "Failed to dispatch.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Dispatch Operational Notification"
        subtitle="Send announcements or SLA notices to enterprise portals and audit logs."
      >
        <form onSubmit={handleSend} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FieldInput
              label="Notification Title"
              value={title}
              onChange={setTitle}
              placeholder="e.g., Q4 SAP S/4HANA Release Window"
            />
            <FieldSelect
              label="Audience Target"
              value={target}
              options={[
                "All Enterprise Clients",
                "SAP Managed Services",
                "Leadership & Delivery Leads",
              ]}
              onChange={setTarget}
            />
          </div>
          <FieldSelect
            label="Notification Category"
            value={notifType}
            options={["Announcement", "Release Window", "Portal Banner"]}
            onChange={setNotifType}
          />
          <FieldTextarea
            label="Message Body"
            rows={3}
            value={message}
            onChange={setMessage}
            placeholder="Write the update payload..."
          />
          {doneMsg && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> {doneMsg}
            </div>
          )}
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4945ff] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3a36db] disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            {sending ? "Sending..." : "Send Notification"}
          </button>
        </form>
      </SectionCard>

      <SectionCard
        title={`Dispatch History (${history.length})`}
        subtitle="Previously sent notifications recorded on the backend."
      >
        {history.length === 0 ? (
          <div className="py-4 text-center text-xs text-[#66758A]">
            No notifications dispatched yet.
          </div>
        ) : (
          <div className="space-y-2">
            {history.map((h) => (
              <div
                key={h.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-[#e3e7f0] bg-[#fbfcfe] p-3"
              >
                <div className="flex items-start gap-2.5">
                  <Bell className="mt-0.5 h-4 w-4 text-[#4945ff]" />
                  <div>
                    <div className="text-xs font-bold text-[#0D1328]">{h.title}</div>
                    <p className="mt-0.5 text-xs text-[#455469]">{h.message}</p>
                    <div className="mt-1 text-[10px] text-[#8a94a6]">
                      {h.target} · {h.type} · {new Date(h.sentAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
};
