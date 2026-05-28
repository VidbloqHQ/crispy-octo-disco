import Link from "next/link";
import { cn } from "@/lib/utils";
import { WaitlistForm } from "./waitlist-form";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-border bg-bg"
    >
      {/* Ambient signal trace background */}
      <SignalTrace className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-[0.35]" />

      {/* Vertical glow tinted to accent */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0",
          "bg-[radial-gradient(ellipse_at_50%_120%,_rgb(var(--color-accent)/0.12),_transparent_50%)]",
        )}
      />

      <div className="container-page relative py-section">
        <div className="flex flex-col items-center text-center gap-10">
          <span className="eyebrow">08 · ship</span>

          <h2
            className={cn(
              "text-display-xl font-semibold text-fg",
              "max-w-[16ch] tracking-[-0.025em] text-balance",
            )}
          >
            Start{" "}
            <span className="relative inline-block">
              <span className="relative z-10">building</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-2 h-3 bg-accent/30 -z-0"
              />
            </span>
            .
          </h2>

          <p className="text-body-l text-fg-muted max-w-prose">
            We&rsquo;re rolling out access in waves. Drop your email — we&rsquo;ll
            send your API key as soon as your batch opens.
          </p>

          {/* Waitlist + docs link */}
          <div className="flex flex-col items-center gap-4">
            <WaitlistForm source="final-cta" />

            <Link
              href="#developers"
              className={cn(
                "text-body-s text-fg-muted hover:text-fg",
                "transition-colors duration-fast",
                "inline-flex items-center gap-1.5",
              )}
            >
              Or read the docs first
              <span aria-hidden className="text-base leading-none">→</span>
            </Link>
          </div>

          {/* Tiny credibility line */}
          <div className="mt-2 inline-flex items-center gap-2 font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
            <span aria-hidden className="inline-block size-1 rounded-full bg-accent animate-pulse" />
            First 10,000 participant-minutes / mo · free
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Ambient oscilloscope-style signal trace.
 * Pure SVG, dasharray animation — feels alive without being noisy.
 */
function SignalTrace({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1400 400"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="trace-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgb(var(--color-accent))" stopOpacity="0" />
          <stop offset="20%" stopColor="rgb(var(--color-accent))" stopOpacity="0.6" />
          <stop offset="80%" stopColor="rgb(var(--color-accent))" stopOpacity="0.6" />
          <stop offset="100%" stopColor="rgb(var(--color-accent))" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="trace-fade-2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgb(var(--color-data))" stopOpacity="0" />
          <stop offset="30%" stopColor="rgb(var(--color-data))" stopOpacity="0.3" />
          <stop offset="70%" stopColor="rgb(var(--color-data))" stopOpacity="0.3" />
          <stop offset="100%" stopColor="rgb(var(--color-data))" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Center reference line */}
      <line
        x1="0"
        y1="200"
        x2="1400"
        y2="200"
        stroke="rgb(var(--color-border))"
        strokeWidth="1"
        strokeDasharray="2 6"
      />

      {/* Primary chartreuse waveform */}
      <path
        d="M0 200 Q 100 120, 200 200 T 400 200 T 600 200 T 800 200 T 1000 200 T 1200 200 T 1400 200"
        fill="none"
        stroke="url(#trace-fade)"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="animate-signal-trace"
        style={{ strokeDasharray: "1200 800" }}
      />

      {/* Secondary cyan waveform, lower amplitude, offset */}
      <path
        d="M0 200 Q 80 230, 160 200 T 320 200 T 480 200 T 640 200 T 800 200 T 960 200 T 1120 200 T 1280 200 T 1400 200"
        fill="none"
        stroke="url(#trace-fade-2)"
        strokeWidth="1"
        strokeLinecap="round"
        className="animate-signal-trace [animation-delay:2s]"
        style={{ strokeDasharray: "1400 600" }}
      />

      {/* Subtle vertical tick marks */}
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={i}
          x1={i * 100 + 100}
          y1="196"
          x2={i * 100 + 100}
          y2="204"
          stroke="rgb(var(--color-border-strong))"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}
