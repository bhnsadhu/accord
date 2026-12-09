"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccord } from "@/lib/store";
import { usePalette } from "./command-palette";
import { AccordMark, GitHubIcon, SearchIcon } from "./icons";

const LINKS = [
  { href: "/discover", label: "Discover" },
  { href: "/for-you", label: "For you" },
  { href: "/collection", label: "Collection" },
  { href: "/scan", label: "Scan" },
];

export function Nav() {
  const pathname = usePathname();
  const { account, ready, accountsAvailable } = useAccord();
  const palette = usePalette();

  return (
    <header className="site-header">
      <nav aria-label="Main" className="accord-navigation mx-auto flex items-center">
        <Link href="/" className="accord-wordmark">
          <AccordMark className="accord-wordmark-mark" />
          Accord
        </Link>
        <ul className="desktop-sections hidden items-center md:flex">
          {LINKS.map((l) => {
            const current = pathname === l.href || pathname.startsWith(`${l.href}/`);
            return (
              <li key={l.href}>
                <Link href={l.href} aria-current={current ? "page" : undefined} className="transition-colors">
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/bhnsadhu/accord"
            target="_blank"
            rel="noreferrer"
            className="hidden h-11 w-11 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-bench hover:text-ink sm:flex"
          >
            <GitHubIcon />
            <span className="sr-only">Repository on GitHub</span>
          </a>
          <button
            type="button"
            onClick={() => palette.open()}
            className="flex h-11 items-center gap-2 rounded-full px-3 text-ink-2 transition-colors hover:bg-bench hover:text-ink"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <SearchIcon />
            <span className="sr-only">Find a fragrance</span>
            <kbd aria-hidden className="hidden font-mono text-xs text-ink-3 sm:inline">
              ⌘K
            </kbd>
          </button>
          {!ready ? (
            <span className="h-11 w-24" aria-hidden />
          ) : account ? (
            <Link href="/account" className="max-w-40 truncate px-3 text-ink hover:text-ink-2">
              {account.name}
            </Link>
          ) : (
            <>
              {accountsAvailable && <Link href="/sign-in" className="hidden px-3 text-ink hover:text-ink-2 sm:inline">
                Sign in
              </Link>}
              <Link href="/profile" className="nav-cta">
                Get picks
              </Link>
            </>
          )}
        </div>
      </nav>
      <MobileTabs pathname={pathname} />
    </header>
  );
}

function MobileTabs({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Sections" className="mobile-sections fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-paper/95 pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-4 text-center text-[13px]">
        {LINKS.map((l) => {
          const current = pathname === l.href || pathname.startsWith(`${l.href}/`);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={current ? "page" : undefined}
                className="block py-3.5 text-ink-2 aria-[current=page]:font-semibold aria-[current=page]:text-ink"
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
