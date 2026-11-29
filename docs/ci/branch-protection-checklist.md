# Branch protection checklist — PREIshare `main`

*Written 2026-11-28 (no course template; built from `docs/ci/pipeline-design.md`,
`.github/workflows/pr-ci.yml` and `docs/ci/ai-pr-review-prompts.md`).*

## Purpose
Branch protection is the GitHub setting that turns CI from a signal into a gate: with it on, a PR
with a red X can't be merged. Without it, CI only reports, and stopping a bad merge depends on
the reviewer remembering to look.

**Plain words:** CI is the spell-checker. Branch protection is the rule that says "you can't hand
the essay in while the spell-checker shows errors." A human (the teacher) still reads it.

## Where the setting lives
GitHub → repo `PREIShare-org-repo` → **Settings → Branches** (or **Rules → Rulesets**) → rule for
`main`. Only a repo admin can change it.

## Check name to require
| Workflow (`name:`) | Job id | Check name GitHub shows | Required? |
|---|---|---|---|
| `PR CI` | `pr-checks` | **`PR checks`** | Yes |
| (planned) optional audit job | — | e.g. `Dependency audit (optional)` | **No**, it fails today (25 findings, 22 high) |

GitHub only offers a check in the "required" picker **after it has run at least once** on a PR.
So open one draft PR first, then pick `PR checks`.

## Settings to turn on for `main`
| # | Setting | Value for PREIshare | Why |
|---|---|---|---|
| 1 | Require a pull request before merging | On | No more pushing straight to `main` (most past work did) |
| 2 | Required approvals | 1 | A named human approves; CI and AI never do |
| 3 | Dismiss stale approvals when new commits are pushed | On | An approval covers the code it saw, not later changes |
| 4 | Require status checks to pass | On, check **`PR checks`** | The red X blocks the merge button |
| 5 | Require branches to be up to date before merging | On (decision) | CI ran against the latest `main`, not an old copy |
| 6 | Block force pushes | On | History can't be rewritten |
| 7 | Block deletion of `main` | On | |
| 8 | Do not allow bypassing the rules (include admins) | Decision | Strict is safer; but a solo admin may lock themselves out |
| 9 | Auto-merge | **Off** | CI ≠ merge decision; a human clicks merge |

## Things that stay human (not settings)
- Reading migrations, RLS policies and `SECURITY INVOKER` functions.
- Where secrets are used (service-role key server-only, nothing in `VITE_` vars).
- Whether the change matches what the client asked for.
- The approve and merge click.

## Readiness gaps (before switching it on)
- [x] **First real Actions run.** Done 2026-11-28 on fork PR #2: the first run failed at Install
      (lockfile, fixed), and the re-run was green:
      https://github.com/oakshone/PREIShare-org-repo/actions/runs/46182425898/job/141094752381?pr=2.
      `PR checks` can now be picked as a required check (in the fork; it hasn't run on the org repo).
- [ ] **Concurrency not set.** A new push doesn't cancel the older run, so two runs can show at
      once. Add a `concurrency:` block with `cancel-in-progress: true` (workflow edit, needs a yes).
- [ ] **Stale comments in `pr-ci.yml`** (header still says "Scaffold only…").
- [ ] **Push to `main` isn't checked.** The workflow only runs on `pull_request`. Setting #1 fixes
      this by making PRs the only way in.
- [ ] **Solo-team risk.** With 1 required approval and no second reviewer, nobody can merge.
      Decide who the reviewer is (mentor? teammate?) or allow admin bypass for now.
- [ ] **Private-repo plan limits.** Branch protection on a private repo may need a paid GitHub
      plan. Check the repo's visibility and plan in Settings.
- [x] **Current status checked.** Not protected: no rule on `main` (confirmed in Settings →
      Branches, 2026-11-28).
- [ ] Mentor go-ahead (`docs/onboarding/first-contribution-plan.md`).

## How to verify it works (after switching it on)
1. Open a draft PR with a small planted lint error.
2. Expect: `PR checks` fails, and the merge button says the required check hasn't passed.
3. Fix and push. Expect: `PR checks` passes, and the merge still waits for 1 approval.
4. Close the test PR without merging.

## Enforcement record

This section was added after the existing checklist. The sections above stay in this file. They describe the rules we intended. This section records what GitHub actually saved. Branch protection is a GitHub website setting, not code. Writing this file does not turn a rule on. A rule that did not save is not enforced. Do not describe it as on.

- Date: 2026-11-29
- GitHub user who tried: `oakshone` (Jackson Nieporte)
- Repository visibility seen on the repo page: public
- Could open Settings and change rules: yes, I am an admin
- Screen used: classic branch protection (Settings, then Branches, then Add branch protection rule)
- Branch name pattern: `main`
- Paid upgrade: No paid GitHub upgrade was purchased.

### Intended rules versus what saved

Roles and the approval count are copied from docs/ci/pr-approval-roles.md and the settings table above.

- Require a pull request before merging. Wanted: yes. Result: saved. What I saw after refresh: the `main` rule was still listed on the Branches page.
- Human approvals before merge. Count and approver roles from docs/ci/pr-approval-roles.md: 1 approval, from the Human reviewer (the PREIshare mentor). The author, Jackson Nieporte, does not approve their own pull request. Count is at least 1. The AI assistant is not an approver. Result: saved. What I saw after refresh: the `main` rule was still listed, with required approvals set to 1.
- Required status check from the existing workflow .github/workflows/pr-ci.yml. Exact check name selected, or exact name searched if it was not listed: `PR checks` (selected). No new workflow was added. Result: saved. What I saw after refresh: the `main` rule was still listed, with require status checks to pass before merging turned on.
- Who may merge, from docs/ci/pr-approval-roles.md: the Maintainer. On this fork that is Jackson Nieporte, after the PREIshare mentor has approved. Did GitHub limit merge to those people? no. If no, this limit is not enforced by GitHub.

### Gaps

All three rules I attempted saved. These are not enforced by GitHub:

- Who may merge: not attempted. GitHub does not limit the merge button to the Maintainer. People follow docs/ci/pr-approval-roles.md instead.
- Do not allow bypassing the rules (include admins), setting 8 above: not attempted. As the repository admin, Jackson Nieporte may still be able to bypass the rule. Not bypassing depends on Jackson Nieporte following the roles file.
- Dismiss stale approvals, require branches to be up to date, block force pushes, block deletion, and auto-merge off (settings 3, 5, 6, 7 and 9 above): not attempted in this step, so this record does not say they are on.
- Approver access: the PREIshare mentor is not recorded as a collaborator on this fork yet. Until they are, no one can give the required approval, so new pull requests into `main` cannot merge. That is the gate working, not a broken rule.

### What humans still do

People still follow docs/ci/human-judgment-checklist.md and docs/ci/ai-review-orchestration.md before merge, including when GitHub did not save the rule. The sample review in docs/ci/sample-pr-review/critique-and-prompt-revision.md is advice only and is not a required status check. The AI assistant does not approve or merge. The existing pr-ci workflow remains the only automated check this record tried to require.
