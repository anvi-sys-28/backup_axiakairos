import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { StandardPageHero } from '@/components/StandardPageHero';
import { ServicesCatalogSection } from '@/components/ServicesCatalogSection';
import { GetInTouchSection } from '@/components/ui/book-a-demo-1';
import { Footer } from '@/components/Footer';

interface ServicesPageProps {
  isDark?: boolean;
}

export const ServicesPage: React.FC<ServicesPageProps> = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const targetId = hash.replace(/^#/, '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 120;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div className="min-h-screen w-full bg-white dark:bg-[#141414] text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      <main className="w-full flex-1">
        <StandardPageHero pageKey="services" />

        <ServicesCatalogSection id="servicesCatalog" />
        <GetInTouchSection />
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;
