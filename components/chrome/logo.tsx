import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Marker dot color — defaults to accent */
  markerClassName?: string;
}

/**
 * Wordmark with a small chartreuse signal dot.
 * Deliberately type-as-logo (no custom SVG mark) — reads engineered, not brandy.
 */
export function Logo({ className, markerClassName }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2 select-none", className)}>
      <span
        className={cn(
          "inline-block size-1.5 rounded-full bg-accent",
          "shadow-[0_0_8px_2px_rgb(var(--color-accent)/0.4)]",
          markerClassName,
        )}
        aria-hidden
      />
      <span className="font-sans font-semibold tracking-[-0.01em] text-fg text-[15px]">
        vidbloq
      </span>
    </div>
  );
}
