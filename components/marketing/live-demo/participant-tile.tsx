"use client";

import { cn } from "@/lib/utils";

export interface Participant {
  id: string;
  name: string;
  initial: string;
  /** Tailwind background classes for the avatar tile */
  avatarBg: string;
  /** Tailwind text class for the avatar initial */
  avatarFg?: string;
  micOn: boolean;
  role?: "host" | "guest" | "co-host" | "agent";
}

interface ParticipantTileProps {
  participant: Participant;
  isActiveSpeaker?: boolean;
  className?: string;
}

export function ParticipantTile({
  participant,
  isActiveSpeaker = false,
  className,
}: ParticipantTileProps) {
  const { name, initial, avatarBg, avatarFg = "text-bg", micOn, role } = participant;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border bg-bg",
        "aspect-[4/3] transition-colors duration-base",
        isActiveSpeaker
          ? "border-accent shadow-[inset_0_0_0_1px_rgb(var(--color-accent)/0.5)]"
          : "border-border",
        className,
      )}
    >
      {/* Avatar centerpiece — geometric, not photographic */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={cn(
            "flex size-14 items-center justify-center rounded-lg font-mono text-base font-semibold",
            avatarBg,
            avatarFg,
          )}
          aria-hidden
        >
          {initial}
        </div>
      </div>

      {/* Active speaker animated rim */}
      {isActiveSpeaker && (
        <div
          className="pointer-events-none absolute inset-0 rounded-lg ring-2 ring-accent/50 animate-pulse-ring"
          aria-hidden
        />
      )}

      {/* Bottom strip — name + mic */}
      <div className="absolute inset-x-2 bottom-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5 rounded-md bg-bg/85 backdrop-blur-sm px-1.5 py-0.5">
          <span className="text-mono-xs font-mono text-fg">{name}</span>
          {role && role !== "guest" && (
            <span className="font-mono text-[9px] uppercase tracking-eyebrow text-fg-dim">
              {role}
            </span>
          )}
        </div>
        <MicIndicator on={micOn} />
      </div>
    </div>
  );
}

function MicIndicator({ on }: { on: boolean }) {
  return (
    <div
      className={cn(
        "flex size-5 items-center justify-center rounded-md bg-bg/85 backdrop-blur-sm",
        on ? "text-fg" : "text-fg-dim",
      )}
      aria-label={on ? "Microphone on" : "Microphone off"}
    >
      <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden>
        <rect x="3" y="1" width="4" height="6" rx="2" fill="currentColor" />
        <path
          d="M1.5 5.5v.5a3.5 3.5 0 1 0 7 0v-.5M5 9.5V11"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {!on && (
          <line
            x1="1"
            y1="11"
            x2="9"
            y2="1"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}
