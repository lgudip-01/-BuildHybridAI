# Scanner paragraph quality correction — November 29, 2026

## Problem and bounded evidence

The first physical offer-letter scan on #75 plus #80 packaging produced eight
clauses rather than eleven. Closing contact/signature content was present but
merged into the at-will group. Original evidence in #62/#80 remains unchanged;
no retry-until-green or replacement of the first result.

Original phone OCR line boxes were not retained. This correction is therefore
supported by a synthetic layout regression, not a replay of that exact photo.
Tall glyph boxes with compressed paragraph spacing can defeat the existing
1.55-glyph-height threshold. The synthetic letter tail becomes one clause on
old source instead of four blocks (term, return instructions, closing, acceptance).
Original failure preserved: /private/tmp/clauseguard-scan-paragraph-before-20261129.log.

## Correction

Keep existing OCR ordering, line-height paragraph detection, wrap/hyphen handling
and number-O repair. Add a conservative extra paragraph cue only when:
- At least three positive row gaps permit a typical line pitch estimate.
- The next gap exceeds 1.25 times that pitch.
- The preceding line ends at least 20% before the page's measured right edge.
- The next row returns near the measured left margin (within 10% of page width).
- The preceding line ends a sentence, or the next row starts an explicit form line.
- The preceding line does not end with a recognized short title abbreviation.

Unknown/nonpositive widths do not trigger this extra inference. No sample name,
contract wording, legal conclusion, model answer or network request determines a
boundary. All recognized text remains present; only paragraph separators change.

pageText accepts optional scanner-supplied paragraph starts. PDF import supplies
none and retains its old behavior. Passing the whole page once retains the same
page-wide wrap threshold; splitting it into separately rendered groups would
incorrectly join short signature/form lines and is not the final implementation.

Six additional cases: compressed letter tail plus controls for ordinary spacing,
full-width sentence endings, unfinished lines, abbreviations and missing widths.
Existing fragment-order, capitals, numbered headings, hyphens, numeric repair,
page joining, scan cancellation/error and forced-review checks remain covered.

## Verification

Scanner source: 9ee2451, stacked on #80/95f9d90.
- 29 scanner tests pass, including the original-source failing regression.
- Full branch: 490 web + 190 engine = 680 tests, three typechecks, build pass.
- Combined candidate: bb59045a58ba25f022bdfef801d518a636b3399e, based on the prior
  413cbdb integration trial (#75/#76/#78/#77/#80/#79 + #81 correction), applies cleanly.
- Combined: 550 web + 201 engine = 751 tests, three typechecks, production build,
  nine Firebase checks, nine engine-integration checks and five scanner privacy
  checks pass. Scanner source/tests match the isolated branch exactly.
- Existing >500 kB chunk advisory retained. No new native build or device run.

Local logs: /private/tmp/clauseguard-scan-paragraph-{web,engine,types,build}-20261129.log
and /private/tmp/clauseguard-scan-quality-combined-20261129.log.

## Other quality findings and next gates

#77 already contains contextual generic-agreement protection, private-name
counterexamples and clause-type-v2 prompt policy. Its regressions pass in the
combined candidate. Do not duplicate those source fixes, claim they fixed actual
Apple model classifications, or relabel the original phone scores. Phone-source
#75 lacked these improvements; their actual-device behavior remains unverified.

Step 1 owner adoption remains open. Step 2 implementation preparation advances,
but its physical content/segmentation acceptance is not complete. Coordinate
Aarush's scanner and Likhil's engine review, adopt the frozen candidate, then run
one justified bounded physical verification with OCR timing and console capture.
NDA remains independently unscored; runtime console/image-cache limitations remain.
Keep the forced scan warning and explicit cloud approval. No provider call,
activation, attestation/access, billing, signing identity, main merge, deployment
or change to original checkouts occurred in this task.
