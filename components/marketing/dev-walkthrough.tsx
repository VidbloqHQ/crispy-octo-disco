"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { motion as motionTokens } from "@/lib/design-tokens";
import { CodeBlock } from "@/components/ui/code-block";
import type { HighlightedSnippets, SnippetKey } from "@/lib/snippets";

type Lang = "ts" | "node" | "react";

interface Step {
  index: string;
  label: string;
  snippetKey: SnippetKey;
  outcome: React.ReactNode;
}

const STEPS_BY_LANG: Record<Lang, Step[]> = {
  ts: [
    {
      index: "01",
      label: "Install",
      snippetKey: "dev.ts.01",
      outcome: <InstallOutcome pkg="@vidbloq/node" />,
    },
    {
      index: "02",
      label: "Mint a token",
      snippetKey: "dev.ts.02",
      outcome: <TokenOutcome />,
    },
    {
      index: "03",
      label: "Drop user in room",
      snippetKey: "dev.ts.03",
      outcome: <RoomOutcome />,
    },
  ],
  node: [
    {
      index: "01",
      label: "Install",
      snippetKey: "dev.node.01",
      outcome: <InstallOutcome pkg="@vidbloq/node" />,
    },
    {
      index: "02",
      label: "Authenticate the client",
      snippetKey: "dev.node.02",
      outcome: <AuthOutcome />,
    },
    {
      index: "03",
      label: "Mint and return",
      snippetKey: "dev.node.03",
      outcome: <ServerOutcome />,
    },
  ],
  react: [
    {
      index: "01",
      label: "Install",
      snippetKey: "dev.react.01",
      outcome: <InstallOutcome pkg="@vidbloq/react" />,
    },
    {
      index: "02",
      label: "Wrap your app",
      snippetKey: "dev.react.02",
      outcome: <ProviderOutcome />,
    },
    {
      index: "03",
      label: "Render the call",
      snippetKey: "dev.react.03",
      outcome: <RoomOutcome />,
    },
  ],
};

const LANG_META: Record<Lang, { label: string; description: string }> = {
  ts: { label: "TypeScript", description: "End-to-end TS, from server to client." },
  node: { label: "Node", description: "Server-side: mint, verify, observe." },
  react: { label: "React", description: "Client-side: render, react, listen." },
};

export function DevWalkthrough({ snippets }: { snippets: HighlightedSnippets }) {
  const [lang, setLang] = React.useState<Lang>("ts");
  const steps = STEPS_BY_LANG[lang];

  return (
    <section
      id="developers"
      className="border-t border-border bg-bg py-section"
    >
      <div className="container-page">
        {/* Header */}
        <div className="mb-12 grid grid-cols-12 gap-6">
          <span className="eyebrow col-span-12 md:col-span-2 md:pt-2">
            06 · developers
          </span>
          <div className="col-span-12 md:col-span-10 flex flex-col gap-4">
            <h2 className="text-display-m md:text-display-l font-semibold text-fg max-w-[20ch]">
              Three steps from zero to live.
            </h2>
            <p className="text-body-l text-fg-muted max-w-prose">
              {LANG_META[lang].description}
            </p>
          </div>
        </div>

        {/* Language tabs */}
        <div className="mb-10 flex flex-wrap gap-1 border-b border-border">
          {(Object.keys(LANG_META) as Lang[]).map((l) => {
            const isActive = l === lang;
            return (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={cn(
                  "relative -mb-px flex items-center gap-2.5 px-4 py-3",
                  "font-mono text-mono-s",
                  "transition-colors duration-fast",
                  isActive ? "text-fg" : "text-fg-muted hover:text-fg",
                )}
                aria-pressed={isActive}
              >
                {LANG_META[l].label}
                {isActive && (
                  <motion.span
                    layoutId="dev-underline"
                    className="absolute inset-x-0 -bottom-px h-px bg-accent"
                    transition={{ duration: motionTokens.duration.base }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-3">
          {steps.map((step, i) => (
            <AnimatePresence mode="wait" key={`${lang}-${step.index}`}>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: motionTokens.duration.base,
                  delay: i * 0.06,
                }}
                className={cn(
                  "grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border",
                  "bg-border lg:grid-cols-[minmax(0,_2.4fr)_minmax(0,_1fr)]",
                )}
              >
                {/* Code */}
                <div className="bg-surface-1">
                  <div className="flex items-center justify-between border-b border-border px-5 py-2.5">
                    <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
                      step {step.index} · {step.label}
                    </span>
                    <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
                      {lang === "react" ? "client" : lang === "node" ? "server" : "ts"}
                    </span>
                  </div>
                  <CodeBlock
                    html={snippets[step.snippetKey]}
                    className="border-transparent bg-transparent rounded-none"
                  />
                </div>

                {/* Outcome */}
                <div className="relative flex items-center justify-center bg-bg p-5 min-h-[180px]">
                  {step.outcome}
                </div>
              </motion.div>
            </AnimatePresence>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Outcome thumbnails — show the result of each step
   ──────────────────────────────────────────────────────────── */

function InstallOutcome({ pkg }: { pkg: string }) {
  return (
    <div className="flex flex-col gap-2 font-mono text-mono-s w-full">
      <div className="flex items-center justify-between text-fg-dim">
        <span className="uppercase tracking-eyebrow text-mono-xs">+ added</span>
        <span className="text-mono-xs">~2.1 MB</span>
      </div>
      <div className="rounded-md border border-border bg-surface-1 p-3 flex items-center gap-2">
        <span className="text-accent">▸</span>
        <span className="text-fg">{pkg}</span>
        <span className="ml-auto text-fg-dim">v1.0.0</span>
      </div>
      <div className="text-fg-dim text-mono-xs">
        deps · livekit-server-sdk · zod
      </div>
    </div>
  );
}

function TokenOutcome() {
  return (
    <div className="flex flex-col gap-2 font-mono text-mono-s w-full">
      <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
        jwt
      </span>
      <div className="rounded-md border border-border bg-surface-1 p-3 break-all leading-relaxed">
        <span className="text-accent">eyJhbGc</span>
        <span className="text-fg-muted">iOiJIUzI1NiIsInR5cCI6IkpXVCJ9.</span>
        <span className="text-data">eyJzdHJlYW1JZCI6InE5LWZrMi16ciIs...</span>
      </div>
      <div className="grid grid-cols-2 gap-1 text-mono-xs">
        <span className="text-fg-dim">ttl</span>
        <span className="text-fg-muted text-right">30 min</span>
        <span className="text-fg-dim">role</span>
        <span className="text-fg-muted text-right">guest</span>
      </div>
    </div>
  );
}

function AuthOutcome() {
  return (
    <div className="flex flex-col gap-3 font-mono text-mono-s w-full">
      <div className="flex items-center gap-2">
        <span className="inline-block size-1.5 rounded-full bg-accent animate-pulse" />
        <span className="text-fg uppercase tracking-eyebrow text-mono-xs">
          authenticated
        </span>
      </div>
      <div className="grid gap-1 text-mono-xs">
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">access_token</span>
          <span className="text-accent">issued</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">refresh in</span>
          <span className="text-fg-muted">59:42</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">scope</span>
          <span className="text-fg-muted">admin</span>
        </div>
      </div>
    </div>
  );
}

function ServerOutcome() {
  return (
    <div className="flex flex-col gap-2 font-mono text-mono-xs w-full">
      <span className="uppercase tracking-eyebrow text-fg-dim">request</span>
      <div className="rounded-md border border-border bg-surface-1 p-3 space-y-0.5">
        <div>
          <span className="text-accent">POST</span>{" "}
          <span className="text-fg">/api/vidbloq/token</span>
        </div>
        <div className="text-fg-muted">200 · 124ms</div>
      </div>
      <span className="uppercase tracking-eyebrow text-fg-dim mt-1">response</span>
      <div className="rounded-md border border-border bg-surface-1 p-3 text-fg-muted leading-relaxed">
        <span className="text-fg-dim">{`{ `}</span>
        <span>token: <span className="text-data">&quot;eyJ...&quot;</span>,</span>
        <br />
        <span className="ml-2">url: <span className="text-data">&quot;wss://...&quot;</span></span>
        <br />
        <span className="text-fg-dim">{` }`}</span>
      </div>
    </div>
  );
}

function ProviderOutcome() {
  return (
    <div className="flex flex-col gap-2 font-mono text-mono-xs w-full">
      <span className="uppercase tracking-eyebrow text-fg-dim">
        provider tree
      </span>
      <div className="rounded-md border border-border bg-surface-1 p-3 space-y-1 leading-relaxed text-fg-muted">
        <div className="text-accent">&lt;VidbloqProvider&gt;</div>
        <div className="pl-3 text-fg">&lt;ThemeProvider&gt;</div>
        <div className="pl-6 text-fg">&lt;WalletProvider&gt;</div>
        <div className="pl-9 text-fg-muted">{`{children}`}</div>
        <div className="pl-6 text-fg">&lt;/WalletProvider&gt;</div>
        <div className="pl-3 text-fg">&lt;/ThemeProvider&gt;</div>
        <div className="text-accent">&lt;/VidbloqProvider&gt;</div>
      </div>
    </div>
  );
}

function RoomOutcome() {
  return (
    <div className="flex flex-col gap-2 w-full">
      <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
        rendered
      </span>
      <div className="grid grid-cols-2 gap-1.5">
        {[
          { letter: "M", bg: "bg-gradient-to-br from-accent to-accent-dim", fg: "text-accent-fg", border: "border-accent" },
          { letter: "J", bg: "bg-gradient-to-br from-data to-data/40", fg: "text-bg", border: "border-border" },
          { letter: "R", bg: "bg-gradient-to-br from-fg/80 to-fg/30", fg: "text-bg", border: "border-border" },
          { letter: "L", bg: "bg-gradient-to-br from-critical/90 to-critical/40", fg: "text-bg", border: "border-border" },
        ].map((p, i) => (
          <div
            key={i}
            className={cn(
              "aspect-[4/3] rounded-md border flex items-center justify-center bg-bg",
              p.border,
            )}
          >
            <div
              className={cn(
                "size-7 rounded-md font-mono text-mono-xs flex items-center justify-center font-medium",
                p.bg,
                p.fg,
              )}
            >
              {p.letter}
            </div>
          </div>
        ))}
      </div>
      <span className="font-mono text-mono-xs text-fg-dim">
        live · @vidbloq/react
      </span>
    </div>
  );
}
