import React, { useEffect, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { SurfaceToggle } from './ui/surface-toggle';

interface NavbarProps {
  onContactClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let ticking = false;
    const evaluateScroll = () => {
      setIsScrolled(window.scrollY > 24);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(evaluateScroll);
        ticking = true;
      }
    };

    const onStatementState = () => {
      setIsHidden(document.documentElement.classList.contains('statement-animating'));
    };

    evaluateScroll();
    onStatementState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('statement-state-change', onStatementState);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('statement-state-change', onStatementState);
    };
  }, []);

  const handleScrollTo = (id: string) => {
    if (id === 'split' || id === 'aiEnterpriseDelivery') {
      const finish = (window as any).__finishStatement;
      if (finish) finish();
    }
    setTimeout(() => {
      const el = document.getElementById(id) || document.querySelector('footer');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    handleScrollTo('split');
  };

  const handleCta = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      const footer = document.querySelector('footer');
      if (footer) footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  /* Consistent Hero Navigation Bar Across All Sections (hidden during Section 2 statement animation) */
  return (
    <header
      role="banner"
      aria-hidden={isHidden || undefined}
      className={`fixed top-0 left-0 right-0 z-50 w-full text-white transition-all duration-300 ${
        isHidden ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
      style={{
        backgroundColor: isScrolled ? 'rgba(var(--hero-surface-rgb), 0.92)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 h-[74px] flex items-center justify-between gap-6">
        {/* Left Brand: Full Wordmark at Top -> Morphs cleanly to {AK} Monogram with Bottom Underline when Scrolled */}
        <a
          href="#heroSection"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-[19px] sm:text-[21px] font-bold tracking-[-0.03em] text-white uppercase flex items-center shrink-0 transition-all duration-200"
        >
          {isScrolled ? (
            <span className="inline-flex flex-col items-center leading-none">
              <span className="inline-flex items-center text-[20px] font-bold tracking-tight">
                <span className="text-[#1ED196]">{'{'}</span>
                <span className="text-white px-0.5">A</span>
                <span className="text-[#1ED196]">{'}'}</span>
              </span>
              <span className="mt-1.5 w-6 h-[1.5px] bg-white/85 rounded-full" />
            </span>
          ) : (
            <span>AXIA KAIROS</span>
          )}
        </a>

        {/* Center Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-[13.5px] font-normal text-white/80"
        >
          <button
            type="button"
            onClick={() => handleScrollTo('aiEnterpriseDelivery')}
            className="hover:text-white transition-colors"
          >
            Who we are
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('split')}
            className="inline-flex items-center gap-1 hover:text-white transition-colors"
          >
            <span>What we do</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('split')}
            className="inline-flex items-center gap-1 hover:text-white transition-colors"
          >
            <span>SAP AI</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('horizontalStage')}
            className="hover:text-white transition-colors"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('aiEnterpriseDelivery')}
            className="hover:text-white transition-colors"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('footer')}
            className="inline-flex items-center gap-1 hover:text-white transition-colors"
          >
            <span>Insights</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </button>
        </nav>

        {/* Right Actions: Shade toggle + Search + Talk to us Pill */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          <SurfaceToggle className="hover:bg-white/10" />
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle quick search"
            className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={handleCta}
            className="inline-flex items-center justify-center rounded-full bg-[#1ED196] hover:bg-[#32DF9F] text-[#042423] font-medium text-[13.5px] px-5 py-2.5 transition-all shadow-[0_2px_10px_rgba(30,209,150,0.18)] active:scale-[0.98]"
          >
            Talk to us
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 pb-3">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-2 rounded-full bg-[#092926]/95 border border-white/15 px-4 py-2 max-w-md ml-auto backdrop-blur-md"
          >
            <Search className="w-4 h-4 text-white/60 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search SAP S/4HANA, Cloud, AI, AMS..."
              autoFocus
              className="w-full bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
            />
            <button
              type="submit"
              className="text-xs font-medium text-[#1ED196] hover:underline shrink-0"
            >
              Explore
            </button>
          </form>
        </div>
      )}
    </header>
  );
};

export default Navbar;
