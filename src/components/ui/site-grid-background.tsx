import React from "react";
import { GridPattern } from "./grid-pattern";
import { cn } from "@/lib/utils";

export interface SiteGridBackgroundProps {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeDasharray?: string;
  squares?: Array<[x: number, y: number]>;
  radialMask?: boolean;
  maskClassName?: string;
  className?: string;
  containerClassName?: string;
  fixed?: boolean;
}

export function SiteGridBackground({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = "0",
  squares,
  radialMask = false,
  maskClassName,
  className,
  containerClassName,
  fixed = true,
}: SiteGridBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none -z-10 select-none overflow-hidden",
        fixed ? "fixed inset-0" : "absolute inset-0",
        containerClassName
      )}
    >
      <GridPattern
        width={width}
        height={height}
        x={x}
        y={y}
        strokeDasharray={strokeDasharray}
        squares={squares}
        className={cn(
          "h-full w-full",
          // Theme-aware strokes and subtle fills (light & dark mode)
          "stroke-neutral-300/60 fill-neutral-400/5 dark:stroke-white/[0.08] dark:fill-white/[0.02]",
          // Square highlights styling
          "[&_rect[x]]:fill-neutral-900/[0.05] dark:[&_rect[x]]:fill-white/[0.08]",
          // Optional radial or custom mask
          radialMask &&
            "[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]",
          maskClassName,
          className
        )}
      />
    </div>
  );
}

export default SiteGridBackground;
