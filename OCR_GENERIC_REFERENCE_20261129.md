# Wrapped generic-reference correction — November 29, 2026

## Independent work while merges await authorization

Base: #77 / 4bdb74f7beb3720f18bb4db7dc65590bb1ac16fe.
Source correction: 311bb3b. No GitHub merge or main change.

#77 protects contextual generic agreement captions, but its caption and document-
action matching stopped at a single OCR line break. Six added end-to-end masking
cases fail before correction: a wrap after the action, after standard, or inside
the descriptive caption, each with the model available or patterns-only. The
caption becomes NAME placeholders, losing useful contract meaning.
Original control: /private/tmp/clauseguard-ocr-generic-before-20261129.log.
These are synthetic OCR-text regressions, not a replay of the lost phone boxes.

## Correction and privacy controls

Process each paragraph independently. Within it, replace each CR/LF with one
space for contextual matching only. Replacement keeps string length unchanged,
including CRLF and preceding Unicode, so exclusion ranges still refer to the
original text. The actual masked-preview text is not normalized or rewritten.
Captured paragraph separators advance the original offset and never lend a
document action to the next paragraph.

Retain the bounded caption vocabulary and document-action requirement. A private
stem such as Northwind is still masked. A corporate suffix or explicit quoted
alias after a descriptive-looking caption prevents exempting that caption's
visible prefix: it could identify a private company or named document. Independent
occurrences outside the established context still prevent exemption.

A newly added company-lookalike control caught an unsafe intermediate exemption
while implementing line wrapping. It was corrected before publication, never
used with a provider or real document. No broad title/name allowlist is added.

18 added cases cover:
- Eight real-engine preview checks for wrapped generic captions, with model
  stand-ins and patterns-only, including CRLF and a later Unicode-offset paragraph.
- Six real-engine private-name checks: private document stem, company suffix,
  and explicitly defined alias, each with model available/unavailable.
- Three paragraph-boundary checks (LF, whitespace-only blank line, CRLF), each
  checking both separated action and separated caption, plus independent mention.

## Verification

Isolated branch: 453 web + 213 engine = 666 tests pass; all three workspace
checks and production build pass. No provider run; the model is a stand-in in
these regression tests. Existing private-title/alias/ambiguity/approval tests pass.

Applied cleanly to the preserved full integration/scanner trial. Combined source
c12e32411c1e6eb630cbeb01cd157af62becddfd: 550 web + 219 engine = 769 tests pass;
three typechecks/build, nine Firebase checks, nine engine-integration checks and
five scanner privacy checks pass. Regex source and direct tests match the isolated
candidate; mask.test.ts retains both the native and these additional controls.
Existing >500 kB web chunk advisory retained. No new native SDK build/device run.

Logs: /private/tmp/clauseguard-ocr-generic-{engine,web,types,build}-20261129.log
and /private/tmp/clauseguard-ocr-generic-combined-20261129.log.

## Handoff and remaining gates

This is a follow-up for Likhil's #77 adoption review, not permission to merge it.
The user is checking teammate merge authorization; all GitHub merges remain
pending. Original first camera outcomes, the eight-clause offer and type errors
remain unchanged. Scanner paragraph #82, actual accepted-main freeze, physical
OCR/content checks, device logs, Android readiness and web/cloud/Hosting acceptance
remain separate. No live model/cloud call, paid service, billing/provider/access
change, signing identity, deployment or deletion of existing work.
