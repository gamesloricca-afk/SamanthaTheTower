# Claim — PlayerData workshop progression and preset fields

- Claim ID: `CLM-D06-GRE-005`
- Domain: 06 — Workshop
- Subject: PlayerData workshop progression and preset field declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The Domain 06 GRE metadata declares `PlayerData` fields for workshop upgrade levels and tier unlocks, highest-ever unlocked tiers, workshop buy multipliers, total workshop upgrades and spending counters, free-upgrade totals, workshop preset selection and preset-specific levels/tier/spending data, tutorial flags, and Workshop Orb distance state.

## Evidence

- Exact source: `GRE/1/06_workshop.json`, type `PlayerData` (type index 873).
- Companion export: `GRE/1/06_workshop.md`, section `PlayerData`.
- Audit: `GRE/AUDIT/07_domain_06_workshop.md`, section 4.
- Structural inventory: `GRE/AUDIT/45_domain_06_workshop_complete_structural_inventory.md`; `PlayerData` has 836 fields, 1,674 methods, and 835 properties.
- Evidence form: extracted player-state field declarations.

## Limitations

This is evidence about fields declared in a player-state type, not a universal upgrade formula or a player-specific account value. It does not establish the exact serialization format, save migration rules, compatibility, or whether every field is actively used in the inspected binary. Do not import actual account values into universal GKB. The metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
