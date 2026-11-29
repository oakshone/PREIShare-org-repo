# PREIshare review overlay brief

## Words we will use

- **Pull request:** A pull request is a proposal to change the shared PREIshare project, and it doesn't change the project until a person accepts it.
- **CI check:** A CI check is the automatic run of install, typecheck, build, lint, and test that GitHub does on every pull request, and a green check only means those commands passed.
- **Merge:** A merge is when a person accepts the proposal so it becomes part of the main shared copy of PREIshare.
- **Review comment:** A review comment is a note on the proposal, and it is not an approval and not a merge.

## What topic 1 already finished

These are done and working.

- Existing workflow (do not create another): `.github/workflows/pr-ci.yml`. It ran green on a real pull request on 2026-11-28, after its first run caught a lockfile problem that was fixed.
- What that check already runs: install, typecheck, build, lint, and test, in one job named **PR checks** (in the order install → lint → typecheck → test → build).
- Branch-protection notes already written: `docs/ci/branch-protection-checklist.md`
- Prompt pack already drafted (refine this file later; do not invent a new name): `docs/ci/ai-pr-review-prompts.md`
- Verification log already written: `docs/ci/e2e-verification-log.md`
- Stakeholder handoff already written: `docs/ci/stakeholder-handoff.md`
- Hosting: keep the existing Production URL. Do not create a new hosting project.

## What this topic adds

Later steps will write these. This brief only names them.

1. Who may approve a pull request, and who may merge it
2. A constrained system instruction with a required output shape, edited later inside `docs/ci/ai-pr-review-prompts.md`
3. A human-judgment checklist
4. A practice review on a sample pull request
5. An honest record of which branch-protection rules the GitHub plan actually saved

## What this topic will not rebuild

- No second workflow file
- No second CI design and no second dashboard inventory
- No second prompt-pack filename
- No new hosting project
- No claim that a green CI check is permission to merge

## Risks a green check cannot decide

- **Sign-in:** Only sponsors with a real Supabase account should be signed in and reach `/dashboard`, and a passing test can't decide that alone because CI runs with no Supabase connection and never signs anyone in.
- **Money:** PREIshare doesn't take payments, but listings carry prices and sponsor financial details, and a passing test can't tell whether a change shows the wrong price or quietly starts handling money, which the project rules forbid.
- **Privacy:** A change could let a sponsor's listings or a member's email reach other sponsors or signed-out visitors (for example, a `USING (true)` rule or the admin key in website code), and a passing test can't catch that because the database privacy rules are never tested in CI.
- **Product intent:** Only a person who knows the client can say whether a change still matches what PREIshare is for, which is a dashboard where sponsors manage their own property listings and investors see their portfolio.

## Who is allowed to decide

- The AI may suggest findings in a review comment.
- The AI may not approve a pull request.
- The AI may not merge a pull request.
- A person approves. A person merges.

## How we will direct the agent

We plan first, then have the agent draft, then critique the draft against the files above before keeping anything. During this step the agent reads `.github/workflows/pr-ci.yml`, `docs/ci/branch-protection-checklist.md`, `docs/ci/ai-pr-review-prompts.md`, `docs/ci/e2e-verification-log.md` and `docs/ci/stakeholder-handoff.md` without editing them. The only file kept from this step is `docs/ci/ai-review-overlay-brief.md`.
