# Progress

## 2026-12-09: brighter theme and a homepage that gets to the point

- Owner asked for a look like beacons.ai, adapted to Accord, and a site that says plainly what it does.
- Theme: Onest for headings, Inter for text, warm ivory page, white rounded cards, dark pill buttons and fields, an amber-to-rose accent on a few heading words (colors chosen for Accord; only the layout and presentation follow Beacons), and a floating pill navigation. Family hues are unchanged. New mark: three overlapping circles (notes blending into an accord).
- Homepage now has five parts: hero with search and scan ("Find your next fragrance."), a real Santal 33 card with its notes and closest match, How it works in three steps, six classic bottles, family chips, and one call to build a taste profile. The note and family explorers were removed.
- Navigation: Discover, For you, Collection, Scan; Houses stays reachable from Discover. "Your taste" became "Get picks".
- Checks: typecheck, lint, 124 unit tests, production build, and the home, journeys, mobile, strip, smooth scroll and a11y e2e specs.

## 2026-12-02: Releases page retired

- Removed `/releases` and its nav, Discover and Houses links. Everything it showed (newest, browse by year) is already in Discover through the year filter and Newest/Oldest sort, so it was a second path to the same catalog data. `/releases` and `/charts` now redirect to `/discover`.
- Dropped the unused `cachedYears` wrapper. The bundled catalog snapshot still carries year counts; trimming it means regenerating the snapshot file, so it was left alone.
- Checks: typecheck, lint, 124 unit tests, production build, and the catalog independence and a11y e2e specs.
- Rules: every section rule (homepage, fragrance, house and perfumer pages, the footer) now sits midway between what is above and below it, using one shared `--rule-gap` (40px on phones, up to 56px on desktop) on both sides. Recommendations for you gets its own rule. Footer links are 26px tall instead of 18px.
- Homepage hero: its grey background now runs down to the first rule instead of stopping short, so there is no lighter strip between them.
- Accessibility: hero bottle and Discover bottle links now carry labels that contain their visible text, which clears the label-content-name-mismatch failures on the homepage and Discover.
- Spacing: the strip used to fill the band between the homepage hero and "Explore by note". With it gone the first section below the hero sat 96px away on top of the hero's own padding, so it now uses 40px (mobile) and 56px (desktop). Discover needed no change.

## 2026-12-02: recently opened moves into quick find

- Removed the "On your bench" strip from the homepage and Discover. It showed tiny thumbnails without brands in a sideways-scrolling row, and on Discover it pushed results below the fold.
- Quick find (search icon or Cmd/Ctrl K) now lists up to five recently opened fragrances, newest first, with bottle, brand and year, under "Recently opened". With no history it still shows the four starting examples.
- Checks: typecheck, lint, 124 unit/integration tests, production build, and the quick find, mobile and home entry e2e specs (new test for recents).

## 2026-11-08: useful without community contributions

- Reviewed external data access before removing dependent features. Added attributed editorial wear guidance for Santal 33 and Another 13 through the existing research manifest; both were applied locally and to production after identity and baseline checks.
- Retired public ratings, reviews, wear votes, member profiles, community charts, co-ownership suggestions and manual catalog requests. Personal shelves, ratings, favourites and taste remain. Releases now use catalog years, with `/charts` redirecting to `/releases`.
- Validation: lint, typecheck, 109 unit/integration tests and a fresh isolated production build passed. Across targeted runs, all 43 distinct browser cases passed, including 19 accessibility pages, account recovery, guest and account collections, recommendations, quick find and mobile navigation. New test assertions were corrected to follow the existing Wishlist-to-Tried behavior and the collection’s shelf tabs.
- Visual review covered fragrance detail, Discover, Releases and Le Labo at 390px, 768px and 1440px, including source guidance and release-year links. All 12 route/width checks found no horizontal overflow or broken visible images. An initial shared local build had stale CSS; the isolated build included the current styles.
- Checkpoint `66f39d9` was pushed to `main` and Vercel reported a successful deployment. Live checks confirmed catalog search without public ratings, Scento attribution on Santal 33, the 308 releases redirect, retired member 404 and request 410 responses, and authenticated database health.
- The owner’s instruction to commit and push at working checkpoints is recorded in AGENTS.md. Legacy tables and maintenance tools remain to preserve stored data and account-deletion cascades; public routes no longer use them.


_Last updated 2026-10-30._

## Current milestone
All phases complete. Live at https://accord.bhanusadhu.com (Vercel Hobby + Neon Free), scanner on with budget-sized caps.

## Done (verified)
- **App**: Next.js 16.4, Tailwind 4, strict TS, Drizzle/node-postgres, Better Auth.
- **Data**: schema + 3 migrations; catalog seed from ScentLens products.csv (24,642 fragrances, 1,255 brands, 285 notes, 189,312 links; 36 MB).
- **Search**: pg_trgm fuzzy search + filters (wheel family, facet, family, include/exclude note, gender), pagination, sort.
- **Recommender**: IDF note vectors, accord/family similarity, nearest-liked, PPR, MMR, evidence-based reasons, percentile match, archetype cold start. Offline eval in docs/EVALUATION.md.
- **Collections/profiles**: guest localStorage + accounts, merge on sign-in, ratings feed recommendations, account deletion cascades.
- **Scanner**: ScentLens client (documented schema), validation, atomic quotas, slot leases, result cache, mock for dev only. Off in production.
- **Design**: Blotter direction approved and implemented across all pages; impeccable finish review verdict **ship** after 8 material fixes + 2 regressions resolved; DESIGN.md + docs/DESIGN.md written from the shipped build.
- **Tests**: 66 Vitest (unit + integration on PGlite); 19 Playwright tests (9 journeys desktop + mobile, mocked scanner; axe WCAG 2.2 AA on 10 pages); typecheck, lint, production build pass.
- **Docs**: README, CLAUDE.md, PRODUCT.md, docs/{ARCHITECTURE,PRODUCT,DECISIONS,EVALUATION,PROGRESS}.md, COSTS.md, THIRD_PARTY_NOTICES.md, .env.example.

## Community and reference expansion (2026-11-05)

Owner asked for Accord to become a complete everyday fragrance reference, adapted to Accord rather than copied. Built on branch `claude/beautiful-gates-p2u2ti` (not `main`, so nothing is deployed yet):

- **Fragrance page** reordered around what people look for first: member rating at a glance, your shelf and rating, an accord profile (stained bars estimated from listed notes, with the method disclosed), notes, member votes (longevity, sillage, season, time of day, reads as, value) with counts per answer, your own vote, reviews with helpful and report, "reminds members of", then published wear guidance, versions, similar, the house and sources.
- **New pages:** `/brands`, `/brands/[slug]`, `/perfumers`, `/perfumers/[slug]`, `/charts`, `/members/[id]`. Discover gains a release-year filter. Header gains Houses and Charts.
- **Safety:** verified members only (when email is on), per-member budgets, no links in reviews, three distinct reports hide a review, owner tool `npm run community:moderate`. Account deletion removes contributions and refreshes cached pages. Privacy and guide copy updated.
- **Checks:** typecheck, lint, 107 Vitest (11 new community integration + 3 accord profile unit), production build. New e2e `community.spec.ts` (guest view, full member flow, directory navigation) and axe on 5 new pages pass against a local fixture catalog; tests that assume the full production catalog were not runnable here (the ScentLens CSV is not in this environment).
- **Deploy:** merged to `main` on the owner's instruction. The production build applies migration `0005_community` itself (`scripts/deploy-migrate.mjs`).

## Final community round (2026-11-05)

- Member rating with its count on Discover results, the Discover preview and quick find. Discover gains a weighted "Top rated" sort.
- Reviews sort by most helpful, newest or highest rated (up to 100 per fragrance on the page).
- Fragrance page: "Members who have this also have" (pairs shared by two or more members) and "More by" the credited perfumer.
- Not done, and why: more sourced note stages and perfumer credits need brand and reference sites, which this environment cannot reach. They stay a manual research task (docs/CATALOG-RESEARCH.md).
- Checks: typecheck, lint, 109 Vitest, production build; e2e community, journeys and axe (19 pages) pass on the local fixture catalog.

## Open items
Latest UI update (2026-10-30): renamed the footer source link to “Repository” and linked every visible ScentLens mention, including scanner messages, using semibold ink on a subtle silver highlight with no underline. Checks skipped at the owner's request; committed and pushed through the existing workflow.

Catalog refresh (2026-11-04): the source catalog ends in early 2024 (435 entries for 2024, none after). Added Moroccanoil Lumière du Jour from the request inbox plus 9 notable 2025 and 2026 launches (Prada Paradigme, Paradoxe Sweet Chemistry, Infusion de Santal Chai; Chanel Chance Eau Splendide, Bleu de Chanel L'Exclusif; Estée Lauder Glimmer; Destin de Balmain; Tom Ford Tobacco Chocolat; Valentino Born in Roma Uomo Extradose). Owner rule: publish only additions with a sourced summary, concentration, family and year, like earlier additions. Notes come from official brand pages; years and perfumers from named press or reference sources. Held back until complete: YSL Libre Berry Crush and Armani Stronger With You Powerfully (year), Dior J'adore Intense and Miss Dior Essence (concentration), Rabanne Phantom Elixir and Lattafa Khamrah Dukhan (concentration, family), Carolina Herrera Bad Boy Elixir (family). Skipped: Versace Eros Energy (no brand-published notes), Ariana Grande Lovenotes (later batch); Althaïr and Burberry Goddess already exist. Next: more batches of about 20, then clear handled inbox requests.

1. **Logo**: placeholder strip mark; options being explored.
2. **More scans**: needs Modal budget (card + spend limit): Bhanu deciding later. Caps: 3/day global, 2 per account, 1 per guest.

## Deployment facts
- Vercel project `bhanu-sadhu-s-projects/accord`, Git-connected: every push to `main` deploys production.
- Neon `accord-db` (Free) via Vercel Marketplace; migrations and seed run from this machine with `DATABASE_URL_UNPOOLED` from `vercel env pull .env.production.local`.
- Env (production): DATABASE_URL (Neon), BETTER_AUTH_SECRET, BETTER_AUTH_URL, SCANNER_MODE=live, SCENTLENS_URL, SCAN_* caps.
- Modal workspace has no payment method; usage limit $1/month set by Modal, so no charges are possible.

## Production hardening, October 31, 2026

- Added verified email signup, expiring single-use recovery, session revocation and private data export. Resend sending key is stored in Vercel; simulator send accepted.
- Added privacy, safe error states, security headers, streaming body limits, distributed request budgets and a protected database health check. Production dependency audit reports zero known findings.
- Created encrypted daily backups in the private accord-ops repository. PostgreSQL 18 restore drill verified all 18 tables; retention cleanup completed.
- Deployed a separate proxy-authenticated scanner, shorter idle window and a calendar-month cap. Live cold request succeeded in 29.9 seconds; unauthorized requests return 401. Shared public-demo credit remains a capacity limit.
- Reviewed new account/privacy surfaces at 390 and 1440. Reviewer found two account layout defects, both resolved and scored ship. Documenter confirmed the extension preserves the existing system; preexisting design-sidecar drift was left untouched.
- See OPERATIONS.md and COSTS.md for recovery, limits and provider boundaries.
