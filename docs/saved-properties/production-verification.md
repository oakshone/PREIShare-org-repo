# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: FAIL. Saved Properties is not on Production yet: pull request 7 is not merged, so Production still runs the old `main` (`c1d5607`). No Saved Properties behavior was observed live.
- Checked at: 2026-12-09, time and timezone not recorded
- Checker: Jackson Nieporte (status codes from a read-only check run by the coding agent)

## Production URL
- Copied from: docs/saved-properties/production-deploy-check.md, which points to docs/vercel-hobby-setup.md, line 12
- URL used: https://prei-share-org-repo-jet.vercel.app/ (the stable Production URL; matches docs/vercel-hobby-setup.md, line 12)
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no. A unique deployment link containing `jw78kdvdi-jacksons-projects-…` was rejected as proof.

## HTTP status and screen
- How you checked: `curl -s -o /dev/null -w "%{http_code}" -L` on the stable Production URL (`/` and `/auth/login`), before the redeploy; browser check in an incognito window, before and after the redeploy
- Home status code: 200
- Home screen: not observed. The notes record the app working after sign-in ("everything is the same besides the saved"), but not a description of the home page.
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: not observed
- Signed-in /saved: not observed. Saved Properties is not deployed ("everything is the same besides the saved").

## Investor A walkthrough
- Account label: personal account (used to sign in; nothing else done on Production)
- Saved a property from: not observed
- /saved after save: not observed
- More Like This: not observed
- Removed one saved property: not observed

## Investor B privacy check
- Second account label: not observed
- Could B see A's saved property: not observed
- B's /saved screen: not observed

## Deployment logs
- Project: existing Hobby project, not a new project
- Deployment: not the deployment named in the deploy-check doc. That doc records "not merged yet", so no merge deployment exists. The only deployment touched was the redeploy of the current Production deployment of `main`.
- Log view label: not observed
- Time window: not observed
- What the logs showed: not observed
- Secret values pasted: no

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: Saved Properties is not on the live site, so none of its checks can be repeated on Production yet.
- Mismatches with docs/saved-properties/demo-script.md: the demo steps (save, /saved, More like this, remove, second account) cannot be run on Production yet. Sign-in now works there.
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here

## Fail rules applied
- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no
- Overall Result matches the evidence above: yes. FAIL, because the feature was not observed on Production.

## Out of scope
- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes

Written on 2026-12-09. These come from what Jackson Nieporte reported in chat, plus two read-only status checks run by the coding agent. Nothing has been added that was not seen.

- GitHub, 2026-12-09: pull request 7 (`feature/saved-properties` into `main`) is open and not merged. `main` is `c1d5607` ("Merge pull request #5 …"). So Production runs the old `main`, without Saved Properties.
- A unique deployment link (it contained `jw78kdvdi-jacksons-projects-…`) was rejected as proof. It is not the stable Production URL.
- Agent status check on the stable Production URL (from docs/vercel-hobby-setup.md, line 12), 2026-12-09, before the redeploy: `curl -s -o /dev/null -w "%{http_code}" -L` printed `200` for `/` and `200` for `/auth/login`.
- Jackson, incognito, Production, before the fix: "I cant sign in on incognito says the service is down." Exact sentence on screen: "Sign-in isn't available yet. The site isn't connected to its account service."
- Vercel → Settings → Environment Variables had no variables. Jackson added `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `OPENAI_API_KEY` for Production, then redeployed the current Production deployment of `main` ("alright its building now"). No new Vercel project.
- Jackson, after the redeploy: "ok signed in everything is the same besides the saved as you said". Signed in with an existing account (the personal account). Saved Properties is not on the live site.
- Not done on Production: `/saved` signed out or signed in, saving a property, More like this, removing, the second-account privacy check, and Vercel deployment logs.
