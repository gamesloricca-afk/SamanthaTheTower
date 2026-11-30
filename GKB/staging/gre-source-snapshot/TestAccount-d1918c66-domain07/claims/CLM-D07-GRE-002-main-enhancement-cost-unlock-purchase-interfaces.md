# Claim — Main enhancement purchase, unlock, and respec interface declarations

- Claim ID: `CLM-D07-GRE-002`
- Domain: 07 — Workshop Enhancements
- Subject: Main enhancement purchase, unlock, and respec interface declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D07`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The Domain 07 GRE metadata declares enhancement-specific methods on the shared `Main` type, including `UpgradeEnhancementCostCalc`, `UpgradeUltimateEnhancementCostCalc`, `EnhancementAttackButton`, `EnhancementDefenseButton`, `EnhancementUtilityButton`, `UnlockEnhancementButton`, `UnlockEnhancementDefenseButton`, `UnlockEnhancementUtilityButton`, `WorkshopEnhancementRespec`, and `FreeWorkshopEnhancementRespec`.

## Evidence

- Exact source: `GRE/1/07_workshop_enhancements.json`, type `Main` (type index 618).
- Companion export: `GRE/1/07_workshop_enhancements.md`, `Main` method index.
- Audit: `GRE/AUDIT/08_domain_07_workshop_enhancements.md`, section 2.
- Structural inventory: `GRE/AUDIT/46_domain_07_workshop_enhancements_complete_structural_inventory.md`.
- Evidence form: extracted method declarations and the reviewed audit's enhancement method inventory.

## Limitations

Method names and signatures do not establish unlock thresholds, purchase order, cost formulas, discount stacking, rounding, actual stat effects, or respec refund behavior. Native method bodies and a complete call graph are absent from the inspected GRE evidence. The shared `Main` type is also represented in Domain 06; this claim adds enhancement-specific method detail and does not create a separate runtime class. GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: `CLM-D06-GRE-003`, `CLM-D06-GRE-004`.
- Conflict ID(s): none.
- Relationship(s): none asserted.
