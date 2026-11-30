# Accepted-main integration evidence — November 29, 2026

## Accepted source

- Main: `04388a1dbdff98c99fa181f843982d0664cff63b`.
- User confirmed teammate merge authorization before execution.
- Child corrections: #83 into #77, #78 into #76, #81 into #79, #82 into #80.
- Parent stacks: #76/#79/#80 into #75; #77 then #75 into main.
- All nine original PR heads are ancestors of main. Branches retained.
- Only PROJECT_EXECUTION.md append conflicts occurred. Both sides retained;
  all post-common-checkpoint histories verified as ordered subsequences. Earlier
  shared tracker wording reflects the previously documented #48 SDK build
  completion; no failure evidence was removed.
- All runtime/config/test files exactly match reviewed combined candidate
  c12e32411c1e6eb630cbeb01cd157af62becddfd. Differences are six root Markdown
  evidence/roadmap files. Original project folders and divergent branches untouched.

## Verification on actual main

Fresh detached worktree, offline dependency install; no live model requests.

| Check | Result |
| --- | --- |
| Web suite | 550 tests, 33 files passed |
| Privacy engine suite | 219 tests, 8 files passed |
| Core, engine, web typechecks | All passed |
| Web production build | Passed; existing >500 kB chunk advisory retained |
| Firebase wiring / engine integration | Passed |
| Scanner privacy / signing hygiene | Passed |
| Signing actual-source configuration | 22 cases including all 16 input combinations passed |
| iOS optional config bundling | 8 checks passed |
| Native bridge logging / JSON / source / error boundaries / shared contracts | Passed |
| iOS Debug simulator compile | BUILD SUCCEEDED; signing disabled |
| Bundled web assets | All 63 byte-identical to production build |
| Tracked working tree after build | Clean |

The initial sandboxed Xcode attempt could not write existing compiler caches.
Rerunning the same command with local cache access succeeded. No source fix or
security setting change. This build contains no private Firebase SDK config and
does not establish configured provider behavior, phone execution or attestation.

Local evidence is retained under /private/tmp/clauseguard-accepted-main-*-
20261129.log (web, engine, types, build, guards and ios-build). Public build
commands are the normal Vitest suites, workspace typechecks, web build and
existing mobile guard scripts. The iOS compile used generic/platform=iOS
Simulator, Debug and CODE_SIGNING_ALLOWED=NO with already resolved packages.

## Remaining scope

Roadmap step 1 is closed. Six packages remain in DELIVERY_ROADMAP_20261129.md:
physical content/scanner acceptance; accepted-source web/cloud/chat/offline;
Hosting; iPhone end-to-end/privacy; Android device/no-cost attestation; final
technical handoff. Source tests and simulator builds do not close those gates.

No deployment, cloud inference, API/provider activation, billing/IAM change,
release key creation, attestation weakening or paid enrollment in this step.
Hosting remains the earlier build. Fresh verified no-cost/billing/quota/App Check
prerequisites are mandatory before any live provider or deployment action.
