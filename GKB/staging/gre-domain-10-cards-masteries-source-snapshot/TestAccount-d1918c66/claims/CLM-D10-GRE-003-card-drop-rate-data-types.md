# Claim — Card rarity and drop-rate data structures

- Claim ID: `CLM-D10-GRE-003`
- Domain: 10 — Cards and Masteries
- Subject: CardRarity, CardDropRateData, and CardDropRateEntry declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `CardRarity` (type #175) with the labels `Common`, `Rare`, and `Epic`; `CardDropRateData` (type #183) with fields `Rarity`, `DropChance`, `CardName`, and `CardIcon`; and `CardDropRateEntry` (type #1038) with fields `cardIconImage`, `cardName`, and `dropChance`, plus methods `SetEntryInfo`, `HasStringInName`, and `.ctor`. `CardDropRatesMenu` is also present as type #1039 with 14 fields and 12 methods.

## Evidence

- GRE source: `GRE/1/10_cards_masteries.json`, types `CardRarity` (#175), `CardDropRateData` (#183), `CardDropRateEntry` (#1038), and `CardDropRatesMenu` (#1039).
- Audit: `GRE/AUDIT/22_domain_10_cards_masteries_full_json_metadata.md`, Card rarity and drop-rate UI type inventory.

## Limitations

- The `CardRarity` numeric assignments 0, 1, and 2 are decoded candidates and are not asserted as verified values.
- These declarations do not establish actual drop rates, probability weighting, or current draw behavior.
- GRE metadata format v39 is not a game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
