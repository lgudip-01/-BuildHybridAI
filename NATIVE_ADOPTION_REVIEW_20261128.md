# Native adoption/deadline review — November 28, 2026

## Scope and frozen inputs

- #75: 23901fdaa7aa14caa5e0c62e625f59a612c46d64, native/mobile chain and camera
  on main 7aa3b637f9651d0cd9705aa6f7f41d86fff2b79e.
- #76: 34f33da616831e3463518287250cfc6aaacad374, three-file analysis deadline
  follow-up on #75. Original isolated stack passes 681 web/engine tests,
  three workspace typechecks and production build in this review.
- #77: separate web quality candidate; not yet adopted on main. Its prior model
  measurements do not establish acceptance of this native stack.

The Cloud AI review inspected startup/vault setup, masked request projection,
approval/current guards, actual source pinning, validation/restoration, logging,
local-read deadlines and camera text/error boundaries. #75 retains vault-key
setup before expiry purge, truthful model-read counts, and the native system-bar
and scanner setup. Raw model reads remain on-device; only approved masked clause
projection reaches analysis. Native chat remains release-blocked. Camera image
cleanup is source/static-check evidence, not a physical filesystem audit.

## Confirmed #76 defect and narrow correction

#76's timer installs a local-model fence only when pendingLocalRead is empty.
If another operation already owns that slot, the timed-out analysis is not
tracked. When the earlier operation settles, the model becomes available even
though abandoned analysis may still occupy Apple/Nano. A subsequent local read
can queue behind it, reintroducing the stuck-model problem.

Two new real-approved-batch regressions fail on original #76:

1. Start fallback-capable analysis, start a separate masking read before the
   analysis deadline, let both callers time out, then settle only the masking
   read. Original code reports available while analysis still runs.
2. Dispatch two fallback-capable analyses before either times out. When both
   deadlines fire, only the first is recorded. Its completion reports available
   while the second still runs, across NativeBridge instances.

Correction: whenever a potentially-device analysis times out, join its actual
native promise with the current fence using Promise.allSettled, then release
only if that aggregate is still the current fence. Both resolution and rejection
release completed work; finishing one operation cannot clear another's fence.
No SDK cancellation is claimed. The existing 135-second unpinned / 75-second
pinned caller budgets, skip-rest behavior, source pinning, fixed error messages,
approval/validation and native code remain unchanged. This protects abandoned
operations; it does not introduce a general scheduler for all active analyses.

## Verification and limits

- Original #76: seven deadline tests pass; both new interleaving regressions fail
  with available instead of unavailable. Corrected source: all nine pass.
- Corrected stack: **683 web/engine tests**, three typechecks and production
  build pass. No dependencies, native SDK/version or configuration changes.
- Existing native checks pass: scan privacy, bridge logging, iOS analysis JSON,
  iOS config bundling, native source guards, on-device error sanitization and
  shared contract parity (using node --experimental-transform-types).
- No cloud/model call, camera activation, device installation, signing change,
  billing/payment, permissions or deployment. Real native builds and simulator
  evidence from Aarush's #75 remain credited separately, not rerun or relabeled
  as this review's physical-device evidence.

## Compatibility with web adoption

An isolated trial combines corrected runtime 21f7a27 with #77's exact published
4bdb74f7beb3720f18bb4db7dc65590bb1ac16fe. Source merges without conflicts;
PROJECT_EXECUTION.md alone conflicts and both append histories are retained.
The complete trial passes **745 web/engine tests**, all three typechecks and
production build. In particular the shared mask contains both model-read
coverage/timeout fallback and the web contextual alias fixes. This trial is not
published as a replacement for either owner's PR or merged into main; it is
compatibility evidence, with no phone/provider run or acceptance claim.

## Next gates

- [x] Inspect and independently check the exact native adoption/deadline stack.
- [x] Reproduce both fence races and verify the minimal follow-up.
- [ ] Owner adoption of the fix with #75/#76; keep original branches intact.
- [ ] Coordinate #77 web-quality adoption with native work before freezing a
  combined accepted revision; preserve model-read coverage and main's safety fixes.
- [ ] Genuine local masking and approved masked cloud checks on actual merged
  main/device, refreshed no-cost/billing prerequisites first. Preserve failures.
- [ ] Physical Android capability, native chat release gate, platform attestation,
  camera/paper scoring and submission remain separate. No paid membership or
  billing path is authorized. #67's earlier local iPhone SaaS result remains
  branch-only evidence; do not repeat it merely to obtain a better score.
