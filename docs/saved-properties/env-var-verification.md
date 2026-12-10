# Environment variable name check — Saved Properties

This file records **names only**. It does not contain secret values, pasted keys, or connection strings.

Compared:

- `.env.example` (names only; placeholders were not copied)
- `docs/setup/supabase-env-checklist.md`
- `docs/env-var-checklist.md`
- Existing Vercel Hobby project named in `docs/saved-properties/production-deploy-check.md`: the one project recorded in `docs/vercel-hobby-setup.md`
- Production URL named in that same deploy check (not a Preview URL, not localhost): the stable Production URL kept in `docs/vercel-hobby-setup.md`, line 12

No new Vercel project was created. No new Supabase project was created.

Checked on 2026-12-09 in Vercel → Settings → Environment Variables, Production environment, by Jackson Nieporte.

## Name presence on the existing Production environment

| Name | In .env.example | In docs/setup/supabase-env-checklist.md | In docs/env-var-checklist.md | On existing Vercel Production | Ship count |
| --- | --- | --- | --- | --- | --- |
| VITE_SUPABASE_URL | yes | yes | yes | present | counts: set for Production |
| VITE_SUPABASE_ANON_KEY | yes | yes | yes | present | counts: set for Production |
| SUPABASE_URL | yes | yes | yes | present | counts: set for Production |
| SUPABASE_SERVICE_ROLE_KEY | yes | yes | yes | missing | does not count: not set. The app never reads it (`src/lib/supabase/server.ts` says it deliberately does not use it), so it was intentionally not added. |
| SUPABASE_ANON_KEY | yes | yes | yes | present | counts: set for Production |
| OPENAI_API_KEY | yes | no | yes | present | counts: set for Production |

The last two rows are not in the scaffold's four. They were added because the app reads both names on the server and both are set on Production.

Extra names from the checklists, if any (names only): `DATABASE_URL` (in both checklists and `.env.example`; not used by the app; missing on Production, intentionally not added). Both checklists also name `VITE_SUPABASE_SERVICE_ROLE_KEY` and `VITE_DATABASE_URL`, but only as **forbidden** names that must never be created. Neither exists on Production.

Values copied into this file: none.

## What a missing name would break

One plain sentence per name. No values.

- If `VITE_SUPABASE_URL` is missing on Production: the browser cannot find the existing Supabase project, so sign-in fails ("Sign-in isn't available yet. The site isn't connected to its account service.", seen on 2026-12-09 before this name was added), and without a session `/saved` sends the visitor to the sign-in page instead of showing their shortlist.
- If `VITE_SUPABASE_ANON_KEY` is missing on Production: the browser client cannot be created, so sign-in fails the same way, and the investor never reaches `/saved` or the Save buttons.
- If `SUPABASE_URL` is missing on Production: server code that reads this unprefixed name cannot reach Supabase, so server functions that list or change saved rows can fail even when the browser name is set (the same is true of `SUPABASE_ANON_KEY`, which `src/lib/supabase/server.ts` reads alongside it).
- If `SUPABASE_SERVICE_ROLE_KEY` is missing on Production: only server paths that read this name break, and no path in this app reads it, so nothing breaks today. This name must not gain a `VITE_` prefix, because that prefix would send a key that bypasses Row Level Security to the browser.
- If `OPENAI_API_KEY` is missing on Production: sign-in and the saved list still work, but search and More like this fail, because each search first turns the words into an embedding on the server.

## Agent correction log

- Agent invented a secret value or example key: no
- Agent suggested a new Vercel or Supabase project: no
- Preview-only names treated as missing for Production: none found. All five names that were added show Production in the dashboard.
- Service role key kept without a VITE_ prefix: yes
