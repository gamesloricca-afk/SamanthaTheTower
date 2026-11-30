# Claim — SDK module merge model and unresolved guide discrepancy

- Claim ID: `CLM-D09-GRE-010`
- Domain: 09 — Modules
- Subject: SDK module merge model versus community-guide table
- Claim type: `OBJECTIVE`
- Verification status: `CONFLICTING` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The GRE metadata declares ModuleManager merge and unmerge interfaces. The pinned TheTowerSDK 0.14.1 source preserves both a `MODULE_MERGE_RECIPES` code model and a separate `MODULE_MERGE_COST_PER_COMMUNITY_GUIDE` table; the SDK source explicitly notes that the community-guide table does not reconcile with the code model. The two representations must remain side by side until their source scope is resolved; no in-game winner is selected.

## Evidence

- GRE source: `GRE/1/09_modules.md`, ModuleManager #703 declarations `IsMergeValid`, `CanBeMerged`, `Unmerge`, `Merge`, and `CalculateAutoMerge`.
- SDK source: `src/data/modules/merge.ts`, `MODULE_MERGE_RECIPES` and `MODULE_MERGE_COST_PER_COMMUNITY_GUIDE`, pinned to commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK test: `tests/data/module-merge.test.ts`, which tests selected constraints of the SDK code model; it does not reconcile the community-guide table.

## Limitations

- This is an unresolved source-model discrepancy, not a verified in-game merge rule conflict.
- No merge recipe or community-guide value is selected as the winner.
- A canonical conflict record and a complete side-by-side reconciliation are still required before publication.
- SDK version 0.14.1 is distinct from game version.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
