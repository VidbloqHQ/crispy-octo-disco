"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { motion as motionTokens } from "@/lib/design-tokens";
import { CodeBlock } from "@/components/ui/code-block";
import type { HighlightedSnippets, SnippetKey } from "@/lib/snippets";

type AgentMode = "transcription" | "moderation" | "summary";

const SEQUENCE: { mode: AgentMode; duration: number }[] = [
  { mode: "transcription", duration: 5000 },
  { mode: "moderation", duration: 5000 },
  { mode: "summary", duration: 5000 },
];

const MODE_META: Record<
  AgentMode,
  { label: string; index: string; snippetKey: SnippetKey; caption: string }
> = {
  transcription: {
    label: "Transcription",
    index: "01",
    snippetKey: "agents.transcription",
    caption:
      "so the way webhooks work is they're HMAC-signed and you verify them with one call from the node sdk",
  },
  moderation: {
    label: "Moderation",
    index: "02",
    snippetKey: "agents.moderation",
    caption: "moderation rules · custom classifier · 1 message removed",
  },
  summary: {
    label: "Summary",
    index: "03",
    snippetKey: "agents.summary",
    caption: "summary · streaming · written to notion every 30s",
  },
};

export function AgentsStage({ snippets }: { snippets: HighlightedSnippets }) {
  const [step, setStep] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => {
      setStep((s) => (s + 1) % SEQUENCE.length);
    }, SEQUENCE[step].duration);
    return () => window.clearTimeout(id);
  }, [step, paused]);

  const current = SEQUENCE[step].mode;
  const meta = MODE_META[current];

  return (
    <section
      id="agents"
      className="relative border-t border-border bg-bg py-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Backdrop accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 ambient-glow opacity-60"
      />

      <div className="container-page relative">
        {/* Header */}
        <div className="mb-12 grid grid-cols-12 gap-6">
          <span className="eyebrow col-span-12 md:col-span-2 md:pt-2">
            05 · agents
          </span>
          <div className="col-span-12 md:col-span-10 flex flex-col gap-4">
            <h2 className="text-display-m md:text-display-l font-semibold text-fg max-w-[18ch] tracking-[-0.018em]">
              Agents that join the room.
            </h2>
            <p className="text-body-l text-fg-muted max-w-prose">
              Transcription, moderation, summaries, custom logic — live
              participants, programmable like any other primitive. Not "AI
              features." Agents are participants who happen to be programs.
            </p>
          </div>
        </div>

        {/* Step indicator */}
        <div className="mb-6 flex flex-wrap items-center gap-1 gap-y-2">
          {SEQUENCE.map((s, i) => {
            const isActive = i === step;
            return (
              <button
                key={s.mode}
                onClick={() => setStep(i)}
                className={cn(
                  "flex items-center gap-2 rounded-md px-2.5 sm:px-3 py-1.5",
                  "font-mono text-mono-xs uppercase tracking-eyebrow",
                  "transition-colors duration-fast",
                  isActive
                    ? "text-fg"
                    : "text-fg-dim hover:text-fg-muted",
                )}
                aria-pressed={isActive}
              >
                <span
                  className={cn(
                    "inline-block size-1.5 rounded-full shrink-0",
                    isActive ? "bg-accent" : "bg-border-strong",
                  )}
                />
                <span>
                  {MODE_META[s.mode].index} · {MODE_META[s.mode].label}
                </span>
              </button>
            );
          })}
          <span className="ml-auto font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim shrink-0">
            {paused ? "paused" : "loop · 15s"}
          </span>
        </div>

        {/* Stage */}
        <div
          className={cn(
            "relative grid grid-cols-1 gap-px overflow-hidden rounded-xl",
            "border border-border-strong bg-border",
            "lg:grid-cols-[minmax(0,_2fr)_minmax(0,_3fr)]",
            "min-h-[480px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]",
          )}
        >
          {/* Left — code panel */}
          <div className="relative bg-surface-1 p-6 lg:p-8 flex flex-col">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
                agent · {meta.label}
              </span>
              <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
                @vidbloq/agents
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: motionTokens.duration.base }}
                className="flex-1"
              >
                <CodeBlock
                  html={snippets[meta.snippetKey]}
                  className="border-transparent bg-transparent"
                />
              </motion.div>
            </AnimatePresence>

            {/* Bottom note */}
            <div className="mt-6 pt-4 border-t border-border flex items-center gap-3">
              <span
                aria-hidden
                className="inline-block size-1.5 rounded-full bg-accent animate-pulse"
              />
              <span className="font-mono text-mono-xs text-fg-muted">
                Self-host the worker, or run it on Vidbloq
              </span>
            </div>
          </div>

          {/* Right — visualization */}
          <div className="relative bg-bg p-6 lg:p-8 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
                live room · 4 participants
              </span>
              <div className="inline-flex items-center gap-1.5 font-mono text-mono-xs text-fg-dim">
                <span className="inline-block size-1.5 rounded-full bg-critical animate-pulse" />
                <span className="uppercase tracking-eyebrow">recording</span>
              </div>
            </div>

            {/* Tiles */}
            <div className="grid grid-cols-2 gap-2 flex-1">
              <AgentRoomTile name="maya" tone="accent" role="host" />
              <AgentRoomTile
                name="jordan"
                tone="data"
                flagged={current === "moderation"}
              />
              <AgentRoomTile name="reza" tone="fg" micOff />
              <AgentTile mode={current} />
            </div>

            {/* Bottom strip — content changes by mode */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: motionTokens.duration.base }}
                className={cn(
                  "rounded-md border border-border bg-surface-1 px-4 py-3",
                  "font-mono text-mono-s",
                )}
              >
                {current === "summary" ? (
                  <SummaryReadout />
                ) : (
                  <CaptionReadout
                    caption={meta.caption}
                    label={current === "moderation" ? "log" : "transcript"}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footnote */}
        <div className="mt-4 flex items-center justify-between gap-4 font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
          <span>Hover the stage to pause · click a step to jump</span>
          <span>Choreographed loop · 15s</span>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Room tiles for the agents stage
   ──────────────────────────────────────────────────────────── */

function AgentRoomTile({
  name,
  tone,
  role,
  micOff,
  flagged,
}: {
  name: string;
  tone: "accent" | "data" | "fg";
  role?: string;
  micOff?: boolean;
  flagged?: boolean;
}) {
  const gradients: Record<typeof tone, string> = {
    accent: "bg-gradient-to-br from-accent to-accent-dim",
    data: "bg-gradient-to-br from-data to-data/40",
    fg: "bg-gradient-to-br from-fg/80 to-fg/30",
  };

  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-bg aspect-[4/3]">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={cn("size-12 rounded-md", gradients[tone])} />
      </div>

      {flagged && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "absolute right-2 top-2 inline-flex items-center gap-1",
            "rounded-md border border-critical/40 bg-critical/10 backdrop-blur-sm",
            "px-1.5 py-0.5 font-mono text-mono-xs uppercase tracking-eyebrow text-critical",
          )}
        >
          flagged
        </motion.div>
      )}

      <div className="absolute inset-x-2 bottom-2 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-bg/85 backdrop-blur-sm px-1.5 py-0.5 font-mono text-mono-xs text-fg">
          {name}
          {role && (
            <span className="text-[9px] uppercase tracking-eyebrow text-fg-dim">
              {role}
            </span>
          )}
        </span>
        {micOff && (
          <span className="font-mono text-[9px] uppercase tracking-eyebrow text-fg-dim">
            mic off
          </span>
        )}
      </div>
    </div>
  );
}

function AgentTile({ mode }: { mode: AgentMode }) {
  const labels: Record<AgentMode, string> = {
    transcription: "Transcription",
    moderation: "Moderation",
    summary: "Summary",
  };

  return (
    <motion.div
      layout
      className={cn(
        "relative overflow-hidden rounded-lg border bg-bg aspect-[4/3]",
        "border-accent",
      )}
    >
      {/* Faint chartreuse glow */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent"
      />

      {/* Agent badge */}
      <div className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-bg/85 backdrop-blur-sm px-1.5 py-0.5">
        <span
          aria-hidden
          className="inline-block size-1 rounded-full bg-accent animate-pulse"
        />
        <span className="font-mono text-[9px] uppercase tracking-eyebrow text-accent">
          Agent · {labels[mode]}
        </span>
      </div>

      {/* Mode-specific viz */}
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionTokens.duration.base }}
          >
            {mode === "transcription" && <Waveform />}
            {mode === "moderation" && <ShieldIcon />}
            {mode === "summary" && <SummaryIcon />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom strip */}
      <div className="absolute inset-x-2 bottom-2 inline-flex items-center justify-between">
        <span className="font-mono text-mono-xs text-fg-muted">
          @vidbloq/agents
        </span>
        <span className="font-mono text-[9px] uppercase tracking-eyebrow text-fg-dim">
          running
        </span>
      </div>
    </motion.div>
  );
}

function Waveform() {
  return (
    <div className="flex items-center justify-center gap-0.5 h-10">
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="block w-0.5 bg-accent rounded-full animate-pulse"
          style={{
            height: `${20 + Math.sin(i) * 16 + Math.cos(i * 0.7) * 12}px`,
            animationDelay: `${i * 60}ms`,
            animationDuration: "900ms",
          }}
        />
      ))}
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg width="40" height="44" viewBox="0 0 40 44" fill="none">
      <path
        d="M20 2L4 8v14c0 11 7 18 16 20 9-2 16-9 16-20V8L20 2Z"
        stroke="rgb(var(--color-accent))"
        strokeWidth="1.5"
        fill="rgb(var(--color-accent) / 0.05)"
      />
      <path
        d="M14 22l5 5 9-10"
        stroke="rgb(var(--color-accent))"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SummaryIcon() {
  return (
    <div className="flex flex-col gap-1.5">
      {[28, 22, 18].map((w, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <span className="size-1 rounded-full bg-accent" />
          <span
            className="block h-1 rounded-full bg-fg-muted"
            style={{ width: `${w}px` }}
          />
        </div>
      ))}
    </div>
  );
}

function CaptionReadout({
  caption,
  label,
}: {
  caption: string;
  label: string;
}) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim shrink-0">
        {label}
      </span>
      <span className="text-fg-muted leading-relaxed">
        {caption}
        <span className="ml-1 inline-block w-1.5 h-3 align-middle bg-accent animate-pulse" />
      </span>
    </div>
  );
}

function SummaryReadout() {
  const lines = [
    "Discussed webhook signing pattern",
    "Confirmed Solana payouts for paid sessions",
    "Action: ship agent dispatcher by Thursday",
  ];
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
        summary · streaming
      </span>
      {lines.map((l, i) => (
        <motion.div
          key={l}
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 * i + 0.1, duration: 0.3 }}
          className="flex items-baseline gap-2 text-fg-muted"
        >
          <span className="text-accent">·</span>
          <span>{l}</span>
        </motion.div>
      ))}
    </div>
  );
}
