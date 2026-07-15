/**
 * =============================================================================
 * NWSE SITE CONTENT — SINGLE SOURCE OF TRUTH
 * =============================================================================
 * Every headline, body paragraph, link label, and media URL on the site lives
 * in this file. To change the live site, edit this file only — no component
 * code needs to be touched. All media is hosted on ImageKit.io.
 *
 * Conventions:
 *  - `video` fields are optional. If a section has a video, it plays muted and
 *    looped behind/beside the copy, with `image` used as its poster/fallback.
 *  - `href` values starting with "/" are internal routes; "mailto:" and
 *    "https://" links work as expected.
 * =============================================================================
 */

export interface MediaAsset {
  /** Static image URL (always required — used as fallback/poster). */
  image: string;
  /** Optional looping ambient video URL. */
  video?: string;
  /** Accessible description of the media. */
  alt: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface NarrativeSection {
  id: string;
  eyebrow: string;
  heading: string;
  body: string[];
  media?: MediaAsset;
  cta?: Cta;
}

export interface PageHero {
  eyebrow: string;
  heading: string;
  subheading: string;
  media: MediaAsset;
}

/* ============================================================================
 * GLOBAL / SITE-WIDE
 * ========================================================================== */

export const site = {
  name: "NorthWest Student Exchange",
  shortName: "NWSE",
  logos: {
    /** Primary logo — light backgrounds (header). */
    primary:
      "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Nwse%20logo.png",
    /** Alternate logo — dark backgrounds (header over hero, footer, favicon). */
    alternate:
      "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/NWSE_logo_transparent_light_grey.png",
  },
  nav: [
    { label: "Take the Challenge", href: "/take-the-challenge" },
    { label: "Mentor a Student", href: "/mentor-a-student" },
  ] satisfies Cta[],
  contact: {
    name: "NorthWest Student Exchange",
    email: "nwse@nwse.com",
    phone: "+1 (206) 527 0917",
    fax: "+1 (800) 717 9117",
    address: {
      line1: "3302 Fuhrman Ave E, Suite 201",
      line2: "Seattle, WA 98102",
      country: "USA",
    },
  },
  footer: {
    exploreHeading: "Explore",
    contactHeading: "Contact",
    tagline: "A year that changes what you're capable of.",
    smallPrint: `© ${new Date().getFullYear()} Northwest Student Exchange. All rights reserved.`,
  },
};

/* ============================================================================
 * HOME PAGE
 * ========================================================================== */

export const home = {
  hero: {
    eyebrow: "Northwest Student Exchange",
    heading: "You will not come back the same.",
    subheading:
      "An academic year in the United States. Not a trip — a threshold. For students who want to find out who they are when nothing around them is familiar.",
    media: {
      video:
        "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Girlwalkingonbeach.mp4",
      image:
        "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/NWSE%20Hero%20shot%20July%2013.jpg",
      alt: "A student walking alone on a Pacific Northwest beach at dusk",
    },
    ctaPrimary: { label: "Take the Challenge", href: "/take-the-challenge" },
    ctaSecondary: { label: "Mentor a Student", href: "/mentor-a-student" },
  },

  manifesto: {
    id: "manifesto",
    eyebrow: "Why we exist",
    heading: "This was never about tourism.",
    body: [
      "Anyone can visit America. The photographs are easy; the year is not. What we offer is harder and worth more: a stretch of your one life lived inside another one — a house with unfamiliar sounds, a school where no one knows your name yet, a language that resists you at breakfast and yields by spring.",
      "The students who choose NWSE are not looking for a softer year. They are looking for the version of themselves that only appears under real conditions.",
    ],
  } satisfies NarrativeSection,

  sections: [
    {
      id: "challenge",
      eyebrow: "For students",
      heading: "The first weeks strip you down. That's the point.",
      body: [
        "There is a moment — usually in a car, on a highway you don't recognize, between people you met yesterday — when the old self goes quiet. What fills that silence is yours to decide.",
        "This is where the work of the year begins. Not the sights. The nerve.",
      ],
      media: {
        video:
          "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Studentincarnoaudio.mp4",
        image:
          "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/StudentincarJuly14.jpg",
        alt: "An exchange student looking out the window of a car on an American highway",
      },
      cta: { label: "Take the Challenge", href: "/take-the-challenge" },
    },
    {
      id: "transformation",
      eyebrow: "The arc of the year",
      heading: "Competence is built, not granted.",
      body: [
        "By November you move through a foreign school without thinking about it. You have argued in a second language and won. You have been lonely and outlasted it.",
        "None of this shows up in photographs. All of it shows up in who you become.",
      ],
      media: {
        video:
          "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Studentwalkingcampusnoaudio.mp4",
        image:
          "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Studentwalkingcampus.png",
        alt: "A student crossing an American high school campus between classes",
      },
    },
    {
      id: "belonging",
      eyebrow: "Belonging",
      heading: "You arrive a stranger. You leave with people who claim you.",
      body: [
        "Belonging here is not handed over on arrival. It is earned in weeks — in shared rides, Friday night bleachers, the slow accumulation of being counted on.",
        "Which is why, when it comes, it holds.",
      ],
      media: {
        image:
          "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Studentsatgame.png",
        alt: "Exchange students and American friends together in the stands at a school game",
      },
    },
    {
      id: "hosts",
      eyebrow: "For host families",
      heading: "Not a guest. A young adult worth mentoring.",
      body: [
        "Our students arrive screened, prepared, and hungry to be taken seriously. Hosting is not charity, and it is not childcare — it is mentorship: a seat at your table for a capable young person in the most formative year of their life.",
      ],
      media: {
        image:
          "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/NWSEHOME.png",
        alt: "A warmly lit American family home in the evening",
      },
      cta: { label: "Mentor a Student", href: "/mentor-a-student" },
    },
  ] satisfies NarrativeSection[],

  closing: {
    heading: "Two ways in.",
    subheading: "One exchange. Two acts of nerve.",
    tracks: [
      {
        title: "Students",
        text: "Spend a year becoming the person a comfortable year would never produce.",
        cta: { label: "Take the Challenge", href: "/take-the-challenge" },
      },
      {
        title: "Host families",
        text: "Mentor a capable young adult through the year that will define them.",
        cta: { label: "Mentor a Student", href: "/mentor-a-student" },
      },
    ],
  },
};

/* ============================================================================
 * STUDENTS PAGE — /take-the-challenge
 * ========================================================================== */

export const studentsPage = {
  hero: {
    eyebrow: "For students · Ages 15–18",
    heading: "This is not a holiday.",
    subheading:
      "A full academic year in the American Northwest — on your own nerve, with real structure behind you.",
    media: {
      video:
        "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Studentincarnoaudio.mp4",
      image:
        "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/StudentincarJuly14.jpg",
      alt: "An exchange student in a car, watching an unfamiliar landscape pass",
    },
  } satisfies PageHero,

  stages: {
    eyebrow: "The shape of the year",
    heading: "What the year asks of you.",
    items: [
      {
        title: "Arrival",
        text: "The disorientation is real, and it is useful. Every routine you relied on is gone, and for the first time you can hear yourself think. Most students call the first month the hardest thing they have ever done. They say it with pride.",
      },
      {
        title: "The hard middle",
        text: "Around week six the novelty burns off and the actual work begins: showing up, holding your own in class, building friendships from nothing but effort. This is the stretch that changes people — quietly, permanently.",
      },
      {
        title: "The return",
        text: "You come home fluent — in the language, and in yourself. The distance you crossed stays crossed. People notice before you say a word.",
      },
    ],
  },

  campus: {
    id: "campus",
    eyebrow: "Day to day",
    heading: "A real school. A real schedule. A real life.",
    body: [
      "You enroll as a full student in an American high school — classes, teams, rehearsals, deadlines. Nothing is simulated. The competence you build is the kind you keep.",
    ],
    media: {
      video:
        "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Studentwalkingcampusnoaudio.mp4",
      image:
        "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Studentwalkingcampus.png",
      alt: "A student walking across an American high school campus",
    },
  } satisfies NarrativeSection,

  facts: {
    eyebrow: "The structure behind the nerve",
    heading: "You take the risk. We hold the frame.",
    items: [
      "Full academic year or semester programs",
      "Enrollment as a full student in an American high school",
      "Carefully matched volunteer host family",
      "A dedicated local coordinator throughout your stay",
      "A Seattle-based, non-profit exchange organization",
    ],
  },

  apply: {
    heading: "Ready to find out?",
    text: "Write to us. Tell us who you are and why a comfortable year isn't enough.",
    cta: { label: "Begin the conversation", href: "mailto:nwse@nwse.com" },
  },
};

/* ============================================================================
 * HOSTS PAGE — /mentor-a-student
 * ========================================================================== */

export const hostsPage = {
  hero: {
    eyebrow: "For host families",
    heading: "Bring the world to your table.",
    subheading:
      "Mentor a mature, motivated European student through the most formative year of their life — from your own home.",
    media: {
      image:
        "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/NWSEHOME.png",
      alt: "A warmly lit family home in the American Northwest at dusk",
    },
  } satisfies PageHero,

  reframe: {
    id: "reframe",
    eyebrow: "What hosting is",
    heading: "Mentorship, not babysitting.",
    body: [
      "The students who come to us are not children needing supervision. They are young adults who chose the hardest version of their teenage years on purpose — screened, prepared, and ready to contribute to a household, not just occupy a room in it.",
      "What they need from you is what every young person at a threshold needs: a steady adult presence, honest conversation, and a family willing to let them belong.",
    ],
  } satisfies NarrativeSection,

  exchange: {
    id: "exchange",
    eyebrow: "What families tell us",
    heading: "You give a seat at the table. You get a larger world.",
    body: [
      "Host families describe the same arc: the polite stranger of September becomes the person the dog waits for, the one who teaches your kids a card game from another country, the empty chair that aches a little in June.",
      "You don't need a spare life to host. You need a spare seat, and the willingness to be changed a little yourself.",
    ],
    media: {
      image:
        "https://ik.imagekit.io/a7tech/NWSE%20WEBSITE%20NEW%20JULY%202026/Studentsatgame.png",
      alt: "A host family and exchange student together at a local school game",
    },
  } satisfies NarrativeSection,

  support: {
    eyebrow: "You are not doing this alone",
    heading: "Backed the whole way.",
    items: [
      "Students are screened, insured, and arrive with their own spending money",
      "A local NWSE coordinator supports you and your student all year",
      "You choose the student — profiles, letters, and interests in hand",
      "Hosting is volunteer-based: motivated by mentorship, not payment",
    ],
  },

  invite: {
    heading: "There's a student writing their application right now.",
    text: "Somewhere in Europe, a sixteen-year-old is asking for exactly the kind of home you already have.",
    cta: { label: "Start the conversation", href: "mailto:nwse@nwse.com" },
  },
};
