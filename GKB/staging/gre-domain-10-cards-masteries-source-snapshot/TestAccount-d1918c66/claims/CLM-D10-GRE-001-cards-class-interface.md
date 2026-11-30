# Claim — Cards class interface and mastery declarations

- Claim ID: `CLM-D10-GRE-001`
- Domain: 10 — Cards and Masteries
- Subject: Cards class card and mastery interface declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `Cards` (type #181) with 185 fields, 63 methods, and 8 properties. Selected fields include `cardLevel`, `cardCount`, `cardRarity`, `cardUnlocked`, `cardActive`, `cardMasteryLabInts`, `cardMasteryUnlockCost`, `cardMasteryUnlocked`, `cardMasteryHasSeenNotification`, `slotsUnlocked`, `currentPreset`, and `cardsBoughtTotal`. Selected methods include `IsCardMasteryEnabled`, `UnlockCardMastery(int cardIndex)`, `ResetAllCardMasteries`, `CalculateAllCardDropRates`, `BuyCard`, `BuyCard10`, `SlotUnlock`, `CalculateNewSlotCost`, and `CalculateBenefits`.

## Evidence

- GRE source: `GRE/1/10_cards_masteries.json`, type `Cards` (#181), exact JSON blob SHA `705c4d4b6d3fe8ecb6e82e158bb20fb8e371ca2d`.
- Companion export: `GRE/1/10_cards_masteries.md`, `Cards` (#181) section.
- Audit: `GRE/AUDIT/22_domain_10_cards_masteries_full_json_metadata.md`, `Cards` type inventory and selected method signatures.

## Limitations

- The fields and method signatures are metadata declarations; they do not establish method-body logic or runtime card/mastery rules.
- Decoded constants on `Cards` remain candidates and are not promoted by this claim.
- GRE metadata format v39 is not a game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
