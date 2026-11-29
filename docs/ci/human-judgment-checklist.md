# PREIshare human-judgment checklist

This checklist is the human gate for a PREIshare pull request. A pull request is a proposal to change the shared project. A person marks this list. The AI assistant may suggest notes. It may not mark these outcomes, approve the pull request, or merge it.

Merge means accepting the proposal so its changes become part of the main shared copy (`main`).

This file does not replace `.github/workflows/pr-ci.yml`. That workflow already installs dependencies, typechecks, builds, lints, and tests, in the job **PR checks**. Those commands are not items on this checklist. A green `PR checks` run is required evidence that those commands passed. It is not permission to merge.

Role names below match `docs/ci/pr-approval-roles.md`:
- **Author:** Jackson Nieporte. Opens and updates the pull request. Doesn't mark this list for their own pull request.
- **Human reviewer:** the PREIshare mentor. **Marks this list**, then approves or requests changes.
- **Maintainer:** the EdTechForLearning org admin on the org repo, or Jackson Nieporte on the fork. Merges only after this list is all pass and `PR checks` is green.
- **AI assistant:** advisor only. Comments; never marks, approves, or merges.

AI notes, if the reviewer reads them, must follow the output shape in `docs/ci/ai-pr-review-prompts.md` (five categories, four fields per finding, `none found in this diff` for empty categories, the closing line). This checklist is how a human accepts or rejects those notes. It is not a second copy of that prompt pack. An AI finding in the `other` category is read like any other hint: if it's real, the reviewer records it under the closest section below, or marks that section needs-info.

## How a human uses this file

1. Wait until the existing `PR checks` run has a result on the latest push. If it is red, stop. Do not use this checklist to override a failed automatic check.
2. Read AI assistant notes only as suggestions. A note that breaks the prompt pack's shape (for example it says "LGTM" or "safe to merge", or skips categories) is set aside.
3. For each of the four sections, look at the evidence, then mark exactly one outcome: pass, fail, or needs-info.
4. If any section is fail or needs-info, a human must not merge, even when `PR checks` is green.
5. Only a human named in the roles document may approve: the PREIshare mentor. Only the maintainer may merge. This checklist does not click Approve or Merge.

## Sign-in

### Risk in PREIshare terms

Sign-in is how a sponsor proves who they are so the dashboard shows that sponsor's own listings. The risk is that a change lets the wrong person in, keeps someone signed in who should be signed out, or shows one sponsor another sponsor's dashboard after login.

PREIshare specifics to look for: session checks use `auth.getUser()`, not `auth.getSession()`; the `/dashboard` guard lives in `src/routes/dashboard/route.tsx`; `/api/...` routes and `/search` aren't covered by that guard and must check sign-in themselves.

### Evidence a human needs

- The diff (the lines added or removed) for login, logout, session, the guard, or who is signed in.
- A short note of whose data a signed-in sponsor should see: their own listings only (`docs/ci/ai-review-overlay-brief.md`, "Risks a green check cannot decide").
- If no sign-in file changed, the human still looks once for new screens or `/api` routes that read sponsor data and writes what they opened.

The AI's confidence is not evidence.

### What the AI is not allowed to decide

The AI must not decide that sign-in is safe, must not mark pass, fail, or needs-info, and must not approve or merge.

### Outcomes

- **pass**: A human saw the diff and the sponsor-data rule, and this change does not let the wrong person in or show another sponsor's dashboard.
- **fail**: A human saw a sign-in or session problem, or another sponsor's data shown after login. Fail blocks merge even if `PR checks` is green.
- **needs-info**: A human cannot tell who the change signs in or whose data it shows. This is not a pass. Do not merge until the missing fact is written down and the section is marked again.

**Record:** Outcome: ☐ pass ☐ fail ☐ needs-info · Evidence opened: ________ · Marked by: ________

## Money

### Risk in PREIshare terms

Money means any amount a sponsor or investor pays, owes, or sees. PREIshare takes **no payments**, so in practice that's listing prices and sponsor financial figures. The risk is a wrong amount, the wrong person changing an amount, or a change that quietly starts handling money, which the project rules forbid.

### Evidence a human needs

- The diff, searched for amounts, prices, balances, payments, or refunds.
- The screen or file where a sponsor or investor would see that amount (for example the listing pages under `/dashboard/listings`).
- If the change has no money words, the human writes which files they opened and that they found none.

### What the AI is not allowed to decide

The AI must not decide that an amount is correct, must not mark the money outcome, and must not approve or merge.

### Outcomes

- **pass**: A human checked the diff and either found no money change, or found a money change and confirmed the amount and who can see or edit it.
- **fail**: A human found a wrong amount, a hidden money change, any new payment handling, or the wrong person able to change an amount. Fail blocks merge even if `PR checks` is green.
- **needs-info**: A human sees money words but cannot tell who is charged or who can see the amount. Do not merge until that fact is known.

**Record:** Outcome: ☐ pass ☐ fail ☐ needs-info · Evidence opened: ________ · Marked by: ________

## Privacy

### Risk in PREIshare terms

Privacy means keeping a member's private details from people who should not see them. In PREIshare that includes a sponsor's or member's email, a sponsor's listings and financial fields, and anything another sponsor or a signed-out visitor shouldn't see. The risk is a leak: private details on a public page, in an error message, in a log, in a shared screen, or in a file the wrong person can open.

PREIshare specifics to look for: rows are owner-scoped (`owner_id = auth.uid()`); `USING (true)` is only allowed on sample data; every new table has `ENABLE ROW LEVEL SECURITY`; the service-role key, the OpenAI key and the database URL never appear in browser code, loaders, shared components, a `VITE_` name, logs, or the pull request text.

### Evidence a human needs

- The diff, read for email, phone, address, or other private sponsor or member fields, and for new database rules (migrations).
- Where that text would appear: a public page, an error, a log, a download, or a screen only one sponsor should see.
- A human statement of who is allowed to see that field.

An AI sentence that says "looks fine" is not evidence. A suggested finding is only a hint to check.

### What the AI is not allowed to decide

The AI must not decide that a privacy leak is acceptable, must not mark the privacy outcome, and must not approve or merge.

### Outcomes

- **pass**: A human read the diff and confirmed private sponsor and member fields are not shown to the wrong audience.
- **fail**: A human found a private field, such as a member email or another sponsor's listing, exposed to the wrong audience, or a secret key where the browser can read it. Fail blocks merge even if every automatic command passed.
- **needs-info**: A human cannot tell who can see a private field. Do not merge until the audience is known.

**Record:** Outcome: ☐ pass ☐ fail ☐ needs-info · Evidence opened: ________ · Marked by: ________

## Product intent

### Risk in PREIshare terms

Product intent is what PREIshare is for and who it serves, as stated in `docs/ci/ai-review-overlay-brief.md`. The risk is drift: the change still builds and tests, but it serves a different goal, a different audience, or a job the brief does not ask for.

### Evidence a human needs

- One sentence copied from the overlay brief that states what PREIshare is for. Do not invent a new purpose. From the brief: *"…what PREIshare is for, which is a dashboard where sponsors manage their own property listings and investors see their portfolio."*
- The pull request description, compared with that sentence.
- The diff, checked for a new audience or a new job the product was not meant to do.

### What the AI is not allowed to decide

The AI must not decide that a change matches product intent, must not rewrite the product purpose, and must not approve or merge.

### Outcomes

- **pass**: A human compared the change to the brief and it still serves that purpose.
- **fail**: A human found drift from the brief. Fail blocks merge even if `PR checks` is green.
- **needs-info**: The brief does not clearly cover this change, or the description does not say what sponsor or investor problem it solves. Ask a human stakeholder (the PREIshare mentor). Do not let the AI invent the purpose.

**Record:** Outcome: ☐ pass ☐ fail ☐ needs-info · Evidence opened: ________ · Marked by: ________

## Merge rule

- Any **fail** blocks merge, even when the `PR checks` run is green.
- Any **needs-info** blocks merge until a human records the missing evidence and marks that section again.
- All four sections must be **pass**, and `PR checks` must be green, before the PREIshare mentor may approve.
- The maintainer merges only after that approval. On the fork, Jackson Nieporte is both author and maintainer, so the approval must come from the mentor.
- This checklist never authorizes the AI to approve or merge.

*Branch protection on `main` is off today (`docs/ci/branch-protection-checklist.md`), so GitHub doesn't enforce this rule yet. It depends on people following it.*

## What this checklist does not do

Do not add checklist tasks that repeat the commands already in `.github/workflows/pr-ci.yml`:

- install dependencies
- typecheck
- build
- lint
- test

If those fail, the automatic check is red and this checklist does not waive them. If those pass, this checklist still runs.

## Practice box (not the sample pull request)

An imaginary one-sentence change. No pull request is opened for it. It is not the sample review.

- Imaginary change: a public PREIshare page prints member@example.com. The `PR checks` run is green.
- Section marked: Privacy
- Outcome: fail
- Why a green check does not allow merge: the automatic commands can pass while a private email is still visible to the wrong people. A privacy fail blocks merge.
