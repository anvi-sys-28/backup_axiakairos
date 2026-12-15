import React, { useEffect } from "react";
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  Cloud,
  Layers,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { GetInTouchSection } from "@/components/ui/book-a-demo-1";
import { Footer } from "@/components/Footer";
import { type CaseStudyFocusArea } from "@/data/caseStudiesCatalog";
import { useCMS } from "@/lib/cmsStore";

function getFocusIcon(area: CaseStudyFocusArea) {
  switch (area) {
    case "Cloud & Data Modernization":
      return Cloud;
    case "SAP S/4HANA & Integration":
      return Layers;
    case "Automation, Compliance & QA":
      return ShieldCheck;
    default:
      return BarChart3;
  }
}

export const CaseStudyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const cms = useCMS();
  const CATALOG_CASE_STUDIES = cms.caseStudiesCatalog;

  const catalogItem =
    CATALOG_CASE_STUDIES.find((item) => item.slug === slug) ??
    CATALOG_CASE_STUDIES[0];
  const { caseStudy } = catalogItem;
  const Icon = getFocusIcon(catalogItem.focusArea);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  const scrollToGetInTouch = () => {
    const el = document.getElementById("getInTouch");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    navigate("/contact");
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F4F6FA] text-[#0D1328]">
      <Navbar />

      {/* Top Solid Navy Banner matching ServiceDetailPage & Reference Layout */}
      <section className="w-full bg-[#0D1328] pt-[78px] text-white">
        <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10 sm:py-11">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#A9BDD4] transition-colors hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#A9BDD4]/25 bg-[#17223B] text-[#A9BDD4]">
              <Icon className="h-6 w-6" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#66758A]/50 bg-[#17223B] px-3 py-0.5 text-[11px] font-medium text-[#A9BDD4]">
                  {caseStudy.industry}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#66758A]/35 bg-[#17223B]/60 px-3 py-0.5 text-[11px] font-medium text-[#A9BDD4]/90">
                  Published {caseStudy.publishedOn}
                </span>
              </div>

              <h1 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[32px]">
                {caseStudy.title}
              </h1>

              <p className="mt-2 text-[13.5px] leading-relaxed text-[#A9BDD4]/90 sm:text-[14.5px]">
                &ldquo;{caseStudy.pullQuote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content Area: Left Stacked White Cards | Right Sticky Impact & Consultation Box */}
      <main className="w-full flex-1">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-7 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
          {/* LEFT COLUMN (8 cols): Case Study Narrative Cards */}
          <div className="space-y-6 lg:col-span-8">
            {/* Card 1: Executive Overview + Cover Visual */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                Executive Overview
              </h2>

              <div className="mt-4 space-y-4 text-[14px] leading-[1.7] text-slate-600 sm:text-[14.5px]">
                {caseStudy.introduction.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-[#F4F6FA]">
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="aspect-[16/8.2] w-full object-cover object-center"
                />
              </div>

              {caseStudy.pullQuote && (
                <blockquote className="mt-6 rounded-lg border-l-4 border-[#0D1328] bg-[#F4F6FA] px-5 py-4 text-[13.5px] font-medium italic leading-relaxed text-[#0D1328]/90">
                  &ldquo;{caseStudy.pullQuote}&rdquo;
                </blockquote>
              )}
            </section>

            {/* Card 2: Business Challenge */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                Business Challenge
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#66758A]">
                {caseStudy.businessChallenge.lead}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3">
                {caseStudy.businessChallenge.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-slate-200/80 bg-[#F4F6FA] p-4 text-[13.5px] leading-relaxed text-[#0D1328]/90"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0D1328] font-mono text-[11px] font-bold text-white">
                      0{idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Card 3: Solution Implemented */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                Solution Implemented
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#66758A]">
                {caseStudy.solution.lead}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {caseStudy.solution.items.map((item, idx) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-slate-200/85 bg-[#F4F6FA]/80 p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0D1328] font-mono text-[10.5px] font-bold text-white">
                        0{idx + 1}
                      </span>
                      <h3 className="text-[14px] font-bold text-[#0D1328]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Card 4: Results & Business Impact */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                Results &amp; Business Impact
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#66758A]">
                {caseStudy.results.lead}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {caseStudy.results.items.map((res) => (
                  <div
                    key={res.title}
                    className="flex flex-col justify-between rounded-lg border border-slate-200/80 bg-[#F4F6FA] p-5"
                  >
                    <div>
                      {res.metric && (
                        <div className="mb-2 inline-flex items-center rounded-md bg-[#0D1328] px-2.5 py-1 font-mono text-sm font-bold text-[#A9BDD4]">
                          {res.metric}
                        </div>
                      )}
                      <h3 className="text-[14.5px] font-bold text-[#0D1328]">
                        {res.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">
                        {res.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (4 cols): Sticky Engagement & Technology Stack Card */}
          <aside className="lg:sticky lg:top-[96px] lg:col-span-4 lg:self-start">
            <div className="rounded-2xl border-2 border-[#0D1328]/85 bg-white p-6 shadow-[0_10px_30px_rgba(13,19,40,0.06)] sm:p-7">
              <span className="text-[12px] font-medium text-[#66758A]">
                Verified Outcome &middot; {catalogItem.headlineMetricLabel}
              </span>

              <div className="mt-1 text-2xl font-bold tracking-tight text-[#0D1328] sm:text-[26px]">
                {catalogItem.headlineMetric}
              </div>

              <p className="mt-1 text-[12.5px] text-[#66758A]">
                {caseStudy.industry} &middot; {caseStudy.publishedOn}
              </p>

              <button
                type="button"
                onClick={scrollToGetInTouch}
                className="mt-6 flex h-11 w-full items-center justify-center rounded-lg bg-[#0D1328] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#17223B]"
              >
                Discuss a Similar Project
              </button>

              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-[13.5px] font-semibold text-[#0D1328] transition-colors hover:bg-[#F4F6FA]"
              >
                <Phone className="h-3.5 w-3.5 text-[#66758A]" />
                <span>Free Consultation</span>
              </button>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#66758A]">
                  Technologies &amp; Services Used
                </p>
                <ul className="mt-3 space-y-2.5 text-[13px] text-[#0D1328]/85">
                  {caseStudy.technologies.map((tech) => (
                    <li key={tech} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        <GetInTouchSection />
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudyDetailPage;
