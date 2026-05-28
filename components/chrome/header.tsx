"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
  { label: "Product", href: "#product" },
  { label: "Developers", href: "#developers" },
  { label: "Agents", href: "#agents" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while mobile menu is open
  React.useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  // Close on Escape
  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-base",
        scrolled || menuOpen
          ? "border-b border-border bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            aria-label="Vidbloq home"
            className="shrink-0"
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-1.5 text-body-s text-fg-muted",
                  "transition-colors duration-fast hover:text-fg",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle className="hidden sm:inline-flex" />

          <Link
            href="#cta"
            className={cn(
              "inline-flex items-center gap-1 rounded-md",
              "bg-accent text-accent-fg",
              "px-3 py-1.5 text-body-s font-medium",
              "transition-transform duration-fast hover:translate-y-[-1px]",
              "shadow-[0_0_0_1px_rgb(var(--color-accent)/0.6),0_8px_24px_-12px_rgb(var(--color-accent)/0.5)]",
            )}
            onClick={() => setMenuOpen(false)}
          >
            <span className="hidden sm:inline">Get an API key</span>
            <span className="sm:hidden">API key</span>
            <span aria-hidden className="text-[14px] leading-none">→</span>
          </Link>

          <button
            type="button"
            className={cn(
              "md:hidden inline-flex size-9 items-center justify-center rounded-md",
              "border border-border bg-surface-1 text-fg",
              "transition-colors duration-fast hover:border-border-strong",
            )}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <HamburgerIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className="transition-transform duration-base"
    >
      <line
        x1="2"
        y1={open ? "8" : "4"}
        x2="14"
        y2={open ? "8" : "4"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="transition-all duration-base"
        style={{
          transform: open ? "rotate(45deg)" : "none",
          transformOrigin: "8px 8px",
        }}
      />
      <line
        x1="2"
        y1="8"
        x2="14"
        y2="8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="transition-opacity duration-fast"
        style={{ opacity: open ? 0 : 1 }}
      />
      <line
        x1="2"
        y1={open ? "8" : "12"}
        x2="14"
        y2={open ? "8" : "12"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="transition-all duration-base"
        style={{
          transform: open ? "rotate(-45deg)" : "none",
          transformOrigin: "8px 8px",
        }}
      />
    </svg>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  // Rendered via portal to escape the header's backdrop-blur stacking context
  // (backdrop-filter creates a containing block for fixed descendants).
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <div
      className={cn(
        "md:hidden fixed inset-x-0 top-16 bottom-0 z-[60] transition-opacity duration-base",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      )}
      aria-hidden={!open}
    >
      <div
        className="absolute inset-0 bg-bg"
        onClick={onClose}
      />
      <nav
        className="relative flex flex-col gap-1 px-6 pt-10 pb-12 max-h-full overflow-y-auto"
        aria-label="Mobile"
      >
        {NAV.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className={cn(
              "flex items-baseline gap-4 py-4 border-b border-border",
              "text-display-m font-medium text-fg tracking-[-0.012em]",
              "transition-[transform,opacity] duration-base ease-out",
              open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
            )}
            style={{ transitionDelay: open ? `${i * 40 + 60}ms` : "0ms" }}
          >
            <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
              0{i + 1}
            </span>
            <span>{item.label}</span>
          </Link>
        ))}

        <div className="mt-10 flex items-center justify-between">
          <ThemeToggle />
          <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
            v1.0 · in private beta
          </span>
        </div>
      </nav>
    </div>,
    document.body,
  );
}
