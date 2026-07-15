# NWSE Website

Front-end for the Northwest Student Exchange site. React + strict TypeScript + Tailwind CSS, built with Vite, structured for AWS Amplify CI/CD.

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build to dist/
npm run typecheck  # type-check only
```

## Editing the site — one file

**All copy and media URLs live in `src/content/content.ts`.** Every headline, paragraph, link label, and ImageKit URL on the site is defined there. To update the live site, edit that file, commit, and push — Amplify rebuilds automatically. No component code needs to change.

Notes on the content file:

- Each section's `media` has an `image` (required, used as poster/fallback) and an optional `video`. Remove the `video` line and the section renders the still image.
- `href` values starting with `/` are internal routes; `mailto:` and full URLs also work.
- **Please review the program facts** in `studentsPage.facts` and `hostsPage.support` — they are written as reasonable defaults and should be verified against actual NWSE program terms before launch.

## Structure

```
amplify.yml               Amplify build spec (npm ci → build → serve dist/)
index.html                Fonts (Fraunces + Inter), meta, favicon
src/
  content/content.ts      ← single source of truth for all copy + media
  components/
    Header.tsx            Fixed nav; transparent over heroes, solid on scroll
    Footer.tsx            Dark footer with alternate logo
    Reveal.tsx            IntersectionObserver fade/rise (reduced-motion aware)
    MediaFrame.tsx        Ambient video with image poster, or still image
    NarrativeBlock.tsx    One scroll-narrative beat (copy + media, alternating)
    PageHeroBlock.tsx     Full-bleed interior-page hero
    CtaLink.tsx           CTA button (solid / ghost variants)
  pages/
    HomePage.tsx          /                    — hero, manifesto, narrative arc, dual CTA
    StudentsPage.tsx      /take-the-challenge  — student sub-brand funnel
    HostsPage.tsx         /mentor-a-student    — host family funnel
```

## Amplify deployment

The repo deploys as-is: connect the repository in the Amplify console and it will pick up `amplify.yml`.

**One required console setting** — this is a single-page app with client-side routing, so add a rewrite so deep links (e.g. `/take-the-challenge`) resolve:

> App settings → Rewrites and redirects:
> Source `</^[^.]+$|\.(?!(css|js|png|jpg|svg|ico|json|txt|woff2?)$)([^.]+$)/>` → Target `/index.html` → Type `200 (Rewrite)`

## Design tokens

Defined in `tailwind.config.ts`: `ink` (near-black), `pine` / `pine-deep` (cinematic dark teal bands), `bone` (warm off-white), `mist` (muted eyebrow text on dark), `clay` (single warm accent, reserved for CTAs). Display face is Fraunces; body is Inter. Motion is one gesture — a 0.9s fade/rise on scroll — disabled under `prefers-reduced-motion`.
