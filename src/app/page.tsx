import Link from "next/link";
import type { CSSProperties } from "react";
import { bottleImage } from "@/lib/catalog/bottle-media";
import { BottleThumbnail } from "@/components/bottle-thumbnail";
import { HomeBottles } from "@/components/home-bottles";
import { ArrowIcon, CameraIcon, SearchIcon } from "@/components/icons";
import { cachedFragrance, cachedFragrancesByIds, cachedSearch, cachedSimilar } from "@/lib/catalog/cached";
import { hueFor, WHEEL_ORDER } from "@/lib/hues";
import { HOME_BOTTLE_IDS } from "@/lib/home-bottles";

const EXAMPLE = "p14487"; // Le Labo Santal 33

const hue = (wheel: string | null | undefined) => ({ "--hue": hueFor(wheel) }) as CSSProperties;

export default async function Home() {
  const [featured, example, similar, catalog] = await Promise.all([
    cachedFragrancesByIds(HOME_BOTTLE_IDS),
    cachedFragrance(EXAMPLE),
    cachedSimilar(EXAMPLE, 3),
    cachedSearch({ pageSize: 1 }),
  ]);
  const closest = similar[0];
  // Round down so the claim stays true as the catalog changes.
  const count = `${(Math.floor(catalog.total / 1000) * 1000).toLocaleString("en-US")}+`;

  return (
    <>
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="site-frame home-hero-grid">
          <div>
            <p className="home-kicker"><i aria-hidden />Free · {count} fragrances</p>
            <h1 id="home-heading">Find your <span className="text-gradient">next fragrance.</span></h1>
            <p className="home-lead">
              Search any perfume, see what it smells like, and get picks matched to your taste.
            </p>
            <form action="/discover" role="search" className="home-search">
              <label>
                <SearchIcon />
                <input type="search" name="q" placeholder="Search a perfume or brand" aria-label="Search fragrances" />
              </label>
              <button type="submit">Search <ArrowIcon /></button>
            </form>
            <Link href="/scan" className="home-scan">
              <CameraIcon />
              Scan a bottle
            </Link>
          </div>

          {example && (
            <div className="home-demo">
              <article className="home-demo-card" aria-label={`Example: ${example.name}`}>
                <BottleThumbnail fragrance={example} src={bottleImage(example.productId)?.path} eager />
                <p className="home-demo-brand">{example.brand}</p>
                <h2 className="home-demo-name">
                  <Link href={`/fragrance/${example.slug}`}>{example.name}</Link>
                </h2>
                <p className="home-demo-label">Smells of</p>
                <ul className="home-chips">
                  {example.notes.slice(0, 6).map((note) => <li key={note} className="home-chip">{note}</li>)}
                </ul>
              </article>
              {closest && (
                <Link href={`/fragrance/${closest.fragrance.slug}`} className="home-demo-float home-demo-float--left">
                  <BottleThumbnail fragrance={closest.fragrance} src={bottleImage(closest.fragrance.productId)?.path} />
                  <span>
                    <small>Smells close to it</small>
                    <strong>{closest.fragrance.name}</strong>
                    <span>Shares {closest.sharedNotes.slice(0, 2).join(", ").toLowerCase()}</span>
                  </span>
                </Link>
              )}
              {example.wheel && (
                <Link href={`/discover?wheel=${encodeURIComponent(example.wheel)}`} className="home-demo-float home-demo-float--right" style={hue(example.wheel)}>
                  <span className="home-chip"><i aria-hidden />Family</span>
                  <span><strong>{example.wheel}</strong></span>
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="site-frame home-section" aria-labelledby="how-heading">
        <h2 id="how-heading" className="home-section-heading">How it works</h2>
        <ol className="home-steps">
          <li className="home-step">
            <span className="home-step-number" aria-hidden>1</span>
            <h3>Look it up</h3>
            <p>Type any perfume or brand, or take a photo of the bottle and we&rsquo;ll try to name it.</p>
            <Link href="/discover">Search the catalog <ArrowIcon /></Link>
          </li>
          <li className="home-step">
            <span className="home-step-number" aria-hidden>2</span>
            <h3>See how it smells</h3>
            <p>Every fragrance lists its notes, its family and the perfumes that smell closest to it.</p>
            {example && <Link href={`/fragrance/${example.slug}`}>See an example <ArrowIcon /></Link>}
          </li>
          <li className="home-step">
            <span className="home-step-number" aria-hidden>3</span>
            <h3>Get picks for you</h3>
            <p>Name a few perfumes you like. Each pick tells you why it fits.</p>
            <Link href="/profile">Get picks <ArrowIcon /></Link>
          </li>
        </ol>
      </section>

      <section className="site-frame home-section" aria-labelledby="shelf-heading">
        <h2 id="shelf-heading" className="home-section-heading">Start with a classic</h2>
        <div className="home-shelf">
          <HomeBottles fragrances={featured.map(f => ({ ...f, bottleImage: bottleImage(f.productId)?.path }))} />
        </div>
      </section>

      <section className="site-frame home-section" aria-labelledby="family-heading">
        <h2 id="family-heading" className="home-section-heading is-centered">Or browse by family</h2>
        <p className="home-section-lead is-centered">Every perfume belongs to a scent family. Pick the one that sounds like you.</p>
        <ul className="home-families">
          {WHEEL_ORDER.map((wheel) => (
            <li key={wheel}>
              <Link href={`/discover?wheel=${encodeURIComponent(wheel)}`} style={hue(wheel)}>
                <i aria-hidden />{wheel}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="site-frame" aria-labelledby="cta-heading">
        <div className="home-cta">
          <h2 id="cta-heading">Not sure what you like? <span className="text-gradient">Get picks in a minute.</span></h2>
          <p>Add a few perfumes or notes you enjoy. Accord finds others that share them and shows why. No account needed.</p>
          <Link href="/profile">Build your taste <ArrowIcon /></Link>
        </div>
      </section>
    </>
  );
}
