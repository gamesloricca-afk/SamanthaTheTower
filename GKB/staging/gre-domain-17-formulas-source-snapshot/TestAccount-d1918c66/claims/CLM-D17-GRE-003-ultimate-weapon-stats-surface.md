# Claim — CLM-D17-GRE-003

- Claim ID: `CLM-D17-GRE-003`
- Domain: `17 — Formulas and Calculations`
- Subject: `ultimateWeaponStats.metadataSurface`
- Claim type: OBJECTIVE
- Verification status: VERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/17_formulas_calculations.json`; `GRE/2/17_formulas_calculations.md`; `GRE/AUDIT/34_domain_17_formulas_calculations_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares `UltimateWeaponStats` (#1086) with 12 fields and a static constructor. The declared field names cover selected Ultimate Weapon damage, duration, cooldown, bonus-cost, angle-cost, and plus-cost exponent/scale values.

## Evidence

- Type #1086 is named `UltimateWeaponStats` and the structural audit records 12 fields and one static constructor.
- The companion audit lists fields including `ChainLightningDamage`, `SmartMissilesDamage`, `DeathWaveDamage`, `InnerLandMinesDamage`, `PoisonSwampDamage`, `PoisonSwampDuration`, `PoisonSwampCooldown`, `GoldenTowerBonusCost`, `SpotlightAngleCost`, `plusCostsExpHigh`, `plusCostsExpLow`, and `plusCostsMid`.
- JSON blob SHA: `b6cc574abe109730d7140ca8525a8d14e071144a`.

## Limitations

- VERIFIED applies only to the declared metadata structure and field names.
- The fields do not establish the values, cost equations, damage calculations, scaling rules, or runtime use of those values.
- The export does not include method bodies or IL.
- Metadata format v39 is not a verified game release/build.
