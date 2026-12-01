# Claim — GRE PerkPick property accessor signatures

- Claim ID: `CLM-D13-GRE-013`
- Domain: `Perks`
- Subject: GRE PerkPick type #779 property accessor signatures
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata signatures only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE metadata records `get_Wave():System.Int32` (method index 6868) and `set_Wave(value:System.Int32):System.Void` (6869) for the `Wave` property on PerkPick type #779. It records `get_Perk():System.Int32` (6870) and `set_Perk(value:System.Int32):System.Void` (6871) for the `Perk` property.

## Evidence

- `GRE/2/13_perks.json`, type record #779 methods and properties arrays.
- `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md`, structural inventory and PerkPick type row.

## Limitations

- The signatures describe metadata accessors only; they do not establish when or why either property is read or written.
- The field type references remain unresolved in the export; this claim is limited to the accessor signatures.
- Metadata format v39 is not a game release/build version.
