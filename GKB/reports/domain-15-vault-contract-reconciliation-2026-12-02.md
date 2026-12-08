# Domain 15 — Vault: canonical contract reconciliation

- Review date: 2026-12-02
- Target repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GKB HEAD inspected: `3ffb19e975fbf59ccd3c2036fe698b9b12956e2e`
- GRE source: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`
- SDK source: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph context: v3, generated 2026-10-15, readAgainstVersion v28.3.0

## Outcome

**D15 ingestion reconciliation is complete for the reviewed GRE + SDK snapshot. No additional canonical publication is required from the second Vault review packet.**

The earlier report `domain-15-vault-publication-blocker-2026-12-02.md` attributed the deferral of 17 repeated SDK candidates to `GKB/tests/canonical-domain-claims.test.mjs`. Reinspection of the current test file shows that it contains no Vault-specific assertion or fixed Vault record-count requirement. It generically validates every canonical claim against the schema and domain registry, validates storage under the matching domain, and checks unique claim IDs plus selected unrelated domain invariants. The asserted Vault-specific test blocker is therefore not supported by the current test source.

The second review packet is not a new set of 17 unique claims. Its 17 candidate assertions map to the same 17 canonical IDs already published from batch 01 (`CLM-D15-SDK-001`–`CLM-D15-SDK-017`). They must be treated as repeat submissions / exact existing canonical records, not published again. The three remaining non-publish decisions are retained as subject/duplicate reviews, and two unresolved game-origin assertions remain insufficient evidence.

## Canonical inventory verified at GKB HEAD

The current tree contains 40 Vault claim files:

- `CLM-D15-GRE-001`: 1 GRE metadata-inventory claim.
- `CLM-D15-SDK-001` through `CLM-D15-SDK-017`: 17 SDK model claims.
- `GKB-VAULT-0001` through `GKB-VAULT-0022`: 22 legacy source records.

The 22 legacy records are preserved unchanged, including their original `sourceRecord.decision=PENDING` and `sourceRecord.canonical=null` state. The 17 SDK claims preserve `thetowersdk@0.14.1` provenance and remain `EXTERNAL-UNVERIFIED`. The GRE inventory claim also remains `EXTERNAL-UNVERIFIED`; metadata v39 is not treated as a game release version.

## Reconciliation of the two SDK packets

### Batch 01 — `domain-15-vault-01-2026-12-01.json`

- 22 source assertions.
- 17 approved new candidates: already persisted as `CLM-D15-SDK-001`–`017`.
- 1 exact duplicate.
- 2 same-subject reviews.
- 2 unresolved game-origin assertions.

### Batch 02 — `domain-15-vault-02-publication-blocked-2026-12-01.json`

- 22 source assertions.
- 17 assertions repeat the same staging IDs and canonical IDs already represented in batch 01; classify these as `EXACT_DUPLICATE` against the current canonical claims. No second publication.
- 1 aggregate tier-multiple assertion remains `SAME_SUBJECT_REVIEW` because its 1/2/4 values are separately represented by the three per-tier claims.
- 1 assertion attached to Harmony but derived from Power remains `SAME_SUBJECT_REVIEW`; subject attribution is not silently corrected.
- 1 repeated all-tier Power key-cost assertion remains `EXACT_DUPLICATE`.
- 2 game-origin assertions remain `INSUFFICIENT_EVIDENCE`; no source-origin mapping is invented.

The original packet and its decision notes remain historical records. This reconciliation report supersedes only the incorrect explanation that the generic canonical-domain test prevents all additional Vault claims. It does not rewrite the old packet or silently change its decisions.

## Vault model observations retained (SDK evidence only)

- Power tree is represented with three tiers.
- SDK Power tree all-tier key cost is 4,560 Keys; tier-1-only cost is a distinct 960-Key scope.
- Power tier cost multipliers are 1× / 2× / 4×.
- Five named single-level upgrades and eleven catalog single-level node entries are different counting units.
- Power tree node arithmetic is 33 tiered + 11 single-level + 2 tier-gate entries = 46.
- Harmony tree is represented with 48 nodes and 24 distinct upgrade names.
- Harmony is represented with zero tiered-cost-array nodes and a total SDK catalog cost of 745 Keys.
- Repeated Harmony levels may share an upgrade name while remaining separate nodes.

These are statements about the pinned SDK model/catalog. They are not independent proof of live-game behavior and remain `EXTERNAL-UNVERIFIED`.

## Validation and current state

At the inspected HEAD, GitHub Actions reported SUCCESS for:

- GKB PR Regression — run `46924464288`.
- GKB Origin and SDK Compatibility Tests — run `46924464408`.
- GRE Structural Metadata Inventory — run `46924464489`.

The regression job completed the consolidated GKB validation, canonical integrity audit, GRE candidate triage/review packet generation, origin compatibility checks, SDK JSON Schema inspection, and actual SDK knowledge-graph validation. The origin job completed its SDK staging, catalog comparison, schema, origin registry, and source-mapping checks. The GRE job completed pinned GRE/SDK checkout verification, GRE staging, SDK assertion triage, structural inventory, and evidence-index generation.

The saved Vault integrity audit reports `PASSED_WITH_WARNINGS`, 0 errors, 7,416 warnings, and 4,988 informational findings; these are repository-wide findings, not Vault-only defects.

## Canonical result

- Vault files before/after this reconciliation: 40 / 40.
- Total canonical claim files before/after: 5,266 / 5,266.
- New canonical claims from this reconciliation: 0.
- Existing SDK claims retained: 17.
- Existing GRE inventory claim retained: 1.
- Legacy pending source records retained: 22.
- Schema changes: none.
- Validator changes: none.
- `main`: not modified.

The absence of new claims is intentional: all 17 distinct SDK claims in batch 01 are already persisted; batch 02 repeats those IDs and its remaining assertions are duplicates, same-subject reviews, or insufficient-evidence cases. D15 is therefore reconciled for this pinned source snapshot, with independent gameplay verification and the two unresolved source-origin assertions still open as knowledge gaps.


## 2026-12-09 addendum — MyTower node samples and SDK generated Vault v29 catalog

### Source snapshots and baseline

- GKB HEAD before this addendum: `4f5d0680a17e2dd5a50261f3ceb1bbdb4986eb46`; TestAccount HEAD: `45c4992d5e696796e239b744304cb8472d8afba2`; main HEAD: `eecda8f5d782496286fc04be671e586ca962ff0f` (not modified).
- SDK remains pinned to `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- MyTower `MyTower.App/Vault.md` blob `77fd02ac0a235edfe78acbe5e1fe3bf05422217a`.
- GRE `GRE/2/15_vault.json` blob `7aaf028a1a0e65569940bc05be53d317b59a09ea`; complete structural audit blob `e0a2f194a6821a271509d0a019241b2a6660426f`.
- SDK generated Vault data `src/data/generated/vault-v29.generated.ts` blob `003159e952af4a4f3f31ee07bf0c0e062da730d7`; source test `tests/data/vault-v29.test.ts` blob `484ee81f0f8490950339182d89dfa8d0871edbf6`.
- Pre-batch canonical baseline: 5,498 total claim files; 40 Vault claim files (1 GRE, 17 SDK graph claims, 22 legacy GKB records).

### MyTower node-page batch

- Batch `d15-mytower-vault-node-samples-2026-12-09`; four reviewed direct node-page captures:
  - `CLM-D15-MYTOWER-LIFE-SAVING-ORDERING-001`
  - `CLM-D15-MYTOWER-DAMAGE-CAP-SLIDER-001`
  - `CLM-D15-MYTOWER-WORKSHOP-ORB-ADJUSTER-001`
  - `CLM-D15-MYTOWER-GUARDIAN-RESPEC-DISCOUNT-001`
- Read-only duplicate guard: incoming 4; NEW_CANDIDATE 4; EXACT_DUPLICATE 0; VERSION_VARIANT 0; SAME_SUBJECT_REVIEW 0; POTENTIAL_TEXT_MATCH 0; existing count 5,498; invalid/unsupported 0.
- Publisher run `48126667223` SUCCESS: created 4, skipped 0, rejected 0, exact semantic duplicates rejected 0. Publication commit `b8d6b66e1e89e6c2ba784a4758188ebdbf3bba5a`.
- All four claim files were fetched from GKB and verified. They remain `EXTERNAL-UNVERIFIED`; no game version is assigned. No existing claim was overwritten.

### SDK generated v29 catalog batch

- Existing `sdk-domain-catalog-staging` adapter was extended to stage the three already-exported Vault v29 tree objects; its existing tests now cover the raw objects. The existing structural audit and SDK crosswalk were extended with explicit Vault handling. The crosswalk deliberately makes no inferred ID/label mapping from a tree-level aggregate to graph nodes.
- Batch `vault-catalog/decisions-01.json`: three reviewed tree-level raw exports:
  - `CLM-D15-SDK-V29-POWER-001` — 4 categories, 47 upgrades, 223 per-level key-cost entries.
  - `CLM-D15-SDK-V29-HARMONY-001` — 7 categories, 33 upgrades, 65 per-level key-cost entries.
  - `CLM-D15-SDK-V29-ENEMY-001` — 4 categories, 36 enemy-stat upgrades, 1,080 per-level key-cost entries.
- The full raw categories, node records, Vault IDs, dependencies, and per-level cost arrays are retained in each canonical `sourceRecord.sourceCatalogRecord`; these are three tree-level claims, not 116 separate claim files.
- Read-only duplicate guard: incoming 3; NEW_CANDIDATE 3; EXACT_DUPLICATE 0; VERSION_VARIANT 0; SAME_SUBJECT_REVIEW 0; POTENTIAL_TEXT_MATCH 0; existing count 5,502; invalid/unsupported 0.
- Publisher run `48127867825` SUCCESS: created 3, skipped 0, rejected 0, exact semantic duplicates rejected 0. Publication commit `8c6092fd7efccc780d833155335cd3eb366380f2`.
- All three claim files were fetched and verified. They remain `EXTERNAL-UNVERIFIED`; no applicable game version is assigned. The SDK package marker `v28.3.0` and generated data label `v29.0.0` are preserved separately. The source explicitly sets `VAULT_V29_VERIFIED=false`; no claim was promoted to VERIFIED.

### Validation, inventory, and remaining gaps

- MyTower publication validator: `npm run validate:gkb` passed 49/49; integrity audit sourceCount 5,502, 0 errors, 7,765 warnings, 5,243 info.
- SDK publication validator: `npm run validate:gkb` passed 49/49; integrity audit sourceCount 5,505, 0 errors, 7,768 warnings, 5,246 info.
- GKB Origin and SDK Compatibility run `48128455625` SUCCESS, including the Vault catalog structural audit and SDK crosswalk. GRE Structural Metadata Inventory run `48128456023` SUCCESS. GKB PR Regression rerun for the final adapter/test commit was not yet complete at the time this addendum was written; the publisher's full GKB validator had already passed 49/49.
- Canonical inventory: total 5,498 → 5,505 (+7); Vault 40 → 47 (+7). Current Vault composition: 1 GRE, 20 SDK (17 existing graph claims + 3 v29 raw catalog claims), 4 MyTower, 22 legacy GKB pending records. All 22 legacy records remain unchanged with `sourceRecord.decision=PENDING` and `sourceRecord.canonical=null`. No existing claim ID/file was overwritten or deleted.
- MyTower's four pages are representative examples, not a complete Vault catalogue. The SDK v29 data is not live-game verified: Harmony+Power's 80-node cross-check is against fan-made MyTower data, and the Enemy tree has only a limited Basic Attack level 1–3 spot-check. Preserve all three trees as EXTERNAL-UNVERIFIED.
- MyTower's crosswalk notes a newer Tower Hub v29.0.1 dedicated-page total of 72,987 Keys / 65 Harmony levels and a glossary total of 73,022 Keys / 67 Harmony levels. Direct retrieval during this review still exposed an older Tower Hub page snapshot last verified 2026-07-29, so the newer Tower Hub snapshot could not be independently confirmed. No Tower Hub value was imported as current and no winner was selected.
- GRE structural gaps remain: field-type references 0/1,274 unresolved; method return references 847/858 and parameter references 324/404 resolved. These are metadata coverage limitations, not game-behavior claims.

**Disposition:** Domain 15 is CLOSED for the inspected source snapshots with the verification, Tower Hub snapshot, and GRE structural gaps above documented. Next domain: **Domain 16 — Economy and Progression**. No schema change, no new adapter, and no change to main.
