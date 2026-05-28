import "server-only";

import { createHighlighter, type ThemeRegistrationRaw } from "shiki";
import { SNIPPETS, type HighlightedSnippets, type SnippetKey } from "./snippets";

/**
 * Custom Vidbloq theme — Signal (chartreuse).
 * Maps TextMate scopes to our palette so syntax highlights
 * read as part of the design system, not a generic GitHub theme.
 */
const signalTheme: ThemeRegistrationRaw = {
  name: "vidbloq-signal",
  type: "dark",
  colors: {
    "editor.foreground": "#F3F5F7",
    "editor.background": "#0E1114",
  },
  settings: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#4D5560", fontStyle: "italic" },
    },
    {
      scope: [
        "keyword",
        "keyword.control",
        "keyword.operator.new",
        "storage",
        "storage.type",
        "storage.modifier",
        "constant.language",
      ],
      settings: { foreground: "#C8FF3D" },
    },
    {
      scope: ["string", "string.quoted", "string.template", "punctuation.definition.string"],
      settings: { foreground: "#FFB547" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "meta.function-call",
        "meta.function-call.method",
      ],
      settings: { foreground: "#5BCEDF" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.class", "support.type"],
      settings: { foreground: "#5BCEDF" },
    },
    {
      scope: ["constant.numeric", "constant.other"],
      settings: { foreground: "#FFB547" },
    },
    {
      scope: [
        "variable",
        "variable.parameter",
        "meta.definition.variable",
        "meta.object-literal.key",
      ],
      settings: { foreground: "#F3F5F7" },
    },
    {
      scope: ["punctuation", "meta.brace", "meta.delimiter"],
      settings: { foreground: "#8A929B" },
    },
    {
      scope: ["entity.name.tag", "meta.tag"],
      settings: { foreground: "#C8FF3D" },
    },
    {
      scope: ["entity.other.attribute-name"],
      settings: { foreground: "#5BCEDF" },
    },
  ],
};

/**
 * Studio variant — amber accent on warm black.
 */
const studioTheme: ThemeRegistrationRaw = {
  name: "vidbloq-studio",
  type: "dark",
  colors: {
    "editor.foreground": "#F5F1E8",
    "editor.background": "#15130F",
  },
  settings: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#5C5446", fontStyle: "italic" },
    },
    {
      scope: [
        "keyword",
        "keyword.control",
        "keyword.operator.new",
        "storage",
        "storage.type",
        "storage.modifier",
        "constant.language",
      ],
      settings: { foreground: "#FFB547" },
    },
    {
      scope: ["string", "string.quoted", "string.template", "punctuation.definition.string"],
      settings: { foreground: "#FF8A5C" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "meta.function-call",
        "meta.function-call.method",
      ],
      settings: { foreground: "#5BCEDF" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.class", "support.type"],
      settings: { foreground: "#5BCEDF" },
    },
    {
      scope: ["constant.numeric", "constant.other"],
      settings: { foreground: "#FF8A5C" },
    },
    {
      scope: [
        "variable",
        "variable.parameter",
        "meta.definition.variable",
        "meta.object-literal.key",
      ],
      settings: { foreground: "#F5F1E8" },
    },
    {
      scope: ["punctuation", "meta.brace", "meta.delimiter"],
      settings: { foreground: "#A19886" },
    },
    {
      scope: ["entity.name.tag", "meta.tag"],
      settings: { foreground: "#FFB547" },
    },
    {
      scope: ["entity.other.attribute-name"],
      settings: { foreground: "#5BCEDF" },
    },
  ],
};

// Singleton — kicked off at module load so the first call doesn't pay the
// grammar-load cost on the request path.
const highlighterPromise = createHighlighter({
  themes: [signalTheme, studioTheme],
  langs: ["typescript", "tsx", "bash"],
});

/**
 * In-memory cache, keyed by lang + code.
 * Survives across hot reloads in dev.
 */
const cache = new Map<string, string>();

/**
 * Highlight every snippet declared in lib/snippets.ts.
 * Called once from the Server Component that owns the page.
 */
export async function highlightAllSnippets(): Promise<HighlightedSnippets> {
  const highlighter = await highlighterPromise;
  const out: Partial<HighlightedSnippets> = {};

  for (const [key, { lang, code }] of Object.entries(SNIPPETS)) {
    const cacheKey = `${lang}::${code}`;
    let html = cache.get(cacheKey);
    if (!html) {
      html = highlighter.codeToHtml(code, {
        lang,
        themes: {
          signal: "vidbloq-signal",
          studio: "vidbloq-studio",
        },
        defaultColor: false,
        cssVariablePrefix: "--vbl-",
      });
      cache.set(cacheKey, html);
    }
    out[key as SnippetKey] = html;
  }

  return out as HighlightedSnippets;
}
