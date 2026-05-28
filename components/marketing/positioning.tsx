import { cn } from "@/lib/utils";

export function Positioning() {
  return (
    <section className="border-t border-border bg-bg py-section">
      <div className="container-page">
        <div className="grid grid-cols-12 gap-6">
          <span className="eyebrow col-span-12 md:col-span-2 md:pt-3">
            (the shift)
          </span>

          <div className="col-span-12 md:col-span-10">
            <p
              className={cn(
                "text-display-m md:text-display-l font-medium text-fg",
                "max-w-[24ch] tracking-[-0.018em]",
              )}
            >
              Live video has been a closed product for a decade.{" "}
              <span className="text-fg-muted">
                We&rsquo;re making it a primitive.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
