# Claim — SDK card slot and mastery unlock threshold model

- Claim ID: `CLM-D10-GRE-007`
- Domain: 10 — Cards and Masteries
- Subject: TheTowerSDK card slot ceiling and mastery unlock threshold model
- Claim type: `OBJECTIVE`
- Verification status: `EXTERNAL-UNVERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The pinned TheTowerSDK 0.14.1 model sets the maximum active card-slot count to 28, of which 22 are purchasable with gems; its model treats the remaining six as earned through key upgrades. The SDK mastery model also uses 30 maxed cards as the card-count threshold for mastery unlock. The GRE `Cards` metadata contains decoded candidates with the same values (28, 22, and 30), but those GRE values remain candidates rather than independent proof.

## Evidence

- SDK source: `src/knowledge/compartments/cards.ts`, `card.slot` and `card.mastery` assertions; source references `MAX_ACTIVE_CARDS`, `MAX_ACTIVE_PAID_WITH_GEM_CARDS`, and `CARDS_MAXED_FOR_MASTERY`.
- SDK source: `src/knowledge/compartments/masteries.ts`, `CARD_MASTERY_REQUIRED_MAXED_CARDS` and card mastery unlock model.
- GRE source: `GRE/1/10_cards_masteries.json`, `Cards` (#181) decoded candidates `MAX_ACTIVE_CARDS=28`, `MAX_ACTIVE_PAID_WITH_GEM_CARDS=22`, and `CARDS_MAXED_FOR_MASTERY=30`; all are marked `DECODED_CANDIDATE`.

## Limitations

- This is an SDK model cross-reference, not live-game verification.
- The GRE decoded values remain candidates and are not promoted to VERIFIED.
- The exact Harmony key-upgrade path and current game-version applicability are not established by this claim.
- SDK version 0.14.1 is not a game release version.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
