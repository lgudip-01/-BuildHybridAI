# Desktop cloud and chat acceptance — November 29, 2026

## Scope and prerequisites

User requested the next independent step while the iPhone was away. Phone/OCR
step 2 remains open; the desktop portion of step 3 was prioritized explicitly.
Frozen main `176722c73946642222953c5dff4a0b73a8382958`; its runtime/config/tests
are identical to the previously verified `04388a1` integration source. No runtime,
model, prompt, dependency or validation changes during these runs. Existing
ignored configuration reused in a separate worktree, never displayed/published.

Immediately before inference:
- Firebase Console: Spark, No-cost ($0/month).
- Cloud Billing: project has no billing account; not linked to an account.
- AI Logic App Check: Basic Enforced, Replay Off; no settings changed.
- Existing localhost diagnostic: APP_CHECK_VERIFIED. 127.0.0.1 failed attestation;
  use the established localhost registration. No new token/access was registered.
- Actual Cloud Console free-model quota: 0/500 daily requests, 0/15 per minute,
  0/250,000 input tokens/minute before the run. No increases or billing linkage.
- Official [Firebase pricing](https://firebase.google.com/docs/ai-logic/pricing)
  confirms the Spark/no-payment-method/no-linked-billing Developer API route.
  [Gemini model pricing](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite)
  lists standard input/output as free on that model's free tier. No paid models,
  grounding tools, paid API features, trial or payment information used.

## One bounded six-fixture matrix

Each unchanged public fictional fixture was masked locally, every exact preview
inspected, and one explicit UI approval issued. One batch per fixture; at least
60 seconds between observed completion and next batch approval. No automatic
application retry, repair run or prompt tuning. All 60 responses confirmed cloud.

| Fixture | Validated cloud clauses | Mask/restored values | Kept terms | Local types |
| --- | ---: | ---: | ---: | ---: |
| NDA | 10/10 | 9/9 | 5/5 | 10/10 |
| Freelance | 10/10 | 15/15 | 6/6 | 10/10 |
| Lease | 10/10 | 14/14 | 5/5 | 10/10 |
| Offer letter | 11/11 | 10/10 | 6/6 | 11/11 |
| Promissory note | 9/9 | 14/14 | 5/5 | 9/9 |
| SaaS | 10/10 | 8/8 | 8/8 | 10/10 |
| Total | 60/60 | 70/70 | 35/35 | 60/60 |

All failed arrays empty; exact clause IDs covered; no unresolved placeholders or
generated redlines. All six previews had needsReview false. This is fixture
substring/type scoring, not universal entity coverage, legal accuracy or phone
acceptance. Types above are local masking labels, not a cloud classification test.
Actual receipt: defaults, clause-analysis-v3, gemini-3.5-flash-lite,
commercial-review-v4, explanation-grounding-v5, question-grounding-v1.

Content checks: freelance ownership now ip; offer generic agreement caption stays
readable, greeting/signatures other; lease rent asks no repeated grace-period
question; offer non-compete asks no repeated geography question; NDA notice no
longer asks for an already-present contact. Earlier failures are retained.
Per-clause context is still limited: offer introduction asks about compensation
elsewhere even though another clause supplies it; note payment-method review asks
about timing elsewhere despite another clause stating the schedule. SaaS cap still
asks whether fees are paid by a specific party. These are explicit quality limits,
not verified missing full-document terms. No blanket perfection claim.

Full public-fixture previews, restored results and receipts:
`reports/desktop-cloud-20261129.json`; scores:
`reports/desktop-acceptance-score-20261129.json`.

## Three actual web chat questions

Existing dev-only chat-live.html uses real engine, WebBridge, CloudChatBridge and
ChatPanel. Contract and question previews explicitly reviewed/approved in the UI.
No production mocks or ticket fabrication. HTTP 200 on all three observed calls.

1. Monthly rent for the named tenants: names became PARTY_B/PARTY_C before send;
   cloud answer restored to $2,150, first day of each month, citation c5.
2. Deposit follow-up: restored amount in words, before move-in, citation c6.
   Actual request history retained masked AMOUNT_1 rather than the prior displayed
   $2,150 answer. No restored names or fixture values appeared in the history.
3. Landlord insurance coverage: insufficient_context; stated the supplied contract
   does not provide it, without inventing coverage requirements.

All 14 raw lease fixture-value strings absent from every observed generation
body. Application JSON contained only contract/history/question; no ledger,
replacement map or document identity. Source labels read Answered in cloud and
Details restored on this device. Cited IDs correspond to actual source clauses;
product citation navigation was not established by this diagnostic.

Editing a pending question removed its preview/approval with zero generation
requests. After three answers, switching the selected document removed the chat,
approved preview, history and payload display. The diagnostic's status caption
remains stale after selection although the actual controls/authority are cleared;
this is not evidence of a product ReviewSession reset defect.

Actual body-only observer and UI snapshots:
`reports/desktop-chat-20261129.json`. Headers, tokens, credentials, query strings
and other endpoints were not recorded. This is not an all-endpoint privacy audit.

## Remaining gates and builds

Configured production build passed. Existing 769-test/typecheck/native build
acceptance remains credited; no runtime change required another full rerun.
The initial local server start was blocked by sandbox port access; authorized
localhost start succeeded. Native Chrome window controls returned no window, so
no genuine DevTools offline isolation was established. No simulated/fake offline
success claimed. Product-flow/citation navigation, real offline/error handling,
physical scanner/content acceptance and Hosting remain open. Step 3 is therefore
partially complete, not closed. No deployment, native install, API/provider
activation, IAM/App Check weakening, paid enrollment or billing change.
