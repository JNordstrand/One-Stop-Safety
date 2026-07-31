# One Stop Safety — App Shell

A clean, responsive SaaS shell to replace the current Caspio/Webflow app frame.
Left nav with all 15 sections, each page hosting 1-4 Caspio DataPages in
responsive cards.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, "Add New Project" → import the repo. Framework preset
   (Next.js) is auto-detected — no config needed.
3. Deploy.

## Wiring in the real Caspio DataPages

Everything lives in one file: `src/lib/nav.ts`. Each nav item has an
`embeds` array (1-4 entries). Right now every `embedSrc` is `null`, which
renders a labeled placeholder card so you can review the layout first.

To go live on a slot, set `embedSrc` to one of:

- **A Caspio DataPage deploy URL** (simplest) — e.g.
  `"https://c0bkr285.caspio.com/dp/xxxxxxxxxxxxxxxxxxxx"`. It renders in a
  sandboxed iframe.
- **A Caspio embed script** — if Caspio only gives you a
  `<script src="...caspio.com/scripts/embed.js" data-...></script>` tag,
  paste that whole tag (as a string) into `embedSrc` instead. It gets
  injected and executed client-side.

Example:

```ts
{
  title: "Open Incidents",
  embedSrc: "https://c0bkr285.caspio.com/dp/b1b3300040905445308d4acb8395",
  span: 1, // 1 = half width card, 2 = full width card
}
```

Add, remove, rename, or reorder pages by editing the `NAV_ITEMS` array in
the same file — routes are generated automatically from `slug`.

## What's in here

- `src/app/layout.tsx` — root shell (sidebar + top bar)
- `src/components/sidebar.tsx` — left nav, collapses to a mobile drawer
  under `lg` breakpoint
- `src/components/topbar.tsx` — search, notifications, user
- `src/components/data-page-grid.tsx` — responsive card grid per page
- `src/components/caspio-embed.tsx` — the actual Caspio embed + loading/
  empty states
- `src/lib/nav.ts` — single source of truth for nav + embeds

## Notes

- Auth/login is not included — Caspio DataPages can keep handling
  authentication themselves via `Log In` in Caspio, or wire up the SaaS
  auth of your choice in front of this shell later.
- The `npm run build` command couldn't be executed inside this session's
  sandbox (its outbound network access doesn't reach the npm registry), so
  the build wasn't run end-to-end here. The code was checked by hand for
  structural/import correctness; run `npm install && npm run build`
  locally, or just deploy — Vercel will build it and surface any issue
  immediately.
