# Source — TheTowerSDK 0.14.1, pinned Cards and Masteries source model

- Source ID: `SRC-SDK-THETOWERSDK-0141`
- Title/name: TheTowerSDK 0.14.1 — Cards and Masteries data/mechanics model
- Author/maintainer: TheTowerSDK repository maintainers
- Source type: SDK source code, model data, and tests
- Repository: https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a
- Version: `0.14.1`
- Inspected commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Package license: MIT (SDK code only; does not grant rights to upstream game data)
- Game version/build: Not established globally; per-source wiki dates and code comments are retained as context only.
- Source files inspected:
  - `src/data/cards/data.ts`
  - `src/mechanics/cards/costs.ts`
  - `src/save/cards/read.ts`
  - `src/knowledge/compartments/cards.ts`
  - `src/knowledge/compartments/masteries.ts`
  - `tests/mechanics/card-costs.test.ts`
  - `tests/knowledge/mastery-assertions.test.ts`
  - `tests/knowledge/mastery-vocabulary.test.ts`
- Access date: 2026-11-30
- Authority assessment: Direct evidence of what SDK 0.14.1 implements and models; card/mastery graph mixes code-derived catalog facts with wiki-derived source values and is not automatic proof of live-game behavior.
- Recency assessment: Exact package version and commit pinned; do not mix with other SDK versions.

## What this source supports

- The 32-entry card template catalog and the SDK's card-level/copy/gem-cost tables.
- The SDK's 0–9 mastery effect levels versus 1–9 mastery lab levels, one mastery per catalog card, and lab-time model.
- The SDK's 28 maximum card slots, 22 gem-purchasable slots, 30-maxed-card mastery threshold, 80/17/3 base rarity rates, and milestone-gated card model.
- The SDK save-reader's card-related save keys and card catalog resolution behavior.

## What this source does not support

- Automatic verification of live-game behavior or current game-version applicability.
- Treating SDK version 0.14.1 as a game release version.
- Treating GRE decoded candidate values as verified solely because the SDK model contains similar values.
- Treating base rarity rates as fixed per-card effective probabilities after rarity exhaustion.
