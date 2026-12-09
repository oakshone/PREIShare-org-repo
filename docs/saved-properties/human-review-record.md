# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: Add Saved Properties shortlist, https://github.com/oakshone/PREIShare-org-repo/pull/7
- Branch: feature/saved-properties
- Date: 2026-12-08
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: green (overall pr-ci result: passed; newest `PR checks` result: passed)
- pr-ci run link or run id: https://github.com/oakshone/PREIShare-org-repo/actions/runs/48197523095 (feature SHA a6b5039). Newest run in the log: https://github.com/oakshone/PREIShare-org-repo/actions/runs/48198689568 (log commit f50f397).
- Head when this record was drafted: 6c378cc ("Record log-commit pr-ci run"). GitHub shows run 48198929449 on that commit as passed. This run is not in the log yet.
- Green check is permission to merge: no
- Merged in this step: no

pr-ci is green, so this record is not blocked at this line.

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Jackson Nieporte (GitHub `oakshone`)
- Human reviewer: the PREIshare mentor (their name is not written in the repo yet; pr-approval-roles.md line 22)
- Maintainer: Jackson Nieporte (on the fork `oakshone/PREIShare-org-repo`)
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: no
- Privacy is touched, so the author is not the only human on the privacy outcome: no second human has checked privacy yet (GitHub shows no reviews on pull request 7), so privacy is marked needs-info below.

## AI suggested — not a decision

No chat-assistant reply that follows docs/ci/ai-pr-review-prompts.md has been pasted for this pull request yet. When one is run, paste it here and keep its headings.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

Not pasted yet. No prompt-pack reply exists for this pull request.

### Not found

Not pasted yet.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1: not applicable yet. No prompt-pack reply has been pasted. Human reason: FILL IN after the reply is pasted
- If there were no findings: I still walked the checklist myself. Reason: FILL IN

Do not copy EXAMPLE_ONLY lines from the prompt pack as findings about this pull request.

## Human outcomes

Marked by: not marked yet. Under docs/ci/human-judgment-checklist.md (lines 3, 10–11), the PREIshare mentor marks these outcomes. The author does not mark them on their own pull request, and the AI assistant may not mark them.

Each section below lists what was opened and gives a **suggested** outcome from the AI walk. A suggestion is not the mark. The mentor replaces each `Outcome:` line.

### Sign-in

- Outcome: FILL IN (mentor). Suggested from the walk: pass
- What I opened: `src/routes/saved.tsx` (`beforeLoad` calls `getCurrentUser()` and redirects signed-out visitors to `/auth/login`); `src/server/saved-properties.ts` (each server function calls `getSessionUser()`, which uses `auth.getUser()`, and takes `user_id` from the session only; a `userId` or `user_id` sent by the browser is refused); docs/saved-properties/demo-rehearsal.md (a private window was sent to the Sponsor sign in page)
- Whose data a signed-in investor should see: only their own shortlist

### Money

- Outcome: FILL IN (mentor). Suggested from the walk: pass
- What I opened: the diff for `src/` searched for price, payment, pay, refund, balance, amount and `$`; `src/components/listings/ListingCard.tsx`; `src/routes/dashboard/listings/index.tsx` (the only page that renders `ListingCard`)
- Money words found: one. `ListingCard` now shows "Asking price:" (`listing.price`, formatted as USD). It is display only and nothing can be edited there. It appears on `/dashboard/listings`, which the existing `/dashboard` guard protects and which lists the signed-in sponsor's own listings. No payment handling was added. The saved-properties server code, `/saved` and MoreLikeThis show no amounts.

### Privacy

- Outcome: needs-info (suggested from the walk; the mentor confirms or replaces it). The code evidence looks owner-scoped, but no second human has checked privacy yet, and this pull request touches privacy.
- Human statement: another investor must not see this shortlist
- In my own words: the shortlist belongs only to the account that saved it. A second investor who signs in sees only their own saved rows, never these, and a signed-out visitor sees nothing.
- What I opened:
  - the saved_properties migration, `supabase/migrations/20260415000000_saved_properties.sql`: RLS is enabled; all 4 policies are `to authenticated` with `user_id = auth.uid()`; `anon` has all privileges revoked; there is no `USING (true)`
  - the /saved route, `src/routes/saved.tsx`: sign-in guard; the loader calls `listSavedProperties()` with no arguments, so the owner never comes from the URL
  - the save and remove controls: `src/components/listings/SavePropertyButton.tsx` shows a fixed error sentence, not the server text; `src/server/saved-properties.ts` filters by `.eq('user_id', user.id)` and remove only counts rows that were actually deleted
  - also: docs/saved-properties/demo-rehearsal.md step 7 (the second account did not see "Sunny Hilltop Cabin"), and a search of the `src/` diff for `SUPABASE_SERVICE` and `VITE_` (no matches)
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: none yet. Needed before this can be pass (FILL IN a person other than Jackson Nieporte).
- AI "looks fine" used as evidence: no
- Missing fact to close needs-info: a second human (the mentor) reads the migration and the `/saved` route and records the outcome here. Open question for the mentor: does the live database have the same policies? The migration header says it was applied by hand on 2026-11-30, but this record cannot check the live database.

### Product intent

- Outcome: FILL IN (mentor). Suggested from the walk: pass
- This change is still the private Saved Properties shortlist, not a new product: yes. Compared against the feature brief: "The only actor is the signed-in investor: the person who is logged in and chooses to save a property." (docs/saved-properties/feature-brief.md). The diff adds Save and Remove, a guarded `/saved` page and More like this, which reuses `searchProperties` and `match_properties`. That matches the brief's list of needs. Overlay brief sentence: "a dashboard where sponsors manage their own property listings and investors see their portfolio." (docs/ci/ai-review-overlay-brief.md line 45). A private shortlist is an investor tool that fits that purpose. The overlay brief does not name shortlists, so the mentor confirms the fit.

## Scope (human)

- Recreated the properties table: no (the migration creates only `public.saved_properties` and references the existing `public.properties`)
- Added a second CI workflow: no (the branch diff has no files under `.github/workflows/`)
- Created a new hosting project: no
- Replaced an existing route or wrote a second pr-ci workflow: no. `src/routes/search.tsx` was edited, not replaced: its result list moved into `src/components/search/SearchResults.tsx`, and `/search` stays at the same address. `/saved` is a new route. No second pr-ci workflow.

## Gate result

- Any section fail or needs-info: yes (privacy is needs-info, and sign-in, money and product intent are not marked by the mentor yet)
- Ready for the later merge step: no
- Merge clicked in this step: no
