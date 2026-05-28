import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  url?: string;
  children: React.ReactNode;
  className?: string;
  /** Optional element rendered to the right of the URL bar (e.g. a status badge) */
  trailing?: React.ReactNode;
}

/**
 * Custom browser chrome — not a macOS screenshot.
 * Reads as engineered UI rather than a marketing mockup.
 */
export function BrowserFrame({
  url = "stream.vidbloq.com/q9-fk2-zr",
  children,
  className,
  trailing,
}: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border-strong",
        "bg-surface-1 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]",
        className,
      )}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 sm:gap-3 border-b border-border bg-surface-2/60 px-3 sm:px-4 py-2.5">
        <div className="hidden sm:flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-2.5 rounded-full bg-border-strong"
              aria-hidden
            />
          ))}
        </div>
        <div
          className={cn(
            "flex flex-1 min-w-0 items-center gap-2 rounded-md border border-border bg-bg/60",
            "px-2 sm:px-3 py-1 font-mono text-mono-xs text-fg-muted",
            "justify-center",
          )}
        >
          <span
            aria-hidden
            className="inline-block size-1 rounded-full bg-accent shrink-0"
          />
          <span className="truncate">{url}</span>
        </div>
        {trailing ? (
          <div className="shrink-0">{trailing}</div>
        ) : (
          <span className="hidden sm:inline font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim shrink-0">
            v0.4.1
          </span>
        )}
      </div>

      {/* Inner content */}
      <div className="relative">{children}</div>
    </div>
  );
}
