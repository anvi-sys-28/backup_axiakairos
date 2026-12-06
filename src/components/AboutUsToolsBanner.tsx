import React from 'react';
import { Link } from 'react-router-dom';

interface AboutUsToolsBannerProps {
  id?: string;
  isLayered?: boolean;
  isDark?: boolean;
}

export const AboutUsToolsBanner: React.FC<AboutUsToolsBannerProps> = ({
  id = 'aboutUsBanner',
  isLayered = true,
  isDark = true,
}) => {
  return (
    <section
      id={id}
      className={`w-full relative z-20 transition-all duration-700 ${
        isLayered ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-6 pointer-events-none'
      } ${isDark ? 'bg-[#000000] text-white' : 'bg-[#050608] text-white'}`}
      style={{
        boxSizing: 'border-box',
      }}
      aria-label="About Axia Kairos"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: 7-Tile SAP Ecosystem Integration Grid */}
          <div className="lg:col-span-6 flex items-center justify-center relative select-none">
            {/* Ambient Background Glow behind the cluster */}
            <div
              className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10"
              aria-hidden="true"
            >
              <div className="w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] rounded-full bg-radial from-[#0070f2]/15 via-[#008fd3]/10 to-transparent blur-3xl opacity-60" />
            </div>

            {/* 3x3 Tile Cluster */}
            <div className="grid grid-cols-3 grid-rows-3 gap-3 sm:gap-4.5 p-2 sm:p-4 max-w-[340px] sm:max-w-[390px] w-full items-center justify-items-center">
              
              {/* Row 1, Col 1: Empty slot */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 invisible" />

              {/* Row 1, Col 2: SAP BTP (Business Technology Platform) Tile */}
              <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#141518]/90 border border-white/10 hover:border-[#008fd3]/60 shadow-xl flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 group backdrop-blur-sm"
                title="SAP Business Technology Platform (BTP)"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#0070f2]/20 to-[#008fd3]/30 border border-[#008fd3]/40 flex flex-col items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                  <span className="text-[10px] font-black text-[#008fd3] tracking-tighter">SAP</span>
                  <span className="text-[8px] font-bold text-sky-300 uppercase">BTP</span>
                </div>
              </div>

              {/* Row 1, Col 3: SAP Clean Core Modular Architecture Tile */}
              <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#141518]/90 border border-white/10 hover:border-amber-500/50 shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 group backdrop-blur-sm"
                title="SAP Clean Core Extensibility"
              >
                <div className="flex flex-col items-center gap-0.5">
                  <div className="flex gap-1">
                    <div className="w-3.5 h-3.5 rounded bg-[#f59e0b] shadow-sm" />
                    <div className="w-3.5 h-3.5 rounded bg-[#0070f2] shadow-sm" />
                  </div>
                  <div className="flex gap-1">
                    <div className="w-3.5 h-3.5 rounded bg-[#0284c7] shadow-sm" />
                    <div className="w-3.5 h-3.5 rounded bg-[#38bdf8] shadow-sm" />
                  </div>
                </div>
              </div>

              {/* Row 2, Col 1: SAP Datasphere & Analytics Cloud */}
              <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#141518]/90 border border-white/10 hover:border-cyan-400/50 shadow-xl flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 group backdrop-blur-sm"
                title="SAP Datasphere & Analytics Cloud"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/20 to-indigo-500/30 border border-cyan-400/40 flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                  <svg className="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                  </svg>
                </div>
              </div>

              {/* Row 2, Col 2: Central Tile - SAP S/4HANA Certified Practice Core */}
              <div
                className="w-22 h-22 sm:w-28 sm:h-28 rounded-2xl sm:rounded-3xl bg-[#18191e] border border-white/15 hover:border-[#008fd3]/70 shadow-2xl shadow-[#0070f2]/20 flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 z-10 group backdrop-blur-md p-2"
                title="Axia Kairos Certified SAP S/4HANA Practice"
              >
                {/* Official Style SAP Wordmark Badge */}
                <div className="bg-[#0070f2] text-white px-3 py-1 rounded-md font-black tracking-wider text-sm sm:text-base flex items-center shadow-md">
                  <span>SAP</span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-bold text-sky-300 tracking-wider uppercase mt-1.5">
                  S/4HANA
                </span>
              </div>

              {/* Row 2, Col 3: SAP Integration Suite & Event Mesh */}
              <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#141518]/90 border border-white/10 hover:border-emerald-400/50 shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 group backdrop-blur-sm"
                title="SAP Integration Suite & Event Mesh"
              >
                <svg
                  className="w-9 h-9 sm:w-10 sm:h-10 text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.4)] transition-transform duration-300 group-hover:scale-110"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="8" cy="8" r="4" fill="#141518" stroke="#34d399" />
                  <circle cx="24" cy="8" r="4" fill="#141518" stroke="#34d399" />
                  <circle cx="16" cy="24" r="4" fill="#141518" stroke="#34d399" />
                  <path d="M11 10l3 10M21 10l-3 10M12 8h8" />
                </svg>
              </div>

              {/* Row 3, Col 1: Empty slot */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 invisible" />

              {/* Row 3, Col 2: SAP Fiori Design System & Enterprise UX */}
              <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#141518]/90 border border-white/10 hover:border-violet-400/50 shadow-xl flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 group backdrop-blur-sm"
                title="SAP Fiori Enterprise UX"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600/30 to-violet-400/40 border border-violet-400/40 flex items-center justify-center text-violet-300 group-hover:scale-110 transition-transform">
                  <div className="grid grid-cols-2 gap-1 p-1">
                    <div className="w-2 h-2 rounded-sm bg-violet-400" />
                    <div className="w-2 h-2 rounded-sm bg-violet-300" />
                    <div className="w-2 h-2 rounded-sm bg-violet-300" />
                    <div className="w-2 h-2 rounded-sm bg-violet-400" />
                  </div>
                </div>
                <span className="text-[7.5px] font-bold text-violet-300 tracking-wider uppercase mt-1">
                  FIORI
                </span>
              </div>

              {/* Row 3, Col 3: SAP Ariba & Business Network */}
              <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#141518]/90 border border-white/10 hover:border-sky-400/50 shadow-xl flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 group backdrop-blur-sm"
                title="SAP Business Network & Ariba"
              >
                <svg
                  className="w-8 h-8 text-sky-400 transition-transform duration-300 group-hover:scale-110"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span className="text-[7.5px] font-bold text-sky-300 tracking-wider uppercase mt-1">
                  NETWORK
                </span>
              </div>

            </div>
          </div>

          {/* Right Column: About Us Content & Button matching reference image */}
          <div className="lg:col-span-6 flex flex-col items-start justify-center pl-0 lg:pl-6 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
              About Us
            </h2>
            
            <div className="space-y-4 text-slate-300 text-sm sm:text-base lg:text-[16.5px] leading-relaxed max-w-xl mb-8">
              <p>
                Axia Kairos is a global management consulting firm helping organizations achieve enterprise modernization through SAP, cloud, data transformation, and more.
              </p>
              <p>
                With expertise across industries and markets, we simplify complexity, enhance performance, and deliver measurable outcomes, enabling clients to move from transformation vision to execution seamlessly.
              </p>
            </div>

            {/* About Us Button Styled exactly like "Get Started" in the reference image */}
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 text-white text-sm font-semibold tracking-wide transition-all duration-200 shadow-sm active:scale-95"
            >
              <span>About Us</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUsToolsBanner;
