# Saved Properties delivery plan

Status: topic 2 delivery plan. The shortlist already exists. This note does not build it again and does not merge.

## Where the work already is

- Repository: this existing PREIshare repo. Not a new app.
- Feature branch: feature/saved-properties
- What `git branch --show-current` printed: `feature/saved-properties`
- On 2026-12-07 the branch was pushed, 18 commits ahead of `main` and 0 behind, with no pull request open yet.
- This branch is not what Production serves. Save, /saved, and More Like This are not live until a later merge to main.

## What I confirmed by reading (do not rebuild these)

| Doc I opened | One sentence I found | What it means for delivery |
| --- | --- | --- |
| docs/handoff/sprint7-topic1-saved-properties-handoff.md | "This note does not mean the public site already has Save, /saved, or More Like This. Production serves `main` only, and this branch has not been merged." | Topic 2 delivers this branch. It does not merge from the handoff itself. |
| docs/saved-properties/feature-brief.md | "The only actor is the signed-in investor: the person who is logged in and chooses to save a property." | The investor shortlist is already specified. Do not recreate it. |
| docs/saved-properties/verification-checklist.md | "Automated ownership cases live in `src/server/saved-properties.test.ts` and call `savedRowBelongsToUser(rowUserId, sessionUserId)`." | Repo checks from topic 1 are done. This plan does not list them as missing. |
| docs/saved-properties/production-readiness.md | "Status: notes only. The shortlist is not live on Production until topic 2 merges." | The shortlist is not on Production until after merge. |
| docs/vercel-hobby-setup.md | "One Vercel project for this course" and "Production deploys from `main` only". | One Hobby project already exists. Production deploys from main. |

Known gaps the checklist and handoff already record (settle them in review, do not rebuild for them):
- `npm run test` does not run `src/server/saved-properties.test.ts` yet, so `pr-ci` does not run the ownership cases.
- Save on `ListingCard` uses a `property_listings` id and is expected to fail; Save on search results works.

## Delivery order (this topic, later steps)

1. Sponsor demo of the branch, before anyone claims the public site has the feature.
2. One pull request from feature/saved-properties into main. A pull request is a proposal, not a merge.
3. Wait until the existing pr-ci check is green. That check is .github/workflows/pr-ci.yml. It already runs install, typecheck, build, lint, and test. Do not add a second workflow and do not edit that file.
4. Human review using the checklists already in docs/ci (human-judgment checklist, AI review prompts, and branch-protection checklist). A green check is not a substitute for a person.
5. Merge to main only after the green pr-ci check and the human review are both done.
6. Production check on the same Production URL recorded in docs/vercel-hobby-setup.md. Not localhost. Not a Preview URL. Not the host dashboard URL.

## Forbidden in this delivery

- Do not scaffold a new app.
- Do not create a new saved_properties table. Topic 1 already added it.
- Do not add a second continuous integration workflow.
- Do not create a new Vercel project or a new GitHub repository.
- Do not paste API keys, passwords, tokens, or .env values into this file.
- Do not treat a Preview URL, localhost, or a 404 as a successful ship.

## Same host only

- Host notes: docs/vercel-hobby-setup.md
- Plan: Hobby (free). One project for the whole course.
- Production URL: see docs/vercel-hobby-setup.md (do not invent a new project name here).
- What I saw on that URL today: `not checked yet` (open it in a private window and replace this with "app rendered" or "404"). A working homepage does not mean /saved is live.

## How I will know Production is healthy (later, after merge)

- Healthy means the Production URL returns HTTP 200 and the app renders.
- A 404, including a 404 on every route, is a failure. "Status below 500" is not success.
- Deployment logs for the Production deployment of main are for the later check. A build log does not override a live 404.

## Risks a sponsor can read

- Until the merge, the public site will not show Saved Properties.
- Two investors must never see each other's saves. The database rule from topic 1 is the protection, not a hidden button.
- If the saved_properties database change is not applied on the live database, Save can fail after the website updates. Confirm that with whoever manages Supabase. Do not put the key in git.
- Save on a sponsor's own listing cards will not work yet (it shows "We could not update your shortlist" and saves nothing). Save on the search page works.

## What this plan does not do

This file does not open a pull request, does not merge, and does not create the later demo, review, or production notes. Those are the next steps.
