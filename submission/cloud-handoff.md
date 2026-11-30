# Cloud AI / Firebase beta handoff

## Ready for the web demo

- Live app: https://clause-guard-hackathon.web.app/
- Repository: https://github.com/lgudip-01/-BuildHybridAI
- Deployed runtime: main e3765b7 (PR #90); Hosting version 6a7e3c9936afa31f.
- Main a4968b8 adds submission assets/text only; its app runtime is identical.
- All 63 served files match the release build. 574 web + 223 engine tests
  (797), production build and nine Firebase configuration checks pass.
- Spark/no linked billing and available free model quota verified before the
  final rehearsal. No paid service, trial, billing linkage or security weakening.

## Short repeatable walkthrough

1. Use Chrome with Gemini Nano ready and the built-in fictional Acme/Dana sample.
2. Click Mask contract; inspect all four masked clauses and the privacy ledger.
3. Click Approve & analyze. Confirm cloud labels and restored details.
4. Prepare a question: How much is the payment and when is it due?
5. Preview it, review any conservative warning, then approve the question.
6. The rehearsed answer returns $12,500 within 30 days and cites c2. Open the
   citation and expand Original clause if needed to show the source.

Actual rehearsal: one local mask, 19,406 ms / ten values; one approved batch,
4/4 cloud reviews; one approved cloud chat answer. Actual 430px responsive
viewport had no horizontal overflow. These observations are bounded demo
evidence, not accuracy guarantees. Wait about a minute between full-contract
runs; stop on quota/service errors. Never enable billing to recover capacity.

## Accurate technical claims

- Local masking combines the on-device model and patterns. Review is essential:
  masking can miss values. Only approved masked text is eligible for cloud sends.
- Cloud requests carry masked clause text containing placeholders, not just a
  list of placeholders. Raw replacement values remain in the encrypted local vault.
- App Check protects Firebase AI requests; it does not attest local Nano reads.
- Remote Config supplies configurable prompts/settings with defaults and caching.
- Structured JSON, clause IDs, allowed placeholders, source reporting and narrow
  grounding guards are validated. Valid output is not verified legal advice.
- Report 70/70 required fixture values and 35/35 selected keep terms, and 60/60
  validated cloud responses with their recorded scope; avoid universal claims.

## Known beta limits

- #88 mitigation is visible recovery guidance, not a repaired token-refresh
  mechanism or a quota increase. SDK device fallback remains clearly preliminary.
- A long-open tab may need reload, then fresh masking/review/approval. Nothing is
  resent automatically. Sentence-initial question words can trigger caution.
- Existing analysis-card citations navigate correctly; original-text details may
  need manual expansion. Minor taxonomy/OCR/overmasking polish is deferred.
- Camera image deletion is not physically verified. Do not claim memory-only
  capture or proven deletion. The web demo does not use native scanning.

## Video and submission ownership

- Likhil is preparing the revised 2:42 video and requested an iPhone masking clip
  for the 1:57 scene. Technical script feedback is posted in #30. Full playback
  review is separate; do not imply it has been completed.
- Dhruv's iPhone clip should show only the fictional sample, local masking and
  preview; stop before cloud approval. Physical iPhone local masking is observed;
  this does not establish native cloud/chat or public-release readiness.
- Aarush's Android/emulator footage is separate from physical Android Nano proof.
- Keep Web as the supported submission claim unless appropriate native footage
  and platform requirements are actually satisfied. Diagrams alone are not proof.
- Confirm the final YouTube uploader and Devpost project owner. Upload the final
  video publicly with English subtitles, invite/accept the team, check eligibility
  personally, and submit through the human-controlled accounts. Do not treat this
  handoff or a draft video as a completed submission.
