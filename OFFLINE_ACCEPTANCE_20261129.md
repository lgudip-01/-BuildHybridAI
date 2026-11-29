# Genuine offline/recovery acceptance and reference-role correction — November 29, 2026

## Frozen live source and prerequisites

Live product tested at main `7e36688c0fcaf924f1ca2aebfd5cc6431d493944`.
The prior local citation branch had a different commit graph but an identical
complete tree, verified before testing. Original folders/branches preserved.

Native Chrome became available. The prior automation tabs were outside its
visible window; a new native tab in the same personal Chrome profile solved the
control mismatch. Existing unrelated tabs were untouched. DevTools Network was
set to Offline on that test tab and verified in the actual UI. Failed generation
requests showed `net::ERR_INTERNET_DISCONNECTED`. No app-side network mock,
fetch override, disabled App Check or machine-wide disconnection was used.

Before reconnecting and making the single recovery cloud request: Console
reconfirmed Spark/no-cost, no linked billing account, AI Logic Basic Enforced /
Replay Off. Free gemini-3.5-flash-lite quota showed 65/500 daily requests,
0/15 per minute and 0/250,000 input tokens/minute. Official
[Firebase pricing](https://firebase.google.com/docs/ai-logic/pricing) and
[model pricing](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite)
were rechecked. No API/provider activation, billing, trial, permissions or
attestation change. Existing localhost registration reused.

## One offline product sequence, first outcomes retained

1. Already loaded product page, then genuine per-tab Offline. Local masking of
   the built-in fictional four-clause Acme/Dana sample completed in **26,582 ms**,
   ten ledger entries, all sample private values replaced. Exact preview reviewed.
2. One explicit Approve & analyze. Cloud generation could not connect; SDK fell
   back locally. **4/4 validated responses, zero failed**, all four cards labeled
   **On-device preliminary scan**. Restored text/values were local. This proves
   source/runtime behavior for this loaded-page run, not legal accuracy.
3. Prepare a question locally; inspect “When is the payment due?”; approve once
   while Offline. UI refused: **Contract chat requires an internet connection.**
   No answer added; no reusable send button. This is intentional cloud-only chat,
   not an on-device-chat claim.
4. Restore DevTools to **No throttling**, verify it. Connection restoration did
   not resend or recreate approval. A fresh local question preview and explicit
   approval were required. One cloud recovery answer correctly restored $12,500
   and within 30 days, cited c2, and labeled Answered in cloud.

No application retry/repair loop. The local preamble label was confidentiality
this time; earlier non_compete/other variability remains unresolved, not fixed by
this run. This is not cold-start/PWA offline, offline installation, all-endpoint
privacy certification or phone acceptance.

## Captured content defect — do not equate validation with accuracy

The first on-device c2 explanation incorrectly said the wire should be sent to
021000021 “routing 1234 5678 9012” and payable to 1234 5678 9012. The approved source
identifies routing as ACCOUNT_1 and account as ACCOUNT_2. Valid JSON and approved
placeholder membership did not prevent this role error. Original restored prose,
source labels and screenshots remain retained; no rescan or model rerun removed
it from the evidence. Proposed drafting was independently withheld by existing
reference-completeness checks, but that did not make the explanation accurate.

## Narrow shared correction

- `validateExplanationGrounding` now derives explicit adjacent routing/account
  labels from the approved masked source. When both source roles are distinct,
  an output assigning a known token to the opposite role is rejected.
- Applied to explanations, proposed redlines and questions through the existing
  shared validation path in both web and native analysis. Rejected clauses remain
  invalid_response/needs review; no rewritten or fabricated successful review.
- Source roles do not come from token suffixes. Incomplete/ambiguous source roles
  are not inferred; explicit negated comparisons are not positive assignments.
- Grounding receipt advanced from explanation-grounding-v5 to v6. Prompts,
  models, transport, approval boundaries and actual source labels unchanged.
- Limits: lexical replay protection, not general financial entailment, account
  ownership/beneficiary verification, every spelling, or free-form chat semantics.
  It catches the recorded explicit contradiction; it cannot certify all answers.

Eight new checks failed on original source, including captured web cloud/device
and native cloud/device validation, opposite-role fields and nonsequential source
labels. Corrected tests pass alongside correct-order/negated/ambiguous controls.
Two earlier captured correct financial responses (freelance and promissory note)
pass a bounded financial-reference replay; this is not a full schema/privacy replay.

Final local validation: **572 web + 219 engine = 791 tests**, three typechecks,
configured production build, nine Firebase wiring checks, nine engine-integration
checks, shared prompt/model/limit parity and 24 iOS source checks pass. Existing
large-chunk advisory retained. No new Swift/Kotlin/SDK/native build or physical
run. The correction was tested against captured responses; no additional live
model call after changing validation. The earlier real offline run remains scoped
to 7e36688, with the guard verified separately on the published correction tree.

## Evidence and roadmap

Local original evidence: /private/tmp/clauseguard-offline-{masked,analysis,chat,
recovery}-20261129.txt and masking/chat PNGs. Failing guard log:
/private/tmp/clauseguard-reference-roles-before-20261129.log. Passing/final logs
retain reference-roles, web-final, engine, types-final and configured-build labels.
Only existing public fictional sample values in these records; no credentials,
headers, private config or debug token captured/published.

Step 3's bounded desktop functional acceptance is complete: six-fixture cloud,
three diagnostic chat, actual product navigation/reset/error and genuine
isolation/fallback/chat-rejection/recovery. This does not close step 2's content/
physical quality work or authorize a universal accuracy claim. Five roadmap
packages remain: quality/physical gaps; Hosting; iPhone; Android; final handoff.
Next independent priority is the preserved built-in preamble classification gap,
then remaining web release gates. Hosting has not been deployed in this step.
