# Claim — GRE PerkPick member declarations

- Claim ID: `CLM-D13-GRE-008`
- Domain: `Perks`
- Subject: GRE PerkPick type #779 field and property declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata declarations only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE metadata export declares two fields on PerkPick type #779, named `wave` and `perk`, and two properties, named `Wave` and `Perk`. The `Wave` property has getter/setter methods `get_Wave` and `set_Wave`; the `Perk` property has `get_Perk` and `set_Perk`. The export also lists a parameterless constructor and a constructor with parameters `wave:System.Int32` and `perk:System.Int32`.

## Evidence

- `GRE/2/13_perks.json`, type record #779: fields, methods, and properties arrays.
- `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md`, structural inventory and PerkPick type row.

## Limitations

- The field type references for `wave` and `perk` are not resolved in this export; the constructor and property accessor signatures are the source of the stated parameter types.
- Constructor and accessor declarations do not establish object lifecycle, stored-value semantics, or when a PerkPick is created or changed.
- No perk-selection behavior is inferred.
- Metadata format v39 is not a game release/build version.
