# Claim — CardID, DevPanelCards, and SDK catalog source comparison

- Claim ID: `CLM-D10-GRE-004`
- Domain: 10 — Cards and Masteries
- Subject: CardID and DevPanelCards enum contexts versus SDK card catalog
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `CardID` (type #513) with 35 fields including the underlying `value__` and `None` (33 named card labels), and `DevPanelCards` (type #272) with 33 fields including `value__` (32 named labels). Their member sets are not identical: `CardID` includes `InnerOrb` and `Cells`, while `DevPanelCards` includes `ExtraOrb` and `Bastion` but not `Cells` or `None`. The pinned TheTowerSDK 0.14.1 catalog contains 32 card templates, including `Extra Orb` and `Cells`. These are separate source catalogs and are not treated as one interchangeable enum.

## Evidence

- GRE source: `GRE/1/10_cards_masteries.json`, `CardID` (#513) and `DevPanelCards` (#272) declarations; all decoded numeric assignments are marked `DECODED_CANDIDATE`.
- Audit: `GRE/AUDIT/22_domain_10_cards_masteries_full_json_metadata.md`, enum inventory and decoded-candidate limitations.
- SDK source: `src/data/cards/data.ts`, `CARD_TEMPLATES` array, 32 entries, pinned to commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK graph source: `src/knowledge/compartments/cards.ts`, catalog count is derived from `CARD_TEMPLATES.length`.

## Limitations

- This is a source-level catalog comparison, not a resolved game-version conflict.
- GRE numeric enum assignments remain decoded candidates; no numeric ID mapping is promoted.
- The SDK catalog is a version-pinned model and is not proof of the current live-game card set.
- No game release/build is inferred from GRE metadata v39 or SDK package version 0.14.1.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
