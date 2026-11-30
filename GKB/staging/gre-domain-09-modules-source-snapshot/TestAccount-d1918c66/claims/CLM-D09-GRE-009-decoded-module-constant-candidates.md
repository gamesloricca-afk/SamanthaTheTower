# Claim — Decoded ModuleManager constant candidates

- Claim ID: `CLM-D09-GRE-009`
- Domain: 09 — Modules
- Subject: Decoded ModuleManager constant candidates
- Claim type: `OBJECTIVE`
- Verification status: `HYPOTHESIS` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE export records decoded candidates on `ModuleManager`, including `INVENTORY_LIMIT = 350`, `PITY = 150`, `RARE_PITY = 10`, `MODULE_DROP_COOLDOWN = 5`, `ASSIST_MODULE_SLOT_UNLOCK_COST = 1000`, `MODULE_BASE_PRESETS = 2`, and `NUM_DEFINED_MODULES = 53`.

## Evidence

- GRE source: `GRE/1/09_modules.md`, `ModuleManager` candidate decoded constants section.
- GRE audit: `GRE/AUDIT/39_domain_09_modules_complete_structural_audit.md`, decoded-candidate inventory; these values are not promoted to verified mechanics.

## Limitations

- All listed values are decoded candidates, not verified live-game constants.
- The names do not establish whether the values are active limits, UI defaults, historical values, or current runtime settings.
- No game release/build is established by GRE metadata format v39.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
