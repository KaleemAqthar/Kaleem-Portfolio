import React from "react";
import { AnimatedGridPattern } from "./animated-grid-pattern";
import { cn } from "@/lib/utils";

export interface SiteGridBackgroundProps {
  width?: number;
  height?: number;
  numSquares?: number;
  maxOpacity?: number;
  duration?: number;
  repeatDelay?: number;
  strokeDasharray?: any;
  className?: string;
  containerClassName?: string;
  fixed?: boolean;
  [key: string]: unknown;
}

export function SiteGridBackground({
  width = 54,
  height = 54,
  numSquares = 25,
  maxOpacity = 0.08,
  duration = 3.5,
  repeatDelay = 1.5,
  strokeDasharray = 0,
  className,
  containerClassName,
  fixed = true,
}: SiteGridBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none overflow-hidden",
        fixed ? "fixed inset-0 -z-10" : "absolute inset-0 -z-10",
        containerClassName
      )}
    >
      <AnimatedGridPattern
        width={width}
        height={height}
        numSquares={numSquares}
        maxOpacity={maxOpacity}
        duration={duration}
        repeatDelay={repeatDelay}
        strokeDasharray={strokeDasharray}
        className={cn(
          "h-full w-full",
          // Theme-aware continuous static grid lines (dark grey #262626 in dark mode, neutral-300 in light mode)
          "stroke-neutral-300/70 dark:stroke-[#262626]",
          // Theme-aware animated square highlights
          "text-neutral-900/[0.05] dark:text-white/[0.08]",
          className
        )}
      />
    </div>
  );
}

export default SiteGridBackground;
