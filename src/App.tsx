import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SectionTwoStage } from './components/SectionTwoStage';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { AssistantLauncher } from './features/assistant/AssistantLauncher';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') return stored === 'dark';
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.body.classList.toggle('dark', isDark);
  }, [isDark]);

  const scrollToServices = () => {
    const finish = (window as any).__finishStatement;
    if (finish) finish();
    setTimeout(() => {
      const el = document.getElementById('split');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--hero-surface)] dark:bg-[#09090b] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Fixed Global Navigation Bar Visible Across All Sections */}
      <Navbar
        onContactClick={() => {
          const footer = document.querySelector('footer');
          if (footer) footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      {/* First Hero Section: Matte Deep Teal #073B3A Editorial Layout */}
      <HeroSection
        onExploreWork={() => {
          const el = document.getElementById('horizontalStage');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        onExploreServices={scrollToServices}
      />

      {/* Preserved Section 2: Layer 1 (Statement Reveal) + Layer 2 (About Us & Services Roadmap) */}
      <main className="flex-1 w-full">
        <SectionTwoStage isDark={isDark} />
      </main>

      {/* Client testimonials, after the second section */}
      <TestimonialsSection />

      {/* Enterprise FAQ, ported from the Type One design */}
      <FAQSection />

      {/* Preserved Wordmark Reveal Footer */}
      <div id="footer">
        <Footer />
      </div>

      {/* ChatBot 3-Dots Orb Launcher from Type One */}
      <AssistantLauncher />
    </div>
  );
}

export default App;
