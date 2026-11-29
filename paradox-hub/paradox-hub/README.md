# Paradox Hub

One Platform. Infinite Possibilities. The central launcher for the Paradox Orbit ecosystem.
Frontend only: React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide. No backend, no paid services, no tracking.

## Run
```bash
npm install
npm run dev      # development
npm run build    # type-check + production build into dist/
npm run preview
```

## Add or edit an application
Edit `src/config/apps.ts`. A new entry appears automatically on the home page, launcher, app switcher, details page, roadmap and stats.
Set `url` to the real address to enable Launch (requires status `available` or `beta`). No placeholder URLs are shipped,
so every app starts as *Under Development* with launch disabled. Fill optional fields (version, repo, docs, offline,
connectivity, requirements, privacy, screenshots, releaseNotes) only with true information.
Other editable content: `src/data/updates.ts` (news/changelog), `src/config/site.ts` (developer links).

## Deploy to GitHub Pages
1. Push to `main`. In **Settings → Pages**, set Source to **GitHub Actions**.
2. `.github/workflows/deploy.yml` builds and publishes `dist/`.
3. Works as an organization homepage (`org.github.io`) or a repository site (`org.github.io/repo`):
   the Vite base is relative (`./`) and routing uses `HashRouter`, so there are no 404s or blank pages.
   To force an absolute base, set `VITE_BASE=/repo/` when building.
4. The service worker (`public/sw.js`) is scoped to the folder it is served from and only caches the Hub shell.
   If several apps share one origin, give each its own storage key prefix, database name and service worker scope
   (the Hub uses `paradox-hub:`). This prevents accidental conflicts; it is not security isolation.

## Reusing the app switcher
`src/components/AppSwitcher.tsx` takes `apps`, `favorites`, `hubUrl` and callbacks as props. Copy it into Paradox Slides,
Excel, Code, etc., and feed it the same registry.

## Accounts (future)
`src/auth/adapter.ts` defines an `AuthAdapter` interface; the Hub ships in Guest Mode with no fake auth.
Integrate a secure identity provider (e.g. OIDC with PKCE) later. Never put tokens in URLs or passwords in local storage.

## Local data
Stored under `paradox-hub:*` in localStorage. Settings → *Reset all local data* removes it.
"Recent" and "most opened" reflect this browser only, not global usage.
