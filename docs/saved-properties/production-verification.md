# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: PASS. On the stable Production URL, running the merge commit `a47a9ab`: save, `/saved`, More like this, remove, and the signed-out redirect all worked, the second investor could not see the first investor's saved property, and the Runtime Logs showed `/saved` returning 200.
- Checked at: 2026-12-10, 6:30 pm to 6:40 pm MST (UTC−7; the timezone of this repo's commits), which is 2026-12-11 01:30 to 01:40 UTC. HTTP check: 2026-12-11 01:16 UTC.
- Checker: Jackson Nieporte (HTTP status codes from a read-only check run by the coding agent)

## Production URL
- Copied from: docs/saved-properties/production-deploy-check.md (which copies docs/vercel-hobby-setup.md, line 12)
- URL used: https://prei-share-org-repo-jet.vercel.app/ (the stable Production URL)
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no. Rejected as proof: the deployment's `git-main` branch link, its unique `qhnffewf1` link, and an earlier unique `jw78kdvdi` link.

## HTTP status and screen
- How you checked: `curl -s -o /dev/null -w "%{http_code}" -L` on the stable Production URL at 2026-12-11 01:16 UTC (`/` and `/saved`), plus Jackson's browser check in an incognito window
- Home status code: 200
- Home screen: the PREIshare home page, "same thing" as before the merge (Jackson). The Vercel deployment thumbnail shows "PREIshare" and "PREISHARE INVESTOR DASHBOARD".
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: login redirect. The browser went to the login screen; curl followed the redirect to `/auth/login?redirect=%2Fsaved` and got 200.
- Signed-in /saved: saved list. It showed "Lakefront Cabin" with similar listings under it.

## Investor A walkthrough
- Account label: Investor A, Jackson's personal account
- Saved a property from: a search result. Saved "Lakefront Cabin". The button labels during the save: not observed.
- /saved after save: showed "Lakefront Cabin"
- More Like This: showed similar listings to Lakefront Cabin. Their titles and how many: not observed.
- Removed one saved property: yes. There is no remove button on `/saved`, so Jackson went back to `/search` by typing the address and removed the property from the search result. What `/saved` showed afterwards: not observed.

## Investor B privacy check
- Second account label: Investor B, Jackson's other account
- Could B see A's saved property: no
- B's /saved screen: did not show A's saved property. The exact text on the page: not observed.

## Deployment logs
- Project: existing Hobby project, not a new project
- Deployment: Production deployment named in the deploy-check doc (`prei-share-org-repo-qhnffewf1`, commit `a47a9ab`, branch `main`)
- Log view label: Runtime Logs
- Time window: 2026-12-10, 6:30 pm to 6:40 pm MST (2026-12-11 01:30 to 01:40 UTC)
- What the logs showed: `/saved` requests with status 200. Other paths and any errors: not observed.
- Secret values pasted: no

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: none in the behavior checked. Saving, the signed-in list, More like this, removing, the signed-out redirect, and the second account not seeing the first account's save all matched on Production.
- Mismatches with docs/saved-properties/demo-script.md: the same known gaps as the rehearsal. The menu has no Search link. The Saved page only shows "Search properties" when the list is empty, so after saving, Jackson typed the `/search` address to get back. There is no remove button on `/saved`; removing is done from the search result.
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here

## Fail rules applied
- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no
- Overall Result matches the evidence above: yes. PASS: every check above was observed on the stable Production URL, and none failed.

## Out of scope
- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes

### Before the merge (2026-12-09)

Written on 2026-12-09. These come from what Jackson Nieporte reported in chat, plus two read-only status checks run by the coding agent. Nothing has been added that was not seen.

- GitHub, 2026-12-09: pull request 7 (`feature/saved-properties` into `main`) is open and not merged. `main` is `c1d5607` ("Merge pull request #5 …"). So Production runs the old `main`, without Saved Properties.
- A unique deployment link (it contained `jw78kdvdi-jacksons-projects-…`) was rejected as proof. It is not the stable Production URL.
- Agent status check on the stable Production URL (from docs/vercel-hobby-setup.md, line 12), 2026-12-09, before the redeploy: `curl -s -o /dev/null -w "%{http_code}" -L` printed `200` for `/` and `200` for `/auth/login`.
- Jackson, incognito, Production, before the fix: "I cant sign in on incognito says the service is down." Exact sentence on screen: "Sign-in isn't available yet. The site isn't connected to its account service."
- Vercel → Settings → Environment Variables had no variables. Jackson added `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `OPENAI_API_KEY` for Production, then redeployed the current Production deployment of `main` ("alright its building now"). No new Vercel project.
- Jackson, after the redeploy: "ok signed in everything is the same besides the saved as you said". Signed in with an existing account (the personal account). Saved Properties is not on the live site.

### After the merge (2026-12-10 local / 2026-12-11 UTC)

- GitHub: pull request 7 merged 2026-12-11 00:45:19 UTC by `oakshone`, merge commit `a47a9ab`. Production deployment for `a47a9ab` created 00:45:45 UTC, status success. No approving review on the pull request; Jackson merged after the mentor said to.
- Vercel Deployment Details (Jackson's screenshot): Production, Current, Ready, Latest. Source `main`, `a47a9ab` "Merge pull request #7 from oakshone/feature/saved-properties". Domains: the stable URL, plus a `git-main` link and the `qhnffewf1` link.
- Agent check, 01:16 UTC: `/` 200; `/saved` signed out redirected to `/auth/login?redirect=%2Fsaved`, 200.
- Jackson, incognito: "home page same thing when you do the saved path just takes you back to login screen".
- Jackson: "yeah all worked shows similar listings to lakefront cabin". "lakefront cabin was saved".
- Jackson: "how do i get back to properties ive been doing home> saved> search properties but once you save one in the saved page you cant unsave it". Went back by typing `/search`. "yes removed it".
- Jackson: "no B couldnt see it, logs showed /saved 200s".
- Time window of the walkthrough and logs: "6:30-6:40" (Jackson; MST).
