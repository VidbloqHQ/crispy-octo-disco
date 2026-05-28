import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { LiveDemo } from "./live-demo";

export function Hero() {
  return (
    <section
      id="product"
      className="relative overflow-hidden pt-12 pb-section md:pt-20"
    >
      {/* Ambient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 ambient-glow"
      />
      {/* Subtle hairline grid suggestion at the top */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px",
          "bg-gradient-to-r from-transparent via-border-strong to-transparent",
        )}
      />

      <div className="container-page relative">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <span className="eyebrow">v1.0 · in private beta</span>
          <span aria-hidden className="h-px w-12 bg-border" />
        </div>

        {/* Headline */}
        <h1
          className={cn(
            "text-display-xl font-semibold text-fg",
            "max-w-[18ch] sm:max-w-[22ch] tracking-[-0.025em]",
          )}
        >
          The programmable layer for{" "}
          <span className="relative inline-block">
            <span className="relative z-10">live video</span>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-1 h-3 bg-accent/25 -z-0"
            />
          </span>
          .
        </h1>

        {/* Sub */}
        <p className="mt-6 max-w-[58ch] text-body-l text-fg-muted">
          Stream, transact, automate. Vidbloq gives builders the primitives —
          peer-to-peer transactions, AI agents, engagement — to make live video
          feel like a product, not a tool.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <LinkButton href="#cta" size="lg" variant="primary">
            Get an API key
            <span aria-hidden className="text-base leading-none">→</span>
          </LinkButton>
          <LinkButton href="#developers" size="lg" variant="secondary">
            Read the docs
          </LinkButton>
          <div className="ml-1 hidden sm:flex items-center gap-2 text-body-s text-fg-dim">
            <code className="font-mono text-mono-s text-fg-muted">
              npm i @vidbloq/node
            </code>
          </div>
        </div>

        {/* Live demo */}
        <div className="mt-16 md:mt-20">
          <LiveDemo />
        </div>

        {/* Footnote under the demo */}
        <div className="mt-4 flex items-center justify-between gap-4 px-1 text-mono-xs font-mono uppercase tracking-eyebrow text-fg-dim">
          <span>Live preview · stub data</span>
          <span>Renders the same components shipped in @vidbloq/react</span>
        </div>
      </div>
    </section>
  );
}
