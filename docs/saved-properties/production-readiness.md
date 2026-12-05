# Saved Properties production-readiness notes

Status: notes only. The shortlist is not live on Production until topic 2 merges.

## Same Hobby project

- Host: the existing Vercel Hobby project recorded in `docs/vercel-hobby-setup.md` (dated 2026-09-07; repository `oakshone/PREIShare-org-repo`; first production deploy "Ready", incognito check passed).
- Do not create a new Vercel project, a new GitHub repo, or a second CI workflow.
- Production deploys from `main` on that one project. This course stays on the free Hobby plan: no cron jobs, no Fluid Compute, no long maxDuration, no paid add-ons.

## Stable Production URL

- Production URL: see `docs/vercel-hobby-setup.md` (the "Vercel Production URL" row). It is not copied here; this note and the verification checklist keep live project URLs in that one file.
- Use this stable Production URL for later checks. Do not use localhost, a Vercel dashboard URL, or a Preview URL (an address that includes a branch name or a long git hash).
- `docs/vercel-hobby-setup.md` still carries a note to confirm the URL is current after the Nitro fix redeploys. Confirm it during the topic 2 check.
- What I saw when I opened that URL today: `not checked`

## What "healthy Production" means

- Healthy means the Production URL returns HTTP 200 and the existing app renders.
- A 404 (NOT_FOUND), including a 404 on every route, is a failure. "Status below 500" is not success.
- Deployment logs for the Production deployment of `main` are where a later check confirms the publish. Logs that say the build succeeded do not override a live 404.

## Server adapter reminder

TanStack Start on Vercel needs the Nitro server adapter. In `vite.config.ts`, expect `import { nitro } from 'nitro/vite'` and `nitro()` in the plugins array immediately after `tanstackStart()`. The package is installed with `npm install nitro`.

If that adapter is missing, the build can still succeed and every route can 404. Do not "fix" this by setting `outputDirectory` to `dist` (that treats the app as a static export and can hide the real problem).

What this repo has today (read on 2026-12-05, not changed):
- `vite.config.ts` re-exports `app.config.ts` (`export { default } from './app.config'`). The plugins live in `app.config.ts`.
- `app.config.ts` has `import { nitro } from 'nitro/vite'` and `plugins: [devtools(), tailwindcss(), tanstackStart(), nitro(), viteReact()]`: `nitro()` comes immediately after `tanstackStart()`.
- `package.json` lists `nitro` as a dependency.
- There is no `vercel.json`, so no `outputDirectory` override.
- A local `npm run build` writes `.output/nitro.json`, the Nitro server output.

## Feature branch is not the live shortlist

- Feature name: Saved Properties shortlist (see `docs/saved-properties/feature-brief.md`).
- Repo checks already recorded: `docs/saved-properties/verification-checklist.md`.
- Current branch: `feature/saved-properties`
- This branch is not what Production serves. Topic 2 must open a pull request, wait for a green `pr-ci` check, and get a human review before anyone merges to `main`.
- A healthy Production URL today does **not** mean `/saved` is live. Until the merge, `/saved` on Production should show the app's own not-found page (the app is up; that page is not on `main` yet), not Vercel's NOT_FOUND page.
- Open items from the verification checklist to settle before or during topic 2:
  - `npm run test` does not run `src/server/saved-properties.test.ts` yet, so `pr-ci` does not check ownership.
  - Save on `ListingCard` uses a `property_listings` id and is expected to fail; Save on search results uses a `properties` id.
  - The `saved_properties` migration was applied by hand to the existing Supabase project on 2026-11-30, so the table already exists when the code reaches Production.

## Secrets stay out of git

- Supabase and other environment variables stay in the Vercel project dashboard and in CI secrets, the same places Sprint 1 and Sprint 4 already used.
- This file must not contain API keys, service-role keys, tokens, or `.env` values.
- Do not add a new env var to git to "make Saved Properties work." Saved Properties needs no new variable: it uses the existing server Supabase client and the existing search helper.

## Out of scope for this note

- Do not recreate `properties`, pgvector, or `match_properties`.
- Do not edit `.github/workflows/pr-ci.yml`.
- Do not merge this branch from this document.
