import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { StandardPageHero } from "@/components/StandardPageHero";
import { CaseStudiesCatalogSection } from "@/components/CaseStudiesCatalogSection";
import { GetInTouchSection } from "@/components/ui/book-a-demo-1";
import { Footer } from "@/components/Footer";

export const CaseStudiesPage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const targetId = hash.replace(/^#/, "");
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 120;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-slate-900 dark:bg-[#141414] dark:text-slate-100">
      <Navbar />

      <main className="w-full flex-1">
        <StandardPageHero pageKey="case-studies" />

        <CaseStudiesCatalogSection id="caseStudiesContent" />
        <GetInTouchSection />
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudiesPage;
