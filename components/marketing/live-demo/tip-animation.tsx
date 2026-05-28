"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TipAnimationProps {
  className?: string;
}

const TIPS = [
  { amount: 5, from: "maya", token: "USDC" },
  { amount: 1, from: "jordan", token: "SOL" },
  { amount: 10, from: "reza", token: "USDC" },
  { amount: 3, from: "lin", token: "USDC" },
] as const;

/**
 * Floating tip pill that rises from a tile every ~7s.
 * Uses key to retrigger the keyframe animation.
 */
export function TipAnimation({ className }: TipAnimationProps) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % TIPS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const tip = TIPS[index];

  return (
    <div
      key={index}
      className={cn(
        "pointer-events-none inline-flex items-center gap-1.5 rounded-full whitespace-nowrap",
        "border border-accent/40 bg-bg/90 backdrop-blur-md",
        "px-2.5 py-1 font-mono text-mono-xs",
        "animate-tip-rise",
        className,
      )}
    >
      <span aria-hidden className="text-accent">+</span>
      <span className="text-fg tabular-nums">{tip.amount}</span>
      <span className="text-fg-muted">{tip.token}</span>
      <span className="text-fg-dim">·</span>
      <span className="text-fg-muted">from @{tip.from}</span>
    </div>
  );
}
