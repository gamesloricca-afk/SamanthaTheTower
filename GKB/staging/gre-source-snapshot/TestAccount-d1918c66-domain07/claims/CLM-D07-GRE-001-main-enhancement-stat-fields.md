# Claim — Main enhancement stat and state field declarations

- Claim ID: `CLM-D07-GRE-001`
- Domain: 07 — Workshop Enhancements
- Subject: Main enhancement stat and state field declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D07`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The Domain 07 GRE metadata declares enhancement-specific fields on the shared `Main` type, including `damageEnhancement`, `attackSpeedEnhancement`, `criticalMultEnhancement`, `impetusEnhancement`, `superCritMultEnhancement`, `renderArmorMaxEnhancement`, `towerHealthEnhancement`, `towerHealthRegenEnhancement`, `defenseAbsEnhancement`, `landmineEnhancement`, `wallHealthEnhancement`, `orbSizeEnhancement`, `cashBonusEnhancement`, `coinsBonusEnhancement`, `cellsBonusEnhancement`, `allFreeUpgradesEnhancement`, `recoveryPackageEnhancement`, and `enemyLevelSkipEnhancement`. The audit also records enhancement level/max-level, tier-unlock, cost, buy-multiplier, and preset-related fields.

## Evidence

- Exact source: `GRE/1/07_workshop_enhancements.json`, type `Main` (type index 618).
- Companion export: `GRE/1/07_workshop_enhancements.md`, `Main` section.
- Audit: `GRE/AUDIT/08_domain_07_workshop_enhancements.md`, section 2.
- Structural inventory: `GRE/AUDIT/46_domain_07_workshop_enhancements_complete_structural_inventory.md`.
- Evidence form: extracted field declarations and the reviewed audit's enhancement field inventory.

## Limitations

These are declarations in a shared `Main` type, not proof of actual enhancement effects or runtime use. Domain 07 reuses the same `Main` type index as Domain 06; do not create a duplicate Main entity. The decoded `ATTACK_ENHANCEMENT_COUNT`, `DEFENSE_ENHANCEMENT_COUNT`, and `UTILITY_ENHANCEMENT_COUNT` values are candidates and are not asserted here. GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
