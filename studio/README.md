# GN Club Studio — proposal.gnclubs.events

A standalone Next.js 16 site proposing a redesign of gnclubs.events: loud, colourful and interactive,
built around the original GN Club logo, with GN Club's own events, services, team and photos.

It is a separate Vercel project (`gn-club-studio`) deployed from this `studio/` subfolder by the
matrix in the repo's `.github/workflows/deploy.yml`. The main site (`gn-club`) is untouched.

## Stack

- Next.js 16.5.3 (App Router, Turbopack), React 19.2, TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- framer-motion (hero, banners, pinned event row, dialog), lenis (smooth scroll)
- lucide-react icons, Anybody (headings) and Figtree (text) via `next/font/google`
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

Colours, in `app/globals.css`: black, white, lime `#caf14a`, cyan `#05bee6` and sun `#fcd323` (from
the logo), plus pink `#ff4fae` and violet `#4b22f4`. Each section is one solid colour. `.display` is the
wide lowercase heading style, `.btn` the chunky button.

The logo is the original artwork traced to vectors (`lib/logo.ts`, `components/Logo.tsx`).

## Page structure (`app/page.tsx` order)

| Section | File | Content source |
|---|---|---|
| Top bar and phone menu | `Nav` | `lib/site.ts` |
| Logo, shuffling photos, headline | `Hero` | `lib/media.ts` |
| Word banners | `Tape` | `lib/services.ts` |
| Numbers | `Numbers` | owner-confirmed: 4 years, 7 countries |
| Events (scrolls sideways on desktop) and popup | `Work`, `ProjectDialog` | `lib/portfolio.ts` |
| Services | `Services` | `lib/services.ts` |
| Why GN Club (stacking cards) | `Why` | in the file |
| Brands and team | `Crew` | `lib/clients.ts`, `lib/team.ts` |
| Questions | `Faq` | `lib/faq.ts` |
| Contact form | `Contact` | `lib/services.ts`, `lib/site.ts` |
| Footer | `Footer` | `lib/site.ts` |

Motion is turned down under `prefers-reduced-motion`.

## Deploy

Push/merge to `master` → `.github/workflows/deploy.yml` matrix deploys both `gn-club` (root) and
`gn-club-studio` (this folder). Required on the GitHub repo:

- Secret `VERCEL_TOKEN` (already shared with the main site)
- Variables `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID_STUDIO` (the new project's ID)

On the `gn-club-studio` Vercel project itself: `RESEND_API_KEY` (contact form) and optional
`RESEND_FROM`. DNS: point `proposal.gnclubs.events` at the Vercel project.
