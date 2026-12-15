import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DesignCanvasSection } from './DesignCanvasSection';
import { useCMS } from '@/lib/cmsStore';
import '@/styles/section-two.css';

interface SectionTwoStageProps {
  isDark: boolean;
}

function parseHex(hex: string): [number, number, number] {
  if (hex.startsWith('rgb')) {
    const m = hex.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) return [parseInt(m[1]), parseInt(m[2]), parseInt(m[3])];
  }
  const c = hex.replace('#', '');
  return [
    parseInt(c.slice(0, 2), 16),
    parseInt(c.slice(2, 4), 16),
    parseInt(c.slice(4, 6), 16),
  ];
}

function lerpColor(c1: string, c2: string, u: number): string {
  const [r1, g1, b1] = parseHex(c1);
  const [r2, g2, b2] = parseHex(c2);
  const r = Math.round(r1 + (r2 - r1) * u);
  const g = Math.round(g1 + (g2 - g1) * u);
  const b = Math.round(b1 + (b2 - b1) * u);
  return `rgb(${r},${g},${b})`;
}

/* Quintic smootherstep for silky GPU-friendly interpolation */
function smootherstep01(u: number): number {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  return u * u * u * (u * (u * 6 - 15) + 10);
}

/**
 * Pure GPU-composited character paint:
 * Uses transform: translate3d + opacity + color easing (no per-character CSS filter blur)
 * so 150+ characters glide cleanly at 60/120fps without main-thread raster stalls.
 */
function paintChars(
  chars: HTMLElement[],
  p: number,
  spread: number,
  final: string,
  accent: string,
  ghost: string
) {
  const n = chars.length;
  if (n === 0) return;

  if (p >= 0.999) {
    for (let i = 0; i < n; i++) {
      const el = chars[i];
      if (!el) continue;
      el.style.color = final;
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0)';
    }
    return;
  }

  if (p <= 0.001) {
    for (let i = 0; i < n; i++) {
      const el = chars[i];
      if (!el) continue;
      el.style.color = ghost;
      el.style.opacity = '0';
      el.style.transform = 'translate3d(0, 8px, 0)';
    }
    return;
  }

  const effP = p * (1 + spread);
  for (let i = 0; i < n; i++) {
    const el = chars[i];
    if (!el) continue;
    const charNorm = n > 1 ? i / (n - 1) : 0;
    const d = (effP - charNorm) / spread;

    if (d <= 0) {
      el.style.color = ghost;
      el.style.opacity = '0';
      el.style.transform = 'translate3d(0, 8px, 0)';
    } else if (d < 1) {
      const u = smootherstep01(d);
      const y = (1 - u) * 8;
      el.style.color = lerpColor(accent, final, u);
      el.style.opacity = u.toFixed(3);
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    } else {
      el.style.color = final;
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0)';
    }
  }
}

export const SectionTwoStage: React.FC<SectionTwoStageProps> = ({ isDark }) => {
  const cms = useCMS();
  const stmtCopy = cms.homePage.statementSection;
  const [isAboutLayered, setIsAboutLayered] = useState(false);
  const stmtRef = useRef<HTMLParagraphElement>(null);
  const secRef = useRef<HTMLElement>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const progressRef = useRef(0);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  // Tokenize statement lines into React JSX words/characters (keeps React virtual DOM 100% in sync on CMS updates)
  const tokenizedLines = useMemo(() => {
    const rawLines = [stmtCopy.line1, stmtCopy.line2, stmtCopy.line3, stmtCopy.line4];
    let globalIdx = 0;
    return rawLines.map((lineText, lineIdx) => {
      const parts = (lineText || '').split(/(\s+)/);
      return {
        lineIdx,
        tokens: parts.map((part) => {
          if (!part) return { kind: 'space' as const, text: '' };
          if (/^\s+$/.test(part)) {
            return { kind: 'space' as const, text: part };
          }
          const chars = Array.from(part).map((ch) => ({
            ch,
            idx: globalIdx++,
          }));
          return { kind: 'word' as const, chars };
        }),
      };
    });
  }, [stmtCopy.line1, stmtCopy.line2, stmtCopy.line3, stmtCopy.line4]);

  // Keep charRefs trimmed & painted accurately whenever lines edit cleanly inside Live Preview
  const totalChars = useMemo(() => {
    let count = 0;
    for (const line of tokenizedLines) {
      for (const tok of line.tokens) {
        if (tok.kind === 'word') count += tok.chars.length;
      }
    }
    return count;
  }, [tokenizedLines]);

  useEffect(() => {
    charRefs.current.length = totalChars;
    const validChars = charRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    const dark =
      isDarkRef.current || document.documentElement.classList.contains('dark');
    paintChars(
      validChars,
      progressRef.current,
      0.2,
      dark ? '#f8fafc' : '#111827',
      '#081524',
      dark ? '#141414' : '#faf8f5'
    );
  }, [tokenizedLines, totalChars]);

  useEffect(() => {
    let stmtAnimActive = false;
    let stmtAnimDone = false;
    let layeredTriggered = false;
    let stmtStartTime: number | null = null;
    let rafId = 0;
    let savedPaddingRight = '';

    function preventScroll(e: Event) {
      e.preventDefault();
    }

    function lockBodyScroll() {
      const scrollbarGap =
        window.innerWidth - document.documentElement.clientWidth;
      savedPaddingRight = document.body.style.paddingRight;
      if (scrollbarGap > 0) {
        document.body.style.paddingRight = `${scrollbarGap}px`;
      }
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    }

    function unlockBodyScroll() {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.paddingRight = savedPaddingRight;
    }

    function triggerStatementReveal() {
      if (stmtAnimActive || stmtAnimDone) return;
      stmtAnimActive = true;
      stmtStartTime = performance.now();

      lockBodyScroll();
      document.documentElement.classList.add('statement-animating');
      window.dispatchEvent(new Event('statement-state-change'));
      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });

      const targetEl =
        document.getElementById('scene2Wrap') || secRef.current;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function finishStatement() {
      stmtAnimActive = false;
      stmtAnimDone = true;
      progressRef.current = 1;

      unlockBodyScroll();
      document.documentElement.classList.remove('statement-animating');
      window.dispatchEvent(new Event('statement-state-change'));
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);

      if (!layeredTriggered) {
        layeredTriggered = true;
        setIsAboutLayered(true);
      }

      const secEl = secRef.current;
      if (secEl) {
        secEl.style.backgroundColor = '#141414';
        secEl.classList.add('is-dissolving');
        setTimeout(() => {
          secEl.classList.add('is-completed');
          window.dispatchEvent(new Event('resize'));
        }, 650);
      }
    }

    (window as any).__finishStatement = finishStatement;

    function checkTrigger() {
      const ih = Math.max(window.innerHeight, 1);
      const scene2Wrap =
        document.getElementById('scene2Wrap') || secRef.current;
      const isNearScene2 = scene2Wrap
        ? scene2Wrap.getBoundingClientRect().top <= ih * 0.75
        : false;
      if (isNearScene2 && !stmtAnimDone && !stmtAnimActive) {
        triggerStatementReveal();
      }
    }

    function tick(t: number) {
      const stmtEl = stmtRef.current;
      const secEl = secRef.current;

      if (stmtAnimActive && stmtStartTime !== null && stmtEl) {
        const stmtElapsed = t - stmtStartTime;
        const validChars = charRefs.current.filter(
          (el): el is HTMLSpanElement => el !== null
        );
        const dark =
          isDarkRef.current ||
          document.documentElement.classList.contains('dark');
        const stmtFinal = dark ? '#f8fafc' : '#111827';
        const stmtAccent = '#081524';
        const stmtGhost = dark ? '#141414' : '#faf8f5';

        if (stmtElapsed < 3300) {
          const p = Math.min(1, stmtElapsed / 3300);
          progressRef.current = p;
          paintChars(validChars, p, 0.2, stmtFinal, stmtAccent, stmtGhost);
        } else if (stmtElapsed < 3750) {
          progressRef.current = 1;
          paintChars(validChars, 1, 0.2, stmtFinal, stmtAccent, stmtGhost);
        } else if (stmtElapsed < 4550) {
          if (!layeredTriggered) {
            layeredTriggered = true;
            setIsAboutLayered(true);
          }
          const rawP = Math.min(1, (stmtElapsed - 3750) / 800);
          const u = smootherstep01(rawP);
          if (secEl && !dark) {
            const c = Math.round(250 - (250 - 20) * u);
            secEl.style.backgroundColor = `rgb(${c}, ${c}, ${c})`;
          }
          stmtEl.style.opacity = Math.max(0, 1 - u * 1.15).toFixed(3);
          stmtEl.style.transform = `translate3d(0, ${(-10 * u).toFixed(2)}px, 0)`;
        } else {
          finishStatement();
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('scroll', checkTrigger, { passive: true });
    rafId = requestAnimationFrame(tick);
    checkTrigger();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', checkTrigger);
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      unlockBodyScroll();
      document.documentElement.classList.remove('statement-animating');
      window.dispatchEvent(new Event('statement-state-change'));
      delete (window as any).__finishStatement;
    };
  }, []);

  return (
    <div id="horizontalStage" className="halden-horizontal-stage">
      <div className="halden-horizontal-sticky-viewport">
        <div className="halden-horizontal-track">
          <div
            className="halden-horizontal-panel halden-panel-section2 halden-scene-2-wrap"
            id="scene2Wrap"
          >
            {/* Section 2 Layer 2: AI-Powered Enterprise Delivery + Our Journey */}
            <DesignCanvasSection isLayered={isAboutLayered} />

            {/* Section 2 Layer 1: Statement Reveal Overlay */}
            <section ref={secRef} className="halden-statement" id="statement">
              <div className="pin">
                <p ref={stmtRef} id="stmt">
                  {tokenizedLines.map((line) => (
                    <React.Fragment key={line.lineIdx}>
                      {line.lineIdx > 0 && (
                        <>
                          <br />{' '}
                        </>
                      )}
                      {line.tokens.map((tok, ti) =>
                        tok.kind === 'space' ? (
                          <React.Fragment key={ti}>{tok.text}</React.Fragment>
                        ) : (
                          <span key={ti} className="halden-word-wrap">
                            {tok.chars.map((c) => (
                              <span
                                key={c.idx}
                                ref={(el) => {
                                  charRefs.current[c.idx] = el;
                                }}
                                className="halden-ch"
                                style={{
                                  opacity: progressRef.current >= 0.999 ? 1 : 0,
                                  transform: 'translate3d(0, 8px, 0)',
                                }}
                              >
                                {c.ch}
                              </span>
                            ))}
                          </span>
                        )
                      )}
                    </React.Fragment>
                  ))}
                </p>

                <button
                  type="button"
                  className="halden-stmt-skip-btn"
                  onClick={() => {
                    const finish = (window as any).__finishStatement;
                    if (finish) finish();
                  }}
                  title="Skip animation to About Axia Kairos"
                >
                  {stmtCopy.skipLabel}
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
