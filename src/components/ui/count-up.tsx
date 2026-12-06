import React, { useEffect, useRef, useState } from "react";

/*
 * Counts from 1 up to `to` in whole steps once the element is in view.
 * Respects prefers-reduced-motion by showing the final value immediately.
 */

interface CountUpProps {
  to: number;
  durationMs?: number;
  className?: string;
}

export const CountUp: React.FC<CountUpProps> = ({ to, durationMs = 1700, className = "" }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    let raf = 0;
    let startedAt = 0;

    const step = (now: number) => {
      if (!startedAt) startedAt = now;
      const p = Math.min(1, (now - startedAt) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.max(1, Math.round(eased * to)));
      if (p < 1) raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [to, durationMs]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
};

export default CountUp;
