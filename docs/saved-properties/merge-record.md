# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

**Short version for sponsors:** the Saved Properties shortlist is waiting in pull request 7. The automatic checks passed. It has **not** been merged into `main`, so it is not part of the shared app yet. One review item is still open: a second person has to confirm the privacy of each investor's shortlist.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

I did not ask an AI assistant to approve or merge.

## Branch protection on main

- Date I checked the checklist and GitHub: 2026-12-08
- GitHub user: `oakshone` (Jackson Nieporte)
- Could I change Settings on this repo: yes (repository admin on the fork, per the enforcement record)
- What the enforcement record says is actually saved for main: three rules saved on 2026-11-29: require a pull request before merging, 1 required approval, and the required status check `PR checks`. The record also lists what was not set: GitHub does not limit who may merge, admin bypass was not blocked, and settings 3, 5, 6, 7 and 9 were not attempted.
  - Where the record lives: the "Enforcement record" section was committed as `3d91e02` ("Add branch protection enforcement record") on the branch `docs/branch-protection-record`. It is not on `main` or `feature/saved-properties` yet. The copy of docs/ci/branch-protection-checklist.md on this branch still shows the older line "Not protected: no rule on `main` (confirmed in Settings → Branches, 2026-11-28)".
  - What GitHub showed on 2026-12-08: `main` is protected, and the required check is `PR checks`. The status-check rule applies to non-admins, which matches the record's note that an admin may still be able to bypass.
- Required status check name the checklist tried to require, from the existing workflow .github/workflows/pr-ci.yml, not a new workflow: `PR checks` (workflow `PR CI`, job id `pr-checks`)
- If I could not change settings, the maintainer must confirm: not needed

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: 7, https://github.com/oakshone/PREIShare-org-repo/pull/7 ("Add Saved Properties shortlist")
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green. Merge was not clicked; this is the latest commit when this record was written, `98fdc6a` ("Add saved properties human review record").
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: https://github.com/oakshone/PREIShare-org-repo/actions/runs/48219172001 (passed, on `98fdc6a`). The run log records the earlier green runs 48197523095 (feature SHA `a6b5039`) and 48198689568 (log commit `f50f397`). The later runs 48198929449 (`6c378cc`), 48218785697 (`dc83c1d`) and 48219172001 (`98fdc6a`) are not in the run log, and all three passed.
- Commit id that the green check covered: 98fdc6a550f52dfed25a8623eba26a4e339bacc9
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: yes, every field is filled in. It is complete, not all pass: privacy is needs-info.
- Human reviewer name, a person and not an AI tool: Jackson Nieporte. This is the author's self-review for the course exercise. docs/ci/pr-approval-roles.md still requires the PREIshare mentor to approve on GitHub, and GitHub shows no reviews on pull request 7.
- Review date: 2026-12-08
- Open blockers at merge time:
  - Privacy is needs-info: no second person has checked that another investor cannot see this shortlist, or that the live database has the same rules as the migration.
  - The PREIshare mentor has not approved on GitHub. The enforcement record notes the mentor is not a collaborator on the fork yet.

## Merge decision

- Both gates passed: no
- I clicked Merge: no
- If I did not merge, the gate that failed and why I stopped: Gate 2. Gate 1 is green, but the human review has privacy at needs-info and there is no mentor approval. A green check is not permission to merge.
- Merge method GitHub showed: not merged
- Merge commit id GitHub showed after merge: not merged yet
- If squash or rebase created a different id than the commit pr-ci checked, both ids: not applicable, not merged yet
- Date and time merged: not merged
- How this receipt reached the repo: on `feature/saved-properties`, as part of the open pull request 7. Not pushed to `main`. (Pushing it starts another `PR checks` run; that run is not recorded here.)

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
