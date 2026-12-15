import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import {
  StandardPageHero,
  type StandardHeroPageKey,
} from '@/components/StandardPageHero';
import { GetInTouchSection } from '@/components/ui/book-a-demo-1';
import { Footer } from '@/components/Footer';

interface UpcomingPageProps {
  pageKey: Extract<StandardHeroPageKey, 'case-studies' | 'careers' | 'blogs'>;
  title: string;
  eyebrow: string;
  description: string;
}

export const UpcomingPage: React.FC<UpcomingPageProps> = ({
  pageKey,
  title,
  eyebrow,
  description,
}) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B132B]">
      <Navbar />

      <main className="flex-1 w-full">
        {/* SECTION 1: Standardized Page Hero */}
        <StandardPageHero pageKey={pageKey} />

        {/* SECTION 2: Dedicated Overview Strip */}
        <section
          id={`${pageKey}Content`}
          className="border-b border-slate-200/80 bg-[#F4F6FA] px-6 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#073B3A]">
              {eyebrow}
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B132B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#172554]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-slate-50"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 3: Get In Touch */}
        <GetInTouchSection />
      </main>

      {/* SECTION 4: Footer */}
      <Footer />
    </div>
  );
};

export default UpcomingPage;
