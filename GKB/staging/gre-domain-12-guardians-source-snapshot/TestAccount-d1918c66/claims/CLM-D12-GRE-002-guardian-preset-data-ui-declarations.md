# Claim — Guardian preset data and UI declarations

- Claim ID: `CLM-D12-GRE-002`
- Domain: Guardians
- Subject: GuardianPresetData and GuardianPresetsUI declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; declaration surface only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `GuardianPresetData` (type #400) with six fields and six properties: `unlocked`, `chipSlot`, `presetName`, `chipLevel`, `slotsUnlocked`, and `skinIndex`. Getter/setter declarations exist for all six properties. Resolved types include Boolean for `Unlocked`, String for `PresetName`, and Int32 for `SlotsUnlocked` and `SkinIndex`; the types for `ChipSlot` and `ChipLevel` remain unresolved. The type also declares `CreateDefault(index: System.Int32): GuardianPresetData` and `Reset()`.

The same metadata declares `GuardianPresetsUI` (type #414) with five fields, five methods, and a `GuildData` property. Its reviewed methods include `UpdateGuardianPresetsUI()`, `Button_SelectPreset(index: System.Int32)`, and `Button_HoldPreset(index: System.Int32)`.

## Evidence

- `GRE/2/12_guardians.json`, type indices #400 and #414.
- `GRE/AUDIT/25_domain_12_guardians_initial_audit.md`, sections 2, GuardianPresetData and GuardianPresetsUI.

## Limitations

- The types for `ChipSlot` and `ChipLevel` remain unresolved in this extract.
- These declarations do not establish the exact save schema, preset slot rules, unlock costs, application conditions, or reset behavior.
- Method names do not establish runtime preset-selection or hold-action semantics.
- GRE metadata format v39 is not a game release/build version.
