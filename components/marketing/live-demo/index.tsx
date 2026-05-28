import { cn } from "@/lib/utils";
import { BrowserFrame } from "./browser-frame";
import { CallGrid } from "./call-grid";
import { AgendaRail } from "./agenda-rail";
import { CaptionStream } from "./caption-stream";
import { LiveBadge } from "./live-badge";

interface LiveDemoProps {
  className?: string;
}

/**
 * The hero centerpiece — a real Vidbloq UI fragment running on stub data.
 * All sub-components are independent loops so they never visually line up.
 */
export function LiveDemo({ className }: LiveDemoProps) {
  return (
    <BrowserFrame
      className={cn("w-full", className)}
      trailing={<LiveBadge />}
    >
      {/* Top stage — grid + agenda */}
      <div className="grid grid-cols-1 gap-3 p-3 sm:gap-4 sm:p-4 lg:grid-cols-[1fr_220px]">
        <CallGrid />
        <AgendaRail className="lg:self-start" />
      </div>

      {/* Bottom strip — agent caption stream */}
      <CaptionStream />
    </BrowserFrame>
  );
}
