import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Extended tailwind-merge so our custom font-size scales aren't treated as
 * color classes (which would conflict with `text-fg`, `text-fg-muted`, etc.).
 */
const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-l",
            "display-m",
            "h1",
            "h2",
            "body-l",
            "body-m",
            "body-s",
            "mono-s",
            "mono-xs",
          ],
        },
      ],
    },
  },
});

/**
 * Compose Tailwind classes safely.
 */
export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs));
}
