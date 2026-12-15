import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  Cpu,
  FileText,
  GraduationCap,
  Loader2,
  Mail,
  Phone,
  Upload,
  Users,
  X,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { GetInTouchSection } from "@/components/ui/book-a-demo-1";
import { Footer } from "@/components/Footer";
import {
  submitApplication,
  type CareerTrack,
} from "@/data/careersCatalog";
import { useCMS } from "@/lib/cmsStore";

const COUNTRY_DIAL_CODES = [
  { code: "+91", label: "IN +91" },
  { code: "+1", label: "US/CA +1" },
  { code: "+971", label: "UAE +971" },
  { code: "+44", label: "UK +44" },
  { code: "+65", label: "SG +65" },
  { code: "+61", label: "AU +61" },
];

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

function getTrackIcon(track: CareerTrack) {
  switch (track) {
    case "Consulting & Solutions":
      return Cpu;
    case "Early Talent & Campus":
      return GraduationCap;
    default:
      return Users;
  }
}

export const CareerDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const cms = useCMS();
  const CATALOG_JOBS = cms.careersCatalog;

  const catalogItem =
    CATALOG_JOBS.find((item) => item.slug === slug) ?? CATALOG_JOBS[0];
  const { job } = catalogItem;
  const Icon = getTrackIcon(catalogItem.track);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [currentLocation, setCurrentLocation] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");
  const [linkedInUrl, setLinkedInUrl] = useState("");
  const [consent, setConsent] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [formError, setFormError] = useState("");
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "success"
  >("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setSubmitStatus("idle");
    setFormError("");
    setSubmitMessage("");
  }, [slug]);

  const scrollToApply = () => {
    const el = document.getElementById("applyForm");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    navigate("/contact");
  };

  const handleFileChange = (file: File | undefined) => {
    setFormError("");
    if (!file) {
      setResumeFile(null);
      return;
    }
    const ext = "." + (file.name.split(".").pop() || "").toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFormError("Please upload your Resume/CV in PDF, DOC, or DOCX format.");
      setResumeFile(null);
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFormError("Resume file size must be under 5 MB.");
      setResumeFile(null);
      return;
    }
    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!fullName.trim()) {
      setFormError("Full Name is required.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setFormError("Please enter a valid Email Address.");
      return;
    }
    if (!phone.trim()) {
      setFormError("Mobile Number is required.");
      return;
    }
    if (!resumeFile) {
      setFormError("Please attach your Resume/CV (PDF or DOCX).");
      return;
    }
    if (!consent) {
      setFormError(
        "Please accept the Axia Kairos Terms of Use and Privacy Policy."
      );
      return;
    }

    setSubmitStatus("submitting");
    try {
      const res = await submitApplication({
        jobSlug: job.slug,
        jobTitle: job.title,
        fullName: fullName.trim(),
        email: email.trim(),
        countryCode,
        phone: phone.trim(),
        currentLocation: currentLocation.trim() || job.location,
        yearsOfExperience: yearsOfExperience.trim() || job.experience,
        linkedInUrl: linkedInUrl.trim() || undefined,
        resumeFile,
        consent,
      });
      setSubmitStatus("success");
      setSubmitMessage(res.message);
    } catch (err) {
      setSubmitStatus("idle");
      setFormError(
        err instanceof Error
          ? err.message
          : "Unable to submit application. Please try again."
      );
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F4F6FA] text-[#0D1328]">
      <Navbar />

      {/* Top Solid Navy Banner matching ServiceDetailPage & CaseStudyDetailPage */}
      <section className="w-full bg-[#0D1328] pt-[78px] text-white">
        <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10 sm:py-11">
          <Link
            to="/careers"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#A9BDD4] transition-colors hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back to Careers</span>
          </Link>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#A9BDD4]/25 bg-[#17223B] text-[#A9BDD4]">
              <Icon className="h-6 w-6" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#66758A]/50 bg-[#17223B] px-3 py-0.5 text-[11px] font-medium text-[#A9BDD4]">
                  {job.department}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#66758A]/35 bg-[#17223B]/60 px-3 py-0.5 text-[11px] font-medium text-[#A9BDD4]/90">
                  {job.location} &middot; {job.employmentType}
                </span>
              </div>

              <h1 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[34px]">
                {job.title}
              </h1>

              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#A9BDD4]/90 sm:text-[14.5px]">
                Experience: {job.experience} &middot; Published:{" "}
                {job.publishedOn}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content Area: Left Stacked White Cards | Right Sticky Overview & Apply CTA */}
      <main className="w-full flex-1">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-7 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
          {/* LEFT COLUMN (8 cols): Job Details + Application Form */}
          <div className="space-y-6 lg:col-span-8">
            {/* Role Cover & Sections */}
            {job.sections.map((section, sIdx) => (
              <section
                key={section.heading}
                className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8"
              >
                <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                  {section.heading}
                </h2>

                {section.paragraphs && (
                  <div className="mt-4 space-y-3 text-[14px] leading-[1.7] text-slate-600 sm:text-[14.5px]">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}

                {sIdx === 0 && (
                  <div className="mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-[#F4F6FA]">
                    <img
                      src={catalogItem.image}
                      alt={job.title}
                      className="aspect-[16/7.8] w-full object-cover object-center"
                    />
                  </div>
                )}

                {section.bullets && (
                  <ul className="mt-5 space-y-2.5">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 rounded-lg border border-slate-200/75 bg-[#F4F6FA] px-4 py-3 text-[13.5px] leading-relaxed text-[#0D1328]/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#66758A]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Inline Job Application Form Card (matches axiakairos.com/careers/<slug> fields) */}
            <section
              id="applyForm"
              className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                    Apply Now
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#66758A]">
                    Submit your profile for{" "}
                    <span className="font-semibold text-[#0D1328]">
                      {job.title}
                    </span>
                    .
                  </p>
                </div>
                {job.contactEmail && (
                  <a
                    href={`mailto:${job.contactEmail}`}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0D1328] underline decoration-[#66758A]/50 underline-offset-4 hover:text-[#66758A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#66758A]" />
                    <span>{job.contactEmail}</span>
                  </a>
                )}
              </div>

              {submitStatus === "success" ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-700" />
                  <h3 className="mt-3 text-lg font-bold text-[#0D1328]">
                    Application Submitted
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-slate-600">
                    {submitMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitStatus("idle");
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setCurrentLocation("");
                      setYearsOfExperience("");
                      setLinkedInUrl("");
                      setResumeFile(null);
                      setConsent(false);
                    }}
                    className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-[#0D1328] px-5 text-[13px] font-semibold text-white hover:bg-[#17223B]"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {formError && (
                    <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0D1328]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        required
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-[#F4F6FA] px-3.5 text-[13px] text-[#0D1328] focus:border-[#0D1328] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0D1328]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-[#F4F6FA] px-3.5 text-[13px] text-[#0D1328] focus:border-[#0D1328] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0D1328]">
                        Mobile Number *
                      </label>
                      <div className="mt-1.5 flex gap-2">
                        <select
                          aria-label="Country dial code"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="h-10 rounded-lg border border-slate-300 bg-[#F4F6FA] px-2.5 text-[12.5px] font-medium text-[#0D1328] focus:border-[#0D1328] focus:bg-white focus:outline-none"
                        >
                          {COUNTRY_DIAL_CODES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Enter mobile number"
                          required
                          className="h-10 flex-1 rounded-lg border border-slate-300 bg-[#F4F6FA] px-3.5 text-[13px] text-[#0D1328] focus:border-[#0D1328] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0D1328]">
                        Current Location
                      </label>
                      <input
                        type="text"
                        value={currentLocation}
                        onChange={(e) => setCurrentLocation(e.target.value)}
                        placeholder={`e.g. Bengaluru / Toronto (${job.location})`}
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-[#F4F6FA] px-3.5 text-[13px] text-[#0D1328] focus:border-[#0D1328] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0D1328]">
                        Years of Experience
                      </label>
                      <input
                        type="text"
                        value={yearsOfExperience}
                        onChange={(e) => setYearsOfExperience(e.target.value)}
                        placeholder={`Target: ${job.experience}`}
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-[#F4F6FA] px-3.5 text-[13px] text-[#0D1328] focus:border-[#0D1328] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0D1328]">
                        LinkedIn Profile URL
                      </label>
                      <input
                        type="url"
                        value={linkedInUrl}
                        onChange={(e) => setLinkedInUrl(e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-[#F4F6FA] px-3.5 text-[13px] text-[#0D1328] focus:border-[#0D1328] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Resume/CV Upload */}
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#0D1328]">
                      Resume / CV (PDF, DOC, DOCX) *
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e.target.files?.[0])}
                      className="hidden"
                    />
                    {resumeFile ? (
                      <div className="mt-1.5 flex items-center justify-between rounded-lg border border-[#66758A]/40 bg-[#F4F6FA] px-4 py-3 text-[13px]">
                        <span className="inline-flex items-center gap-2 font-medium text-[#0D1328]">
                          <FileText className="h-4 w-4 text-[#66758A]" />
                          <span>{resumeFile.name}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setResumeFile(null);
                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                          aria-label="Remove attached file"
                          className="rounded-full p-1 text-[#66758A] hover:bg-slate-200 hover:text-[#0D1328]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-1.5 flex w-full items-center justify-center gap-2.5 rounded-lg border border-dashed border-slate-300 bg-[#F4F6FA] px-4 py-5 text-[13px] font-medium text-[#66758A] transition-colors hover:border-[#0D1328] hover:text-[#0D1328]"
                      >
                        <Upload className="h-4 w-4" />
                        <span>Attach your resume (PDF or DOCX, max 5 MB)</span>
                      </button>
                    )}
                  </div>

                  {/* Consent */}
                  <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-[12.5px] text-slate-600">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#0D1328]"
                    />
                    <span>
                      I have read and accept the Axia Kairos® Terms of Use and
                      Privacy Policy.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitStatus === "submitting"}
                    className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0D1328] px-6 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#17223B] disabled:opacity-70"
                  >
                    {submitStatus === "submitting" && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    <span>
                      {submitStatus === "submitting"
                        ? "Submitting Application..."
                        : "Submit Application"}
                    </span>
                  </button>
                </form>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN (4 cols): Sticky Role Snapshot & Quick Apply Box */}
          <aside className="lg:sticky lg:top-[96px] lg:col-span-4 lg:self-start">
            <div className="rounded-2xl border-2 border-[#0D1328]/85 bg-white p-6 shadow-[0_10px_30px_rgba(13,19,40,0.06)] sm:p-7">
              <span className="text-[12px] font-medium text-[#66758A]">
                Experience Required
              </span>

              <div className="mt-1 text-2xl font-bold tracking-tight text-[#0D1328] sm:text-[26px]">
                {job.experience}
              </div>

              <p className="mt-1 text-[12.5px] text-[#66758A]">
                {job.location} &middot; {job.employmentType}
              </p>

              <button
                type="button"
                onClick={scrollToApply}
                className="mt-6 flex h-11 w-full items-center justify-center rounded-lg bg-[#0D1328] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#17223B]"
              >
                Apply Now
              </button>

              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-[13.5px] font-semibold text-[#0D1328] transition-colors hover:bg-[#F4F6FA]"
              >
                <Phone className="h-3.5 w-3.5 text-[#66758A]" />
                <span>Talk to Recruiting</span>
              </button>

              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-[13px] text-[#0D1328]/85">
                <li className="flex items-center gap-2.5">
                  <Briefcase className="h-4 w-4 shrink-0 text-[#66758A]" />
                  <span>Department: {job.department}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                  <span>{job.noticePeriod}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                  <span>Published: {job.publishedOn}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                  <span>Global hubs: India · Canada · USA · UAE</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <GetInTouchSection />
      </main>

      <Footer />
    </div>
  );
};

export default CareerDetailPage;
