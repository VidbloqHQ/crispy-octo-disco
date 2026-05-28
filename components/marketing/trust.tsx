import Link from "next/link";
import { cn } from "@/lib/utils";

interface TenantCardProps {
  name: string;
  description: string;
  href: string;
  logo: React.ReactNode;
  badge?: string;
}

function TenantCard({ name, description, href, logo, badge }: TenantCardProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex flex-col gap-6 overflow-hidden rounded-lg",
        "border border-border bg-surface-1 p-6 md:p-8",
        "transition-colors duration-base hover:border-border-strong hover:bg-surface-2",
      )}
    >
      {/* Logo area */}
      <div className="flex h-20 items-center">{logo}</div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
            {name}
          </span>
          {badge && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-md border border-accent/30 bg-accent/5",
                "px-1.5 py-0.5 font-mono text-mono-xs uppercase tracking-eyebrow text-accent",
              )}
            >
              {badge}
            </span>
          )}
        </div>
        <p className="text-body-m text-fg-muted max-w-prose leading-relaxed">
          {description}
        </p>
      </div>

      {/* Arrow */}
      <div className="flex items-center justify-between border-t border-border pt-4">
        <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
          visit
        </span>
        <span className="font-mono text-mono-s text-fg-muted group-hover:text-fg transition-colors duration-fast">
          {new URL(href).hostname} <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}

/**
 * StreamLink — uses their actual brand mark.
 * File expected at /public/logos/streamlink.png.
 * Using plain <img> so a missing file degrades to a broken-image
 * icon instead of crashing Next.js's image optimizer in dev.
 */
function StreamLinkLogo() {
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/streamlink.png"
        alt="StreamLink"
        width={48}
        height={48}
        className="size-12 object-contain"
      />
      <span
        className="font-sans font-semibold tracking-[-0.02em] text-fg text-[24px]"
        style={{ fontFeatureSettings: '"ss01"' }}
      >
        streamlink
      </span>
    </div>
  );
}

/**
 * Ledgerly — geometric "L" mark in a rounded square.
 * Built as inline SVG so it inherits theme colors.
 */
function LedgerlyLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <rect
          x="0"
          y="0"
          width="48"
          height="48"
          rx="10"
          fill="rgb(var(--color-fg))"
        />
        <path
          d="M16 12v22h16"
          stroke="rgb(var(--color-bg))"
          strokeWidth="3.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
        />
      </svg>
      <span
        className="font-sans font-semibold tracking-[-0.02em] text-fg text-[24px]"
        style={{ fontFeatureSettings: '"ss01"' }}
      >
        ledgerly
      </span>
    </div>
  );
}

export function Trust() {
  return (
    <section
      id="trust"
      className="border-t border-border bg-bg py-section"
    >
      <div className="container-page">
        <div className="mb-12 grid grid-cols-12 gap-6">
          <span className="eyebrow col-span-12 md:col-span-2 md:pt-2">
            07 · building on vidbloq
          </span>
          <div className="col-span-12 md:col-span-10">
            <h2 className="text-display-m font-semibold text-fg max-w-[24ch] tracking-[-0.012em]">
              Products{" "}
              <span className="text-fg-muted">
                shipping with Vidbloq today.
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          <TenantCard
            name="StreamLink"
            badge="Flagship"
            description="The creator-economy livestreaming layer — tipping, donations, and stream-level escrow built on Vidbloq's primitives."
            href="https://thestreamlink.com"
            logo={<StreamLinkLogo />}
          />
          <TenantCard
            name="Ledgerly"
            description="Paid, gated 1:1 sessions for advisors and creators. Bookings, payments, and live calls in a single flow."
            href="https://ledgerly.vidbloq.com"
            logo={<LedgerlyLogo />}
          />
        </div>

        {/* Footer caption */}
        <div className="mt-8 flex items-center gap-3">
          <span aria-hidden className="h-px flex-1 bg-border" />
          <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
            More builders shipping soon
          </span>
          <span aria-hidden className="h-px flex-1 bg-border" />
        </div>
      </div>
    </section>
  );
}
