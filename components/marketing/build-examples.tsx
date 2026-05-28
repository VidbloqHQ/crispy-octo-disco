"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { motion as motionTokens } from "@/lib/design-tokens";
import { CodeBlock } from "@/components/ui/code-block";
import type { HighlightedSnippets } from "@/lib/snippets";

type ExampleKey = "paid" | "creator" | "show";

interface Example {
  key: ExampleKey;
  snippetKey: keyof HighlightedSnippets;
  tab: string;
  index: string;
  title: string;
  description: string;
  primitives: string[];
  preview: React.ReactNode;
}

const EXAMPLES: Example[] = [
  {
    key: "paid",
    snippetKey: "examples.paid",
    tab: "Paid sessions",
    index: "01",
    title: "Verified-payment 1:1 sessions.",
    description:
      "Verify payment, mint a token, drop the user into the room. Refunds and rescheduling handled by webhooks. Around 40 lines of TypeScript end-to-end.",
    primitives: ["Streams", "Tokens", "Transactions", "Webhooks"],
    preview: <PreviewPaid />,
  },
  {
    key: "creator",
    snippetKey: "examples.creator",
    tab: "Creator livestream",
    index: "02",
    title: "Broadcast with tipping & polls.",
    description:
      "One host, thousands of viewers. Tips settle on Solana inside the call. Polls and Q&A wired to the same webhook bus as everything else.",
    primitives: ["Streams", "Participants", "Transactions", "Agendas"],
    preview: <PreviewCreator />,
  },
  {
    key: "show",
    snippetKey: "examples.show",
    tab: "Interactive show",
    index: "03",
    title: "Game-show format with on-chain prizes.",
    description:
      "Rounds, scoring, on-chain prize fulfillment. Agents handle moderation and scoreboard updates while you focus on the format.",
    primitives: ["Streams", "Contests", "Transactions", "Agents"],
    preview: <PreviewShow />,
  },
];

export function BuildExamples({ snippets }: { snippets: HighlightedSnippets }) {
  const [activeKey, setActiveKey] = React.useState<ExampleKey>("paid");
  const active = EXAMPLES.find((e) => e.key === activeKey)!;

  return (
    <section id="examples" className="border-t border-border bg-bg py-section">
      <div className="container-page">
        <div className="mb-12 flex flex-col gap-3">
          <span className="eyebrow">03 · what you can build</span>
          <h2 className="text-display-m md:text-display-l font-semibold text-fg max-w-[20ch]">
            Three examples. There are more.
          </h2>
        </div>

        {/* Tab strip */}
        <div className="mb-10 flex flex-wrap gap-1 border-b border-border">
          {EXAMPLES.map((e) => {
            const isActive = e.key === activeKey;
            return (
              <button
                key={e.key}
                onClick={() => setActiveKey(e.key)}
                className={cn(
                  "relative -mb-px flex items-center gap-2.5 px-4 py-3",
                  "font-mono text-mono-s text-fg-muted",
                  "transition-colors duration-fast hover:text-fg",
                  isActive && "text-fg",
                )}
                aria-pressed={isActive}
              >
                <span className="text-fg-dim">{e.index}</span>
                <span>{e.tab}</span>
                {isActive && (
                  <motion.span
                    layoutId="examples-underline"
                    className="absolute inset-x-0 -bottom-px h-px bg-accent"
                    transition={{ duration: motionTokens.duration.base }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Stage */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* Preview */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: motionTokens.duration.base }}
              >
                {active.preview}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Description + snippet */}
          <div className="flex flex-col gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: motionTokens.duration.base }}
                className="flex flex-col gap-6"
              >
                <h3 className="text-h1 font-semibold text-fg max-w-[22ch]">
                  {active.title}
                </h3>
                <p className="text-body-m text-fg-muted max-w-prose">
                  {active.description}
                </p>

                {/* Primitives chips */}
                <div className="flex flex-wrap gap-2">
                  {active.primitives.map((p) => (
                    <span
                      key={p}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md",
                        "border border-border bg-surface-1",
                        "px-2 py-1 font-mono text-mono-xs text-fg-muted",
                      )}
                    >
                      <span
                        aria-hidden
                        className="inline-block size-1 rounded-full bg-accent"
                      />
                      {p}
                    </span>
                  ))}
                </div>

                {/* Snippet */}
                <CodeBlock html={snippets[active.snippetKey]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Preview thumbnails — small, abstracted UI per use case.
   Not full demos; the hero already carries that weight.
   ──────────────────────────────────────────────────────────── */

function PreviewPaid() {
  return (
    <PreviewFrame label="bookings · 1:1 · 30min">
      <div className="grid grid-cols-2 gap-3 p-5">
        <Tile label="andrew" tone="data" />
        <Tile label="maya" tone="accent" highlighted />
      </div>
      <PreviewMeta
        rows={[
          { k: "session", v: "$48 USDC · paid" },
          { k: "starts in", v: "00:24" },
          { k: "agent", v: "transcription · on" },
        ]}
      />
    </PreviewFrame>
  );
}

function PreviewCreator() {
  return (
    <PreviewFrame label="creator · livestream · 1.2k viewers">
      <div className="grid grid-cols-1 gap-2 p-5">
        <Tile label="maya · host" tone="accent" highlighted large />
        <div className="grid grid-cols-3 gap-2">
          <Tile label="jordan" tone="data" small />
          <Tile label="reza" tone="fg" small />
          <Tile label="lin" tone="critical" small />
        </div>
      </div>
      <PreviewMeta
        rows={[
          { k: "tips this stream", v: "1,248 USDC" },
          { k: "poll · 0:14", v: "which integration first?" },
          { k: "queue", v: "12 waiting" },
        ]}
      />
    </PreviewFrame>
  );
}

function PreviewShow() {
  return (
    <PreviewFrame label="game show · round 3 of 5">
      <div className="grid grid-cols-1 gap-2 p-5">
        <Tile label="host" tone="accent" highlighted />
        <div className="grid grid-cols-4 gap-1.5">
          {["1", "2", "3", "4"].map((p) => (
            <Tile key={p} label={`p${p}`} tone="fg" tiny />
          ))}
        </div>
      </div>
      <PreviewMeta
        rows={[
          { k: "round 3", v: "trivia · 12 questions" },
          { k: "prize pool", v: "200 USDC · escrow" },
          { k: "leader", v: "@maya · 84pts" },
        ]}
      />
    </PreviewFrame>
  );
}

function PreviewFrame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border-strong",
        "bg-surface-1 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)]",
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-2/60 px-4 py-2.5">
        <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
          {label}
        </span>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-1.5 rounded-full bg-border-strong" />
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}

function PreviewMeta({
  rows,
}: {
  rows: { k: string; v: string }[];
}) {
  return (
    <div className="border-t border-border bg-bg/40 px-5 py-3 grid gap-1.5">
      {rows.map((r) => (
        <div
          key={r.k}
          className="flex items-baseline justify-between gap-3 font-mono text-mono-xs"
        >
          <span className="uppercase tracking-eyebrow text-fg-dim">{r.k}</span>
          <span className="text-fg-muted">{r.v}</span>
        </div>
      ))}
    </div>
  );
}

interface TileProps {
  label: string;
  tone: "accent" | "data" | "fg" | "critical";
  highlighted?: boolean;
  large?: boolean;
  small?: boolean;
  tiny?: boolean;
}

const TONE_GRADIENTS: Record<TileProps["tone"], string> = {
  accent: "bg-gradient-to-br from-accent to-accent-dim",
  data: "bg-gradient-to-br from-data to-data/40",
  fg: "bg-gradient-to-br from-fg/80 to-fg/30",
  critical: "bg-gradient-to-br from-critical/90 to-critical/40",
};

function Tile({ label, tone, highlighted, large, small, tiny }: TileProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border bg-bg",
        large ? "aspect-[16/9]" : small ? "aspect-[4/3]" : tiny ? "aspect-square" : "aspect-[4/3]",
        highlighted ? "border-accent" : "border-border",
      )}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={cn(
            "rounded-md",
            TONE_GRADIENTS[tone],
            large ? "size-14" : tiny ? "size-5" : "size-8",
          )}
        />
      </div>
      <span
        className={cn(
          "absolute left-2 bottom-1.5 font-mono uppercase tracking-eyebrow",
          tiny ? "text-[8px]" : "text-mono-xs",
          "text-fg-muted",
        )}
      >
        {label}
      </span>
    </div>
  );
}
