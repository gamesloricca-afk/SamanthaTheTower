# Project Checkpoint — SJI-SDK-UPLOADED-JSON-EXTRACTION-001

**Checkpoint:** CP-002  
**Date:** 2026-12-06  
**State:** SDK extraction completed; semantic compatibility review pending.

## Execution evidence
- Input: Project attachment `Loricca-3dec2026.JSON`, 552,610 bytes.
- Runtime: Node.js v22.16.0.
- SDK: TheTowerSDK 0.14.1 browser ESM bundle from existing GitHub Actions artifact `SJI-TowerSDK-browser-bundle-0.14.1`.
- Source commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK reader: returned root object, 456 root fields.
- Version tuple: ExportVersion 1 / VersionNumber 1301 / DataVersion 35.
- Extractors: all seven returned successfully; no thrown extractor errors.
- Warning arrays: Workshop 0, Modules 0, Cards 0, Labs 0, Relics 0.
- Battle History: 14 records, spanning 2026-11-17 through 2026-12-02.
- SDK wrapper compatibility label: `UNVERIFIED_GAME_VERSION`.

## Extractor output counts
- Workshop: 48 workshop stats; 18 enhancement stats.
- Modules: 190 inventory records; 8 slot records (4 primary + 4 assist; assist Cannon slot empty).
- Cards: 40 card definitions; 31 unlocked; 16 active; 5 mastery unlocked; 16 equipped.
- Labs: 260 research records; 5 active queue entries; 1,975 researchesComplete as reported by the source/SDK mapping.
- Perks: 8 banned indices; 34 auto-pick order entries.
- Relics: 350 records; 224 unlocked; 5 profile relic indices.
- Battle History: 14 records.

## Observations requiring review, not defect declarations
- Workshop reports one decoded preset object while presetNames contains five labels.
- Cards reports zero presetSlots while it reports 16 equippedCards.
- Modules reports an empty assist:Cannon slot and null shard balances for four shard categories plus rerollCurrency.
These may be schema/version semantics, not parser defects. No conclusion is made without checking the exact source fields and SDK implementation.

## Next actions
1. Compare version tuple 1/1301/35 with the existing SJI registry (currently known structural-only support for 1/1262/32).
2. Inspect the exact SDK mappings for the observations above and record whether they are expected for this version.
3. Keep game-version compatibility unverified until supported by evidence.
4. Request separate authorization before changing version support, schemas, or adapters.

## Privacy / governance
The player save was processed locally and was not uploaded to GitHub. No existing project files outside this task folder were changed. No branch was created.


## CP-003 — Authorized UAP template artifact verified
**Date:** 2026-12-06  
**State:** Published artifact verified; semantic compatibility review remains pending.

- Project Owner granted one-time authorization to publish the complete Loricca TowerSDK UAP as a test case and UAP template.
- Repository artifact: `Loricca-3dec2026-TowerSDK-UAP-0.14.1.json`.
- Size: 579,502 bytes.
- SHA-256: `c3fb29663c7601a0186b68c81fcb59587e999f5be76afeb77b73d256651226ba`.
- Git blob SHA: `6700c7b3a0ddaa1a466df49b4e66de4db296c9b8`; independently matches `git hash-object` of the local artifact.
- The file contains the SDK UAP envelope, 456-field sdkRoot, and seven extractor outputs.
- The original player save JSON was not uploaded.
- The exception is limited to this named test case/template. Other player data remains private unless separately authorized.
- Semantic compatibility for export tuple 1/1301/35 remains unverified; successful extraction and artifact identity do not establish semantic correctness.

### Next
1. Use this artifact as the concrete UAP shape/template reference for SJI test design.
2. Keep raw SDK output immutable; interpretation and test expectations must be separate.
3. Obtain separate authorization before publishing any other player-derived data or expanding scope.
