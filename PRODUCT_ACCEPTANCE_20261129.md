# Product citation and failure acceptance — November 29, 2026

## Source and test conditions

Started from main b09b06efb60f6af0c8467de08d282d613b09d04b. Original worktrees,
local changes and previous six-fixture/three-chat evidence are preserved.
User requested the next desktop step; phone was unavailable. Existing ignored
configuration reused privately. Fresh Console: Spark/no-cost, no linked billing,
AI Logic Basic Enforced / Replay Off. Current free model quota: 63/500 daily,
0/15 per minute, 0/250,000 input tokens per minute before new calls. Official
[Firebase pricing](https://firebase.google.com/docs/ai-logic/pricing) and
[model pricing](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite)
were rechecked. No activation, payment, billing/access or deployment change.

## Reproduced citation defect and correction

Actual product Workbench (not the diagnostic) on localhost: mask the built-in
fictional Acme/Dana sample, inspect exact masked preview, Approve for chat,
Prepare a question, inspect masked question, explicitly approve one cloud send.
The question asked the amount and timing of payment; answer restored $12,500
and within 30 days, citing c2. Clicking the citation set #chat-source-c2 and
focused the target, but its details.open remained false: the source was hidden.

A DOM regression failed against original source (expected open true, got false).
Correction opens only the cited details before native anchor navigation. It
preserves href, native fragment/focus behavior and ordinary analysis-card links;
modified clicks leave the current page untouched. No approval, masking, provider,
model, validation, error handling or native release-stop code changed.

Verification:
- Five meaningful DOM cases: opening/selectivity/native navigation plus four
  modifier-key controls. All pass; original failing control retained.
- Full web: 555 tests in 34 files passed. Engine: 219 tests in 8 files passed.
  Total 774. Three typechecks and configured production build pass.
- After manual reload of the isolated candidate, one new product question
  explicitly approved for the changed-UI verification. Correct restored answer
  again; mouse citation and Enter-key citation both show open=true, focused=true,
  hash=#chat-source-c2. Referenced text stays masked.
- Close chat removes the conversation. Reopen, add a local draft, then edit the
  contract: chat approval/draft/source section disappear and masking is required.

## Actual product error/recovery

The unregistered 127.0.0.1 origin was used without registering new access or
weakening App Check. Local masking/preview approval succeeded; one reviewed
question send returned the product's sanitized failure: “Chat could not complete
a confirmed cloud answer. No answer was added.” No result or reusable send
button appeared. Editing the question clears the error and requires a new
preview. No retry request was sent. The provider HTTP response was not captured;
do not label its exact HTTP status or prove a particular SDK rejection cause.
This is a real failure-path observation, not genuine offline isolation.

## Remaining gates and first-run quality evidence

Native Chrome controls still report no visible Chrome window. Browser extension
control works, but it exposes no per-tab network capability. The user was asked
to bring Chrome onto the visible Mac desktop because only that unblocks DevTools
Offline selection. No network setting was changed and no offline pass claimed.
Roadmap step 3 remains open until actual offline/device-fallback/source handling
is measured. Source navigation/error/reset subchecks are now complete.

The first built-in sample local run labeled its introductory NDA preamble
non_compete. Its text merely identifies the NDA/date/parties. Subsequent runs
returned other without a classification-source change. Preserve this as model
variability and an unclosed quality counterexample, not a repaired classification
bug. The earlier 60/60 fixture classification score has narrower fixture scope.
Physical OCR/type checks remain separate; no new phone evidence.

Local evidence retained: /private/tmp/clauseguard-product-{before,after,error}-
20261129.txt; citation before/after and error screenshots; failing/passing citation
logs and web/engine/types/build logs. Only public fictional sample data in these
snapshots. No console credentials, headers or tokens were captured.
