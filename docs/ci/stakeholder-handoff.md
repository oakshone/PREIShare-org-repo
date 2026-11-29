# PREIshare Sprint 6 — Stakeholder Handoff

**Audience:** PREIshare product owners, tech leads, and reviewers  
**Sprint goal:** Continuous integration on every pull request + AI-assisted review that does not replace human judgment  
**Date:** 2026-11-28  
**Author:** Jackson Nieporte

*Plain words: a **pull request (PR)** is a proposed change to the code, shown on GitHub for review
before it's accepted ("merged"). **CI** is the set of automatic checks GitHub runs on it. A short
word list is at the end.*

---

## 1. Client story recap (why we did this)

Before this work, every pull request required teammates to remember to install dependencies, typecheck, build, lint, and test on their own machines. That was slow, easy to skip, and let broken code reach the main branch.

**PREIshare specifics:**
- There were no automatic checks at all (no `.github/` folder).
- About 100 changes went in, but only 1 went through a reviewed pull request; the rest went straight to `main`.
- Problems were first noticed when the site was published on Vercel. In Sprint 3, a security issue in a library blocked a publish, and nothing had caught it earlier.

**What changed:** Every pull request now gets a consistent automated check run via GitHub Actions. Humans still decide whether the change is correct for the product and whether it is safe to merge.

**Source notes:** `docs/ci/pr-pain-and-goals.md`, `docs/ci/pipeline-design.md`

---

## 2. What is automated on every pull request

| Stage | What runs | Where defined |
| --- | --- | --- |
| Trigger | Pull requests to `main` (`on: pull_request: branches: [main]`). `main` isn't protected yet, see section 4 | `.github/workflows/pr-ci.yml` |
| Setup | Checkout, Node 22 setup, clean install with `npm ci` (npm download cache keyed on `package-lock.json`) | same |
| Quality gates | Lint → typecheck → test → build, in one job named **PR checks** (`npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`) | same + `docs/ci/ci-scripts-notes.md` |
| Failure behavior | Job fails red on the PR at the first failing step; merge should be blocked once branch protection is on | `docs/ci/branch-protection-checklist.md` |

*Order note: the pipeline design runs the quicker checks (lint, typecheck, test) before the slower
build, so failures show up sooner.*

**Plain-language summary for stakeholders:**  
If install, types, build, lint, or tests break, the PR shows a failed check. Teammates should fix the PR before merge—not skip the check.

What each check means in plain words:
- **Install:** download exactly the tool versions on the project's list, on a clean computer.
- **Lint:** a spell-checker for code, catching common mistakes.
- **Typecheck:** checks data has the right shape (for example, a price is a number).
- **Test:** today, one automatic test that the search feature's stored data is the right size.
- **Build:** builds the website the same way it's built for publishing.

**What CI does *not* do (by design):**  
- Does not deploy production  
- Does not approve product/UX decisions  
- Does not replace reading the diff  
- Does not store or print secret values in logs

**PREIshare specifics:** the workflow uses **no secrets or env vars at all** and only has read
access to the code. It never touches the Supabase database, applies migrations, runs the seed
script or calls OpenAI.

---

## 3. What humans still decide

| Decision | Owner | Why it stays human |
| --- | --- | --- |
| Merge approval | Reviewer / maintainer | CI proves the suite passed, not that the feature is right |
| Using AI review prompts | Reviewer | AI suggestions can miss context, security nuance, or product intent |
| Secret and env configuration | Maintainer | Credentials must not live in the workflow file or PR body |
| Enabling required status checks | Repo admin | Branch protection is a repo setting, not only a YAML file |
| Accepting known flaky failures | Tech lead | Flakes need a fix or quarantine plan, not blind re-runs forever |

**PREIshare specifics:** humans also own reading database changes (migrations, which are applied
by hand in the Supabase SQL Editor), the rules that keep each sponsor's data private (RLS), and
where the admin (service-role) key is used. Secret values live only in local `.env` files and
Vercel, never in GitHub.

**AI-assisted review boundary:**  
Use the prompt pack in `docs/ci/ai-pr-review-prompts.md` to speed reading (risk spots, missing tests, unclear naming). A human must still approve or request changes. AI output is advice, not a merge vote.

The prompts tell the AI never to approve, merge, or say CI passed. Neither CI nor the AI ever
approves or merges; only a named person does.

---

## 4. How to enable branch protection (operator checklist)

Point admins at `docs/ci/branch-protection-checklist.md` and require at least:

1. Protect the main/default branch.
2. Require the CI job/check name from `pr-ci.yml` to pass before merge. **Check name: `PR checks`**
   (GitHub lists it as a choice only after it has run once; it has).
3. Require at least one human review.
4. Do not allow bypassing checks for routine contributor work.

**PREIshare note on item 4:** with a one-person team and 1 required review, nobody could merge.
The mentor needs to name a reviewer, or allow admin bypass for now (listed as a decision in the
checklist).

**Status after verification:** [x] Not enabled yet  /  [ ] Enabled on main  
**Evidence:** see `docs/ci/e2e-verification-log.md` (confirmed off on 2026-11-28)

---

## 5. Known limits and risks (honest scope)

Call out only limits you actually saw or designed around:

| Limit | Impact | Recommended next action |
| --- | --- | --- |
| Secrets / private env | Designed around: PR CI uses no secrets, so nothing that needs Supabase or OpenAI (signed-in search, data checks, privacy-rule tests) runs in CI | Keep these as manual checks; never commit `.env`. Only add GitHub Secrets after a team decision |
| Supabase / external services | Skipped: no live database in PR CI | Decide in next sprint whether preview envs or service containers are worth it |
| Local vs CI script drift | **Seen:** the first GitHub run failed at Install. The laptop (npm 11) and CI (npm 10) read the tool list differently. Fixed by rewriting `package-lock.json`; re-run green | Keep npm scripts aligned with `docs/ci/ci-scripts-notes.md`; test the lockfile with the same npm as CI |
| Checks can't block a merge yet | Branch protection is off, so a red X is only a warning | Turn on branch protection (section 4) |
| Very few real tests | `npm run test` only covers the search data's size; no automatic tests for sign-in or data privacy | Pick a test tool (a new package, needs approval) |
| Security warnings in libraries | `npm audit` finds 25 issues (22 high); not part of the required checks | Decide when it becomes required: after fixes or after accepting the risks |
| Planned checks not added yet | Route tree saved, no secrets in website files, broken sample file still fails, signed-out smoke test. All designed and need no secrets | Add after the mentor's go-ahead on workflow changes |
| Org repo copy | Checks didn't start on the course organisation's PR #26 (`EdTechForLearning`); they run on the fork | Ask an org admin to enable or approve Actions there |

*Flaky tests: none seen so far (one run failed for a real reason, then passed).*

---

## 6. Verification snapshot

Summarize the end-to-end dry run from `docs/ci/e2e-verification-log.md`:

- **PR opened / workflow triggered:** yes, a draft PR in the fork (`ci/pr-checks` → `main`). Green run: https://github.com/oakshone/PREIShare-org-repo/actions/runs/46182425898/job/141094752381?pr=2 (fork PR #2)
- **Expected steps ran in order:** yes: install → lint → typecheck → test → build, all green on the re-run
- **Intentional failure experiment (optional):** no planned experiment on GitHub, but a real failure did the same job: the first run went **red at Install**, the fix was pushed, and it went green. Lint was also shown to fail locally on a planted bad file.
- **AI review prompt trial:** yes. Prompt 2 (risk flags) on a fake risky change flagged both planted problems as high, didn't approve, and the human decided "request changes"
- **Blockers found:**
  - lockfile mismatch (fixed)
  - branch protection off
  - checks didn't start on the org repo's PR #26

---

## 7. Artifact index (where everything lives)

| Artifact | Purpose |
| --- | --- |
| `docs/ci/pr-pain-and-goals.md` | Original PR pain and success goals |
| `docs/ci/pipeline-design.md` | Planned stages before YAML |
| `.github/workflows/pr-ci.yml` | Live PR CI workflow |
| `docs/ci/ci-scripts-notes.md` | Scripts CI relies on |
| `docs/ci/branch-protection-checklist.md` | Admin steps to require checks |
| `docs/ci/ai-pr-review-prompts.md` | Human-in-the-loop review prompts |
| `docs/ci/e2e-verification-log.md` | Proof the loop was exercised |
| `docs/ci/stakeholder-handoff.md` | This handoff |

---

## 8. What should roll into the next Sprint 6 topic

Prioritize follow-ups that improve trust without expanding scope blindly:

1. Turn on branch protection with the real check name and confirm contributors cannot merge on red.
2. Stabilize any flaky or environment-specific tests discovered in the verification log.
   - PREIshare: the npm 10 vs npm 11 lockfile issue. Set a Node/npm version everyone uses.
3. Decide policy for secrets and optional Supabase-backed checks on PRs.
4. Refine AI review prompts after one or two real PR trials (keep humans accountable).
5. Project-specific items from the e2e log:
   - Add the 4 planned no-secret checks.
   - Add duplicate-run cancelling (concurrency) and update the out-of-date comments in `pr-ci.yml`.
   - Decide when the `npm audit` check becomes required.
   - Get Actions running on the org repo.
   - Name a required reviewer.

---

## 9. One-paragraph executive summary

PREIshare pull requests now run an automated install → lint → typecheck → test → build workflow so broken changes fail in public instead of on a teammate’s laptop; its first real run already caught a tool-version mismatch that a laptop check missed. AI-assisted prompts can speed review, but merge decisions, secret handling, and product judgment stay with humans. Admins should enable branch protection using the checklist, and the next sprint topic should tackle remaining environment, flake, and policy gaps listed above.

---

## Words used here
- **Pull request (PR):** a proposed change, shown on GitHub for review.
- **Merge:** accepting a pull request into the main version of the code.
- **CI:** the automatic checks that run on every pull request.
- **Branch protection:** a GitHub setting that blocks merging until the rules are met.
- **Lockfile (`package-lock.json`):** the exact list of tool versions the project uses.
- **Secret / env var:** a password-like value that unlocks a service; never in the code or in CI.

---

## Topic 2: AI review overlay on the finished CI gate

The topic 1 record above stays in force. Continuous integration is already done. The GitHub Actions workflow at `.github/workflows/pr-ci.yml` already installs, typechecks, builds, lints, and tests on pull requests. This section does not rebuild that workflow, the prompt pack, or the live site. It tells stakeholders how human review sits on top of that finished gate.

*Update to topic 1: sections 4 and 5 above say branch protection was not enabled yet. That was true on 2026-11-28. On 2026-11-29 it was switched on for `main`; see "Branch protection" below.*

### What the AI review can and cannot do

The AI review can:

- Suggest findings on a pull request, in the required output shape from the system instruction.
- Help a human reviewer look faster. It is an advisor only.

The AI review cannot:

- Approve a pull request.
- Merge a pull request.
- Replace a human decision about sign-in, money, privacy, or product intent.
- Count as a required GitHub status check or a required reviewer.

A green CI check is evidence the commands passed. It is not permission to merge.

### Where to read the overlay

Do not look for a second handoff file. Start with the overview, then open the piece you need.

| Piece | Path | What a stakeholder uses it for |
| --- | --- | --- |
| Overlay overview | `docs/ci/ai-review-overlay-brief.md` | Why this review layer exists |
| Who may approve and who may merge | `docs/ci/pr-approval-roles.md` | Humans only; the AI is an advisor |
| System instruction and output shape | `docs/ci/ai-pr-review-prompts.md` | How the AI must answer |
| Human-judgment checklist | `docs/ci/human-judgment-checklist.md` | Sign-in, money, privacy, and product intent |
| Review runbook | `docs/ci/ai-review-orchestration.md` | The same sequence every time |
| Sample critique and prompt revision | `docs/ci/sample-pr-review/critique-and-prompt-revision.md` | What the practice review taught us |
| Branch-protection record | `docs/ci/branch-protection-checklist.md` | What GitHub actually saved |
| Practice sample | `docs/ci/samples/README.md` (only on the unmerged branch `docs/sample-planted-privacy`, pull request #4) | The planted privacy sample; not app code |

### Branch protection: enforced now versus only documented

Copied from the Enforcement record in `docs/ci/branch-protection-checklist.md` (2026-11-29, user `oakshone`, public repository `oakshone/PREIShare-org-repo`, classic branch protection on `main`, no paid GitHub upgrade purchased). This handoff does not change GitHub settings.

#### Enforced on this repository now

- Require a pull request before merging into `main`. Result: saved.
- Human approvals before merge: 1, from the Human reviewer (the PREIshare mentor). The author does not approve their own pull request. Result: saved.
- Required status check `PR checks` from the existing workflow `.github/workflows/pr-ci.yml`. Result: saved.

#### Documented but not enforced on this plan

These were not attempted in the branch-protection step. The plan did not block them; they are written down but GitHub does not enforce them.

- Who may merge. GitHub does not limit the merge button to the Maintainer; people follow `docs/ci/pr-approval-roles.md`.
- Do not allow bypassing the rules (include admins). As the repository admin, Jackson Nieporte may still be able to bypass the rule.
- Dismiss stale approvals, require branches to be up to date, block force pushes, block deletion, and auto-merge off.
- Approver access: the PREIshare mentor is not yet a collaborator on the fork, so new pull requests into `main` cannot get the required approval yet. That is the gate working, not a broken rule.

The AI assistant is not a required approver and is not a required status check.

### Sample privacy pull request

The practice pull request with one planted privacy mistake (pull request #4, `docs/sample-planted-privacy`) was not merged. It is still open as a draft. The practice files stay under `docs/ci/samples/` on that branch for learning. They are not on `main` and are not live member-facing code. Sprint 7 must not merge that sample.

### Decision log: why humans remain the approvers

Approval and merge stay with the humans named in the roles file. A passing CI run cannot judge these four risks. The AI may comment. A person must decide.

| Risk | Why a human must decide | Artifact that supports the person |
| --- | --- | --- |
| Sign-in | A change can pass every check and still let the wrong person reach `/dashboard`, or show one sponsor another sponsor's listings after login. | Roles file and human-judgment checklist |
| Money | PREIshare takes no payments, so any change to listing prices or sponsor financial figures, or any new payment handling, is something only a person may accept, never an AI comment. | Human-judgment checklist |
| Privacy | The practice review planted a member email and phone in a public preview on purpose; the AI flagged it but rated it medium, then low, and the human judged those notes with the checklist, where it is a privacy fail (see `docs/ci/sample-pr-review/critique-and-prompt-revision.md`). | Checklist and critique file |
| Product intent | A change can be technically fine and still drift from what PREIshare is for: a dashboard where sponsors manage their own property listings and investors see their portfolio. | Overlay brief and checklist |

### Sprint 7 next actions

These items are already done and working. Do not list them as missing, unbuilt, or work to create.

- The pull-request CI workflow is done and running. Do not rebuild `.github/workflows/pr-ci.yml`.
- The AI review prompt pack, which is the system instruction, is done. Do not treat `docs/ci/ai-pr-review-prompts.md` as unwritten.
- The existing Production site is already live on the current Vercel Hobby project. Do not create a new hosting project. Later confirmation uses that same public URL.
- Keep merge decisions with the humans named in the roles file. The AI remains an advisor.
- On future pull requests, follow the runbook and the human checklist.
- The rules that are only documented today were not attempted, not blocked by the plan. If the team decides to turn them on, apply them from the branch-protection checklist. Until then, leave that honest gap recorded. The gap does not mean CI was never built.
- Add the PREIshare mentor as a collaborator on the fork (or name another reviewer) so pull requests can get the required approval.

### What stakeholders should remember

The automatic checks stay required evidence. The person who approves is still a person. The sample privacy change was not merged.
