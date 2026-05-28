"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { motion as motionTokens } from "@/lib/design-tokens";

type Status = "idle" | "submitting" | "success" | "error";

interface WaitlistFormProps {
  /** Source identifier — useful when the same form lives in multiple sections */
  source?: string;
  className?: string;
}

export function WaitlistForm({ source = "final-cta", className }: WaitlistFormProps) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      email: String(formData.get("email") || ""),
      source,
      honeypot: String(formData.get("company_url") || ""),
    };

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as
        | { ok: true }
        | { ok: false; error: string; code: string };

      if (!res.ok || !data.ok) {
        const message =
          (data as { ok: false; error: string }).error ??
          "Something went wrong. Try again?";
        setError(message);
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setError("Network error. Try again?");
      setStatus("error");
    }
  };

  return (
    <div className={cn("w-full max-w-md", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: motionTokens.duration.base }}
            className={cn(
              "rounded-md border border-accent/40 bg-accent/5 p-4",
              "flex items-start gap-3 text-left",
            )}
            role="status"
            aria-live="polite"
          >
            <span
              aria-hidden
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                "bg-accent text-accent-fg",
              )}
            >
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path
                  d="M1.5 5.5L4 8L9.5 2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="text-body-m font-medium text-fg">
                You&rsquo;re on the list.
              </span>
              <span className="text-body-s text-fg-muted">
                We&rsquo;ll email <span className="text-fg">{email}</span> when
                your batch opens.
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: motionTokens.duration.base }}
            className="flex flex-col gap-2"
            noValidate
          >
            <div
              className={cn(
                "flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-0",
                "rounded-md sm:border sm:border-border sm:bg-surface-1",
                "transition-colors duration-fast",
                "focus-within:sm:border-fg-muted",
              )}
            >
              <label htmlFor="waitlist-email" className="sr-only">
                Email address
              </label>
              <input
                id="waitlist-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                  if (status === "error") setStatus("idle");
                }}
                disabled={status === "submitting"}
                className={cn(
                  "flex-1 min-w-0 bg-surface-1 sm:bg-transparent",
                  "border border-border sm:border-0",
                  "rounded-md sm:rounded-none",
                  "px-3.5 py-2.5 text-body-m text-fg placeholder:text-fg-dim",
                  "focus:outline-none",
                  "font-sans",
                )}
                aria-invalid={status === "error"}
                aria-describedby={error ? "waitlist-error" : undefined}
              />

              {/* Honeypot — hidden from humans, often filled by bots */}
              <input
                type="text"
                name="company_url"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />

              <button
                type="submit"
                disabled={status === "submitting"}
                className={cn(
                  "inline-flex items-center justify-center gap-1.5",
                  "bg-accent text-accent-fg font-medium",
                  "px-4 py-2.5 text-body-s",
                  "rounded-md sm:rounded-l-none sm:rounded-r-[5px]",
                  "transition-[transform,opacity] duration-fast",
                  "hover:translate-y-[-1px] disabled:opacity-60 disabled:translate-y-0",
                  "shadow-[0_0_0_1px_rgb(var(--color-accent)/0.6),0_8px_24px_-12px_rgb(var(--color-accent)/0.5)]",
                )}
              >
                {status === "submitting" ? (
                  <>
                    <Spinner />
                    Joining…
                  </>
                ) : (
                  <>
                    Join the list
                    <span aria-hidden className="text-base leading-none">
                      →
                    </span>
                  </>
                )}
              </button>
            </div>

            {error && (
              <motion.p
                id="waitlist-error"
                initial={{ opacity: 0, y: -2 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-body-s text-critical text-left px-1"
                role="alert"
              >
                {error}
              </motion.p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Spinner() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
      className="animate-spin"
    >
      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <path
        d="M11 6a5 5 0 0 0-5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
