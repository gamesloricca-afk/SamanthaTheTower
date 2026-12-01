# Claim — GRE PlayerData #873 Perks-related fields and property accessors

- Claim ID: `CLM-D13-GRE-017`
- Domain: `13 Perks`
- Subject: GRE PlayerData #873 Perks-related fields and property accessors
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata declarations only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-12-01
- Related records: `CLM-D13-GRE-006`

## Claim content

The shared PlayerData type #873 contains 7 Perks-related fields, 7 corresponding property declarations, and 14 matching getter/setter method declarations. Fields: `firstPerkIndex` (#9680), `firstTradeOffPerkIndex` (#9681), `bannedPerksIndex` (#9683), `autoPickPerk` (#9684), `perkLevel` (#9948), `perksPickedCount` (#9949), `perksPicked` (#9950). Properties and accessor indices:

- `FirstPerkIndex` (#1663): getter method #8367, setter method #8368
- `FirstTradeOffPerkIndex` (#1664): getter method #8369, setter method #8370
- `BannedPerksIndex` (#1666): getter method #8373, setter method #8374
- `AutoPickPerk` (#1667): getter method #8375, setter method #8376
- `PerkLevel` (#1930): getter method #8901, setter method #8902
- `PerksPickedCount` (#1932): getter method #8905, setter method #8906
- `PerksPicked` (#1933): getter method #8907, setter method #8908

Accessor signatures:

- `#8367 get_FirstPerkIndex():System.Int32`
- `#8368 set_FirstPerkIndex(value:System.Int32):System.Void`
- `#8369 get_FirstTradeOffPerkIndex():System.Int32`
- `#8370 set_FirstTradeOffPerkIndex(value:System.Int32):System.Void`
- `#8373 get_BannedPerksIndex():UNRESOLVED_TYPE_REF#13921`
- `#8374 set_BannedPerksIndex(value:UNRESOLVED_TYPE_REF#13921):System.Void`
- `#8375 get_AutoPickPerk():System.Boolean`
- `#8376 set_AutoPickPerk(value:System.Boolean):System.Void`
- `#8901 get_PerkLevel():UNRESOLVED_TYPE_REF#13921`
- `#8902 set_PerkLevel(value:UNRESOLVED_TYPE_REF#13921):System.Void`
- `#8905 get_PerksPickedCount():System.Int32`
- `#8906 set_PerksPickedCount(value:System.Int32):System.Void`
- `#8907 get_PerksPicked():UNRESOLVED_TYPE_REF#9204`
- `#8908 set_PerksPicked(value:UNRESOLVED_TYPE_REF#9204):System.Void`

## Evidence

- `GRE/2/13_perks.json`, type record #873, Perks-related `fields`, `properties`, and `methods` arrays.
- GRE source blob SHA: `0dfbc592dec429c7ef46371d9c9a5e451a4fe5bc`; inspected `TestAccount` commit `d1918c66c4a2d88656800515ef648124816680ec`.

## Limitations

- GRE provides metadata declarations, not method bodies or IL.
- Member names and signatures do not establish implementation, call order, side effects, formulas, caps, or live-game behavior.
- Metadata format v39 is not a game release/build version.
- PlayerData is a shared cross-domain type; these declarations are not exclusive to the Perks class.
- Property names and accessor signatures do not prove save serialization, persistence timing, or gameplay effects.
- Unresolved collection and array type references remain unresolved.
