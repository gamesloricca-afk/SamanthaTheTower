# Claim — ModuleManager interface surface declarations

- Claim ID: `CLM-D09-GRE-003`
- Domain: 09 — Modules
- Subject: ModuleManager inventory, merge, drop, reroll, and preset interfaces
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `ModuleManager` (type #703) with 110 fields, 294 methods, and 89 properties. Its selected method declarations include inventory retrieval (`GetAllModuleItems`), equipment (`EquipModule`, `UnequipModule`), merge and unmerge (`IsMergeValid`, `CanBeMerged`, `Unmerge`, `Merge`, `CalculateAutoMerge`), drops and rewards (`TryBossDrop`, `TryCarePackageDrop`, `GetCommonModuleDropChance`, `GetRareModuleDropChance`, `TryRerollShardsDrop`, `GetShardsReward`), module creation (`CreateModule`), banner purchases (`TryBuyModuleFromBanner`, `TryBuyModuleBulkFromBanner`), presets (`ApplyModulePreset`, `ApplyPreset`), and level migration (`MigrateModuleLevelsToSlots`).

## Evidence

- GRE source: `GRE/1/09_modules.md`, `ModuleManager` type #703 method inventory.
- GRE audit: `GRE/AUDIT/39_domain_09_modules_complete_structural_audit.md`, `ModuleManager (#703)` section.

## Limitations

- Method names and counts do not establish algorithms, merge recipes, drop rates, reroll probabilities, costs, or purchase behavior.
- Assist Module-specific claims remain separately represented by existing canonical claims `GKB-MODULES-0001` and `GKB-MODULES-0002`.
- GRE metadata format v39 is not a game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
