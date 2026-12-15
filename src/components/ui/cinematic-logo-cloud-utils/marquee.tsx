import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  speed = 35,
  className,
}) => {
  return (
    <div className={cn("group relative flex w-full overflow-hidden", className)}>
      <style>{`
        @keyframes clcMarqueeScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .clc-marquee-track {
          display: flex;
          width: max-content;
          animation: clcMarqueeScroll var(--clc-speed, 35s) linear infinite;
          will-change: transform;
        }
        .group:hover .clc-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .clc-marquee-track { animation: none; }
        }
      `}</style>
      <div
        className="clc-marquee-track items-center gap-6"
        style={{ "--clc-speed": `${speed}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center gap-6 pr-6">{children}</div>
        <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};
