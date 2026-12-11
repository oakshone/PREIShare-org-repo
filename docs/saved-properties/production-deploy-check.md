# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-10 (merge 2026-12-11 00:45 UTC; live check 2026-12-11 01:16 UTC)
Checked after the merge to main: yes

## Files I read

- docs/vercel-hobby-setup.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

## Same project

- Host: the existing Vercel Hobby project from docs/vercel-hobby-setup.md
- Plan: Hobby (free). No new Vercel project. No new GitHub repository.
- Production branch for this project: main
- Created a second hosting project for this check: no

## Stable Production URL

- Production URL: https://prei-share-org-repo-jet.vercel.app/
- Copied from docs/vercel-hobby-setup.md: yes (line 12)
- This address has no branch name and no long git hash: yes
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- Preview or git-hash URL I saw (or "none shown"): two other domains were listed on the same deployment in the Vercel dashboard, and both were rejected as proof:
  - `prei-share-org-repo-git-main-jacksons-projects-c4f55697.vercel.app` (contains the branch name)
  - `prei-share-org-repo-qhnffewf1-jacksons-projects-c4f55697.vercel.app` (this deployment's unique link)
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: a47a9ab5d62b8504a10934b0b4e2be98b5568cfe (`a47a9ab`, "Merge pull request #7 from oakshone/feature/saved-properties"). The merge record was written before the merge and still says "not merged yet". This commit is the merge GitHub shows for pull request 7, merged 2026-12-11 00:45:19 UTC by `oakshone`.
- Production deployment id or name: `prei-share-org-repo-qhnffewf1`, the deployment's name from its unique domain in the Vercel dashboard. No `dpl_` id was shown on the Deployment Details page. GitHub records this deployment as deployment 8458654821 (environment Production, status success).
- Deployment git commit: `a47a9ab` ("Merge pull request #7 from oakshone/feature/saved-properties"), shown under Source in Vercel Deployment Details
- Merge commit and deployment commit match: yes
- Deployment target: Production (Vercel shows "Production" and "Current"; status "Ready", "Latest")
- Source branch: main
- This deployment is a Preview deployment: no

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200. The check was `curl -s -o /dev/null -w "%{http_code}" -L`, run at 2026-12-11 01:16 UTC: `/` returned 200, and signed-out `/saved` redirected on the same host to `/auth/login?redirect=%2Fsaved` and returned 200.
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: Jackson Nieporte, incognito, on the stable URL: the PREIshare home page ("home page same thing" as before the merge), and going to `/saved` while signed out went to the login screen. The Vercel Deployment Details thumbnail also shows the PREIshare home page ("PREIshare", "PREISHARE INVESTOR DASHBOARD").
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not applicable.
- If no 404 happened: not applicable. First check was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist. (The repo has no `vercel.json`; the Nitro adapter is already in `app.config.ts`, and it was not changed.)
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note only shows that the merge commit is the Production deployment on the existing Hobby project and that the stable URL returns HTTP 200 and renders the app.
- Review note: pull request 7 has no approving review on GitHub. Jackson Nieporte merged it after the mentor said to merge.
