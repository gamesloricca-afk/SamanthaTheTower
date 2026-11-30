# Claim — SDK card mastery effect and lab progression model

- Claim ID: `CLM-D10-GRE-006`
- Domain: 10 — Cards and Masteries
- Subject: TheTowerSDK card mastery effect levels versus lab levels
- Claim type: `OBJECTIVE`
- Verification status: `EXTERNAL-UNVERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The pinned TheTowerSDK 0.14.1 model distinguishes ten mastery effect levels (0–9) from nine mastery lab upgrade levels (1–9). Unlocking a mastery grants the level-0 effect before any lab upgrade. The SDK models 32 card masteries, one per catalog card, and a sequential lab time of 562.5 days to take one mastery from level 1 through level 9. The code tests verify the effect/lab level counts, level-0 indexing, one-to-one card/mastery mapping, and the lab-day total.

## Evidence

- SDK source: `src/data/cards/data.ts`, `CARD_MASTERY_LEVELS` and `CARD_MASTERY_EFFECT_LEVELS`.
- SDK source: `src/knowledge/compartments/cards.ts`, `card.mastery` assertions and level-index explanation.
- SDK source: `src/knowledge/compartments/masteries.ts`, `CARD_MASTERY_MAX_LEVEL`, `CARD_MASTERY_LAB_DAYS_BY_LEVEL`, `CARD_MASTERY_LAB_DAYS_TO_MAX`, and 32-entry mastery tables.
- SDK tests: `tests/knowledge/mastery-assertions.test.ts` and `tests/knowledge/mastery-vocabulary.test.ts`, including 10 effect levels, 9 lab levels, level-0 effect, one mastery per catalog card, and lab-day sum.

## Limitations

- This is a version-pinned SDK model, not independent verification of live-game behavior or current lab speed.
- The SDK source separately records mastery stone-cost tables; the current claim does not promote the total stone cost.
- No game release/build is inferred from SDK version 0.14.1.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none asserted.
- Relationship(s): none asserted.
