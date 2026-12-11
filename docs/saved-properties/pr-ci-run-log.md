# Saved Properties pr-ci run log

## What this log proves
This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request
- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: https://github.com/oakshone/PREIShare-org-repo/pull/7
- Pull request title: Add Saved Properties shortlist
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here). The body was empty when the pull request was opened and was pasted in afterwards; editing the description does not start a new pr-ci run.

## Commit the green run tested
- Commit SHA tested by the green `PR checks` run: a6b50393f24ed25b2039eb40a0078e962d15b632
- Short SHA (first 7 characters): a6b5039
- Commit message: Add saved properties PR description
- This SHA is the snapshot PR CI actually ran, not only the branch name. It is also the head of the pull request when this log was written.

## Workflow
- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: PR checks (job id `pr-checks`; the file has no job called "quality")
- Trigger that started the recorded run: opened. GitHub lists the event as `pull_request`; it is the only run on this branch and started 5 seconds after the pull request was created (2026-12-09 00:36:19 UTC), so it is the run for opening the pull request, not a later push (synchronize).
- Run URL (the Checks / Actions link for this run): https://github.com/oakshone/PREIShare-org-repo/actions/runs/48197523095
- Date and time you observed the result (include timezone): the run completed 2026-12-09 00:36:46 UTC; the result was read from GitHub at 2026-12-09 00:38 UTC.

## Step results on that run
Record what the `PR checks` job showed. Use passed or failed. Overall must be passed before this log is done.
Step names are spelled as `.github/workflows/pr-ci.yml` spells them; the job ran them in the order Install dependencies, Lint, Typecheck, Test, Build.

| Step | Result | Notes |
| --- | --- | --- |
| install | passed | Step "Install dependencies" (`npm ci`) |
| typecheck | passed | Step "Typecheck" (`npm run typecheck`) |
| build | passed | Step "Build" (`npm run build`) |
| lint | passed | Step "Lint" (`npm run lint`) |
| test | passed | Step "Test" (`npm run test`). This runs only the embedding self-check; it does not run `src/server/saved-properties.test.ts`, so a pass here says nothing about the ownership cases. |

- Overall pr-ci result: passed
- First run passed with no earlier failure: yes

## If an earlier run failed
No earlier failure.

- Failed step name: none
- Error in one sentence (no secrets): none
- Existing file the log named and that was changed: none
- What changed, in one sentence: none
- Later run that passed (run URL): none
- SHA of that later green run, if different: same

## Log commit after the green feature run
Pushing this file starts another pr-ci run. Do not pretend this log commit is the feature SHA above.

- Log commit SHA: f50f39774f926d60ef8cf59f390030727c7306b1 (`f50f397`, "Add saved properties pr-ci run log")
- Newest `PR checks` run after the log push: https://github.com/oakshone/PREIShare-org-repo/actions/runs/48198689568 (event `pull_request`, a push to the open pull request; started 2026-12-09 00:44:19 UTC)
- Newest `PR checks` result: passed

## Plain-language note
The automatic checks ran once, when the pull request was opened, on commit a6b5039, and every step passed on the first try. That means the code installs, follows the lint rules, type-checks, passes the existing self-check, and builds. It does not mean a person has reviewed it, that the ownership test ran, or that anything is on the Production URL.

## What this step did not do
- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.
