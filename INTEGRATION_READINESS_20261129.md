# Integration readiness and Android signing correction — November 29, 2026

## Signing correction on #79

Base: #79 / 9c72e7ab180ca8e0a1b242c531e90a7460a7ab1b.
Runtime correction: e3a9b6c (one predicate plus explanatory comment).

Original configuration only validates missing fields when storeFile is set.
The actual-source Groovy harness fails against original source at presence-2:
storePassword alone returns UNSIGNED instead of a missing-field error. Preserved
local failure: /private/tmp/clauseguard-signing-before-20261129.log.

Now any nonempty signing value requests configuration validation. All four
values must be present; a missing key file still fails. No values continues to
produce unsigned configuration, preserving #79's intentional unconfigured path.
Existing signing DSL, environment-over-properties precedence and key handling
remain unchanged. No real keystore, password, signing certificate or Firebase
configuration was read or created. No signing or APK claim from this harness.

checkReleaseSigningBehavior.mjs executes the actual pre-android block of
android/app/build.gradle using GroovyShell, not a JavaScript rewrite of its logic.
Only Gradle's rootProject.file lookup and exception type are represented by
stand-ins. The Android DSL/plugin, SDK, APK signing and certificate verification
are outside this harness. An installed JDK/Groovy runtime is required; no download
or dependency is added. Local run used JDK 17 and the existing IDE Groovy runtime.

22 cases pass: all 16 signing-field presence combinations, empty properties,
blank values, full properties, alias-only properties, environment override and
missing file. Errors are checked for field names and absence of synthetic values.
The case fixtures live in temporary directories and are removed afterward;
the key marker is an empty file, not a cryptographic signing identity.

The original four signing hygiene checks and five scanner privacy checks pass.
README documents the new check and its limits. No payment, billing/API/provider,
private identity, enforcement, deployment or main change.

## Full integration compatibility trial

Isolated candidate source: 413cbdb4515e0dcfeeebae1d4861f96eccbd9ee1, local only.
Starts from the previously preserved #75/#76/#78 + #77 trial 69b54d1. Merges
#80/22c894ea448bb0a706ffbb64d3c76f7ef52fb6da, then #79 plus e3a9b6c.
Only conflict: PROJECT_EXECUTION.md append sections. Both complete histories
retained in their existing order; no runtime conflicts. Existing worktrees and
teammate branches preserved. Signing source/harness equal the tested fix exactly.

Independent final checks:
- 544 web + 201 engine tests = 745 passes.
- All three workspace typechecks and production web build pass.
- Nine Firebase and nine engine-integration checks pass.
- Four signing hygiene, five scan privacy, five bridge logging, eight iOS config
  bundling, iOS analysis JSON, 24 native source, four error and shared-contract
  parity checks pass.
- Actual iOS Debug simulator compilation with installed Xcode and resolved local
  SDK cache: BUILD SUCCEEDED. Signing disabled, no app/provider execution.
- All 63 web files in compiled App.app/public byte-identical to this build;
  bundled Capacitor loggingBehavior remains none.
- Working tree and whitespace checks clean; no private config/keystore tracked.

Build retains the existing >500 kB web chunk advisory. No Android SDK is installed
on this Mac, so no new Android APK build was run. Aarush's earlier four-build
#75/#76/#78/#77 trial remains separately credited, not relabeled as this revision.
No Release iOS build, actual-main run, real phone/model, native chat acceptance,
release attestation, cloud matrix or deployment was performed in this trial.

Local logs: /private/tmp/clauseguard-integration-{web-tests,engine-tests,types,
guards,build,ios-build}-20261129.log. Original failures and older evidence remain.

## Step 1 status and coordinated landing

Our implementation/review/compatibility preparation is complete. Step 1 of
DELIVERY_ROADMAP_20261129.md is not fully complete: owners have not adopted the
changes and no accepted-main SHA exists. Main remains 7aa3b63.

Aarush/Likhil: coordinate #75, #76 and #78, #77, #80 and #79 with this correction.
This fix stacks on #79; it does not replace its signing work or alter its branch.
Preserve all tracker append sections when landing. After adoption, freeze the
actual accepted SHA, verify the combined tree and run genuine web/device/cloud
acceptance there. No main merge is inferred or performed by this preparation.
Real release-key ownership/public fingerprint and Android device facts remain
external prerequisites. Paid iOS App Attest/store enrollment remains excluded.

Next roadmap package remains content/scanner quality, but do not claim accepted
release behavior or close step 1 while coordinated adoption is pending.
