# GN Club Studio — proposal.gnclubs.events

A standalone Next.js 16 site for the **GN Club Studio** subdomain, modeled screen-by-screen on the
[Fabrica Framer template](https://fabrica.framer.media/) but carrying **all** of GN Club's real
content — every production, service, team member, testimonial, FAQ, stat, and photo from the main
site's data files.

It is a separate Vercel project (`gn-club-studio`) deployed from this `studio/` subfolder by the
matrix in the repo's `.github/workflows/deploy.yml`. The main site (`gn-club`) is untouched.

## Stack

- Next.js 16.5.3 (App Router, Turbopack), React 19.2, TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- framer-motion (scroll reveals, accordions, dialog), lenis (smooth scroll)
- lucide-react icons, Inter via `next/font/google`
- Resend for the contact form (`app/api/contact/`, HMAC token + rate limits, copied from the main site)

## Run it

```bash
npm install
npm run dev        # http://localhost:3010
npm run typecheck  # tsc --noEmit
npm run build      # production build
```

`npm.cmd` on Windows — the POSIX `npm` shim hits a broken WSL stub on this machine.

## Design system

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f4f4f2` | page background |
| `--ink` | `#0a0a0a` | dark panels, buttons, footer |
| `--ink-soft` | `#161616` | nested dark cards |
| `--card` | `#ffffff` | light cards |
| `--sub` | `#7a7a76` | secondary text |
| `--lime` | `#c6f24e` | accent (submit button, hovers) |
| `--radius-panel` | 28px | big panels |
| `--radius-card` | 20px | cards |

Utilities: `.grain` (film-grain overlay on dark panels), `.photo-mono` (grayscale photography,
color returns on hover), `.gn-marquee` (client strip), `scroll-margin-top` on `section[id]` for the fixed nav.

Shared primitives in `components/marks.tsx`: `SectionTag` (section label), `PlusMark`
(bare `+` crosshairs), `PillLink` (black pill CTA), `PersonCard`. `components/motion.tsx`
has `Reveal` (scroll-in animation) and `SmoothScroll` (Lenis with nav-offset anchor handling,
disabled under `prefers-reduced-motion`).

## Page structure (`app/page.tsx` order)

| Section | File | Content source |
|---|---|---|
| Pill nav + fullscreen menu | `SiteNav` | `lib/site.ts` nav/socials |
| Hero (wordmark, founders card) | `Hero` | `lib/team.ts`, `lib/media.ts` |
| Client marquee | `Clients` | `lib/clients.ts` |
| Projects grid + full index + quick-view dialog | `Projects` | `lib/portfolio.ts` (31 entries, 14 with photos) |
| Case study + metrics + 100% ring | `CaseStudy` | `lib/media.ts` |
| Why choose us + 4 stats | `WhyUs` | `lib/stats.ts` |
| Services accordion (all 8) | `Services` | `lib/services.ts` |
| How we launch + story index + showreel | `About` | `lib/timeline.ts` (years intentionally hidden) |
| Experiences (testimonials + proof stats) | `Testimonials` | `lib/testimonials.ts`, `lib/stats.ts` |
| The faces behind the productions | `Team` | `lib/team.ts` (5 members + CTA tile) |
| FAQ accordion | `Faq` | `lib/faq.ts` |
| Newest productions | `Updates` | `lib/media.ts` |
| Let's talk + contact form | `Contact` | `lib/services.ts`, `lib/site.ts` |
| Footer | `Footer` | `lib/site.ts` |

## Content rules baked in

- **`slot: null`** portfolio entries render in "The full index" ruled list, never reuse photos
  from other events. Photos map through `lib/media.ts` slots → `studio/public/images/`.
- **No dates anywhere** (client rule): the story timeline shows `(01)`–`(05)` indexes instead of
  the placeholder years in `lib/timeline.ts`.
- UI copy has no em/en dashes and no decorative badge/dot styling (house rules).

## Deploy

Push/merge to `master` → `.github/workflows/deploy.yml` matrix deploys both `gn-club` (root) and
`gn-club-studio` (this folder). Required on the GitHub repo:

- Secret `VERCEL_TOKEN` (already shared with the main site)
- Variables `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID_STUDIO` (the new project's ID)

On the `gn-club-studio` Vercel project itself: `RESEND_API_KEY` (contact form) and optional
`RESEND_FROM`. DNS: point `proposal.gnclubs.events` at the Vercel project.
