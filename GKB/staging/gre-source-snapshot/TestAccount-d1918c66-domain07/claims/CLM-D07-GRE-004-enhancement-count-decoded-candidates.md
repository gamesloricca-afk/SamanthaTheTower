# Claim — Enhancement count decoded candidates

- Claim ID: `CLM-D07-GRE-004`
- Domain: 07 — Workshop Enhancements
- Subject: Enhancement count constants (decoded candidates)
- Claim type: `OBJECTIVE`
- Verification status: `HYPOTHESIS`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D07`
- Source version/ref: GRE metadata format v39; branch `TestAccount`; commit `d1918c66c4a2d88656800515ef648124816680ec`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The GRE Domain 07 audit records decoded candidate values of 6 for each of `ATTACK_ENHANCEMENT_COUNT`, `DEFENSE_ENHANCEMENT_COUNT`, and `UTILITY_ENHANCEMENT_COUNT`. These are candidate decoded constants only; they are not asserted as verified counts of currently available enhancement effects.

## Evidence

- Exact source: `GRE/1/07_workshop_enhancements.json`, type `Main` (type index 618), fields named `ATTACK_ENHANCEMENT_COUNT`, `DEFENSE_ENHANCEMENT_COUNT`, and `UTILITY_ENHANCEMENT_COUNT`.
- Audit: `GRE/AUDIT/08_domain_07_workshop_enhancements.md`, section 4, which labels the values `DECODED_CANDIDATE`.
- Companion export: `GRE/1/07_workshop_enhancements.md`, Main section.
- Structural inventory: `GRE/AUDIT/46_domain_07_workshop_enhancements_complete_structural_inventory.md`.
- SDK cross-reference: TheTowerSDK 0.14.1 has an 18-entry enhancement catalog, but that is an SDK model catalog and does not verify the live meaning of these GRE constants.

## Limitations

The metadata does not establish whether these values mean defined enhancement records, displayed rows, maximum unlocks, or another internal count. Do not infer a verified total of 18 current effects from these constants. The SDK catalog is supporting reference evidence only. GRE metadata format v39 is not a game release/build version.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
