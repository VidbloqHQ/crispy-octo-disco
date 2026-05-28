import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/ui/code-block";
import type { HighlightedSnippets } from "@/lib/snippets";

interface PrimitiveCardProps {
  index: string;
  name: string;
  verb: string;
  snippetHtml: string;
  visualization: React.ReactNode;
  className?: string;
}

function PrimitiveCard({
  index,
  name,
  verb,
  snippetHtml,
  visualization,
  className,
}: PrimitiveCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface-1",
        "transition-colors duration-base hover:border-border-strong",
        className,
      )}
    >
      {/* Visualization */}
      <div className="relative h-44 border-b border-border bg-bg/40 overflow-hidden">
        {visualization}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
            {index} · {name}
          </span>
        </div>

        <h3 className="text-h2 font-medium text-fg max-w-[20ch] tracking-[-0.01em]">
          {verb}
        </h3>

        <CodeBlock html={snippetHtml} className="mt-auto" compact />
      </div>
    </div>
  );
}

export function Primitives({ snippets }: { snippets: HighlightedSnippets }) {
  return (
    <section
      id="primitives"
      className="border-t border-border bg-bg py-section"
    >
      <div className="container-page">
        <div className="mb-14 flex flex-col gap-3">
          <span className="eyebrow">04 · primitives</span>
          <h2 className="text-display-m md:text-display-l font-semibold text-fg max-w-[22ch]">
            Seven primitives. <span className="text-fg-muted">One SDK.</span>
          </h2>
          <p className="text-body-l text-fg-muted max-w-prose mt-2">
            Compose them how you want. Everything below is a real call against{" "}
            <code className="font-mono text-mono-s text-fg">@vidbloq/node</code>.
          </p>
        </div>

        {/* 12-col grid with varied spans for a hand-laid-out feel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
          {/* Row 1 */}
          <PrimitiveCard
            className="md:col-span-7"
            index="01"
            name="Streams"
            verb="Spin up rooms in one call."
            snippetHtml={snippets["primitives.streams"]}
            visualization={<VizStreams />}
          />
          <PrimitiveCard
            className="md:col-span-5"
            index="02"
            name="Tokens"
            verb="Mint scoped access in 50ms."
            snippetHtml={snippets["primitives.tokens"]}
            visualization={<VizTokens />}
          />

          {/* Row 2 — Transactions featured wide */}
          <PrimitiveCard
            className="md:col-span-4"
            index="03"
            name="Participants"
            verb="Roles, presence, permissions."
            snippetHtml={snippets["primitives.participants"]}
            visualization={<VizParticipants />}
          />
          <PrimitiveCard
            className="md:col-span-8"
            index="04"
            name="Transactions"
            verb="Peer-to-peer value transfer. In the room."
            snippetHtml={snippets["primitives.transactions"]}
            visualization={<VizTransactions />}
          />

          {/* Row 3 */}
          <PrimitiveCard
            className="md:col-span-4"
            index="05"
            name="Agendas"
            verb="Polls, Q&A, quizzes, contests."
            snippetHtml={snippets["primitives.agendas"]}
            visualization={<VizAgendas />}
          />
          <PrimitiveCard
            className="md:col-span-4"
            index="06"
            name="Recordings"
            verb="Capture, store, replay."
            snippetHtml={snippets["primitives.recordings"]}
            visualization={<VizRecordings />}
          />
          <PrimitiveCard
            className="md:col-span-4"
            index="07"
            name="Webhooks"
            verb="Signed. Retried. Observable."
            snippetHtml={snippets["primitives.webhooks"]}
            visualization={<VizWebhooks />}
          />
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Visualizations — small, animated, in-theme.
   Used as the top half of each primitive card.
   ──────────────────────────────────────────────────────────── */

function VizStreams() {
  return (
    <div className="absolute inset-0 grid grid-cols-4 gap-2 p-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "rounded-md border border-border bg-surface-2",
            "animate-pulse [animation-delay:var(--d)]",
          )}
          style={{ ["--d" as string]: `${i * 200}ms` }}
        />
      ))}
    </div>
  );
}

function VizTokens() {
  return (
    <div className="absolute inset-0 flex flex-col items-start justify-center px-5 py-4 font-mono text-mono-xs text-fg-muted">
      <span className="text-fg-dim">jwt · header</span>
      <span className="mt-1 text-accent">eyJhbGciOiJIUzI1Ni...</span>
      <span className="mt-3 text-fg-dim">payload</span>
      <span className="text-fg">streamId: q9-fk2-zr</span>
      <span className="text-fg">role: guest</span>
      <span className="text-fg">exp: +30m</span>
    </div>
  );
}

function VizParticipants() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex -space-x-2">
        {[
          { letter: "M", bg: "bg-gradient-to-br from-accent to-accent-dim", fg: "text-accent-fg" },
          { letter: "J", bg: "bg-gradient-to-br from-data to-data/40", fg: "text-bg" },
          { letter: "R", bg: "bg-gradient-to-br from-fg/80 to-fg/30", fg: "text-bg" },
          { letter: "L", bg: "bg-gradient-to-br from-critical/90 to-critical/40", fg: "text-bg" },
          { letter: "+8", bg: "bg-surface-2 border border-border", fg: "text-fg-muted" },
        ].map((p, i) => (
          <div
            key={i}
            className={cn(
              "flex size-10 items-center justify-center rounded-full font-mono text-mono-s font-medium ring-2 ring-bg",
              p.bg,
              p.fg,
            )}
          >
            {p.letter}
          </div>
        ))}
      </div>
    </div>
  );
}

function VizTransactions() {
  return (
    <div className="absolute inset-0 flex items-center justify-between gap-3 px-6">
      {/* Sender */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex size-10 items-center justify-center rounded-md bg-gradient-to-br from-data to-data/40 font-mono text-mono-s text-bg">
          J
        </div>
        <span className="font-mono text-mono-xs text-fg-dim">jordan</span>
      </div>

      {/* Arrow + value */}
      <div className="relative flex-1 flex flex-col items-center">
        <div
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full",
            "border border-accent/40 bg-bg",
            "px-3 py-1 font-mono text-mono-s text-fg z-10",
          )}
        >
          <span className="text-accent">+</span>
          <span className="tabular-nums">5</span>
          <span className="text-fg-muted">USDC</span>
        </div>
        <svg
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full"
          height="2"
          viewBox="0 0 100 2"
          preserveAspectRatio="none"
        >
          <line
            x1="0"
            y1="1"
            x2="100"
            y2="1"
            stroke="rgb(var(--color-border-strong))"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
        </svg>
        <span className="mt-2 font-mono text-mono-xs text-fg-dim">tx · pending → confirmed</span>
      </div>

      {/* Recipient */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex size-10 items-center justify-center rounded-md bg-gradient-to-br from-accent to-accent-dim font-mono text-mono-s text-accent-fg">
          M
        </div>
        <span className="font-mono text-mono-xs text-fg-dim">maya</span>
      </div>
    </div>
  );
}

function VizAgendas() {
  const options = [
    { label: "A", pct: 62 },
    { label: "B", pct: 24 },
    { label: "C", pct: 14 },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 px-5">
      {options.map((o) => (
        <div key={o.label} className="flex items-center gap-3">
          <span className="font-mono text-mono-xs text-fg-dim w-3">{o.label}</span>
          <div className="relative flex-1 h-2 rounded-full bg-surface-2 overflow-hidden">
            <div
              className="h-full bg-accent transition-[width] duration-cinematic ease-out"
              style={{ width: `${o.pct}%` }}
            />
          </div>
          <span className="font-mono text-mono-xs text-fg-muted tabular-nums w-9 text-right">
            {o.pct}%
          </span>
        </div>
      ))}
    </div>
  );
}

function VizRecordings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center px-4">
      <svg viewBox="0 0 200 60" className="w-full" preserveAspectRatio="none">
        {Array.from({ length: 48 }).map((_, i) => {
          const h = Math.abs(Math.sin(i * 0.7) * 22) + 4;
          const isActive = i < 30;
          return (
            <rect
              key={i}
              x={i * 4 + 2}
              y={30 - h / 2}
              width="2"
              height={h}
              rx="1"
              fill={
                isActive
                  ? "rgb(var(--color-accent))"
                  : "rgb(var(--color-border-strong))"
              }
            />
          );
        })}
      </svg>
    </div>
  );
}

function VizWebhooks() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-1.5 px-5 font-mono text-mono-xs">
      {[
        { t: "stream.started", c: "text-accent" },
        { t: "participant.joined", c: "text-fg" },
        { t: "transaction.confirmed", c: "text-data" },
        { t: "agent.completed", c: "text-fg-muted" },
      ].map((e, i) => (
        <div
          key={e.t}
          className={cn(
            "flex items-center gap-2 rounded-md border border-border bg-bg/60 px-2 py-1",
            "animate-pulse [animation-delay:var(--d)]",
          )}
          style={{ ["--d" as string]: `${i * 200}ms` }}
        >
          <span className={cn("inline-block size-1 rounded-full", "bg-current", e.c)} />
          <span className={e.c}>{e.t}</span>
          <span className="ml-auto text-fg-dim">200</span>
        </div>
      ))}
    </div>
  );
}
