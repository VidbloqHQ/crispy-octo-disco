import { cn } from "@/lib/utils";

interface CaptionStreamProps {
  className?: string;
}

const TRANSCRIPT = [
  "so the way webhooks work in vidbloq is they're HMAC-signed",
  "and you can verify them with one call from the node sdk",
  "we ship them through bullmq with exponential backoff",
  "for the agent piece, transcription runs on livekit agents",
  "you can subclass the base agent and bring your own llm",
  "moderation and summary recipes are shipped first-party",
];

/**
 * Infinite horizontal scroll of agent transcription text.
 * Duplicates the content to make the wrap seamless.
 */
export function CaptionStream({ className }: CaptionStreamProps) {
  const text = TRANSCRIPT.join("   ·   ");

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        "border-t border-border bg-surface-1",
        className,
      )}
    >
      {/* Edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface-1 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface-1 to-transparent"
        aria-hidden
      />

      <div className="flex items-center gap-3 px-3 py-2.5">
        <span
          className={cn(
            "shrink-0 inline-flex items-center gap-1.5 rounded-md",
            "border border-accent/30 bg-accent/5",
            "px-1.5 py-0.5 font-mono text-mono-xs uppercase tracking-eyebrow",
            "text-accent",
          )}
        >
          <span aria-hidden className="inline-block size-1 rounded-full bg-accent animate-pulse" />
          Agent · live captions
        </span>

        <div className="relative flex-1 overflow-hidden whitespace-nowrap">
          <div className="inline-flex animate-caption-scroll">
            <span className="mr-12 font-mono text-mono-s text-fg-muted">{text}</span>
            <span className="mr-12 font-mono text-mono-s text-fg-muted" aria-hidden>
              {text}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
