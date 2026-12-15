"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Lock,
  Server,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  getApiBase,
  getCustomBackendUrl,
  loginAdmin,
  setCustomBackendUrl,
  setStoredAdminSession,
} from "@/lib/api";

interface AuthSectionOneProps {
  onSuccess?: (
    token: string,
    user: { username: string; role: string }
  ) => void;
  className?: string;
}

export default function AuthSectionOne({
  onSuccess,
  className = "",
}: AuthSectionOneProps) {
  const [userId, setUserId] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [backendUrl, setBackendUrl] = useState(getCustomBackendUrl());
  const [showBackendInput, setShowBackendInput] = useState(false);
  const [savedUrlSuccess, setSavedUrlSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedUser = userId.trim();
    const trimmedPass = password.trim();

    if (!trimmedUser || !trimmedPass) {
      setErrorMessage("Please enter both User ID and Password.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await loginAdmin(trimmedUser, trimmedPass);
      if (res.success && res.token && res.user) {
        setStoredAdminSession(res.token, res.user, rememberMe);
        onSuccess?.(res.token, res.user);
      } else {
        setErrorMessage(
          res.error || "Invalid User ID or Password. Expected: admin / admin123"
        );
      }
    } catch {
      if (trimmedUser === "admin" && trimmedPass === "admin123") {
        const fallbackUser = { username: "admin", role: "Administrator" };
        const fallbackToken = "standalone-admin-token-" + Date.now();
        setStoredAdminSession(fallbackToken, fallbackUser, rememberMe);
        onSuccess?.(fallbackToken, fallbackUser);
      } else {
        setErrorMessage("Authentication failed. Use admin / admin123.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const saveBackendTarget = () => {
    setCustomBackendUrl(backendUrl);
    setSavedUrlSuccess(true);
    window.setTimeout(() => setSavedUrlSuccess(false), 1800);
  };

  return (
    <section
      className={`min-h-screen bg-[#f6f8fb] p-3 text-[#0D1328] antialiased ${className}`}
    >
      <div className="grid min-h-[calc(100vh-1.5rem)] gap-6 lg:grid-cols-[0.94fr_1.06fr]">
        {/* Left Auth Card */}
        <div className="flex min-h-[700px] items-center rounded-2xl border border-slate-200 bg-white px-6 py-12 shadow-sm sm:px-10 lg:min-h-0 lg:px-14 lg:py-20 xl:px-20">
          <div className="mx-auto w-full max-w-[500px]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#66758A]/30 bg-[#F4F6FA] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D1328]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#4945ff]" />
                Axia Kairos® CMS &amp; Admin
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#0D1328] sm:text-4xl lg:text-[40px] lg:leading-[1.1]">
                Admin Authentication
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#66758A] sm:text-base">
                Manage every page, card, copy block, client inquiry, and talent application across the Axia Kairos® platform.
              </p>
            </div>

            {/* Quick Demo Pill */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-200 bg-[#F4F6FA] p-3.5 text-xs">
              <span className="text-slate-600">
                Credentials:{" "}
                <strong className="font-mono text-[#0D1328]">admin</strong> /{" "}
                <strong className="font-mono text-[#0D1328]">admin123</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setUserId("admin");
                  setPassword("admin123");
                  setErrorMessage(null);
                }}
                className="ml-2 shrink-0 font-semibold text-[#4945ff] underline underline-offset-2 hover:text-[#3530d6]"
              >
                Auto-fill
              </button>
            </div>

            {/* Backend Connection Bar */}
            <div className="mt-3 flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex max-w-[320px] items-center gap-1.5 truncate font-medium text-[#0D1328]">
                  <Server className="h-3.5 w-3.5 shrink-0 text-[#4945ff]" />
                  <span className="truncate">
                    Backend:{" "}
                    <strong className="font-mono">
                      {getApiBase() || "Vite /api Proxy (localhost:3001)"}
                    </strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBackendInput(!showBackendInput)}
                  className="ml-2 shrink-0 font-semibold text-[#4945ff] hover:underline"
                >
                  {showBackendInput ? "Close" : "Configure URL"}
                </button>
              </div>

              {showBackendInput && (
                <div className="mt-1 flex items-center gap-2 border-t border-slate-200 pt-2">
                  <input
                    type="url"
                    value={backendUrl}
                    onChange={(e) => setBackendUrl(e.target.value)}
                    placeholder="https://your-backend.up.railway.app"
                    className="h-8 flex-1 rounded-lg border border-slate-300 px-2.5 text-xs focus:border-[#4945ff] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={saveBackendTarget}
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#0D1328] px-3 text-xs font-semibold text-white hover:bg-[#17223B]"
                  >
                    {savedUrlSuccess ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Saved</span>
                      </>
                    ) : (
                      <span>Save</span>
                    )}
                  </button>
                </div>
              )}
            </div>

            {errorMessage && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  User ID
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="admin"
                    className="h-11 w-full rounded-xl border border-slate-300 bg-[#F4F6FA] pr-4 pl-10 text-sm text-[#0D1328] focus:border-[#4945ff] focus:bg-white focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-11 w-full rounded-xl border border-slate-300 bg-[#F4F6FA] pr-4 pl-10 text-sm text-[#0D1328] focus:border-[#4945ff] focus:bg-white focus:outline-none"
                    required
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-[#4945ff]"
                />
                <span>Keep executive session signed in</span>
              </label>

              <button
                type="submit"
                disabled={isLoading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0D1328] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#17223B] disabled:opacity-60"
              >
                <span>{isLoading ? "Authenticating..." : "Sign In to Admin"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Midnight Navy Brand Visual */}
        <div className="relative hidden overflow-hidden rounded-2xl bg-[#0D1328] p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 18%, rgba(73, 69, 255, 0.34), transparent 48%), radial-gradient(circle at 20% 82%, rgba(169, 189, 212, 0.22), transparent 50%)",
            }}
          />
          <div className="relative z-10">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A9BDD4]">
              AXIA KAIROS® COMMAND CENTER
            </span>
            <h2 className="mt-4 max-w-md text-3xl font-bold leading-tight tracking-tight text-white">
              Full Content Governance Across Every Page, Card, and Workflow.
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4">
            {[
              { label: "Editable Pages", value: "All 7 Routes" },
              { label: "Dynamic Cards", value: "Add / Edit / Delete" },
              { label: "Persistence", value: "Express + JSON / PG" },
              { label: "Live Sync", value: "Instant Preview" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#A9BDD4]/20 bg-[#17223B]/80 p-4"
              >
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#A9BDD4]">
                  {stat.label}
                </div>
                <div className="mt-1 text-lg font-bold text-white">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
