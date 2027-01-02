# GN Club Studio — proposal.gnclubs.events

A standalone Next.js 16 site proposing a redesign of gnclubs.events: loud, colourful and interactive,
built around the original GN Club logo, with GN Club's own events, services, team and photos.

It is a separate Vercel project (`gn-club-studio`) deployed from this `studio/` subfolder by the
matrix in the repo's `.github/workflows/deploy.yml`. The main site (`gn-club`) is untouched.

## Stack

- Next.js 16.5.3 (App Router, Turbopack), React 19.2, TypeScript
- Tailwind CSS v4 for the reset and utilities (design tokens and shared classes in `app/globals.css`)
- CSS Modules next to each component
- Archivo via `next/font/google`, with its width and weight axes, for headings and text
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

Colours, in `app/globals.css`: ink `#0d110c`, paper `#f6f8f2`, lime `#c0fd71`, violet `#4a20f0`, cyan `#0ec1df`,
sun `#f6d964` and pink `#ff7ac6`. Each section is one solid colour.

Shared classes: `.section` (space and side margins), `.display` (the wide slanted heading face), `.heading` (section
heading size) and `.btn`. Cut corners and slanted edges are `clip-path` polygons.

The logo is the original artwork as a vector in `public/brand/`, also as a sticker with a white edge.

## Page structure (`app/page.tsx` order)

| Section | File | Content source |
|---|---|---|
| Top bar | `Nav` | `lib/site.ts` |
| Moving event photos, logo, sticker crowd, headline | `Hero`, `Mosaic`, `lib/mosaic.ts` | `lib/site.ts`, `public/images/crowd/` |
| Running tape | `Tape` | in the file |
| Event wall, photo or poster | `Work`, `EventCard` | `lib/portfolio.ts`, `public/images/events/` |
| Brands | `SeenWith` | `lib/clients.ts`, `public/images/brands/` |
| Services | `Services` | `lib/services.ts`, `public/images/services/` |
| Why GN Club, with the figures | `Why` | in the file, owner-confirmed: 4 years, 7 countries |
| Crew | `Crew` | `lib/team.ts` |
| Questions | `Faq` | `lib/faq.ts` |
| Contact form | `Contact`, `ContactForm` | `lib/services.ts`, `lib/site.ts` |
| Footer | `Footer` | `lib/site.ts` |

Under `prefers-reduced-motion` the photo wall and the tape stand still. The wall also pauses while they are off screen.

## Deploy

Push/merge to `master` → `.github/workflows/deploy.yml` matrix deploys both `gn-club` (root) and
`gn-club-studio` (this folder). Required on the GitHub repo:

- Secret `VERCEL_TOKEN` (already shared with the main site)
- Variables `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID_STUDIO` (the new project's ID)

On the `gn-club-studio` Vercel project itself: `RESEND_API_KEY` (contact form) and optional
`RESEND_FROM`. DNS: point `proposal.gnclubs.events` at the Vercel project.
