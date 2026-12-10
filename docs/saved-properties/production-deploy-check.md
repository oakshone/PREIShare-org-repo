# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-08
Checked after the merge to main: no. Pull request 7 (`feature/saved-properties` into `main`) is still open and not merged (GitHub showed `merged: false` on 2026-12-08, head `a88ed03`). docs/saved-properties/merge-record.md records "Both gates passed: no" and "Merge commit id GitHub showed after merge: not merged yet". There is no merge to deploy yet, so the deploy and live-check fields below are blank. Fill them in after the merge, from what you actually see.

## Files I read

- docs/vercel-hobby-setup.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

## Same project

- Host: the existing Vercel Hobby project from docs/vercel-hobby-setup.md
- Plan: Hobby (free). No new Vercel project. No new GitHub repository.
- Production branch for this project: main ("Production deploys from `main` only", docs/vercel-hobby-setup.md)
- Created a second hosting project for this check: no

## Stable Production URL

- Production URL: not copied into this file. Project rule: the Production URL is kept only in docs/vercel-hobby-setup.md, line 12.
- Copied from docs/vercel-hobby-setup.md: no (pointed to, not copied). That line still carries the note "confirm this is still current after the nitro fix redeploys".
- This address has no branch name and no long git hash:
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- Preview or git-hash URL I saw (or "none shown"):
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: not merged yet
- Production deployment id or name:
- Deployment git commit:
- Merge commit and deployment commit match:
- Deployment target:
- Source branch:
- This deployment is a Preview deployment:

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host:
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser:
- Saw the PREIshare app (not a host 404 / NOT_FOUND page):
- 404 or NOT_FOUND on the first check:
- If a 404 happened: no check was run, because nothing was merged.
- If no 404 happened: no check was run, because nothing was merged.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note does not show that Saved Properties is on Production. The pull request is not merged, so no Production deployment contains it, and no live check was run for it.
