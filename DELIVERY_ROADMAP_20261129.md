# Cloud AI / Firebase delivery roadmap — November 29, 2026

## Verified checkpoint

Integration foundation: **04388a1dbdff98c99fa181f843982d0664cff63b**, merged November 29
with the user's confirmed teammate authorization. PRs #75–#83 are merged in
stack order. Both original project folders, local divergent history and every
existing worktree remain preserved. Hosting is unchanged; this is source/build
acceptance, not live cloud or physical-device acceptance.

Foundation actual-main verification: **550 web + 219 engine tests**, three typechecks, web
production build, Firebase/engine-integration/native/privacy/signing guards and
unsigned iOS Debug simulator build passed. All 63 bundled web assets match.
See MERGED_MAIN_ACCEPTANCE_20261129.md for that foundation's evidence and limits.

Latest live product/offline/recovery source: **7e36688**. The subsequent narrow
shared financial-reference guard (grounding v6) passes **572 web + 219 engine =
791 tests**, types, configured build and guards. Its published correction tree is
verified separately from the real offline run; no model rerun after validation
changed. See OFFLINE_ACCEPTANCE_20261129.md. Steps 1 and 3 are complete within
those bounded scopes; five delivery packages remain. Hosting remains older.

The following earlier checkpoint is historical; it describes evidence available
before this adoption. Its pending-adoption statements are superseded here.

Refreshed refs, mention searches, outstanding review requests and recent PRs;
read current #62/#72/#13/#17/#30/#75/#77/#78/#79/#80 discussions. No new unanswered
camera/attestation comment follows our #62/#72 replies. #75 still requests our
review; our source review is already posted. Aarush independently reproduced
745 combined tests, typechecks, four native builds and simulator fallback.
Credit those as his build evidence, not our phone/cloud acceptance.

Already completed in our scope:
- Cloud analyzer, strict schemas/placeholders, approval boundaries, source
  reporting/restoration, bounded failures and guarded chat interfaces implemented.
- Actual-main six-fixture cloud matrix: 60/60 validated, 70/70 mask/restoration,
  35/35 fixture keep on 7aa3b63 (#74); content weaknesses preserved.
- Main-based question-grounding/generic-term/taxonomy adoption prepared in #77;
  abandoned-native-call fence corrected in #78; combined local trial 745 tests.
- Physical iPhone local model exercised; five camera previews independently
  inspected: 61/61 mask, 30/30 fixture keep. Original NDA is user-reported/unscored.
- Camera X-dismissal preserves SaaS and its original masked preview. Post-scan
  Documents/tmp empty; opaque caches/system snapshot and runtime logs unverified.
- Incremental optional Firebase plist signing defect reproduced/fixed and actual
  config absent/present signature transitions verified; published #80, full tree
  matched locally. Eight config and five scanner source/privacy checks pass.
- Teammates received bounded camera results in #62 and cost/attestation gates in
  #72. No cloud/provider/billing/deployment change in this checkpoint.

## Delivery steps — steps 1 and 3 complete, five remain

These are work packages, not a promise of seven tool calls or seven user actions.
A step closes only when its acceptance checks pass; failures stay recorded.

### 1. Finish integration review and coordinate accepted source
- [x] #79 signing-gap correction supplied in #81: original actual-source Groovy
  control fails password-only input; corrected code passes 22 combinations and
  properties/override/error cases. Four signing hygiene/five scan checks pass.
- [x] Combined compatibility source 413cbdb (#75/#76/#78/#77/#80/#79 + correction)
  passes 745 tests, three typechecks/build and native/privacy/parity guards.
  Actual iOS Debug simulator build succeeds; 63 bundled web assets match,
  logging none. No new Android APK, phone/cloud acceptance or main merge.
- [x] User confirmed teammate merge authorization; #75–#83 merged in dependency
  order, including all four child corrections before their parent stacks.
- [x] Preserve both tracker append histories and original branches; freeze actual
  accepted source 04388a1. Runtime/config/test tree equals reviewed c12e324.
  All 769 tests, three typechecks, production build, native/privacy/signing guards
  and actual-main unsigned iOS simulator compile pass. Android APK/physical runs
  remain separate step 6 gates, not implied by source integration.
Owner: repository/native owners for adoption; our review and conflict checks.

### 2. Close demonstrated content and scanner quality gaps
- [x] Reconcile #77's generic-agreement protection and clause-type-v2; its existing
  regressions pass in the combined candidate. Actual phone behavior is still open.
- [x] Supply conservative scanner paragraph cue with a synthetic failing control;
  original phone boxes unavailable, so no exact-photo replay or repair claim.
  680 branch tests / 751 combined tests, typechecks/build and privacy checks pass.
- [x] Existing private-title/name counterexamples and approval/output checks pass;
  no weakened privacy or model retries. Preserve original physical failures.
- [x] Captured offline routing/account reversal rejected by source-derived shared
  analysis guard; first failure preserved. Remaining semantic/ownership errors
  are outside this narrow correction; never equate validation with accuracy.
- [ ] Address the captured built-in NDA preamble misclassification: first real
  Chrome run non_compete, later other with unchanged classification source.
  Preserve variability; do not infer a repair from later success.
- [ ] Verify actual accepted-revision phone segmentation/content after adoption;
  original offer 8-vs-11 result, overmasking and type errors remain first evidence.
Owner: our cloud/privacy integration; coordinate engine/native-owned changes.

### 3. Accept the final web cloud and chat path — desktop functional checks complete
- [x] Reverified Nov 29: Spark/no linked billing, free model quota/pricing, existing
  localhost App Check passes; enforcement unchanged. See DESKTOP_ACCEPTANCE_20261129.md.
- [x] Accepted-main desktop matrix: 60/60 cloud clauses, 70/70 masked/restored
  values, 35/35 terms retained, 60/60 local type labels. No failures, unresolved
  tokens or generated drafts. Runtime validation/stale-approval unit evidence
  remains separate from the actual model run; content limitations recorded.
- [x] Three real diagnostic chat calls: rent/c5, deposit/c6 with masked history,
  insurance insufficient_context. All HTTP 200; raw fixture values absent from
  observed generation bodies. Question edit and document reset clear authority.
- [x] Actual Workbench chat answer/source/citation/reset and real failure/recovery
  checked. Citation defect reproduced/fixed: cited collapsed source now opens,
  receives focus and supports Enter; five DOM cases, 774 tests/types/build pass.
- [x] Genuine DevTools Offline: local mask 26,582 ms/10 values; one approved
  analysis returned 4/4 with truthful on-device labels. Chat refused offline.
  Restored No throttling; no auto-resend. Fresh preview/approval produced one
  correct cloud recovery answer. See OFFLINE_ACCEPTANCE_20261129.md.
- [x] Preserve first offline financial-reference error; shared web/native analysis
  guard rejects explicit routing/account token reversals. Eight original failures,
  791 final tests/types/build/guards pass. No inference rerun after validation fix.
  Bounded correction, not universal financial-role or chat entailment verification.
Owner: us. Desktop work prioritized by user while phone away; physical step 2 remains open.
Product/release acceptance still depends on its own gates and working attestation.

### 4. Publish and verify the web demo
- [ ] Deploy only the accepted, content-approved build through verified no-billing
  Hosting; match served assets to its source/build.
- [ ] Verify judge URL with normal web attestation, desktop and phone layouts,
  keyboard/accessibility and deletion; close finished task tabs.
Owner: us. Depends on step 3; no plan upgrade, billing linkage or paid service.

### 5. Close iPhone functional and privacy evidence
- [ ] Install accepted configured/signed revision and verify local masking through
  genuine approval, cloud analysis and restored output on the physical iPhone.
- [ ] Resolve/retain NDA scoring gap, OCR grouping, measured Save-to-text latency,
  runtime console and bounded image-storage evidence after relevant fixes.
- [ ] Verify native chat or explicitly retain its release stop and document the
  resulting demo limitation; a source implementation alone is not acceptance.
Owner: us with occasional device authentication/camera help when tools cannot act.
Depends on steps 1–3. Private free Personal Team testing, not public iOS release.

### 6. Close Android device and no-cost attestation gates
- [ ] Aarush confirms private release-key owner/backup workflow and actual public
  certificate SHA-256; never publish key/password/debug token.
- [ ] Likhil supplies model, Android version and Play services; verify actual Nano
  support separately from camera/Play Integrity compatibility.
- [ ] Review concrete no-cost outside-Play registration before activation; keep
  device integrity required and enforcement intact. Stop at billing/new terms.
- [ ] Signed-release physical run, source confirmation, masking/cloud/restoration,
  scanner/log/cleanup checks. Emulator or unsigned APK does not satisfy this.
Owner: us for Console verification; Aarush/Likhil for release identity/device.
Depends on those prerequisites; no completion date claimed without them.

### 7. Freeze and hand off an honest demo
- [ ] Publish final accepted SHA/build, evidence, known limits, supported platform
  distinctions and a repeatable fictional-data demo checklist.
- [ ] Reconcile remaining issues; retain only necessary private test access and
  coordinate safe debug-token cleanup after testing.
- [ ] Supply factual Cloud AI/Firebase/platform notes to video/submission owners.
Owner: us for technical handoff; teammates own video/Devpost submission.
Depends on prior evidence or explicit, documented scope decisions.

## Excluded paid paths and separate team work

Paid Apple Developer/App Attest and paid store enrollment remain prohibited.
Public mobile web and private free-signed iOS testing are distinct from a public
native store release. Android remains a candidate until physical proof exists.
Video production, participant eligibility, Devpost submission and extension UI
are team deliverables; they are not silently counted as completed by our checks.
The extension's initial scaffold is still an external dependency, not a blocker
for the currently planned web/native demo unless the owner adds it to scope.

## Position in the timeline

We are beyond implementation/source integration and bounded desktop functional
acceptance. **Steps 1 and 3 are complete; five packages remain.** Next independent
priority: the captured built-in preamble classification gap. Physical scanner,
generic-caption and clause-type evidence still needs the iPhone; first failures
remain retained. Hosting and Android/device/release gates are separate. Tests do
not establish universal accuracy, a percentage or a completion date.


## Desktop acceptance increment — November 29

User prioritized independent desktop work while the phone was away. Step 3's
six-fixture cloud matrix and three real chat requests are complete with the
bounded results above. Step 3 stays open for product/offline/error verification;
step 2 and phone gates remain open. Six overall delivery packages still remain,
with substantial desktop acceptance now recorded. Next independent work is the
product-flow/citation/offline gate, followed by Hosting only after its prerequisites.


## Product acceptance increment — November 29

Citation navigation and actual product failure/reset checks are complete; source
fix/evidence are in PRODUCT_ACCEPTANCE_20261129.md. Genuine offline isolation is
still pending native Chrome access. Step 3 remains open, Hosting not deployed.
The new built-in NDA type counterexample joins step 2's quality work; all earlier
fixture/phone outcomes retain their original scope.


## Offline acceptance increment — November 29

Native visible-tab control resolved the blocker without another human action.
Genuine offline/fallback/chat-rejection/recovery completed. The first local
financial-reference contradiction exposed by that run is preserved and protected
by a narrow shared rejection guard, not a repaired model response. Step 3's bounded
desktop functional checks are complete; five delivery packages remain. Step 2's
classification and physical quality gates remain open. Next independent work is
the preserved preamble misclassification, then the gated web release work. No
Hosting deployment, payment, API activation or security weakening.
