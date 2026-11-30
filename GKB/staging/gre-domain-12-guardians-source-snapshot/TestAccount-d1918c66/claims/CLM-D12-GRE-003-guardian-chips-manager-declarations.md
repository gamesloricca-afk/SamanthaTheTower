# Claim — GuardianChips manager interface declarations

- Claim ID: `CLM-D12-GRE-003`
- Domain: Guardians
- Subject: GuardianChips manager fields, properties, and method declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; declaration surface only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `GuardianChips` (type #413) with seven fields, 16 methods, and two properties: `GuildData` and `GuardianSlotsAvailable`. Reviewed method declarations include `GetCostToUpgradeBenefit(benefitIndex: System.Int32, currentLevel: System.Int32): System.Int32`, `CalculateTotalCostSpentForBenefit(benefitIndex: System.Int32, currentLevel: System.Int32): System.Int32`, `ResetGuardianChip(chipIndex: System.Int32)`, `CalculateTotalBitsSpentOnGuardianChipsAndSlots(): System.Int32`, `CalculateChipValues()`, `GetChipBenefitString(benefitIndex: System.Int32): System.String`, `GetNewSlotCost(): System.Int32`, both `GetBitsSpentOnSlotUnlocks` overloads, and `GetTotalBitsSpentOnGuardianPreset(preset: GuardianPresetData): System.Int32`.

The fields include modifier names/descriptions/icons, chip benefit data, benefit names/costs, and maximum chip levels.

## Evidence

- `GRE/2/12_guardians.json`, type #413, fields, methods, and properties.
- `GRE/AUDIT/25_domain_12_guardians_initial_audit.md`, section 2, GuardianChips.

## Limitations

- The declarations do not disclose formulas, resource units, exact costs, caps, reset effects, or method invocation order.
- Method and field names do not establish live-game chip benefit values or slot unlock costs.
- GRE metadata format v39 is not a game release/build version.
