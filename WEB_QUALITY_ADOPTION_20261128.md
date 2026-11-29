# Main-based web quality adoption candidate — November 28, 2026

## Concrete change

The runtime/content/privacy follow-ups were split across #69, #70 and #71,
while main gained #64/#65/#66 and the removal of an unsafe document-title
exemption. This candidate combines them against current main
7aa3b637f9651d0cd9705aa6f7f41d86fff2b79e so the owner can review/adopt one
complete tree. It is not a main merge or deployment.

| Input | Exact published revision | Carried work |
| --- | --- | --- |
| Current main | 7aa3b637f9651d0cd9705aa6f7f41d86fff2b79e | Vault expiry, email-domain review coverage, Halcyon ambiguity, removal of unsafe title exemption |
| #69 | 59b55339cf1af79b40990ef55021fd465b439ceb | Shared question-grounding prompt/guards and captured-failure regressions |
| #70 | f833dc3a78f4e0c7967dc14493505ad1f686edaa | Contextual generic references, explicit aliases and conservative ambiguity blocking |
| #71 | 1452bd64a466462afded76787f58d2c5d5a90859 | Clause-type-v2 definitions and bounded local-only classification diagnostic |
| #74 | 00c5779b705f93b2a37e92b5fc2d9630ba4e17d0 | Current-main six-sample receipts and reconciled roadmap |

Original branches and local changes are preserved. Local integration uses merge
parents; browser publication has a different commit history but must match the
entire tested tree. #66 is already on main and is not reapplied as a new patch.

## Reconciliation

- #71 merges into current main without source conflicts. `mask.ts` retains
  #65's per-clause pattern coverage and all-occurrences test alongside #70's
  explicit alias binding. Both main's email-domain and private-title tests pass.
- Vault source/tests, Halcyon source/tests and startup expiry hook are byte-for-
  byte current main. Approval, consumption, restoration, source reporting and
  service configuration remain unchanged.
- #74 adds only evidence and a tracker append. Its sole conflict was competing
  PROJECT_EXECUTION.md appends. Both sections are retained in date order; no
  previous outcome or failure record was discarded.
- Four new regressions replay the actual #74 lease grace-period and offer
  geographic-scope questions through cloud and device response paths. They use
  recorded masked text and outputs; no provider call is needed. Main accepts
  all four bad answers, while the combined shared guard rejects them visibly as
  invalid_response. No repair, silent rewrite or forced clause label is added.

## Verification

- **648 web/engine tests** pass (644 combined existing + four latest captured
  output replays), three workspace typechecks, nine mocked Firebase checks and
  production build pass. Whitespace and conflict-marker checks pass.
- A source negative control using current-main core/analysis.ts fails all four
  new replays because it returns the bad answers; restoring the exact combined
  source makes all four pass. Existing privacy tests include six public
  fixtures in patterns/synthetic-model modes, required names versus generic
  references, acronym ambiguity and ordinary-vocabulary alias blocking.
- No dependency/lockfile changes, environment/signing files, new provider call,
  API activation, permission/billing changes or Hosting release.
- The diagnostic remains development/loopback-only and absent from production
  output. No runtime source outside the previously published candidates is
  changed; the additional implementation delta is regression coverage only.

## Evidence boundaries

The #74 six-sample run is on **7aa3b63**, not this candidate: 60/60 cloud,
70/70 masked/restored fixture strings, 35/35 useful terms, 59/60 types, offer
review required and content defects preserved. #71's one Chrome classification
run was 16/17; the NDA c2 failure was not erased by its later correct label on
unchanged main. Earlier #69 three-clause cloud and #70 synthetic masking results
remain separately labeled. None is a fresh full-mask acceptance of this tree.

The guards catch specific recorded language, not arbitrary semantic defects.
Rejecting a bad response can reduce completion rates: do not promise 60/60 on
this candidate from a replay test. Prompt additions may affect joint-reader
name extraction, so actual masking recall is an explicit next gate. No legal
accuracy, universal privacy or perfect classification claim.

## Remaining gates, in order

- [x] Reconcile current main and all published web-quality/evidence work.
- [x] Verify preserved safety fixes and replay latest captured bad outputs.
- [x] Run regression/typecheck/build/security-configuration checks.
- [ ] Owner review of the combined candidate, especially engine alias/context
  exclusions and visible question rejection. No agent merge of main here.
- [ ] One bounded genuine full-mask check of the accepted revision before cloud
  approval, scoring sensitive values and useful terms. Preserve any failures.
- [ ] Actual accepted-main cloud/content/restoration/source check, refreshed
  no-cost/billing/App Check/quota prerequisites, then Hosting verification only
  once the content gate is satisfied. Existing Hosting remains unchanged.
- [ ] Preserve #56's truthful banner in the separate native chain. Mobile/main
  adoption, physical Android readiness, native chat, phone cloud/attestation and
  camera evidence remain separate; #67's SaaS candidate run is already recorded.
- [ ] #73 submission/video drafts remain conditional on real merged-main/mobile
  evidence; README extension claims and final eligibility/recording/submission
  require their own release check. Do not claim an unbuilt extension works.
