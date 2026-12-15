import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SectionTwoStage } from './components/SectionTwoStage';
import { OurAISection } from './components/OurAISection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Bookademo4 } from './components/ui/book-a-demo-1';
import { Footer } from './components/Footer';
import { AssistantLauncher } from './features/assistant/AssistantLauncher';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { CareersPage } from './pages/CareersPage';
import { CareerDetailPage } from './pages/CareerDetailPage';
import { BlogsPage } from './pages/BlogsPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { VisualEditorRuntime } from './components/admin/VisualEditorRuntime';
import { isLivePreviewFrame, syncCMSFromServer } from './lib/cmsStore';

function ScrollResetOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.documentElement.classList.remove('statement-animating');
    window.dispatchEvent(new Event('statement-state-change'));
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

const HomePage: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--hero-surface)] dark:bg-[#09090b] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar onContactClick={() => navigate('/contact')} />

      <HeroSection
        onExploreWork={() => {
          const finish = (window as any).__finishStatement;
          if (finish) finish();
          setTimeout(() => {
            const el = document.getElementById('ourJourney');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 60);
        }}
        onExploreServices={() => navigate('/services')}
      />

      <main className="flex-1 w-full">
        <SectionTwoStage isDark={isDark} />
      </main>

      <OurAISection id="ourAI" isLayered={true} isDark={isDark} />

      <TestimonialsSection />

      <Bookademo4 />

      <div id="footer">
        <Footer />
      </div>
    </div>
  );
};

export function App() {
  const { pathname } = useLocation();
  const [isDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') return stored === 'dark';
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    syncCMSFromServer();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.body.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <>
      <ScrollResetOnRoute />
      <Routes>
        <Route path="/" element={<HomePage isDark={isDark} />} />
        <Route path="/services" element={<ServicesPage isDark={isDark} />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/service" element={<ServicesPage isDark={isDark} />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/careers/:slug" element={<CareerDetailPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<HomePage isDark={isDark} />} />
      </Routes>

      {!pathname.startsWith('/admin') && <VisualEditorRuntime />}
      {!pathname.startsWith('/admin') && !isLivePreviewFrame() && <AssistantLauncher />}
    </>
  );
}

export default App;
