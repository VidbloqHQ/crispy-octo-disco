import type { Metadata, Viewport } from "next";
import { fontMono, fontSans } from "@/lib/fonts";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vidbloq — The programmable layer for live video",
  description:
    "Stream, transact, automate. Vidbloq gives builders the primitives — peer-to-peer transactions, AI agents, engagement — to make live video feel like a product, not a tool.",
  metadataBase: new URL("https://vidbloq.com"),
  openGraph: {
    title: "Vidbloq — The programmable layer for live video",
    description:
      "Stream, transact, automate. The SDK and infrastructure for live experiences your users won't forget.",
    type: "website",
    url: "https://vidbloq.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidbloq",
    description: "The programmable layer for live video.",
  },
};

export const viewport: Viewport = {
  themeColor: "#06080A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="signal"
      className={`${fontSans.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
