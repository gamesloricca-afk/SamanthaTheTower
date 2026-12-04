# Project Progress — SJI-SDK-PARITY-AUDIT-001

**Status:** AUDIT CAPTURED — DOCUMENTATION ONLY  
**Last updated:** 2026-12-04

## Completed

- [x] Consolidated the user-provided additional audit findings with earlier static Python/SDK comparison findings.
- [x] Recorded the parity comparator Boolean/Number false-positive risk.
- [x] Recorded Python huge-integer-to-float overflow risk against JavaScript Number coercion.
- [x] Recorded the boundary between base raw observations and SDK typed extractors across domains.
- [x] Recorded Module Effects output omissions, unknown-effect fallback differences, and base-report integration gap.
- [x] Recorded adapter field-mapping omissions for later field-by-field reconciliation.
- [x] Recorded catalog duplicate-guard and catalog parity requirements without asserting actual duplicate rows.
- [x] Recorded inventory `_size` alignment and the still-unproven ownership predicate parity.
- [x] Preserved the prior direct-SDK findings for numeric coercion, Assist upgrade validation, migration-level representation, malformed IDs/locks, BOM and duplicate-key handling.
- [x] Distinguished confirmed source-level differences, static risks, user-reported findings, and cases requiring an SDK oracle.

## Pending — audit/evidence only

- [ ] Prove comparator behavior with Boolean-vs-Number reproducer.
- [ ] Execute overflow/numeric edge cases against Python and pinned SDK oracle.
- [ ] Complete field-by-field Modules/Assist/Migration/Effects parity matrix.
- [ ] Verify adapter mapping against the SDK output contract.
- [ ] Run catalog duplicate/schema/ID coverage checks against pinned SDK source.
- [ ] Compare inventory ownership predicates across boundary cases.
- [ ] Establish typed extraction coverage and parity for remaining SDK domains.

## Not performed in this task

- No parser, extractor, adapter, catalog, fixture, or test-source changes.
- No tests or runtime commands executed.
- No workflow or CI configuration changes.
- No ChatGPT upload runtime test.
- No player save data or player-specific values stored.
- No changes to branches other than the existing `TestAccount` staging branch.

## Evidence boundary

This is an audit record, not a parity result. Python base reader remains partial; typed Modules crosswalk remains separate and partial; full SDK parity and semantic parity are NOT PROVEN.

## 2026-12-04 — Function-level audit addendum captured

- [x] Recorded function-by-function differences for numeric coercion, rarity, effects decoding, primary/Assist migration, Assist type, and Assist upgrade.
- [x] Added concrete fractional-value examples showing potential wrong module identity, rarity, effect ID, Assist type, and level.
- [x] Recorded Assist upgrade accepted/rejected input matrix against the SDK's strict Number/integer/range validation.
- [x] Recorded migration behavior for absent/true migration flags, fractional values, and the JavaScript safe-integer boundary.
- [x] Distinguished the three SDK effects APIs and documented the save-decoder versus preview-decoder behavior.
- [x] Corrected the Effect ID 0 assessment: omission is aligned with `decodeModuleSaveSubstats()`.
- [x] Captured reported catalog comparison results: 52/52 named modules, 331/331 effects, and 74/74 clusters.
- [x] Updated parity classifications: `_boolean()` reported aligned; Unity List live-size handling aligned/nearly aligned; inventory eligibility reported aligned on normal inputs only.
- [x] Recorded BOM inconsistency, huge-integer overflow, type-aware comparator risk, and Module Extractor CI coverage gap.
- [ ] Independently reproduce the reported static differences and execute identical-input Python-vs-pinned-SDK oracle tests.
- [ ] Decide separately whether to authorize code fixes, test additions, report integration, or CI workflow changes.

**Scope:** documentation only. No implementation or workflow changes and no tests run. Catalog counts are reported audit results, not reverified by this capture.

## 2026-12-04 — Authorized P0 correction work

- [x] Corrected Modules fractional-number flooring.
- [x] Enforced strict Assist unique-effect upgrade type/integer/range validation.
- [x] Corrected primary and Assist migrated-level safe-integer semantics.
- [x] Hardened huge-integer numeric coercion and string BOM normalization.
- [x] Added recursive type-aware SDK oracle comparator and wired the parity runner to it.
- [x] Added synthetic regression cases for the corrected paths.
- [ ] Execute regression tests and pinned SDK oracle comparisons in an authorized runtime.
- [ ] Reassess remaining Effects output contract and integration items under a separate scope.
- **Status:** P0 code/test-source corrections authored; validation NOT RUN; full parity NOT PROVEN.

## 2026-12-04 — Effects output and catalog follow-up

- [x] Added SDK metadata fields and targetSubstatId to known effect records.
- [x] Added SDK-style unknown-effect fallback.
- [x] Added duplicate/schema/version/count guards to catalog loading.
- [x] Added synthetic regression cases for new effect output and catalog validation.
- [ ] Port exact pinned SDK canonical displayValue chart/formatter.
- [ ] Execute synthetic tests and pinned SDK oracle checks.
- Status: implementation follow-up ongoing; displayValue incomplete; tests NOT RUN; parity NOT PROVEN.
