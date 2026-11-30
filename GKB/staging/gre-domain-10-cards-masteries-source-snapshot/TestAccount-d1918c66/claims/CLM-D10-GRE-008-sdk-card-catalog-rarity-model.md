# Claim — SDK card catalog, rarity odds, and milestone-gated cards

- Claim ID: `CLM-D10-GRE-008`
- Domain: 10 — Cards and Masteries
- Subject: TheTowerSDK card catalog and draw model
- Claim type: `OBJECTIVE`
- Verification status: `EXTERNAL-UNVERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The pinned TheTowerSDK 0.14.1 model contains 32 card templates and three rarity buckets. Its base draw-rate table is Common 80%, Rare 17%, and Epic 3% before rarity exhaustion. It separately lists five milestone-gated cards: Recovery Package Chance (Tier 2 Wave 750), Land Mine Stun (Tier 7 Wave 250), Nuke (Tier 11 Wave 10), Ultimate Crit (Tier 14 Wave 50), and Area of Effect (Tier 20 Wave 80). The SDK graph derives catalog counts from the shipped templates and records the rarity rates as source-model data.

## Evidence

- SDK source: `src/data/cards/data.ts`, `CARD_TEMPLATES`, `RARITY_CHANCES`, and `CARD_MILESTONE_UNLOCKS`.
- SDK graph source: `src/knowledge/compartments/cards.ts`, `card`, `card.rarity`, `card.rarityGrouping`, and `card.milestoneUnlock` nodes.
- SDK tests: `tests/data/cards.test.ts` and `tests/knowledge/mastery-vocabulary.test.ts`, catalog and mastery/catalog consistency checks.

## Limitations

- This is a version-pinned SDK model with mixed code and wiki provenance; it is not independently verified live-game draw behavior.
- The 80/17/3 rates are base rarity rates before exhaustion and must not be treated as every card's fixed effective probability.
- Milestone-gate applicability may vary by game version; no game version is assigned.
- SDK version 0.14.1 is not a game release version.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
