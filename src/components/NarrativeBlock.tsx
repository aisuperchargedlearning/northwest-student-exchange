import type { NarrativeSection } from "../content/content";
import CtaLink from "./CtaLink";
import MediaFrame from "./MediaFrame";
import Reveal from "./Reveal";

interface NarrativeBlockProps {
  section: NarrativeSection;
  /** Alternate the media/copy sides as the reader scrolls. */
  flip?: boolean;
  /** Render on a dark background (adjusts text colors). */
  dark?: boolean;
}

/**
 * One beat of the scroll narrative: eyebrow, heading, prose, optional media
 * and CTA. Media and copy alternate sides on wide screens; stack on mobile.
 */
export default function NarrativeBlock({
  section,
  flip = false,
  dark = false,
}: NarrativeBlockProps): JSX.Element {
  const textMain = dark ? "text-bone" : "text-ink";
  const textBody = dark ? "text-bone/75" : "text-ink/75";
  const eyebrowColor = dark ? "text-mist" : "text-clay";

  const copy = (
    <div className="flex flex-col justify-center">
      <Reveal>
        <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}>
          {section.eyebrow}
        </p>
        <h2 className={`mt-4 font-display text-display-md font-medium ${textMain}`}>
          {section.heading}
        </h2>
      </Reveal>
      <Reveal delay={120}>
        <div className={`mt-6 max-w-prose space-y-4 text-base leading-relaxed sm:text-lg ${textBody}`}>
          {section.body.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
        {section.cta && (
          <div className="mt-8">
            <CtaLink cta={section.cta} variant={dark ? "ghost" : "ghost-dark"} />
          </div>
        )}
      </Reveal>
    </div>
  );

  if (!section.media) {
    return (
      <section id={section.id} className="mx-auto max-w-wide px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-3xl text-center [&_.max-w-prose]:mx-auto">{copy}</div>
      </section>
    );
  }

  return (
    <section id={section.id} className="mx-auto max-w-wide px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal className={flip ? "md:order-2" : ""}>
          <MediaFrame media={section.media} />
        </Reveal>
        <div className={flip ? "md:order-1" : ""}>{copy}</div>
      </div>
    </section>
  );
}
