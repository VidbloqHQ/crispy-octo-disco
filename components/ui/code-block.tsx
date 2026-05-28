import { cn } from "@/lib/utils";

interface CodeBlockProps {
  /** Pre-highlighted HTML from lib/highlight.ts */
  html: string;
  className?: string;
  /** Tightens inner padding for compact card snippets */
  compact?: boolean;
}

/**
 * Renders Shiki-highlighted code with our theme-aware styling.
 * Shiki output handles the inner <pre><code> structure; we wrap
 * it in a styled surface that matches the design system.
 */
export function CodeBlock({ html, className, compact = false }: CodeBlockProps) {
  return (
    <div
      className={cn(
        "shiki-wrap overflow-hidden rounded-md border border-border bg-surface-1",
        "font-mono text-mono-s",
        className,
      )}
      data-compact={compact || undefined}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
