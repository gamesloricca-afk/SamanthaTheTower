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


## CP-004 — Structural contract and regression test authored
**Date:** 2026-12-06  
**State:** Two authorized test files committed; local Node.js execution evidence pending.

- Added `uap-structure-contract.mjs` for the pinned TowerSDK 0.14.1 UAP profile.
- Added `test-uap-structure.mjs` to check the published Loricca fixture's byte length, SHA-256, envelope, seven extractor domains, selected nested types, and fixture-specific edge cases.
- The contract distinguishes universal shape constraints from sample observations. 456 sdkRoot fields and sample collection counts are regression diagnostics, not general player limits.
- Null, empty array, number, boolean, string, object, and array distinctions are preserved. No normalization, flattening, inferred values, or mutation.
- No CI workflow was added; GitHub is repository storage, not the SJI upload/runtime engine.
- **Not yet claimed:** test script execution on Node.js, semantic correctness of SDK values, or game-version compatibility.

### Next
1. Execute `node test-uap-structure.mjs` in a local Node.js runtime with the pinned UAP artifact.
2. Fix any implementation/test failures without altering the raw UAP.
3. Only after a successful run, update checkpoint status to test-passed.


### Structural audit evidence — 2026-12-06
- Re-read the committed UAP from the repository and ran an equivalent JavaScript structural audit against its actual parsed content.
- **Result:** 13/13 checks passed; no errors.
- Verified the six-part envelope, SDK/source metadata, 456-field sdkRoot object, seven extractor domains, and selected nested types.
- Verified nullable and empty distinctions: `firstTradeOffPerkIndex=null`, `modules.shards.cannon=null`, and `cards.presetSlots=[]`.
- This does **not** mean the committed `test-uap-structure.mjs` has been executed by Node.js. Its local CLI run remains pending.
