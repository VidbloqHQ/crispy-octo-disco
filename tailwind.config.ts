import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx,mdx}"],
  darkMode: ["selector", '[data-theme="signal"], [data-theme="studio"]'],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        surface: {
          1: "rgb(var(--color-surface-1) / <alpha-value>)",
          2: "rgb(var(--color-surface-2) / <alpha-value>)",
        },
        border: {
          DEFAULT: "rgb(var(--color-border) / <alpha-value>)",
          strong: "rgb(var(--color-border-strong) / <alpha-value>)",
        },
        fg: {
          DEFAULT: "rgb(var(--color-fg) / <alpha-value>)",
          muted: "rgb(var(--color-fg-muted) / <alpha-value>)",
          dim: "rgb(var(--color-fg-dim) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          dim: "rgb(var(--color-accent-dim) / <alpha-value>)",
          fg: "rgb(var(--color-accent-fg) / <alpha-value>)",
        },
        critical: "rgb(var(--color-critical) / <alpha-value>)",
        data: "rgb(var(--color-data) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Tracking baked into letterSpacing via CSS where needed
        "display-xl": ["clamp(2.5rem, 7vw, 4.5rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        "display-l": ["clamp(2rem, 5vw, 3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.018em" }],
        "display-m": ["clamp(1.625rem, 3.5vw, 2.5rem)", { lineHeight: "1.12", letterSpacing: "-0.012em" }],
        h1: ["2rem", { lineHeight: "1.15", letterSpacing: "-0.005em" }],
        h2: ["1.5rem", { lineHeight: "1.25" }],
        "body-l": ["1.125rem", { lineHeight: "1.55" }],
        "body-m": ["1rem", { lineHeight: "1.6" }],
        "body-s": ["0.875rem", { lineHeight: "1.57" }],
        "mono-s": ["0.8125rem", { lineHeight: "1.55", letterSpacing: "0.01em" }],
        "mono-xs": ["0.6875rem", { lineHeight: "1.5", letterSpacing: "0.06em" }],
      },
      letterSpacing: {
        eyebrow: "0.12em",
      },
      spacing: {
        section: "clamp(4rem, 9vw, 8rem)",
      },
      maxWidth: {
        container: "1240px",
        prose: "60ch",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
        inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      transitionDuration: {
        fast: "120ms",
        base: "180ms",
        slow: "320ms",
        cinematic: "600ms",
      },
      animation: {
        "pulse-ring": "pulse-ring 2.4s var(--ease-out) infinite",
        "tip-rise": "tip-rise 4s var(--ease-out) infinite",
        "caption-scroll": "caption-scroll 18s linear infinite",
        "signal-trace": "signal-trace 12s ease-in-out infinite",
      },
      keyframes: {
        "pulse-ring": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
        "tip-rise": {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "15%, 70%": { transform: "translateY(-12px)", opacity: "1" },
          "100%": { transform: "translateY(-36px)", opacity: "0" },
        },
        "caption-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "signal-trace": {
          "0%, 100%": { strokeDashoffset: "0" },
          "50%": { strokeDashoffset: "-200" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
