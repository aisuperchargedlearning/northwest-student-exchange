import CtaLink from "../components/CtaLink";
import NarrativeBlock from "../components/NarrativeBlock";
import PageHeroBlock from "../components/PageHeroBlock";
import Reveal from "../components/Reveal";
import { studentsPage } from "../content/content";

/** Three numbered stages of the year — arrival, the hard middle, the return. */
function Stages(): JSX.Element {
  const { stages } = studentsPage;

  return (
    <section className="bg-pine-deep text-bone">
      <div className="mx-auto max-w-wide px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">
            {stages.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-display-lg font-medium">{stages.heading}</h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {stages.items.map((stage, index) => (
            <Reveal key={stage.title} delay={index * 120}>
              <div className="border-t border-bone/20 pt-6">
                <span className="font-display text-sm text-mist">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-display-md font-medium">{stage.title}</h3>
                <p className="mt-4 leading-relaxed text-bone/75">{stage.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The practical frame: what NWSE provides while the student takes the risk. */
function Facts(): JSX.Element {
  const { facts } = studentsPage;

  return (
    <section className="mx-auto max-w-wide px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
            {facts.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-display-md font-medium text-ink">
            {facts.heading}
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <ul className="space-y-5">
            {facts.items.map((item) => (
              <li
                key={item}
                className="border-b border-ink/10 pb-5 leading-relaxed text-ink/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** Final invitation to apply. */
function Apply(): JSX.Element {
  const { apply } = studentsPage;

  return (
    <section className="bg-ink text-bone">
      <div className="mx-auto max-w-wide px-5 py-20 text-center sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-display-lg font-medium">
            {apply.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-bone/75">{apply.text}</p>
          <div className="mt-10">
            <CtaLink cta={apply.cta} variant="solid" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function StudentsPage(): JSX.Element {
  return (
    <>
      <PageHeroBlock hero={studentsPage.hero} />
      <Stages />
      <NarrativeBlock section={studentsPage.campus} flip />
      <div className="bg-bone">
        <Facts />
      </div>
      <Apply />
    </>
  );
}
