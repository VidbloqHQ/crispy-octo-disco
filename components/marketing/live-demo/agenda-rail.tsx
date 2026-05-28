"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AgendaRailProps {
  className?: string;
}

const AGENDA = [
  { type: "Q&A", title: "Audience questions", duration: 28, kind: "qa" as const },
  { type: "Poll", title: "Which integration first?", duration: 22, kind: "poll" as const },
  { type: "Quiz", title: "API knowledge check", duration: 18, kind: "quiz" as const },
] as const;

/**
 * Side rail showing the next agenda item with a live countdown.
 * Auto-advances to the next item when timer hits zero.
 */
export function AgendaRail({ className }: AgendaRailProps) {
  const [index, setIndex] = React.useState<number>(0);
  const [remaining, setRemaining] = React.useState<number>(AGENDA[0].duration);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setIndex((i) => (i + 1) % AGENDA.length);
          return AGENDA[(index + 1) % AGENDA.length].duration;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [index]);

  const current = AGENDA[index];
  const next = AGENDA[(index + 1) % AGENDA.length];

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <aside
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border bg-surface-1 p-3",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow">Agenda</span>
        <span className="font-mono text-mono-xs text-fg-dim">3 items</span>
      </div>

      {/* Current */}
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md",
              "border border-accent/30 bg-accent/5",
              "px-1.5 py-0.5 font-mono text-mono-xs uppercase tracking-eyebrow",
              "text-accent",
            )}
          >
            {current.type}
          </span>
          <span className="font-mono text-mono-s tabular-nums text-fg">
            {mm}:{ss}
          </span>
        </div>
        <p className="text-body-s text-fg leading-tight">{current.title}</p>

        {/* Progress bar */}
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full bg-accent transition-[width] duration-base"
            style={{
              width: `${100 - (remaining / current.duration) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Up next */}
      <div className="border-t border-border pt-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
              Up next
            </span>
            <span className="font-mono text-mono-xs text-fg-muted">{next.type}</span>
          </div>
        </div>
        <p className="text-body-s text-fg-muted mt-1 leading-tight">{next.title}</p>
      </div>
    </aside>
  );
}
