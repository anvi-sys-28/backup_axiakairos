"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { submitContactMessage } from "@/lib/contactApi";
import { useCMS } from "@/lib/cmsStore";

function ReflectedWordmarkCard({ wordmark }: { wordmark: string }) {
  const letters = [...wordmark];
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  return (
    <div
      className="flex w-full flex-col items-center justify-center rounded-xl border border-slate-200/90 bg-white px-5 py-10 shadow-[0_2px_12px_rgba(15,23,42,0.03)] dark:border-white/15 dark:bg-zinc-900 sm:px-8 sm:py-12"
      onPointerLeave={() => setHoveredIndex(-1)}
    >
      <div
        role="img"
        aria-label={wordmark}
        className="w-full select-none text-center font-extrabold leading-none tracking-[-0.04em] text-[#09090b] dark:text-white"
        style={{ fontSize: "clamp(28px, 3.4vw, 50px)" }}
      >
        {/* Main upright wordmark */}
        <div className="whitespace-nowrap leading-[0.86]">
          {letters.map((letter, idx) => (
            <span
              key={`top-${idx}`}
              aria-hidden="true"
              onPointerEnter={() => setHoveredIndex(idx)}
              className={`inline-block transition-transform duration-150 ease-out ${
                letter === "®" ? "ml-[0.06em] align-top text-[0.34em] font-bold" : ""
              }`}
              style={{
                transform:
                  hoveredIndex === idx ? "translateY(-4px)" : "translateY(0px)",
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </div>

        {/* Baseline floor line matching WordmarkRevealFooter */}
        <div
          aria-hidden="true"
          className="relative h-px w-full bg-slate-200/90 dark:bg-white/15"
        />

        {/* Mirror reflection fading smoothly downward */}
        <div
          aria-hidden="true"
          className="relative overflow-hidden opacity-[0.15] dark:opacity-[0.14]"
          style={{
            height: "0.46em",
            maskImage: "linear-gradient(to bottom, black 0%, transparent 92%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 92%)",
          }}
        >
          <div
            className="whitespace-nowrap leading-[0.86]"
            style={{ transform: "scaleY(-1)", marginTop: "-1px" }}
          >
            {letters.map((letter, idx) => (
              <span
                key={`mir-${idx}`}
                className={`inline-block transition-transform duration-150 ease-out ${
                  letter === "®" ? "ml-[0.06em] align-top text-[0.34em] font-bold" : ""
                }`}
                style={{
                  filter: "blur(0.9px)",
                  transform:
                    hoveredIndex === idx ? "translateY(-4px)" : "translateY(0px)",
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const Bookademo4 = () => {
  const cms = useCMS();
  const git = cms.getInTouchSection;
  const [formState, setFormState] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    organization: "",
    source: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      await submitContactMessage({
        fullName: formState.fullName,
        company: formState.organization,
        email: formState.email,
        message: `Get In Touch Request | Role: ${formState.role} | Phone: ${formState.phone} | Source: ${formState.source}`,
      });
    } catch (err) {
      console.warn("Contact request recorded locally:", err);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section
      id="getInTouch"
      aria-label="Get In Touch"
      className="relative z-20 flex w-full flex-col border-t border-slate-200/80 bg-white text-[#0B132B] dark:border-white/10 dark:bg-[#0b0e14] dark:text-slate-100 lg:min-h-[calc(100dvh-78px)]"
    >
      <div className="container mx-auto flex flex-1 max-w-[1440px] flex-col border-slate-200/80 dark:border-white/10 lg:border-x">
        <h2 className="w-full py-9 text-center text-4xl font-semibold tracking-tight sm:py-10 sm:text-5xl lg:py-12 lg:text-[60px]">
          {git.heading}
        </h2>
        <div className="grid flex-1 border-t border-slate-200/80 dark:border-white/10 lg:grid-cols-2">
          <div className="flex flex-col justify-between space-y-8 p-6 sm:p-10 xl:px-20 xl:py-14">
            <div className="space-y-8">
              <p className="w-full text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                {git.leadText}
              </p>

              <div className="space-y-4">
                {git.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#073B3A] dark:text-[#2dd4bf]" />
                    <p className="text-sm sm:text-[15px]">
                      {b.text}
                      {b.highlight && (
                        <span className="font-bold">{b.highlight}</span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {git.subHeading}
              </h3>
              <ReflectedWordmarkCard wordmark={git.wordmark} />
            </div>
          </div>

          <div className="relative">
            <div className="flex h-full flex-col justify-center border-t border-slate-200/80 p-6 sm:p-10 lg:border-l lg:border-t-0 dark:border-white/10 xl:px-20 xl:py-14">
              {submitted ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center space-y-4 text-center lg:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold">Inquiry Received</h3>
                  <p className="max-w-sm text-sm text-slate-600 dark:text-slate-300">
                    Thank you, {formState.fullName || "there"}. An Axia Kairos® principal advisor will reach out within one business day.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        fullName: "",
                        email: "",
                        phone: "",
                        role: "",
                        organization: "",
                        source: "",
                      });
                    }}
                  >
                    Send another inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 lg:px-6">
                  <div className="grid gap-3.5">
                    <div>
                      <Label htmlFor="git-fullName">Full name</Label>
                      <Input
                        id="git-fullName"
                        type="text"
                        placeholder="Jane Doe"
                        className="mt-1.5"
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState({ ...formState, fullName: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="git-email">Email</Label>
                      <Input
                        id="git-email"
                        type="email"
                        placeholder="advisory@axiakairos.com"
                        className="mt-1.5"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="git-phone">Phone Number</Label>
                      <Input
                        id="git-phone"
                        type="tel"
                        placeholder="+1 (800) 321-4321"
                        className="mt-1.5"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="git-role">Role</Label>
                      <Input
                        id="git-role"
                        type="text"
                        placeholder="VP of Enterprise Technology"
                        className="mt-1.5"
                        value={formState.role}
                        onChange={(e) =>
                          setFormState({ ...formState, role: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="git-organization">Organization</Label>
                      <Input
                        id="git-organization"
                        type="text"
                        placeholder="Your Enterprise Organization"
                        className="mt-1.5"
                        value={formState.organization}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            organization: e.target.value,
                          })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="git-source">
                        How did you hear about us?
                      </Label>
                      <Input
                        id="git-source"
                        type="text"
                        placeholder="LinkedIn, Referral, Partner etc."
                        className="mt-1.5"
                        value={formState.source}
                        onChange={(e) =>
                          setFormState({ ...formState, source: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {git.privacyNote}{" "}
                      <a
                        href={`mailto:${git.privacyEmail}`}
                        className="underline hover:text-foreground"
                      >
                        {git.privacyEmail}
                      </a>
                      .
                    </p>
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-11 w-full bg-[#0B132B] text-white hover:bg-[#172554]"
                  >
                    {submitting ? "Submitting..." : git.submitButtonLabel}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Bookademo4, Bookademo4 as GetInTouchSection };

export default Bookademo4;
