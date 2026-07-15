import { useEffect, useState } from "react";
import CtaLink from "../components/CtaLink";
import NarrativeBlock from "../components/NarrativeBlock";
import Reveal from "../components/Reveal";
import { home } from "../content/content";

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

/** Full-bleed home hero: ambient video, gradient scrim, dual-track CTA. */
function Hero(): JSX.Element {
  const { hero } = home;
  const prefersReducedMotion = usePrefersReducedMotion();
  const showVideo = Boolean(hero.media.video) && !prefersReducedMotion;

  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-ink">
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
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-wide px-5 pb-20 pt-48 sm:px-8 sm:pb-28">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bone/70">
          {hero.eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-display-xl font-medium text-bone">
          {hero.heading}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg">
          {hero.subheading}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <CtaLink cta={hero.ctaPrimary} variant="solid" />
          <CtaLink cta={hero.ctaSecondary} variant="ghost" />
        </div>
      </div>
    </section>
  );
}

/** Closing dual-track invitation. */
function ClosingTracks(): JSX.Element {
  const { closing } = home;

  return (
    <section className="bg-ink text-bone">
      <div className="mx-auto max-w-wide px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="font-display text-display-lg font-medium">{closing.heading}</h2>
          <p className="mt-3 text-mist">{closing.subheading}</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {closing.tracks.map((track, index) => (
            <Reveal key={track.title} delay={index * 120}>
              <div className="flex h-full flex-col justify-between border border-bone/15 p-8 sm:p-10">
                <div>
                  <h3 className="font-display text-display-md font-medium">{track.title}</h3>
                  <p className="mt-4 max-w-prose leading-relaxed text-bone/75">{track.text}</p>
                </div>
                <div className="mt-8">
                  <CtaLink cta={track.cta} variant={index === 0 ? "solid" : "ghost"} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage(): JSX.Element {
  return (
    <>
      <Hero />

      {/* Manifesto — text only, centered, sets the reframe. */}
      <NarrativeBlock section={home.manifesto} />

      {/* Scroll narrative: alternating light/dark beats. */}
      {home.sections.map((section, index) => {
        const dark = index % 2 === 1;
        const block = (
          <NarrativeBlock
            key={section.id}
            section={section}
            flip={index % 2 === 1}
            dark={dark}
          />
        );
        return dark ? (
          <div key={section.id} className="bg-pine-deep">
            {block}
          </div>
        ) : (
          block
        );
      })}

      <ClosingTracks />
    </>
  );
}
