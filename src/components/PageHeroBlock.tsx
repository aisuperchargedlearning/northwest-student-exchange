import { useEffect, useState } from "react";
import type { PageHero } from "../content/content";

interface PageHeroBlockProps {
  hero: PageHero;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent): void => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * Full-bleed hero for interior pages: dark cinematic media background with a
 * gradient scrim, copy pinned low like a film title card.
 */
export default function PageHeroBlock({ hero }: PageHeroBlockProps): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();
  const showVideo = Boolean(hero.media.video) && !prefersReducedMotion;

  return (
    <section className="relative flex min-h-[80svh] items-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        {showVideo && hero.media.video ? (
          <video
            className="h-full w-full object-cover"
            src={hero.media.video}
            poster={hero.media.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={hero.media.alt}
          />
        ) : (
          <img
            className="h-full w-full object-cover"
            src={hero.media.image}
            alt={hero.media.alt}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
      </div>

      <div className="relative mx-auto w-full max-w-wide px-5 pb-16 pt-40 sm:px-8 sm:pb-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-mist">
          {hero.eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-display-lg font-medium text-bone">
          {hero.heading}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg">
          {hero.subheading}
        </p>
      </div>
    </section>
  );
}
