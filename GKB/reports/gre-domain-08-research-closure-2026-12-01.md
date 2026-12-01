# Domain 08 — Research ingestion closure

- Date: 2026-12-01
- Canonical repository: `gamesloricca-afk/SamanthaTheTower`
- Destination branch: `GKB` (never `main`)
- GRE source branch: `TestAccount`
- GRE source commit: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata file: `GRE/1/08_research.json`
- GRE metadata blob: `945812fbf0e41de7239e1800cd5bef5c765c7c56`
- SDK package: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK package.json blob: `6956cab352e6af0b08932f753f83273186faa50a`

## Objective

Review Domain 08 GRE metadata and its evidence context, reconcile all source claims with canonical Research claims, import all supported declaration/candidate claims through the existing GRE staging, review, preview, publisher and validation pipeline, and verify persistence on `GKB`.

## Inspection

Reviewed:
- `GRE/1/08_research.json` and `GRE/1/08_research.md`.
- `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`.
- `GRE/AUDIT/49_gkb_post_gre_recheck.md`, `51_gre_package_structural_audit_closure.md`, and `52_gkb_gre_sdk_integration_readiness.md`.
- `GRE/3/IMPORTANT_CONSTANTS.md`, `GRE/3/MECHANISMS.md`, `GRE/3/manifest.json`, and `GRE/3/mechanism_evidence.json`.
- GRE evidence claim, conflict, domain, report, and source inventories. No Domain 08-specific record was present in `GRE/EVIDENCE/claims` or `GRE/EVIDENCE/conflicts`; those directories contained evidence records for other domains.
- All 48 pre-existing canonical Research claims. They are TheTowerSDK Knowledge Graph assertions with `EXTERNAL-UNVERIFIED` status.
- The existing GRE Domain 08 staging, review decisions, controlled preview, publisher report, canonical schema, and validators.

The GRE structural export contains 15 type records, 1,084 fields, 1,825 methods, and 850 properties. The 15 decoded constant candidates consist of 2 Lab fields, 11 ResearchCategory enum fields, and 2 LabClock fields.

The complete member-level inventory is persisted at:
`GKB/staging/gre-domain-08-research/gre-structural-inventory.json`.

## SDK cross-reference

At the pinned SDK commit, `package.json` confirms `thetowersdk@0.14.1`. The generated file `src/data/generated/labs-research.generated.ts` (blob `7b47834ff1badf085c27930107a57f7f489f3a65`) declares `LAB_RESEARCH_COUNT = 260`. This is useful corroboration for the GRE decoded candidate `RESEARCH_LIMIT = 260`, but it does not independently prove the live game's active research cap or the semantic meaning of the GRE field.

The existing canonical SDK claim `GKB-RESEARCH-0001` reports `slotCount = 250`; this is a distinct SDK Knowledge Graph assertion and is not silently equated with `RESEARCH_LIMIT`. Existing claim `GKB-RESEARCH-0038` reports a separately named Gold Box rush efficiency step of `0.015`; numeric equality with GRE's `LAB_RUSH_GOLD_BOX_DISCOUNT` does not prove semantic equivalence.

The SDK source is supporting evidence, not automatic proof of game behavior. SDK version and commit are recorded separately from the unknown GRE game version.

## Reconciliation

The original six GRE source claims were processed. Five (001–005) already existed in canonical GKB and were skipped by claim ID without overwriting their files. Claim 006 was newly published as a hypothesis.

A follow-up source snapshot added two further evidence-backed claims:
- 007 records the eleven decoded ResearchCategory numeric assignments as hypotheses.
- 008 records five auxiliary type declarations (CompletedLab, Step, LabClockLogger, LabFloating, and LabFloatingNotification). It verifies declaration presence only; no runtime behavior is inferred.

The original six-record staging matcher reported:
- SAME_SUBJECT_REVIEW: 6
- EXACT_DUPLICATE: 0
- VERSION_VARIANT: 0
- POTENTIAL_TEXT_MATCH: 0
- CONFLICT: 0
- comparisons: 11

The publisher separately confirmed that claims 001–005 already existed by canonical claim ID, and that claim 006 was a new candidate. The follow-up publisher created claims 007 and 008. No exact semantic duplicate was rejected and no conflict was created. No relationship edges were added because the available declarations do not establish one of the canonical relationship types.

## Canonical knowledge persisted

Canonical Research claims before this work: 53 (48 pre-existing plus GRE 001–005).

Canonical Research claims after this work: 56.

Net new persisted canonical claims: **3**.

Newly persisted claim IDs:
- `CLM-D08-GRE-006` — decoded Lab/LabClock constant candidates; `HYPOTHESIS`.
- `CLM-D08-GRE-007` — decoded ResearchCategory numeric candidates; `HYPOTHESIS`.
- `CLM-D08-GRE-008` — auxiliary Research type/member declarations; `VERIFIED` for declaration presence only.

Claims `CLM-D08-GRE-001` through `CLM-D08-GRE-005` remain present and were not overwritten.

## Implementation and validation

The existing GRE ingestion pipeline was used: staging, reviewed decisions, controlled import preview, canonical publisher, canonical record/search/integrity tests, and the full `npm run validate:gkb` suite.

Publisher results:
- Original Domain 08 batch: 1 created (006), 5 skipped because those claim IDs already existed, 0 rejected.
- Follow-up batch: 2 created (007, 008), 0 skipped, 0 rejected.

Validation:
- GRE staging and reviewed-claim safeguards: passed.
- Controlled preview and exact batch checks: passed.
- Canonical publisher: passed.
- Canonical record, search, integrity and retrieval checks: passed.
- Full `npm run validate:gkb`: passed.
- Canonical integrity audit: `PASSED_WITH_WARNINGS`, 0 errors. The eight Domain 08 GRE claims each retain one optional publication-date warning and one informational unknown-game-version finding; these are documented gaps, not schema errors.

Final GKB HEAD after publication: `52f4445df665789607177026beadc4615bb0ad13`.

Workflow runs:
- Original six-claim publication: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46577356962
- Follow-up publication of 007–008: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46578064894

Both publication workflows completed successfully. One-time authorization markers were removed by their workflows; append-only review history was retained.

## Remaining gaps

- GRE metadata format v39 is not a verified game release/build; applicable game version remains unknown.
- Native method bodies and a complete runtime call graph are not included in the GRE export.
- Exact Research catalog behavior, per-level benefits, costs, durations, prerequisite logic, and unlock behavior are not established by metadata declarations alone.
- Lab speed-up pricing, boost stacking, offline progression limits, and auto-queue rules remain unverified.
- The decoded enum values and four decoded Lab/LabClock values remain hypotheses, not verified live-game values.
- Publication dates for the GRE metadata source are not established.

## Next priority within Domain 08

Cross-reference the SDK's version-pinned research catalog, save reader, and formula implementations against the GRE declaration inventory; isolate which claims are source-code-derived versus community-curated data; and seek independent game-version evidence before upgrading any hypothesis. Do not advance to Domain 09 until these Research gaps are reviewed and recorded.
