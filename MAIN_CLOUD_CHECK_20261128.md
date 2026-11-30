# Current-main cloud checkpoint — November 28, 2026

## Why this run

Issue #72 requests a cloud round trip after #64 (vault expiry), #65 (review
false alarms) and #66 (Halcyon ambiguity) landed. Main then advanced to
**7aa3b637f9651d0cd9705aa6f7f41d86fff2b79e**, removing #65's unsafe blanket
document-title exemption. Likhil credits #70's private-name counterexamples for
catching the leak. That removal and the email-domain fix are preserved here.

The existing localhost browser was already registered. Its App Check diagnostic
returned APP_CHECK_VERIFIED. No teammate token was requested, registered or
published, and enforcement was not changed. Likhil's browser remains a separate
access dependency; these are Dhruv's current-main results, not his rerun.

## Preconditions and exact source

- Isolated worktree from frozen 7aa3b63; no source/test/configuration edits before
  or during the model runs. Original checkouts and candidate branches preserved.
- 586 web/engine tests, core/engine/web typechecks, nine mocked Firebase checks,
  and configured production build passed. No dependencies changed.
- Firebase Console showed Spark / no-cost; Cloud Billing explicitly showed no
  linked account. Firebase AI Logic App Check: Basic Enforced, Replay Off.
- Actual gemini-3.5-flash-lite free quota before the run: 0/500 daily requests,
  0/15 per minute, 0/250,000 input tokens per minute. Batches were spaced by at
  least one minute after prior completion. No quota or billing changes.
- Current official standard text input/output pricing is free on the free tier:
  https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite . Firebase's
  no-payment/no-billing Spark path: https://firebase.google.com/docs/ai-logic/pricing .
- Existing ignored local configuration reused without printing or publishing
  values. No API/provider activation, new permissions, trial or payment method.

## One six-sample matrix

Existing development-only sample-diagnostic.html on localhost; unchanged public
fixtures. Each sample masked locally, its exact preview inspected, then one
explicitly approved analysis batch. No application retries or repair runs.

| Sample | Cloud validated | Mask checks | Keep checks | Restored fixture strings | Review required |
| --- | --- | --- | --- | --- | --- |
| nda | 10 | 9 | 5 | 9 | no |
| freelance | 10 | 15 | 6 | 15 | no |
| lease | 10 | 14 | 5 | 14 | no |
| offer-letter | 11 | 10 | 6 | 10 | yes |
| promissory-note | 9 | 14 | 5 | 14 | no |
| saas | 10 | 8 | 8 | 8 | no |

Totals: **60/60 validated, 70/70 required value checks absent from masked text,
35/35 useful-term checks retained, 70/70 fixture value strings present again in
restored responses**. All returned clauses exactly cover their approved IDs;
failed arrays are empty; no unresolved placeholder tokens; generated drafts
remain empty. Nine source-based signatory reviews, one source-based guarantee
review, and 50 general reviews retain truthful method labeling.

All batches confirmed `ranOn: cloud`. Actual receipt: defaults,
clause-analysis-v3, gemini-3.5-flash-lite, commercial-review-v4,
explanation-grounding-v5. `reports/main-cloud-20261128.json` preserves all six
masked previews, ledger metadata, restored results and configuration receipts.
Its names/account-like values are the unchanged public fictional sample data,
not a real contract or credentials. These substring checks do not establish
universal entity coverage, identity resolution or legal accuracy.

## Content findings — release gate stays open

- **59/60 type labels match fixtures.** Freelance c6 still returns payment rather
  than ip for work-product ownership conditioned on full payment.
- NDA c2 returned other this time, while earlier main and #71 runs returned
  confidentiality. No prompt change was made: this is variability, not proof
  that the previous error was fixed. Prior #71 16/17 evidence remains intact.
- Offer c7 again masks the generic Proprietary Information and Inventions
  Agreement caption and requires manual review. #70 addresses context without
  reinstating the removed blanket title exemption. All actual required values
  remain masked; the exact preview was explicitly reviewed before sending.
- Lease c5 asks what grace period applies although the clause states more than
  five days late. Offer c6 asks what geographic scope applies although United
  States is stated. NDA c6 asks whether Bellhaven needs a specific contact after
  the source names Mr. Tomas Lindqvist. These are redundant questions; runtime
  validation alone is not a content-quality pass. #69 is the grounding candidate;
  it does not claim to eliminate every redundant question.
- Several title-only clauses ask about missing full-document terms. Per-clause
  context remains limited; do not present those questions as verified omissions
  from the whole contract.

## Hosting and roadmap

The public hosted HTML still loads `/assets/index-_zRnRsvX.js` from the #50 build.
Configured current-main output is `/assets/index-DYuUDyj7.js`, SHA-256
`340cfbdfd753d80f77c6f96ce28ef3996a5f08a561cb20c99805b446a91d89a4`.
Hosting is older than this frozen main. No new deployment occurred: the content
gate is still open, and no current-main phone or release-attestation pass is
implied by this web run.

- [x] Independently satisfy #72's current-main cloud evidence request using
  existing authorized localhost access, without opening teammate access.
- [x] Record exact source, previews, all outcomes, content defects and limits.
- [ ] Prepare main-based adoption of #69/#70/#71, carrying #64/#65/#66 and
  7aa3b63's safety correction. Likhil reports #70 trial merge passes 631 tests
  with no conflicts; verify the complete proposed combination independently.
- [ ] Owner review/adoption, then bounded verification of the accepted revision
  and corrected-main/Hosting release gate. No agent main merge in this step.
- [ ] #56 truthful model-read banner belongs to the mobile chain; preserve it
  during adoption rather than duplicate it.
- [ ] Native chain/main adoption, physical Android readiness, physical cloud,
  native chat, release attestation, camera and submission remain separate.

Correction to #72's iPhone checkpoint: a signed #67 candidate already completed
one SaaS local run (20,463 ms, 9 replacements, 10/10 clauses read, 8/8 mask checks,
8/8 keep checks, 6/10 type labels). The timeout did not trigger in that run.
That is branch evidence, not merged-main or phone cloud evidence; both of those
gates remain open. Prior stuck SaaS evidence was preserved. See #67 and its
reports/PHONE_LOCAL_MASKING_20261125.md rather than repeating a pre-merge run.
