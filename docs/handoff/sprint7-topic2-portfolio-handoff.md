# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

Status on 2026-12-10: **live**. Pull request 7 was merged into `main`, and the existing Vercel Hobby project deployed it to the stable Production URL. It was checked there with two accounts. This step adds no application code, no migration, and no new host project.

## What an investor can do on Monday

- A signed-in investor can search for properties, press **Save** on a result, and keep it on a private shortlist. On the live site, "Lakefront Cabin" was saved this way. Save on the sponsor's own property cards does not work yet; it shows "We could not update your shortlist. Nothing was changed. Please try again." and saves nothing.
- They can remove a property from that shortlist by pressing **Saved** again on the search result. There is no remove button on the Saved page itself yet, and the menu has no Search link, so getting back to search after saving means typing the `/search` address.
- They can open their shortlist at `/saved` from the **Saved** link in the existing navigation. Signed-out visitors are sent to the sign-in page.
- Under each saved property they can see **More like this**, a few similar listings that reuse the similarity search the app already had. On the live site it showed listings similar to Lakefront Cabin.
- The live address is the stable Production URL, https://prei-share-org-repo-jet.vercel.app/ (recorded in docs/saved-properties/production-verification.md), on the same Vercel Hobby project recorded in docs/vercel-hobby-setup.md.
- A Preview URL, localhost, or a 404 is not this proof. The deployment's own `git-main` and `qhnffewf1` links were rejected as proof, and the earlier localhost rehearsal counts as practice, not live proof.

## Privacy a sponsor can repeat

Each investor can see and change only their own saves, because the database returns only that person's rows. Hiding the Save button is not the protection.

In the rehearsal (docs/saved-properties/demo-rehearsal.md, on localhost), the first account saved "Sunny Hilltop Cabin" and saw it on the **Saved** page. When the second test account signed in and opened its **Saved** page, the cabin was not there. The same check on the live site gave the same result: the second account could not see the first account's saved "Lakefront Cabin".

## What changed since the topic 1 handoff

Earlier note: [sprint7-topic1-saved-properties-handoff.md](sprint7-topic1-saved-properties-handoff.md).

Topic 1's shortlist is done and live. The earlier note said it was not on Production yet. That warning is outdated, because this topic merged it and verified it on the same Production URL.

Feature branch that was merged: `feature/saved-properties`, through pull request 7 (https://github.com/oakshone/PREIShare-org-repo/pull/7, "Add Saved Properties shortlist"). Merge commit `a47a9ab`, merged 2026-12-11 00:45 UTC.

What topic 2 added:

- Pull request 7 with a green `PR checks` run on its last commit. The first green run tested commit `a6b5039` (run 48197523095, in docs/saved-properties/pr-ci-run-log.md).
- A human review record and a merge record. GitHub shows no approving review on pull request 7; Jackson Nieporte merged it after the mentor said to.
- Production sign-in was fixed: the Vercel project had no environment variables. The names were added for Production and the site was redeployed.
- A production deploy check: the Production deployment runs the merge commit `a47a9ab` from `main` and returns HTTP 200.
- An environment-variable name check and a production verification (result PASS).

## Delivery proof

- Demo script: [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- What the rehearsal showed: [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- Green merge (pr-ci green, then human review, then merge; existing .github/workflows/pr-ci.yml unchanged): [../saved-properties/merge-record.md](../saved-properties/merge-record.md)
- Production deploy check (merge commit matches the Production deployment; HTTP 200): [../saved-properties/production-deploy-check.md](../saved-properties/production-deploy-check.md)
- Environment-variable name check (names only; values stay in the host dashboard, not in git): [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- Production verification (result PASS: save, `/saved`, More like this, remove, the second-account check, and Runtime Logs showing `/saved` 200, from 6:30 to 6:40 pm MST on 2026-12-10): [../saved-properties/production-verification.md](../saved-properties/production-verification.md)

## What a hiring manager can check

I directed a coding agent to draft each note, then judged every draft against the feature that already existed and against what I actually saw, and I sent drafts back when they claimed things that had not happened. I did not treat a preview link or localhost as the live site: I rejected the deployment's branch and unique links and used only the stable Production URL, matched to the merge commit. I did not paste secrets: the environment-variable check lists names only, and each file was searched for pasted keys. When the live site's sign-in failed, I traced it to missing environment variables in the host dashboard and fixed it there, without creating a new project. I held the merge until the mentor said to go ahead, and I recorded that GitHub shows no approving review rather than hiding it.

## Honest next actions

- Ask the mentor to leave an approving review on pull request 7, so the second reviewer is on record in GitHub, not only on a call.
- Ask the sponsor or mentor whether to fix the known gaps on this same repo and Hobby project in a later small change: Save on the sponsor's listing cards, a remove button on `/saved`, a Search link in the menu, and Save buttons remembering what is already saved.
- Ask the mentor whether `npm run test` should run the ownership test.
- Interview explanation: why each investor is a tenant of one shared app, and why the database rule, not a hidden button, keeps the shortlist private.

## What we did not do

No new app. No recreated properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file. No application code, no migration, and no new host project in this step.

## Notes this handoff is based on

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/merge-record.md
- docs/saved-properties/env-var-verification.md
- docs/saved-properties/production-verification.md
