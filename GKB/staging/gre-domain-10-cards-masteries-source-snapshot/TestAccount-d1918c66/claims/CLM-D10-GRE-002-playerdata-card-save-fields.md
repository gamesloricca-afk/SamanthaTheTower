# Claim — PlayerData card and mastery save fields

- Claim ID: `CLM-D10-GRE-002`
- Domain: 10 — Cards and Masteries
- Subject: PlayerData card and mastery save-state declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `PlayerData` (type #873) with 836 fields, 1,674 methods, and 835 properties. Its card-related field declarations include `cardRegistries`, `cardLevel`, `cardCount`, `cardUnlocked`, `cardMasteryUnlocked`, `cardMasteryHasSeenNotification`, `cardActive`, `slotPresetCardAssignedBool`, `slotPresetCardInt`, `battleStartSlotCardAssignedBool`, `battleStartSlotCardInt`, `battleStartCardsSaved`, `cardsBoughtTotal`, `currentPreset`, `presetName`, and `refundedBastionCard`.

## Evidence

- GRE source: `GRE/1/10_cards_masteries.json`, type `PlayerData` (#873), exact JSON blob SHA `705c4d4b6d3fe8ecb6e82e158bb20fb8e371ca2d`.
- Audit: `GRE/AUDIT/22_domain_10_cards_masteries_full_json_metadata.md`, PlayerData card/mastery save-state field inventory.

## Limitations

- These are save-schema field declarations, not a player-specific save or proof of how each field is updated.
- The type is shared across domains; this claim does not define a separate Cards-only runtime class.
- GRE metadata format v39 is not a game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
