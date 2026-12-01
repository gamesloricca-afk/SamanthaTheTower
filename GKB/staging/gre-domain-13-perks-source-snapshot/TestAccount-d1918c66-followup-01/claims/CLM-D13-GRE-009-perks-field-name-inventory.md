# Claim — GRE Perks selected UI and state field names

- Claim ID: `CLM-D13-GRE-009`
- Domain: `Perks`
- Subject: GRE Perks type #778 selected UI and state field-name inventory
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata declarations only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE export lists the following selected UI and state field names on Perks type #778: `main`, `lab`, `perksPanel`, `newPerksContainer`, `autoPickPerkContainer`, `choicesPanel`, `autoPickOrder`, `perkLevel`, `perkMaxLevel`, `perkBenefitUpBase`, `perkBenefitUpIncrease`, `perkBenefitDown`, `perkDescription`, `perkActiveDescription`, `perkIcon`, and `optionIndex`.

## Evidence

- `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md`, section “Perks class declaration”, selected fields list.
- `GRE/2/13_perks.json`, type record #778 fields array.

## Limitations

- The list is a selected subset of the 72 declared fields, not a complete field inventory.
- Field names and metadata type references do not establish field purpose, UI behavior, value ranges, or update timing.
- The export does not include method bodies or IL.
- Metadata format v39 is not a game release/build version.
