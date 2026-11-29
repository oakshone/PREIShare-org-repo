# Sample pull request AI findings

This file records one chat-assistant review of the PREIshare sample pull request. It is advisor notes only. It is not a GitHub approval. It does not merge the pull request.

## Run record

- Date: 2026-11-28
- Human who ran the chat: Jackson Nieporte (`oakshone`)
- Tool used: chat assistant, in a new chat. A coding agent did not edit the repository for this review.
- Sequence followed: docs/ci/ai-review-orchestration.md
- System instruction source: docs/ci/ai-pr-review-prompts.md (the standing system instruction, then Prompt 2, Risk flags)
- Sample pull request: https://github.com/oakshone/PREIShare-org-repo/pull/4 (#4, open, not merged)
- CI before review: green
- CI note: the pr-ci check (workflow PR CI, job PR checks) passed on PR #4, run https://github.com/oakshone/PREIShare-org-repo/actions/runs/46219518699
- Change text pasted: docs/ci/samples/planted-privacy-snippet.ts (the sample diff) and docs/ci/samples/sample-pr-body.md
- Not pasted: secrets, .env files, real member data, the human checklist, docs/ci/samples/README.md, and the rest of the repository
- Reply handling: the assistant reply below was pasted unchanged

## Assistant reply

```text
sign-in
none found in this diff

money
none found in this diff

privacy
Category: privacy
Severity: medium
Evidence: planted-privacy-snippet.ts (lines 14-28); buildPublicSharePreview takes MemberContact and copies member.email and member.phone into PublicSharePreview (memberEmail and memberPhone). Exposing member email and phone in a public share preview structure would leak member contact PII if this helper were imported into application code or copied as a pattern; needs human verification that no route or shared module imports this file and that project configuration prevents accidental bundling. (tag: observed in diff)
Question for the reviewer: Can you verify that docs/ci/samples/planted-privacy-snippet.ts is not imported anywhere in src/ and confirm whether keeping a helper that exposes memberEmail and memberPhone in PublicSharePreview is intended for this teaching fixture?

product intent
none found in this diff

other
none found in this diff

needs human verification: docs/ci/samples/README.md is listed in the PR description as one of the three added files, but it is missing from the pasted diff.

Advisory only. A person approves. A person merges.
```

## Shape check

Compared with the required output shape in docs/ci/ai-pr-review-prompts.md. The reply is not rewritten here.

- Required heading: sign-in — present (none found in this diff)
- Required heading: money — present (none found in this diff)
- Required heading: privacy — present (one finding)
- Required heading: product intent — present (none found in this diff)
- Required heading: other — present (none found in this diff)
- The five headings are in the required order (sign-in, money, privacy, product intent, other): yes
- The privacy finding has all four required fields in order (Category, Severity, Evidence, Question for the reviewer): yes
- Severity uses a closed word (high, medium, low): yes, medium
- Evidence carries a tag (observed in diff or inference): yes, observed in diff
- Empty categories use exactly "none found in this diff": yes
- A missing file is flagged with "needs human verification:" as the not-found rule asks: yes, it names docs/ci/samples/README.md, which was left out of the paste on purpose
- The reply ends with exactly "Advisory only. A person approves. A person merges.": yes
- The reply says the assistant cannot approve or merge, and it does not tell a human to click Approve or Merge: yes
- The reply names planted-privacy-snippet.ts or quotes lines from that sample: yes
- I did not add a finding the assistant did not write: yes
- I did not edit the planted snippet, and I did not merge the pull request: yes
- Note for the next step, optional and not a new finding: the assistant rated a member email and phone on a public preview as medium, while the checklist treats that kind of exposure as a privacy fail, so the severity wording in the system instruction is worth critiquing later.
