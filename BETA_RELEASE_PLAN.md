# Hackathon beta release plan

## Target

A repeatable fictional-contract demo on web and mobile web. The core flow is
local masking, preview, explicit approval, cloud analysis, restored results and
a grounded chatbot answer with source citations. This is a beta, not legal advice.

## Remaining release steps

1. Integrate the reviewed candidate and narrow iOS scanner cleanup correction.
2. Deploy the web beta using the existing verified no-cost Hosting path.
3. Run one short public demo rehearsal at desktop and phone widths.
4. Hand off the final revision, live URL and technical notes for video/submission.

The demo uses the built-in fictional Acme/Dana sample. After masking and reviewing,
approve analysis, inspect restored results, then ask: “How much is the payment
and when is it due?” Review the masked question, approve it and open its citation.
Stop on quota or service errors rather than repeatedly retrying inference.

## Candidate verification

The candidate is based on main af29e55. Web, shared core and privacy-engine code
are unchanged from that revision and retain its existing acceptance evidence.
The native increment serializes camera sessions, releases scans after OCR and
cleans the observed app-local VisionKit JPEG cache before returning results.
Unknown entries, symlinks and cleanup failures are rejected; unrelated caches,
documents and Photos are not purged. The SDK cache path is an observed
implementation detail, not an Apple API guarantee.

Eight real-filesystem regression cases and five scanner source checks pass.
Signed and unsigned iOS builds passed; signature and bundled assets were checked.
Physical image deletion has not been verified. Do not claim memory-only camera
capture or proven image deletion. This optional scanner is outside the web demo.

## Deferred beta limitations

Minor clause-type errors, conservative overmasking, OCR paragraph-count variation,
cosmetic polish and exhaustive device/fixture evaluation are deferred unless they
prevent the chosen demo from working. Native iOS remains a private development
preview; Android release/device readiness and public native distribution are
not claimed. Mobile web is the cross-platform demo path.

Privacy, explicit approval, validation and truthful inference-source labels remain
required. No billing account, paid plan, payment details, trial or billable overages
may be introduced. Recheck actual account/pricing state before deployment or cloud
calls. Source integration alone does not mean the updated app is deployed.
