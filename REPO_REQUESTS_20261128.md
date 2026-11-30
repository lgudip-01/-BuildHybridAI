# Teammate request reconciliation — November 28, 2026

## Reviewed repository state and requests

Main remains 7aa3b637f9651d0cd9705aa6f7f41d86fff2b79e. Read refreshed refs,
recent issues/PRs, and current comments/reviews on #62/#67/#70/#72–#78 plus
role threads #13/#17/#30. Existing worktrees/branches and local changes preserved.

- Aarush's #78 approval independently confirms both native-fence regressions and
  the fix. He plans to land #78 with #75/#76. The active-call scheduling note is
  non-blocking under the current serial UI; no new scheduler is needed now.
- Likhil's #70 integration request is already addressed by main-targeted #77.
  The web/native compatibility trial passed 745 tests. No owner merge is inferred
  from a comment; main adoption and accepted-revision checks remain separate.
- Aarush requests physical camera evaluation in #62 and owner-side release
  attestation assessment in #72. The following work addresses those requests.

## Attestation: verified requirements, no activation

Read current official primary sources:

- Apple capability table: https://developer.apple.com/help/account/reference/supported-capabilities-ios
  App Attest has support marks under ADP/ADEP and an empty free Apple Developer
  column. The legend explicitly identifies ADP/ADEP as paid. Our free Personal
  Team is therefore insufficient for App Attest. No paid enrollment or entitlement
  change is permitted. Retain private debug testing; do not claim native production
  attestation or public iOS distribution.
- Android setup: https://developer.android.com/google/play/integrity/setup
  Cloud Console API enablement is a supported route without Play Console linking;
  default quota is 10,000 requests/day. Linking is required for additional features
  and quota increases. No paid Play Console registration is needed for this route.
- Firebase provider: https://firebase.google.com/docs/app-check/android/play-integrity-provider
  Explicitly supports outside-Play apps. Its recommended outside-Play settings are
  PLAY_RECOGNIZED not required, LICENSED not required, Device integrity required.
  Use the actual release certificate SHA-256; do not substitute a debug certificate.
- Pricing/limits: https://firebase.google.com/pricing and
  https://firebase.google.com/docs/app-check . App Check is no-cost subject to
  provider quotas. A missing price paragraph alone is not proof of zero cost.

Fresh Console observation: Spark/no-cost; Cloud Billing explicitly no linked
account; AI Logic Basic Enforced / Replay Off. Android/iOS production attestation
providers remain Not registered; web Registered. Existing debug-token testing is
not production provider registration. No API or provider enabled, no profile or
TTL changed, no enforcement weakened, no key or billing account created.

Android preparation is conditional, not acceptance. Still needed from the team:

1. Aarush establishes the intended private release keystore owner/signing workflow
   and supplies only the public SHA-256 fingerprint for registration. No keystore,
   private key, password or debug token belongs in an issue or PR. Current release
   build has no signingConfig; an unsigned APK cannot supply the release identity.
2. Likhil supplies tablet model, Android version and Google Play services status;
   a compatible physical device must be confirmed before the run is scheduled.
3. Recheck actual no-billing state and service requirements immediately before any
   enablement; stop at a billing/payment/paid enrollment or new legal agreement.
   Review the specific outside-Play trust settings before saving registration.
4. Coordinate source adoption and freeze accepted main, then signed-release real
   device token/inference checks. The 10,000/day quota is a usage limit, not proof
   of native readiness; never upgrade or request paid quota automatically.

## Scanner build preparation and discovered packaging defect

Started from Aarush's exact #75/23901fdaa7aa14caa5e0c62e625f59a612c46d64.
Existing free Personal Team/certificate used; user handled protected Keychain
approval. Scanner/bridge/model runtime source is unchanged. Existing private
Firebase plist copied to the build phase's expected ignored path; no values are
printed or tracked. No new signing key/profile capability or paid membership.

Real reproduction during preparation:

1. Build without the optional plist: Xcode succeeds and app signature verifies.
2. Add the existing ignored plist, then incremental build on original project:
   Xcode says BUILD SUCCEEDED but strict signature verification fails with
   `a sealed resource is missing or invalid`, `file added: ...GoogleService-Info.plist`.
   The bundle copy phase has no declared output, so signing can be skipped.
3. Declare the exact bundled plist path in that phase's outputPaths. Keep the
   always-run, optional-file copy/removal and fail-on-copy-error behavior.
4. Corrected actual incremental config removal and re-addition both build and
   pass deep/strict signature verification. Final original config restored
   byte-for-byte; all 63 bundled web assets match the source build; logging none.

The eight synthetic config-bundling checks now assert the signing dependency;
original project fails that regression before any private config is opened.
Five scanner privacy checks pass. The final configured app was installed on the
paired iPhone; camera/model/cloud evaluation has NOT run in this preparation.
This is #75 scanner runtime plus packaging correction, not a claimed main pass.
Old unconfigured interim install was replaced before final launch/readiness.

## Physical camera handoff — first capture recorded; remaining checks pending

The camera cannot be operated through iPhone Mirroring:
https://support.apple.com/en-us/120421 . Physical aiming/capture and the camera
permission prompt require a person. Mac-rendered PDFs alone do not satisfy the
camera gate. No printing purchase or paid service is authorized; existing paper
or screen-displayed fixtures may be used, recording the actual input medium.

| Public fixture | Expected clauses | Required mask checks | Required keep checks | Actual camera result |
| --- | --- | --- | --- | --- |
| nda | 10 | 9 | 5 | Screen capture saved; user reported 10 clauses, 18,770 ms local masking, important values masked. Independently unscored: app force-closed before preview inspection. |
| freelance | 10 | 15 | 6 | First screen-camera scan independently inspected: 10 clauses; 18,370 ms; 14 ledger entries; 15/15 fixture mask checks and 6/6 keep checks by visual inspection. OCR signature surname variant also masked. |
| lease | 10 | 14 | 5 | Nov 29 first screen-camera scan inspected: 23,254 ms; 12 ledger entries; visual 14/14 mask, 5/5 keep; types 8/10. |
| offer-letter | 11 | 10 | 6 | Nov 29 first scan: 8 actual clauses; 15,778 ms; 12 ledger entries; visual 10/10 mask, 6/6 keep. Additional agreement-title overmask and paragraph grouping defect retained. |
| promissory-note | 9 | 14 | 5 | Nov 29 first screen-camera scan: 9 clauses; 17,819 ms; 13 ledger entries; visual 14/14 mask, 5/5 keep; types 7/9. |
| saas | 10 | 8 | 8 | Nov 29 first scan: 10 clauses; 21,538 ms; 9 ledger entries; visual 8/8 mask, 8/8 keep; types 5/10. |
| Expected total only | 60 | 70 | 35 | Not an observed acceptance total |

For each: one capture of samples/documents/<sample>.pdf, record paper/screen,
Save-to-text time, clause count, original versus misread values, then one local
Mask contract run. Inspect the entire preview against samples/<sample>.json;
record model status/coverage and forced scan-warning banner. Preserve every
failure without rescanning until green. Stop before Approve & analyze.

Once: camera cancellation must leave existing document intact; inspect device
logs for recognized text and app storage for leftover images. Static cleanup
checks are not proof of filesystem deletion on a real phone. Do not mark #62
complete until actual six-sample physical results and these checks exist.

NDA capture provenance: the user explicitly confirmed force-closing Clause Guard.
The default four-clause sample after relaunch is expected in-memory state loss,
not evidence of an OCR or masking regression. Original preview is unavailable;
mask/keep scores, coverage/banner wording, Save-to-text latency and OCR misreads
remain unverified. No repeat scan or cloud approval was performed. Remaining
captures must stay open after Save so Mirroring can inspect the first result.

### Freelance first physical screen-camera result

User completed capture/Save and left the app open. Mirroring initially needed
reconnection; the saved ten-clause document was preserved. One local masking run
only: 18,370 ms and 14 replacement ledger entries. The count is not the number of
fixture checks: full party/address placeholders cover multiple expected strings.
Visually inspected all ten preview clauses: 15/15 expected sensitive-string
checks masked and 6/6 required terms retained (Client, Contractor, 15 days,
14 days, work made for hire, Exhibit A; the latter wraps across lines).

The scanned signature visibly reads “Hannah Kowalezyk” instead of the fixture's
“Hannah Kowalczyk”; its complete signature is masked as PARTY_D. Correctly read
name in Services is separately masked as PARTY_C. This is an OCR discrepancy,
not evidence that original-string absence alone means masking succeeded.
The warning reads “Check the scanned text before sending.” and explains that
misread names/numbers may escape masking. No partial-model/pattern-only warning
appeared; progress was observed across the ten-clause local run. Save-to-text
latency was not measured. No cloud approval, repeat capture or repeat masking.

Types observed: governing_law, other, other, payment, other, payment,
termination, other, other, other — 7/10 against the fixture. Title c1 was labeled
governing law; c5 payment details was other; c6 ownership was payment instead
of ip. Preserve these first-run quality failures; no general legal-accuracy claim.
Local evidence screenshots: /private/tmp/clauseguard-freelance-camera-{warning,
identities,financial,terms,signatures}-20261128.png. Not yet committed as image
artifacts. Cancellation/log/image-cleanup checks and four other captures pending.

### Lease first physical screen-camera result — November 29, 2026

Saved scan preserved with ten clauses; Apple Intelligence ready before run.
One local masking run: 23,254 ms, 12 ledger entries. Visually checked all ten
preview clauses: 14/14 fixture-sensitive values masked, 5/5 required terms
retained (Landlord, Tenants, 5 days, 21 days, Oregon). Both numeric amounts and
written-out security deposit masked. All signature names masked, including Wei
Zhang followed by a spurious OCR registered-mark symbol. Introductory closing
quotation mark in Tenants was read as an asterisk. The harmless OCR symbols
remain; no sensitive-value OCR miss observed in the inspected fields.

Warning: “Check the scanned text before sending.” with misread-name/number
explanation; no partial-model/pattern-only warning. Types: governing_law, other,
other, termination, payment, payment, other, governing_law, governing_law, other.
8/10 against fixture: title c1 and pets c8 incorrectly governing_law. Term c4's
termination is one of its accepted labels. No cloud approval, rerun, or repeat
capture. Save-to-text latency unmeasured. Raw/start/contact/signature and masked
warning/identity/financial/contact/signature screenshots retained locally under
/private/tmp/clauseguard-lease-camera-*-20261129.png.

Remaining untouched captures: offer-letter, promissory-note, SaaS. NDA remains
user-reported/unscored. Physical cancel/log/image-cleanup gates remain pending.

### Offer-letter first physical screen-camera result — November 29, 2026

Saved scan has eight clauses rather than fixture's eleven. Visual raw inspection
found closing contact paragraph, signatures, acceptance and employee ID present;
paragraph separation was lost and these became part of at-will c8. This is a
segmentation discrepancy, not a complete fixture-clause-count pass. Do not report
8/8 read as 11/11 fixture coverage or compare original type indices unchanged.
Apple Intelligence ready before run. One local mask: 15,778 ms, 12 ledger entries.
Warning says “Check the masked text before sending.” Includes mandatory scanned
text reading-error warning and “The on-device model returned a usable read of
every clause. Some names still need confirmation; check that each is masked
everywhere it appears.” No cloud approval, rescan, or repeated mask.

All ten expected sensitive-value checks visually masked, including contact
phone/email, return date, employee ID and repeated signature names. Six required
keep checks retained: the Company, Senior Data Engineer, 15%, 12 months, 4 years,
United States. However c7 additionally masks the generic agreement title
“Proprietary Information and Inventions Agreement” as NAME_2. This removes useful
contract meaning and is a content-quality failure despite the fixture keep score.
12,000 shares is also masked as an amount; not a required keep field.

Observed types across actual eight groups: other, governing_law, other, payment,
payment, non_compete, confidentiality, termination. Greeting c2 is incorrectly
governing_law. Last group combines at-will with contact/signature blocks, so no
original-eleven-clause taxonomy aggregate is claimed. Save-to-text time was not
measured. Evidence locally /private/tmp/clauseguard-offer-camera-*-20261129.png.
Two untouched captures remain (promissory-note/SaaS), plus cancel/log/storage.
NDA remains independently unscored. Scanner paragraph grouping and agreement
name overmask need follow-up after preserving the bounded first-run matrix.

### Promissory-note first physical screen-camera result — November 29, 2026

Saved nine-clause scan, Apple Intelligence ready. One local mask run completed
in 17,819 ms with 13 ledger entries. Visually inspected all nine masked groups:
14/14 fixture-sensitive-value checks masked and 5/5 required terms retained
(Borrower, Lender, 6.5%, 10 days, without penalty). Includes repeated surname,
guarantor identity/address, SSN, spaced bank account, routing number, written
principal and both dates. Scan warning “Check the scanned text before sending.”
with reading-error explanation; no partial/pattern-only warning. No cloud approval,
repeat capture or repeated masking. Save-to-text latency unmeasured.

OCR visibly changed FOR VALUE RECEIVED to POR VALUE RECEIVED and lost some
quotation marks around Borrower/Lender; these are retained in first-run evidence.
During inspection a Tab key intended for navigation inserted a tab inside
“payment”. Immediately removed with one Backspace before masking, then verified
restored payment text after dismissing focus. This was an operator correction,
not an OCR correction or unmodified-input claim. First mask activation required
dismissing text focus; no model run started until visible clause-1 progress.

Types observed: governing_law, other, payment, payment, payment, other, payment,
indemnity, other — 7/9 accepted fixture labels. Title c1 incorrectly governing_law;
prepayment c6 other instead of payment. Screenshots retained locally under
/private/tmp/clauseguard-note-camera-*-20261129.png. SaaS is the last untouched
capture. NDA remains user-reported/unscored; physical cancel/log/storage gates
remain pending. No aggregate six-sample physical acceptance claimed.

### SaaS first physical screen-camera result — November 29, 2026

Saved ten-clause scan; Apple Intelligence ready before run. One local mask:
21,538 ms, nine ledger entries. Visually inspected every preview clause: 8/8
fixture mask checks and 8/8 keep checks. Both company names and platform alias,
effective date, annual fee, privacy contact name/email and both signatories are
masked. Provider, Customer, GDPR, 99.9%, 36 months, 90 days, Netherlands and
Amsterdam remain readable. Scan warning “Check the scanned text before sending.”
with misread-name/number explanation; no partial/pattern-only warning. No cloud
approval, repeat capture or repeat model run. Save-to-text time unmeasured.

Types: governing_law, governing_law, governing_law, payment, governing_law,
confidentiality, confidentiality, termination, governing_law, other — 5/10 accepted
fixture labels. Incorrect governing-law labels: title c1, introduction c2,
subscription c3 and service levels c5. Liability c7 incorrectly confidentiality.
Preserve all failures; masking success is not legal classification accuracy.
Local evidence: /private/tmp/clauseguard-saas-camera-*-20261129.png.

Six first captures now reported, five independently visually inspected. NDA's
original result was lost to explicit user force-close and remains unscored.
Independently inspected fixture checks across five samples: 61/61 mask and 30/30
keep, with offer-letter agreement-title overmask outside the existing keep list.
Actual clause counts across inspected five: 47 vs expected 50; offer letter
merged closing paragraphs. These are bounded screen-camera/local results on
#75 scanner runtime plus packaging fix, not main/cloud/Android acceptance.
Physical cancellation, device log and storage/image-cleanup checks still pending.

### Physical scanner cancellation — November 29, 2026

User opened the physical camera and dismissed it with its top-left X (not a
text-labeled Cancel). Mirroring inspection afterward confirms existing SaaS raw
text and ten-clause document remain, with the original masked preview showing
nine ledger entries, 21,538 ms and the same scanned-text warning. No rescan,
mask rerun or cloud approval. Physical cancellation preservation passes by
user-performed dismissal plus independent post-dismissal UI observation.
Evidence: /private/tmp/clauseguard-camera-cancel-preserved-20261129.png.
Device log/storage privacy inspection remains a separate unfinished gate.

### Post-scan app-container inventory — November 29, 2026

Read-only CoreDevice recursive inventory of app.clauseguard succeeded on retry
following one connection-reset error: 101 entries, 33 regular files. Documents
has no child entries; tmp has no regular files (only empty WebKit directories).
No image/PDF filename suffixes found. Ordinary WebKit, Metal, preferences and
system SplashBoard snapshot cache (.ktx) entries exist. This is a bounded
post-cancellation inventory, not proof that opaque cache data or system-managed
snapshots never contain page/contract pixels, nor that scanner images were never
written transiently. No app data deleted, copied out, or settings changed.
Raw metadata stays local: /private/tmp/clauseguard-app-files-retry-20261129.json.
No device console log was captured during the six original runs; no installed
idevicesyslog/pymobiledevice3 tool was found. Do not claim runtime log cleanliness
from source review or disabled Capacitor logging. Log gate remains unverified.

### Repository refresh before publication — November 29, 2026

Main remains 7aa3b63; #75 still open at 23901fd. #62/#72 have no additional
comments since the requests above. New #79/9c72e7a prepares Android release
signing from ignored properties/environment and adds key hygiene checks. Read
its diff and stated validation. This supersedes the earlier “no signingConfig”
statement for that candidate only; main/#75 still do not have it. No real release
key/fingerprint is supplied by #79, and no compatible device is confirmed.
Request actual public SHA-256/keystore ownership and device facts before any
registration; no secrets in issues. No provider enabled or attestation relaxed.
The #79 implementation review/build is a separate next task, not claimed passed
by this scanner/signature report. GitHub connector writes still return 403;
reviewed source/evidence published through the existing authorized browser.
