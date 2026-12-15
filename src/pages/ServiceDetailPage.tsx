import React, { useEffect } from "react";
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  Cloud,
  Cpu,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { GetInTouchSection } from "@/components/ui/book-a-demo-1";
import { Footer } from "@/components/Footer";
import { type PracticeArea } from "@/data/servicesCatalog";
import { useCMS } from "@/lib/cmsStore";
import { caseStudiesData } from "@/data/services";

function getPracticeIcon(area: PracticeArea) {
  switch (area) {
    case "AI, Automation & Data":
      return Cpu;
    case "SAP & Cloud Infrastructure":
      return Cloud;
    case "Cybersecurity & Managed Ops":
      return ShieldCheck;
    default:
      return Building2;
  }
}

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const cms = useCMS();
  const CATALOG_SERVICES = cms.servicesCatalog;

  const catalogItem =
    CATALOG_SERVICES.find((item) => item.slug === slug) ?? CATALOG_SERVICES[0];
  const { service } = catalogItem;
  const Icon = getPracticeIcon(catalogItem.practiceArea);

  const relatedStudies = (service.caseStudySlugs || [])
    .map((csSlug) => caseStudiesData[csSlug])
    .filter(Boolean);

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
    <div className="min-h-screen w-full bg-[#F4F6FA] text-[#0D1328] flex flex-col">
      <Navbar />

      {/* Top Solid Navy Banner matching reference UI */}
      <section className="w-full bg-[#0D1328] pt-[78px] text-white">
        <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10 sm:py-11">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#A9BDD4] transition-colors hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back to Services</span>
          </Link>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            {/* Rounded Icon Box */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#A9BDD4]/25 bg-[#17223B] text-[#A9BDD4]">
              <Icon className="h-6 w-6" />
            </div>

            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full border border-[#66758A]/50 bg-[#17223B] px-3 py-0.5 text-[11px] font-medium text-[#A9BDD4]">
                {catalogItem.category}
              </span>
              <h1 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[34px]">
                {service.title}
              </h1>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#A9BDD4]/90 sm:text-[14.5px]">
                {service.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content Area: Left Stacked White Cards | Right Sticky CTA Box */}
      <main className="flex-1 w-full">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-7 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
          {/* LEFT COLUMN (8 cols): Detailed Information Cards */}
          <div className="space-y-6 lg:col-span-8">
            {/* Card 1: What is <Service>? */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                What is {service.title}?
              </h2>

              <div className="mt-4 space-y-4 text-[14px] leading-[1.7] text-slate-600 sm:text-[14.5px]">
                {service.intro.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-[#F4F6FA]">
                <img
                  src={catalogItem.image}
                  alt={service.title}
                  className="aspect-[16/8.2] w-full object-cover object-center"
                />
              </div>
            </section>

            {/* Card 2: Why It Matters */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                Why {service.title} Matters
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#66758A]">
                {service.whyItMatters.lead}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {service.whyItMatters.items.map((w) => (
                  <div
                    key={w.title}
                    className="rounded-lg border border-slate-200/80 bg-[#F4F6FA] p-4"
                  >
                    <h3 className="text-[13.5px] font-bold text-[#0D1328]">
                      {w.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">
                      {w.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Card 3: Core Capabilities & Service Portfolio */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                Service Portfolio &amp; Capabilities
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#66758A]">
                {service.portfolio.lead}
              </p>

              <div className="mt-6 space-y-4">
                {service.portfolio.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-slate-200/85 bg-[#F4F6FA]/70 p-5"
                  >
                    <h3 className="text-[15px] font-bold text-[#0D1328]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                    <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-[12.5px] text-[#0D1328]/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#66758A]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Card 4: Structured Delivery Methodology */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                Delivery Methodology
              </h2>
              {service.methodology.lead && (
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#66758A]">
                  {service.methodology.lead}
                </p>
              )}

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {service.methodology.steps.map((step, sIdx) => (
                  <div
                    key={step.title}
                    className="flex items-start gap-3.5 rounded-lg border border-slate-200/80 bg-[#F4F6FA] p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0D1328] font-mono text-[11px] font-bold text-white">
                      0{sIdx + 1}
                    </span>
                    <div>
                      <h3 className="text-[13.5px] font-bold text-[#0D1328]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Card 5: Related Case Studies */}
            {relatedStudies.length > 0 && (
              <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
                <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                  Proven Enterprise Outcomes
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4">
                  {relatedStudies.map((cs) => (
                    <div
                      key={cs.slug}
                      className="rounded-lg border border-slate-200/80 bg-[#F4F6FA] p-5"
                    >
                      <h3 className="text-[14.5px] font-bold text-[#0D1328]">
                        {cs.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                        {cs.description}
                      </p>
                      {cs.quote && (
                        <p className="mt-3 border-t border-slate-200/80 pt-2.5 text-[12.5px] italic font-medium text-[#66758A]">
                          {cs.quote}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* RIGHT COLUMN (4 cols): Sticky Engagement & Consultation Box matching reference */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[96px] lg:self-start">
            <div className="rounded-2xl border-2 border-[#0D1328]/85 bg-white p-6 shadow-[0_10px_30px_rgba(13,19,40,0.06)] sm:p-7">
              <span className="text-[12px] font-medium text-[#66758A]">
                Engagement Scope
              </span>

              <div className="mt-1 text-2xl font-bold tracking-tight text-[#0D1328] sm:text-[26px]">
                {catalogItem.deliveryModel}
              </div>

              <p className="mt-1 text-[12.5px] text-[#66758A]">
                Tailored enterprise SLA &middot; {catalogItem.platform}
              </p>

              {/* Primary Solid Button */}
              <button
                type="button"
                onClick={scrollToGetInTouch}
                className="mt-6 flex h-11 w-full items-center justify-center rounded-lg bg-[#0D1328] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#17223B]"
              >
                Get Started Today
              </button>

              {/* Secondary Outlined Button */}
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-[13.5px] font-semibold text-[#0D1328] transition-colors hover:bg-[#F4F6FA]"
              >
                <Phone className="h-3.5 w-3.5 text-[#66758A]" />
                <span>Free Consultation</span>
              </button>

              {/* Key Highlights Checklist */}
              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-[13px] text-[#0D1328]/85">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                  <span>{catalogItem.deliveryLabel}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                  <span>
                    {catalogItem.portfolioCount} core capability workstreams
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                  <span>
                    {service.methodology.steps.length}-phase execution
                    methodology
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                  <span>Dedicated Axia Kairos® principal advisor</span>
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

export default ServiceDetailPage;
