/**
 * Source of truth for design tokens.
 * Kept in sync with app/globals.css.
 * Use these in component logic; CSS variables in styles.
 */

export type ThemeName = "signal" | "studio";

export const themes: Record<ThemeName, { label: string; accent: string; accentLabel: string }> = {
  signal: {
    label: "Signal",
    accent: "#C8FF3D",
    accentLabel: "Chartreuse",
  },
  studio: {
    label: "Studio",
    accent: "#FFB547",
    accentLabel: "Amber",
  },
};

export const DEFAULT_THEME: ThemeName = "signal";

export const motion = {
  ease: {
    out: [0.22, 1, 0.36, 1] as const,
    inOut: [0.65, 0, 0.35, 1] as const,
  },
  duration: {
    fast: 0.12,
    base: 0.18,
    slow: 0.32,
    cinematic: 0.6,
  },
};
