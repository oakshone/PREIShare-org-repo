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
- Human reviewer: Jackson Nieporte (the author marked this record for the course exercise; docs/ci/pr-approval-roles.md still requires the PREIshare mentor to approve on GitHub before any merge)
- Maintainer: Jackson Nieporte (on the fork `oakshone/PREIShare-org-repo`)
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: yes (Jackson Nieporte is author, reviewer of this record, and maintainer on the fork, so the mentor's GitHub approval is still required)
- Privacy is touched, so the author is not the only human on the privacy outcome: no second human has checked privacy yet (GitHub shows no reviews on pull request 7), so privacy is marked needs-info below.

## AI suggested — not a decision

Source of this reply: Claude Code (the AI assistant in VS Code). It ran the standing system instruction, the evidence-quote rule from "Revision after the sample privacy review", and Prompt 2 (Risk flags) from docs/ci/ai-pr-review-prompts.md against `git diff main...HEAD` at head 6c378cc on 2026-12-08. The reply is pasted below with its headings kept.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

**sign-in**

- Category: sign-in
- Severity: low
- Evidence: `src/components/saved/MoreLikeThis.tsx`, near the top: `const findSimilarProperties = createServerFn({ method: 'GET' })`. This new server function does no session check of its own. It forwards to `searchProperties`, which calls `getSessionUser()` in `src/lib/property-search.ts`. If that inner check were ever removed, a signed-out caller could reach the search. (tag: inference; needs human verification)
- Question for the reviewer: Is relying on the session check inside `searchProperties` enough for this wrapper, or should the wrapper check sign-in itself?

**money**

- Category: money
- Severity: low
- Evidence: `src/components/listings/ListingCard.tsx`: `<span className="font-semibold text-(--sea-ink)">{usd.format(listing.price)}</span>`. The card now shows an asking price. The diff shows display only, with no edit or payment code. (tag: observed in diff)
- Question for the reviewer: Is the asking price meant to be visible on this card, and is `/dashboard/listings` the only place it renders?

**privacy**

- Category: privacy
- Severity: medium
- Evidence: `supabase/migrations/20260415000000_saved_properties.sql`, header: `-- Status: APPLIED to the existing Supabase project in the SQL Editor (no CLI), 2026-11-30,`. The policies in the file use `user_id = auth.uid()`, but the diff cannot show what the live database actually has. (tag: inference; needs human verification)
- Question for the reviewer: Does the live `saved_properties` table in PREIshare have RLS on and the same four `user_id = auth.uid()` policies as this file?

**product intent**

- Category: product intent
- Severity: medium
- Evidence: `src/components/listings/ListingCard.tsx`: `<SavePropertyButton propertyId={listing.id} propertyTitle={listing.title} />`. This card is the sponsor's own listing (`property_listings`), but `saved_properties.property_id` points at `public.properties`. A Save from this card targets a different table than the investor shortlist. (tag: inference; needs human verification)
- Question for the reviewer: Should the sponsor's own listing card have a Save button at all, and does pressing it save anything?

**other**

- Category: other
- Severity: low
- Evidence: `src/server/saved-properties.test.ts`: `import { savedRowBelongsToUser } from './saved-properties.ts'`, while `package.json` has `"test": "node src/lib/embeddings/self-check.ts"`. The new ownership test is not run by `npm run test`, so the green `PR checks` run does not cover it. It fits none of the four categories because it is about what CI runs, not about data access itself. (tag: observed in diff)
- Question for the reviewer: Should `npm run test` run this ownership test before merge, or is a follow-up acceptable?

### Not found

- No category was empty, so no "none found in this diff" lines were returned.

Advisory only. A person approves. A person merges.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1 (sign-in, MoreLikeThis wrapper): accepted. Human reason: the search it calls already checks sign-in with `getSessionUser()`, so a signed-out visitor is refused today. Worth keeping in mind if that search changes.
- Finding 2 (money, asking price): accepted. Human reason: the price is display only, shown on the sponsor's own guarded `/dashboard/listings` page. No payment handling was added.
- Finding 3 (privacy, live database): accepted. Human reason: the live database has not been checked against the migration in this review, so privacy stays needs-info.
- Finding 4 (product intent, Save on the sponsor's listing card): accepted. Human reason: this is a known gap already listed in the pull request description. Save on that card fails; the shortlist itself still matches the brief.
- Finding 5 (other, ownership test not run by `npm run test`): accepted. Human reason: known gap; whether to add it to `npm run test` is an open decision for the mentor.
- If there were no findings: not applicable. There were five findings, and I still walked the checklist myself.

Do not copy EXAMPLE_ONLY lines from the prompt pack as findings about this pull request.

## Human outcomes

Marked by: Jackson Nieporte, 2026-12-08. Jackson Nieporte is also the author. docs/ci/human-judgment-checklist.md (lines 10–11) says the mentor marks this list, so these marks are the author's self-review for the course exercise. They do not replace the mentor's review and approval on GitHub. The AI assistant did not mark any outcome.

### Sign-in

- Outcome: pass
- What I opened: `src/routes/saved.tsx` (`beforeLoad` calls `getCurrentUser()` and redirects signed-out visitors to `/auth/login`); `src/server/saved-properties.ts` (each server function calls `getSessionUser()`, which uses `auth.getUser()`, and takes `user_id` from the session only; a `userId` or `user_id` sent by the browser is refused); docs/saved-properties/demo-rehearsal.md (a private window was sent to the Sponsor sign in page)
- Whose data a signed-in investor should see: only their own shortlist

### Money

- Outcome: pass
- What I opened: the diff for `src/` searched for price, payment, pay, refund, balance, amount and `$`; `src/components/listings/ListingCard.tsx`; `src/routes/dashboard/listings/index.tsx` (the only page that renders `ListingCard`)
- Money words found: one. `ListingCard` now shows "Asking price:" (`listing.price`, formatted as USD). It is display only and nothing can be edited there. It appears on `/dashboard/listings`, which the existing `/dashboard` guard protects and which lists the signed-in sponsor's own listings. No payment handling was added. The saved-properties server code, `/saved` and MoreLikeThis show no amounts.

### Privacy

- Outcome: needs-info. The code evidence looks owner-scoped, but no second human has checked privacy yet, and this pull request touches privacy.
- Human statement: another investor must not see this shortlist
- In my own words: the shortlist belongs only to the account that saved it. A second investor who signs in sees only their own saved rows, never these, and a signed-out visitor sees nothing.
- What I opened:
  - the saved_properties migration, `supabase/migrations/20260415000000_saved_properties.sql`: RLS is enabled; all 4 policies are `to authenticated` with `user_id = auth.uid()`; `anon` has all privileges revoked; there is no `USING (true)`
  - the /saved route, `src/routes/saved.tsx`: sign-in guard; the loader calls `listSavedProperties()` with no arguments, so the owner never comes from the URL
  - the save and remove controls: `src/components/listings/SavePropertyButton.tsx` shows a fixed error sentence, not the server text; `src/server/saved-properties.ts` filters by `.eq('user_id', user.id)` and remove only counts rows that were actually deleted
  - also: docs/saved-properties/demo-rehearsal.md step 7 (the second account did not see "Sunny Hilltop Cabin"), and a search of the `src/` diff for `SUPABASE_SERVICE` and `VITE_` (no matches)
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: none yet. A person other than Jackson Nieporte (the mentor) must check privacy before this can be pass.
- AI "looks fine" used as evidence: no
- Missing fact to close needs-info: a second human (the mentor) reads the migration and the `/saved` route and records the outcome here. Open question for the mentor: does the live database have the same policies? The migration header says it was applied by hand on 2026-11-30, but this record cannot check the live database.

### Product intent

- Outcome: pass
- This change is still the private Saved Properties shortlist, not a new product: yes. Compared against the feature brief: "The only actor is the signed-in investor: the person who is logged in and chooses to save a property." (docs/saved-properties/feature-brief.md). The diff adds Save and Remove, a guarded `/saved` page and More like this, which reuses `searchProperties` and `match_properties`. That matches the brief's list of needs. Overlay brief sentence: "a dashboard where sponsors manage their own property listings and investors see their portfolio." (docs/ci/ai-review-overlay-brief.md line 45). A private shortlist is an investor tool that fits that purpose. The overlay brief does not name shortlists, so the mentor may still confirm the fit when they review.

## Scope (human)

- Recreated the properties table: no (the migration creates only `public.saved_properties` and references the existing `public.properties`)
- Added a second CI workflow: no (the branch diff has no files under `.github/workflows/`)
- Created a new hosting project: no
- Replaced an existing route or wrote a second pr-ci workflow: no. `src/routes/search.tsx` was edited, not replaced: its result list moved into `src/components/search/SearchResults.tsx`, and `/search` stays at the same address. `/saved` is a new route. No second pr-ci workflow.

## Gate result

- Any section fail or needs-info: yes (privacy is needs-info; sign-in, money and product intent are pass)
- Ready for the later merge step: no (privacy is needs-info, no second human has checked privacy, and the mentor has not approved on GitHub)
- Merge clicked in this step: no
