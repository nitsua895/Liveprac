# Liveprac

An iPad-docked session timer for massage therapists. It tracks named body-work
sections against a fixed end time, with optional client intake before a session,
optional checkout after it, and notes that carry over to the next visit.

Clients never interact with it during treatment. See
`docs/PRODUCT_SOURCE_OF_TRUTH.md` for the product rules.

## Live at

**https://liveprac.netlify.app** — Netlify builds and deploys automatically on
every push to this branch. No login needed to view it; send the link to anyone.

Hosting config lives in `netlify.toml`: the SPA rewrite (so deep links like
`/session` work), and cache headers that keep `index.html` always revalidating
while letting the content-hashed assets cache forever. That header split
matters — serving stale HTML that points at asset filenames from an older
deploy renders a blank white page, which is exactly what went wrong on the
previous GitHub Pages setup.

To add it to an iPad home screen: open the URL in Safari → Share → "Add to
Home Screen". It launches full-screen via `public/manifest.json`.

## What's built

- **Session Builder** (`/build`) — create and edit named section sequences, each
  with a duration and a body zone. Ships with generic 30-, 50- and 80-minute
  defaults (`src/state/defaultTemplates.ts`).
- **Launchpad** (`/`) — pick a routine and client, then review focus areas,
  contraindications, preferred pressure and the last session's notes.
- **Live Session** (`/session`) — a section countdown inside a ring for the whole
  appointment. The end time never moves; adding, trimming or skipping a section
  rebalances the rest. "Edit plan" changes today's session only.
- **Section cues** (`src/components/AmbientGlow.tsx`) — a peripheral glow before
  and at each section change. It fades by itself.
- **Client intake and checkout** — optional, on the same iPad, behind a
  practitioner PIN curtain.
- **Client Log** (`/log`) — session history with planned versus actual time,
  checkout answers and notes. "Copy summary" formats a session as plain text for
  ClinicSense or MassageBook, which have no public API (`src/lib/crm.ts`).
- **Google Calendar and Spotify** — optional connections in `/settings`.

## Running it

```bash
npm install
npm run dev       # opens on localhost; use --host to test on the iPad over LAN
npm run build     # typecheck + production build
npm run lint
```

Data (templates, clients, session records, notes) persists to `localStorage` —
fine for a single kiosk iPad, not for syncing across devices. Note that an
iPad home-screen web app keeps its own storage, separate from Safari tabs.

If the app ever fails to load, `index.html` prints the reason on screen
(inline styles + an error handler, since there's no usable dev console on an
iPad) rather than showing a blank page.
