"use client";

import { useTheme } from "@/components/providers/theme-provider";
import { cn } from "@/lib/utils";

/**
 * Two-segment toggle: S | A
 * Kept small + monospace to feel like an instrument switch rather than a UI knob.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0 rounded-md border border-border",
        "bg-surface-1 p-[2px] font-mono text-mono-xs uppercase tracking-eyebrow",
        className,
      )}
      role="radiogroup"
      aria-label="Theme"
    >
      <button
        type="button"
        role="radio"
        aria-checked={theme === "signal"}
        onClick={() => setTheme("signal")}
        className={cn(
          "px-2 py-1 rounded-[4px] transition-colors duration-fast",
          theme === "signal"
            ? "bg-accent text-accent-fg"
            : "text-fg-dim hover:text-fg-muted",
        )}
      >
        Sig
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={theme === "studio"}
        onClick={() => setTheme("studio")}
        className={cn(
          "px-2 py-1 rounded-[4px] transition-colors duration-fast",
          theme === "studio"
            ? "bg-accent text-accent-fg"
            : "text-fg-dim hover:text-fg-muted",
        )}
      >
        Stu
      </button>
    </div>
  );
}
