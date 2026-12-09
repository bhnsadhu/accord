import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Onest } from "next/font/google";
import Link from "next/link";
import { PaletteProvider } from "@/components/command-palette";
import { AccordMark } from "@/components/icons";
import { Nav } from "@/components/nav";
import { ScentLensLink } from "@/components/scentlens-link";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Toaster } from "@/components/toaster";
import { AccordProvider } from "@/lib/store";
import { accountsEnabled } from "@/lib/availability";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });
const onest = Onest({ variable: "--font-onest", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://accord.bhanusadhu.com"),
  title: { default: "Accord: find your next fragrance", template: "%s · Accord" },
  description:
    "Search 24,000+ perfumes, see what each one smells like, and get picks matched to your taste.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Accord",
    title: "Accord: find your next fragrance",
    description: "Search 24,000+ perfumes, see what each one smells like, and get picks matched to your taste.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accord: find your next fragrance",
    description: "Search 24,000+ perfumes, see what each one smells like, and get picks matched to your taste.",
  },
};

export const viewport: Viewport = { themeColor: "#f4f4f7" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${onest.variable} ${geistMono.variable}`}>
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
    <footer className="site-footer">
      <div className="site-frame site-footer-inner">
        <div>
          <Link href="/" className="accord-wordmark"><AccordMark className="accord-wordmark-mark" />Accord</Link>
          <p>Find your next fragrance.</p>
          <p>
            Catalog: <span className="text-ink-2">doevent/perfume</span> · Scanning: <ScentLensLink />
          </p>
        </div>
        <ul>
          <li><Link href="/discover">Discover</Link></li>
          <li><Link href="/learn">Fragrance guide</Link></li>
          <li><Link href="/how-it-works">How it works</Link></li>
          <li><Link href="/privacy">Privacy</Link></li>
        </ul>
      </div>
    </footer>
  );
}
