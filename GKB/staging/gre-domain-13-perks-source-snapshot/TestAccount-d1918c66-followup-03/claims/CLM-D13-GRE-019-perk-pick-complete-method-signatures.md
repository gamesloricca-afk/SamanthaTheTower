# Claim — GRE PerkPick type #779 complete method-signature inventory

- Claim ID: `CLM-D13-GRE-019`
- Domain: `13 Perks`
- Subject: GRE PerkPick type #779 complete method-signature inventory
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata declarations only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-12-01
- Related records: `CLM-D13-GRE-004`, `CLM-D13-GRE-008`, `CLM-D13-GRE-013`

## Claim content

The GRE export declares 6 methods on PerkPick type #779. The complete available signatures are:

- `#6868 get_Wave():System.Int32`
- `#6869 set_Wave(value:System.Int32):System.Void`
- `#6870 get_Perk():System.Int32`
- `#6871 set_Perk(value:System.Int32):System.Void`
- `#6872 .ctor():System.Void`
- `#6873 .ctor(wave:System.Int32, perk:System.Int32):System.Void`

## Evidence

- `GRE/2/13_perks.json`, type record #779, complete `methods` array and parameter records.
- GRE source blob SHA: `0dfbc592dec429c7ef46371d9c9a5e451a4fe5bc`; inspected `TestAccount` commit `d1918c66c4a2d88656800515ef648124816680ec`.

## Limitations

- GRE provides metadata declarations, not method bodies or IL.
- Member names and signatures do not establish implementation, call order, side effects, formulas, caps, or live-game behavior.
- Metadata format v39 is not a game release/build version.
- The field type references for PerkPick members remain unresolved in the export.
- Constructors and accessors do not establish object lifecycle or when a PerkPick is created or changed.
