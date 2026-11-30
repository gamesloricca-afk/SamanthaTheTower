# Claim — SDK card copy and gem-cost progression model

- Claim ID: `CLM-D10-GRE-005`
- Domain: 10 — Cards and Masteries
- Subject: TheTowerSDK card copy and gem-cost progression model
- Claim type: `OBJECTIVE`
- Verification status: `EXTERNAL-UNVERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The pinned TheTowerSDK 0.14.1 model defines card levels 1–7 and a cumulative copy requirement of 80 copies to max a card. It models 20 gems per copy, or 1,600 gems from level 0 to level 7. Its acquired-copy ladder is 1, 2, 5, 8, 12, 20, 32 (80 total); a separate presentation ladder is 1, 3, 5, 8, 12, 20, 32 (81 total) because the unlock copy is counted in the three-copy 2-star presentation requirement. The SDK code and test explicitly preserve this one-copy distinction.

## Evidence

- SDK source: `src/data/cards/data.ts`, `CARD_MAX_COPIES`, `CARD_COPIES_ACQUIRED_PER_STAR`, `CARD_COPIES_PER_STAR`, and `CARD_GEM_COST_PER_STAR`, pinned to commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK source: `src/mechanics/cards/costs.ts`, `CARD_LEVEL_COPY_REQUIREMENTS` and `cardLevelUpgradeGemCost`.
- SDK test: `tests/mechanics/card-costs.test.ts`, verifies level 0→7 costs 80 × 20 = 1,600 gems and the cumulative copy table.
- SDK graph source: `src/knowledge/compartments/cards.ts`, `card.level` assertions and explicit off-by-one explanation.

## Limitations

- This is a version-pinned SDK model, not independently verified live-game behavior.
- The 81-copy presentation ladder is not the number of copies actually acquired; use the 80-copy acquired ladder for cost calculations.
- No game release/build is inferred from SDK version 0.14.1.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
