# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main`.
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project.
It does not replace any earlier pull-request description. (This repo has no `docs/onboarding/pr-description.md`; nothing from Sprint 1 is changed by this file.)

Status: not opened yet. Not merged. Not verified on the Production URL.
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed.

## User-visible change

A signed-in investor can:

- Keep a private shortlist of properties they chose to save (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/demo-script.md`).
- Save a property from the search results and remove it by pressing **Saved** again (`src/components/listings/SavePropertyButton.tsx`, one per result in `src/components/search/SearchResults.tsx`). The same button is on the sponsor's own listing cards (`src/components/listings/ListingCard.tsx`), where Save does not work yet (known gap, below).
- Open `/saved`, which requires sign-in and shows only their own saved properties, or an empty state (`src/routes/saved.tsx`, linked as **Saved** in `src/components/layout/navConfig.ts`).
- See **More like this** under each saved property: up to three similar listings from the search the app already had (`src/components/saved/MoreLikeThis.tsx`).

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project.

Known gaps in this proposal:
- Save on the sponsor's own listing cards shows "We could not update your shortlist. Nothing was changed. Please try again." and saves nothing (the card uses a different kind of listing id).
- There is no remove button on `/saved`; removing is done from the search results.
- The search page has no link in the menu, and the search buttons start as **Save** after a new search even for saved properties.
- `npm run test` does not run `src/server/saved-properties.test.ts` yet, so the checks below do not run the ownership cases.

## Privacy risk

One investor must never read or change another investor's saved properties. Each saved row is stamped with the account that saved it, taken from the verified sign-in on the server, never from the browser (`src/server/saved-properties.ts`). The database rules in `supabase/migrations/20260415000000_saved_properties.sql` let a signed-in account read, add, change, and remove only rows where the owner is that account, and give signed-out visitors nothing. Hiding a button is not the protection; the database rules are. A reviewer should check these rules and the server file, not only the screens.

Rehearsal evidence: `docs/saved-properties/demo-rehearsal.md` says: "after saving "Sunny Hilltop Cabin" on my personal account, I signed in on my other account and opened the Saved page." and "the second account saw the same Saved page but without "Sunny Hilltop Cabin". It did not see the first account's save." This was a local run, through the app's pages only, in one direction.

## How to demo

Follow `docs/saved-properties/demo-script.md`. Do not invent steps that file does not contain.

1. Sign in as Investor A: open `/saved` while signed out, sign in on the **Sponsor sign in** page, and land on **Saved properties** (script step 1).
2. Save: press **Search properties**, type the demo phrase, press **Search**, and press **Save** on two results; each goes **Saving…**, then **Saved** (script step 3).
3. Open Saved: click **Saved** in the dashboard navigation; see **Saved properties** and the property you kept (script step 5).
4. Remove: press **Saved** on the second result; it goes **Removing…**, then **Save** (script step 4; the script does this on the search results, before opening Saved).
5. More Like This: point at the **More like this** block under the saved property (script step 6).

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): pass on a local run at `http://localhost:3000` on 2026-12-07, with gaps. Sign-in worked but landed on **Home overview**, not **Saved properties**. Searching "cabin" and saving "Sunny Hilltop Cabin" worked, and it appeared on the Saved page with similar listings. Removing worked by pressing **Saved** on the search result after searching again; the Saved page then showed "You have not saved any properties yet." Save on a listing card failed as expected (known gap). A second account did not see the first account's save. Opening `/saved` signed out first showed "not found" (not explained); a re-check in a private window went to **Sponsor sign in**.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

Job name copied from that file: `PR checks`

These existing checks must pass (step names as the file spells them):

- Install dependencies
- Typecheck
- Build
- Lint
- Test

A green check means those automated steps passed. It is not human approval. It is not Production proof.

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe. See `docs/ci/ai-pr-review-prompts.md`.
- No AI review findings are included in this note. Any review of this branch is run later, by a person.
- No passwords, service-role keys, or connection strings belong in this note.

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in /saved page | src/routes/saved.tsx | yes |
| Save and remove appear on cards and search results | src/components/listings/SavePropertyButton.tsx, src/components/listings/ListingCard.tsx, src/components/search/SearchResults.tsx | partly: the button appears on both, but Save on listing cards does not work yet; save and remove work on search results |
| Shortlist is private to the signed-in investor | supabase/migrations/20260415000000_saved_properties.sql, src/server/saved-properties.ts | yes |
| Rehearsal result above | docs/saved-properties/demo-rehearsal.md | yes |
| Required checks are install, typecheck, build, lint, test | .github/workflows/pr-ci.yml | yes (spelled Install dependencies, Typecheck, Build, Lint, Test; the file runs Lint first and Build last) |

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.
