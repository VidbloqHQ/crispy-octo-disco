"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface LiveBadgeProps {
  className?: string;
  startCount?: number;
}

/**
 * Live indicator + ticking viewer count.
 * Count climbs slowly (+1 every ~2s) to feel like real traffic.
 */
export function LiveBadge({ className, startCount = 1284 }: LiveBadgeProps) {
  const [count, setCount] = React.useState(startCount);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => c + (Math.random() > 0.5 ? 1 : 0));
    }, 2000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-border",
        "bg-bg/80 backdrop-blur-sm px-2.5 py-1",
        "font-mono text-mono-xs uppercase tracking-eyebrow",
        className,
      )}
    >
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 rounded-full bg-critical opacity-75 animate-ping" />
        <span className="relative inline-block size-1.5 rounded-full bg-critical" />
      </span>
      <span className="text-fg">Live</span>
      <span className="text-fg-dim">·</span>
      <span className="text-fg-muted tabular-nums">{count.toLocaleString()}</span>
    </div>
  );
}
