# Claim — Decoded card and mastery constant candidates

- Claim ID: `CLM-D10-GRE-009`
- Domain: 10 — Cards and Masteries
- Subject: Decoded card and mastery constant candidates
- Claim type: `OBJECTIVE`
- Verification status: `HYPOTHESIS` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata records decoded candidate values on `Cards` and related enums, including `MAX_ACTIVE_CARDS = 28`, `MAX_ACTIVE_PAID_WITH_GEM_CARDS = 22`, `CARDS_MAXED_FOR_MASTERY = 30`, `MAX_REGISTRY_COUNT = 300`, and `CardRarity` candidate assignments `Common = 0`, `Rare = 1`, `Epic = 2`. The `CardID` and `DevPanelCards` numeric member assignments are also marked `DECODED_CANDIDATE`.

## Evidence

- GRE source: `GRE/1/10_cards_masteries.json`, `Cards` (#181), `CardRarity` (#175), `CardID` (#513), and `DevPanelCards` (#272).
- Audit: `GRE/AUDIT/22_domain_10_cards_masteries_full_json_metadata.md`, decoded-candidate and enum-context sections.

## Limitations

- All numeric values are decoded candidates, not verified live-game constants or save-index mappings.
- SDK source-model agreement on some values does not automatically promote the GRE candidates to VERIFIED.
- No game release/build is established by GRE metadata format v39.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
