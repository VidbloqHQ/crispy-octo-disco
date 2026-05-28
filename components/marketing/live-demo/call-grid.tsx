"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ParticipantTile, type Participant } from "./participant-tile";
import { TipAnimation } from "./tip-animation";

const PARTICIPANTS: Participant[] = [
  {
    id: "maya",
    name: "maya",
    initial: "M",
    avatarBg: "bg-gradient-to-br from-accent to-accent-dim",
    avatarFg: "text-accent-fg",
    micOn: true,
    role: "host",
  },
  {
    id: "jordan",
    name: "jordan",
    initial: "J",
    avatarBg: "bg-gradient-to-br from-data to-data/40",
    avatarFg: "text-bg",
    micOn: true,
  },
  {
    id: "reza",
    name: "reza",
    initial: "R",
    avatarBg: "bg-gradient-to-br from-fg/80 to-fg/30",
    avatarFg: "text-bg",
    micOn: false,
  },
  {
    id: "lin",
    name: "lin",
    initial: "L",
    avatarBg: "bg-gradient-to-br from-critical/90 to-critical/40",
    avatarFg: "text-bg",
    micOn: true,
  },
];

interface CallGridProps {
  className?: string;
}

export function CallGrid({ className }: CallGridProps) {
  const [activeSpeakerIndex, setActiveSpeakerIndex] = React.useState(0);

  // Cycle the active speaker — only one tile pulses at a time
  React.useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSpeakerIndex((i) => {
        // skip muted participants
        let next = (i + 1) % PARTICIPANTS.length;
        while (!PARTICIPANTS[next].micOn) {
          next = (next + 1) % PARTICIPANTS.length;
        }
        return next;
      });
    }, 3500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={cn("relative", className)}>
      <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
        {PARTICIPANTS.map((p, i) => (
          <div key={p.id} className="relative">
            <ParticipantTile
              participant={p}
              isActiveSpeaker={i === activeSpeakerIndex}
            />
            {/* Tip floats above one tile per cycle.
                Hidden on the smallest screens to avoid overlapping chrome. */}
            {i === 0 && (
              <div className="hidden sm:flex absolute left-1/2 top-3 -translate-x-1/2 pointer-events-none">
                <TipAnimation />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
