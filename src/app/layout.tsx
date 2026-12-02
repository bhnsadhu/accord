import type { Metadata, Viewport } from "next";
import { Geist_Mono, Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import { PaletteProvider } from "@/components/command-palette";
import { Nav } from "@/components/nav";
import { ScentLensLink } from "@/components/scentlens-link";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Toaster } from "@/components/toaster";
import { AccordProvider } from "@/lib/store";
import { accountsEnabled } from "@/lib/availability";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://accord.bhanusadhu.com"),
  title: { default: "Accord: know the bottle, find the next one", template: "%s · Accord" },
  description:
    "Identify fragrances from a photo, explore perfumes by note and accord, and get recommendations that show their evidence.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Accord",
    title: "Accord: know the bottle, find the next one",
    description: "Scan a bottle, learn its notes, and get fragrance recommendations that show their evidence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accord: know the bottle, find the next one",
    description: "Scan a bottle, learn its notes, and get fragrance recommendations that show their evidence.",
  },
};

export const viewport: Viewport = { themeColor: "#f0f1f3" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} ${geistMono.variable}`}>
      <body className="flex min-h-dvh flex-col bg-bench pb-16 md:pb-0">
        <a
          href="#main"
          className="sr-only z-50 bg-paper px-4 py-2 focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <AccordProvider accountsAvailable={accountsEnabled()}>
          <PaletteProvider>
            <Nav />
            <main id="main" className="flex flex-1 flex-col">
              {children}
            </main>
            <Footer />
            <Toaster />
          </PaletteProvider>
        </AccordProvider>
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer className="mt-[var(--rule-gap)] border-t border-section-rule">
      <div className="site-frame grid gap-6 py-[var(--rule-gap)] text-sm text-ink-3 md:grid-cols-[1fr_auto]">
        <div className="grid max-w-2xl gap-3 leading-relaxed">
          <p>
            Catalog: <span className="text-ink-2">doevent/perfume</span> · Scanning: <ScentLensLink />
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          <li><Link href="/privacy" className="inline-block py-1 hover:text-ink">Privacy</Link></li>
          <li><Link href="/learn" className="inline-block py-1 hover:text-ink">Fragrance guide</Link></li>
          <li>
            <Link href="/how-it-works" className="inline-block py-1 hover:text-ink">
              How it works
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
