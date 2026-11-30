# Claim — Substat enum and SDK catalog source comparison

- Claim ID: `CLM-D09-GRE-006`
- Domain: 09 — Modules
- Subject: SubstatsCluster declarations versus SDK substat catalog
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `SubstatsClusterType` (type #712) with the labels `Attack`, `Defense`, `Utility`, and `Ultimate`, and `SubstatsCluster` (type #713) with 75 named identifiers. The pinned TheTowerSDK 0.14.1 model contains 74 `MODULE_SUBSTATS_CLUSTER` rows and separately records one item missing from the published chart, as well as a `Poison Swamp - Chance` versus save-registry `Poison Swamp - Cooldown` label discrepancy. These are source-level representations whose exact enum-to-catalog mapping remains unresolved.

## Evidence

- GRE source: `GRE/1/09_modules.md`, `SubstatsClusterType` (#712) and `SubstatsCluster` (#713) sections; the companion export lists 75 identifiers.
- GRE audit: `GRE/AUDIT/39_domain_09_modules_complete_structural_audit.md`, SubstatsCluster inventory.
- SDK source: `src/data/modules/enums.data.ts`, `MODULE_SUBSTATS_CLUSTER` and related missing-from-chart records, pinned to commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK graph source: `src/knowledge/compartments/modules.ts`, `module.subEffect` node and source-level discrepancy notes.

## Limitations

- This claim records a source-level count and label comparison, not proof that a live-game substat is missing.
- The 75 GRE identifiers and the SDK's 74-row pool plus one missing-from-chart record are not assumed to be identical sets without a full mapping.
- The Poison Swamp label discrepancy is preserved; no winner is selected.
- SDK data is a supporting model, not automatic proof of live-game behavior.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
