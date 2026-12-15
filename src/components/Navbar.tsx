import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCMS } from '@/lib/cmsStore';

interface NavbarProps {
  onContactClick?: () => void;
}

const DARK_HERO_ROUTES = new Set([
  '/about',
  '/about-us',
  '/services',
  '/service',
  '/case-studies',
  '/careers',
  '/blogs',
]);

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const cms = useCMS();
  const navConfig = cms.navbar;
  const NAV_ITEMS = navConfig.navLinks;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const hasDarkHeroTop =
    DARK_HERO_ROUTES.has(location.pathname) ||
    location.pathname.startsWith('/services/');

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
      setIsHidden(
        isHome && document.documentElement.classList.contains('statement-animating')
      );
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
  }, [isHome]);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    if (path === location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCta = () => {
    setMobileOpen(false);
    if (onContactClick) {
      onContactClick();
    } else {
      navigate(navConfig.ctaRoute || '/contact');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  /* At y=0 on dark-hero routes (/about, /services, /case-studies, /careers, /blogs),
     merge cleanly into the dark hero top edge; switch to frosted white on scroll */
  const darkHeroMode = !isScrolled && hasDarkHeroTop;
  const solidLightBar = isScrolled || (!isHome && !hasDarkHeroTop);

  return (
    <header
      role="banner"
      aria-hidden={isHidden || undefined}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isHidden ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      } ${
        solidLightBar
          ? 'bg-white/95 border-b border-slate-200/80 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div
          className={`h-[78px] flex items-center justify-between gap-6 ${
            darkHeroMode ? 'border-b border-[#A9BDD4]/20' : ''
          }`}
        >
          {/* Left Stacked Wordmark matching AXIA® / KAIROS® */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="flex flex-col leading-[0.95] tracking-[-0.03em] select-none shrink-0"
            aria-label="Axia Kairos home"
          >
            <span
              className={`text-[18px] sm:text-[20px] font-extrabold transition-colors ${
                darkHeroMode ? 'text-white' : 'text-[#0B132B]'
              }`}
            >
              {navConfig.brandLine1}
              <sup className="ml-0.5 text-[8.5px] font-bold align-super">{navConfig.trademark}</sup>
            </span>
            <span
              className={`pl-3.5 text-[17px] sm:text-[19px] font-bold transition-colors ${
                darkHeroMode ? 'text-[#A9BDD4]' : 'text-[#64748B]'
              }`}
            >
              {navConfig.brandLine2}
              <sup className="ml-0.5 text-[8px] font-semibold align-super">{navConfig.trademark}</sup>
            </span>
          </a>

          {/* Center Navigation Links: About, Services, Case Studies, Careers, Blogs, Contact */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex h-full items-center gap-7 lg:gap-9 text-[13.5px] font-medium"
          >
            {NAV_ITEMS.map(({ label, path, darkAtTop }) => {
              const isActive =
                location.pathname === path ||
                (path === '/about' && location.pathname === '/about-us') ||
                (path === '/services' &&
                  (location.pathname === '/service' ||
                    location.pathname.startsWith('/services/')));

              if (darkHeroMode) {
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => handleNav(path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative -mb-[1px] inline-flex h-full items-center border-b-2 px-1.5 transition-colors ${
                      isActive
                        ? 'border-[#A9BDD4] font-semibold text-white'
                        : 'border-transparent text-[#A9BDD4]/80 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              }

            const useDarkText = solidLightBar || darkAtTop;
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleNav(path)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors ${
                  useDarkText
                    ? isActive
                      ? 'font-semibold text-[#0B132B]'
                      : 'text-[#1E293B] hover:text-[#0B132B]'
                    : 'text-white/90 hover:text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Divider + Talk to Us Pill/Link + Mobile Menu Button */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          {!darkHeroMode && (
            <span
              aria-hidden="true"
              className={`hidden md:block h-7 w-px ${
                solidLightBar ? 'bg-slate-200' : 'bg-white/25'
              }`}
            />
          )}
          {darkHeroMode ? (
            <button
              type="button"
              onClick={handleCta}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#66758A]/60 bg-[#17223B]/85 px-5 py-2 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(169,189,212,0.16)] transition-all hover:border-[#A9BDD4]/70 hover:bg-[#66758A]/45 active:scale-[0.98]"
            >
              <span>{navConfig.ctaLabel}</span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#F4F6FA] text-[#0D1328]">
                <ArrowRight className="w-2.5 h-2.5" />
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCta}
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-medium transition-all active:scale-[0.98] ${
                solidLightBar
                  ? 'border-[#0B132B] bg-[#0B132B] hover:bg-[#172554] text-white'
                  : 'border-white/30 bg-[#0A192F]/70 hover:bg-[#0A192F] text-white backdrop-blur-md'
              }`}
            >
              <span>{navConfig.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden p-2 rounded-full transition-colors ${
              solidLightBar
                ? 'text-[#0B132B] hover:bg-slate-100'
                : darkHeroMode
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#0B132B] bg-white/80 hover:bg-white'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map(({ label, path }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleNav(path)}
                className={`text-left text-[15px] py-1 ${
                  location.pathname === path
                    ? 'font-semibold text-[#0B132B]'
                    : 'font-medium text-[#1E293B] hover:text-[#0B132B]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
