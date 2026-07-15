import CtaLink from "../components/CtaLink";
import NarrativeBlock from "../components/NarrativeBlock";
import PageHeroBlock from "../components/PageHeroBlock";
import Reveal from "../components/Reveal";
import { hostsPage } from "../content/content";

/** The practical reassurances behind the invitation to host. */
function Support(): JSX.Element {
  const { support } = hostsPage;

  return (
    <section className="bg-pine-deep text-bone">
      <div className="mx-auto max-w-wide px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">
              {support.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-display-md font-medium">{support.heading}</h2>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-5">
              {support.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-bone/15 pb-5 leading-relaxed text-bone/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Closing invitation. */
function Invite(): JSX.Element {
  const { invite } = hostsPage;

  return (
    <section className="bg-ink text-bone">
      <div className="mx-auto max-w-wide px-5 py-20 text-center sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-display-lg font-medium">
            {invite.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-bone/75">{invite.text}</p>
          <div className="mt-10">
            <CtaLink cta={invite.cta} variant="solid" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function HostsPage(): JSX.Element {
  return (
    <>
      <PageHeroBlock hero={hostsPage.hero} />
      <NarrativeBlock section={hostsPage.reframe} />
      <NarrativeBlock section={hostsPage.exchange} flip />
      <Support />
      <Invite />
    </>
  );
}
