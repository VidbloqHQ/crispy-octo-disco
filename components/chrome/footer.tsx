import Link from "next/link";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Streams", href: "#" },
      { label: "Agents", href: "#agents" },
      { label: "Transactions", href: "#" },
      { label: "Engagement", href: "#" },
      { label: "Webhooks", href: "#" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API reference", href: "#" },
      { label: "SDKs", href: "#" },
      { label: "Changelog", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Customers", href: "#trust" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="container-page py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <Logo />
            <p className="text-body-s text-fg-muted max-w-[28ch]">
              The programmable layer for live video.
            </p>
            <div className="inline-flex items-center gap-2 mt-2">
              <span
                aria-hidden
                className="inline-block size-1.5 rounded-full bg-accent animate-pulse-ring"
              />
              <span className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
                All systems operational
              </span>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-body-s text-fg-muted transition-colors duration-fast hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
            © {new Date().getFullYear()} Vidbloq, Inc.
          </p>
          <p className="font-mono text-mono-xs uppercase tracking-eyebrow text-fg-dim">
            v1.0 · built for live
          </p>
        </div>
      </div>
    </footer>
  );
}
