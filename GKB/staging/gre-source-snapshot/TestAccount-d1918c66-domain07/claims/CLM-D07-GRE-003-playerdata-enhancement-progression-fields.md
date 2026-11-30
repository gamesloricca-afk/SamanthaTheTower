# Claim — PlayerData enhancement progression and spending field declarations

- Claim ID: `CLM-D07-GRE-003`
- Domain: 07 — Workshop Enhancements
- Subject: PlayerData enhancement progression and spending field declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D07`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The Domain 07 GRE metadata declares `PlayerData` fields for Attack, Defense, and Utility enhancement levels (`enhancementLevel`, `enhancementDefenseLevel`, and `enhancementUtilityLevel`), corresponding tier-unlock state, preset-specific copies of enhancement levels and tier unlocks, total enhancement coins spent with category breakdowns, and the enhancement buy multiplier.

## Evidence

- Exact source: `GRE/1/07_workshop_enhancements.json`, type `PlayerData` (type index 873).
- Companion export: `GRE/1/07_workshop_enhancements.md`, `PlayerData` section.
- Audit: `GRE/AUDIT/08_domain_07_workshop_enhancements.md`, section 3.
- Structural inventory: `GRE/AUDIT/46_domain_07_workshop_enhancements_complete_structural_inventory.md`.
- Evidence form: extracted player-state field declarations.

## Limitations

This is player-state schema evidence, not universal enhancement mechanics or a player-specific account value. It does not establish exact serialization, save migration, field usage, or whether the preset values map one-to-one to currently visible rows. Domain 07 reuses the same `PlayerData` type index as Domain 06; do not create a duplicate PlayerData entity. GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: `CLM-D06-GRE-005`.
- Conflict ID(s): none.
- Relationship(s): none asserted.
