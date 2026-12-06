import React, { useEffect, useRef, useState } from 'react';
import { DesignCanvasSection } from './DesignCanvasSection';
import { DubaiRoadmapSection } from './DubaiRoadmapSection';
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

function smoothstep01(u: number): number {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  return u * u * (3 - 2 * u);
}

function splitChars(el: HTMLElement): HTMLElement[] {
  const rawNodes = Array.from(el.childNodes);
  el.innerHTML = '';
  const charSpans: HTMLElement[] = [];

  function processNode(node: ChildNode, isHl: boolean) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent || '';
      const parts = text.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          el.appendChild(document.createTextNode(part));
        } else {
          const wordWrap = document.createElement('span');
          wordWrap.className = 'halden-word-wrap';
          for (let i = 0; i < part.length; i++) {
            const ch = document.createElement('span');
            ch.className = 'halden-ch';
            ch.textContent = part[i];
            if (isHl) ch.setAttribute('data-hl', '1');
            wordWrap.appendChild(ch);
            charSpans.push(ch);
          }
          el.appendChild(wordWrap);
        }
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const elNode = node as HTMLElement;
      if (elNode.tagName.toLowerCase() === 'br') {
        el.appendChild(document.createElement('br'));
        el.appendChild(document.createTextNode(' '));
      } else if (elNode.classList.contains('hl')) {
        Array.from(elNode.childNodes).forEach((child) => processNode(child, true));
      } else {
        Array.from(elNode.childNodes).forEach((child) => processNode(child, isHl));
      }
    }
  }

  rawNodes.forEach((node) => processNode(node, false));
  return charSpans;
}

function paint(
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
      el.style.color = final;
      el.style.filter = 'none';
      el.style.opacity = '1';
    }
    return;
  }

  if (p <= 0.001) {
    for (let i = 0; i < n; i++) {
      const el = chars[i];
      el.style.color = ghost;
      el.style.filter = 'blur(1.5px)';
      el.style.opacity = '0';
    }
    return;
  }

  for (let i = 0; i < n; i++) {
    const el = chars[i];
    const charNorm = n > 1 ? i / (n - 1) : 0;
    const effP = p * (1 + spread);
    const d = (effP - charNorm) / spread;

    if (d <= 0) {
      el.style.color = ghost;
      el.style.filter = 'blur(1.5px)';
      el.style.opacity = '0';
    } else if (d < 1) {
      const u = smoothstep01(d);
      el.style.color = lerpColor(accent, final, u);
      el.style.filter = `blur(${((1 - u) * 1.5).toFixed(2)}px)`;
      el.style.opacity = `${(0.25 + 0.75 * u).toFixed(2)}`;
    } else {
      el.style.color = final;
      el.style.filter = 'none';
      el.style.opacity = '1';
    }
  }
}

export const SectionTwoStage: React.FC<SectionTwoStageProps> = ({ isDark }) => {
  const [isAboutLayered, setIsAboutLayered] = useState(false);
  const stmtRef = useRef<HTMLParagraphElement>(null);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const stmtEl = stmtRef.current;
    if (!stmtEl) return;

    const stmtChars = splitChars(stmtEl);
    paint(
      stmtChars,
      0,
      0.16,
      isDarkRef.current ? '#f8fafc' : '#111827',
      '#0d9488',
      isDarkRef.current ? '#141414' : '#ffffff'
    );

    let stmtAnimActive = false;
    let stmtAnimDone = false;
    let stmtStartTime: number | null = null;
    let rafId = 0;

    function preventScroll(e: Event) {
      e.preventDefault();
    }

    function triggerStatementReveal() {
      if (stmtAnimActive || stmtAnimDone) return;
      stmtAnimActive = true;
      stmtStartTime = performance.now();

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.classList.add('statement-animating');
      window.dispatchEvent(new Event('statement-state-change'));
      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });

      const targetEl =
        document.getElementById('scene2Wrap') ||
        document.getElementById('statement');
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function finishStatement() {
      stmtAnimActive = false;
      stmtAnimDone = true;

      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.documentElement.classList.remove('statement-animating');
      window.dispatchEvent(new Event('statement-state-change'));
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);

      setIsAboutLayered(true);
      const secEl = document.getElementById('statement');
      if (secEl) {
        secEl.style.backgroundColor = '#141414';
        secEl.classList.add('is-dissolving');
        setTimeout(() => {
          secEl.classList.add('is-completed');
          window.dispatchEvent(new Event('resize'));
        }, 700);
      }
    }

    (window as any).__finishStatement = finishStatement;

    function checkTrigger() {
      const ih = Math.max(window.innerHeight, 1);
      const scene2Wrap =
        document.getElementById('scene2Wrap') ||
        document.getElementById('statement');
      const isNearScene2 = scene2Wrap
        ? scene2Wrap.getBoundingClientRect().top <= ih * 0.75
        : false;
      if (isNearScene2 && !stmtAnimDone && !stmtAnimActive) {
        triggerStatementReveal();
      }
    }

    function tick(t: number) {
      if (stmtAnimActive && stmtStartTime !== null && stmtEl) {
        const stmtElapsed = t - stmtStartTime;
        const dark =
          isDarkRef.current ||
          document.documentElement.classList.contains('dark');
        const stmtFinal = dark ? '#f8fafc' : '#111827';
        const stmtAccent = dark ? '#2dd4bf' : '#0d9488';
        const stmtGhost = dark ? '#141414' : '#ffffff';

        if (stmtElapsed < 3800) {
          const p = Math.min(1, stmtElapsed / 3800);
          paint(stmtChars, p, 0.16, stmtFinal, stmtAccent, stmtGhost);
        } else if (stmtElapsed < 4200) {
          paint(stmtChars, 1, 0.16, stmtFinal, stmtAccent, stmtGhost);
        } else if (stmtElapsed < 5200) {
          const p = Math.min(1, (stmtElapsed - 4200) / 1000);
          const c = Math.round(255 - (255 - 20) * p);
          const secEl = document.getElementById('statement');
          if (secEl && !dark) {
            secEl.style.backgroundColor = `rgb(${c}, ${c}, ${c})`;
          }
          stmtEl.style.opacity = Math.max(0, 1 - p * 1.25).toFixed(3);
          stmtEl.style.filter = `blur(${(p * 8).toFixed(1)}px)`;
          setIsAboutLayered(true);
        } else {
          finishStatement();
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
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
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
            {/* Section 2 Layer 2: AI-Powered Enterprise Delivery + Our Journey + Sticky Services Roadmap */}
            <DesignCanvasSection isLayered={isAboutLayered} />
            <DubaiRoadmapSection
              id="split"
              isLayered={isAboutLayered}
              isDark={isDark}
            />

            {/* Section 2 Layer 1: Statement Reveal Overlay */}
            <section className="halden-statement" id="statement">
              <div className="pin">
                <p ref={stmtRef} id="stmt">
                  Axia Kairos delivers AI, cloud, and automation
                  <br /> built directly on your SAP and enterprise systems,
                  <br /> empowering organizations to navigate complexity
                  <br /> and achieve sustainable digital transformation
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
                  Skip to About →
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwoStage;
