# Source — TheTowerSDK 0.14.1, pinned source model

- Source ID: `SRC-SDK-THETOWERSDK-0141`
- Title/name: TheTowerSDK 0.14.1 — module data and mechanics model
- Author/maintainer: TheTowerSDK repository maintainers
- Source type: SDK source code and model data
- Repository: https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a
- Version: `0.14.1`
- Inspected commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Package license: MIT (SDK code only; does not grant rights to upstream game data)
- Game version/build: Not established globally; retain per-file comments such as `v28.3+` only as source context.
- Source files inspected:
  - `src/data/modules/levels.ts`
  - `src/data/modules/enums.data.ts`
  - `src/data/modules/merge.ts`
  - `src/mechanics/modules/assist-module-efficiency.ts`
  - `tests/mechanics/assist-module-efficiency.test.ts`
  - `tests/data/module-merge.test.ts`
  - `src/knowledge/compartments/modules.ts`
- Access date: 2026-11-30
- Authority assessment: Direct evidence of what SDK 0.14.1 implements and models; not automatic proof of current live-game behavior.
- Recency assessment: Exact package version and commit pinned; do not mix with other SDK versions.

## What this source supports

- The SDK's 15 display rarity labels and rarity-level-cap table.
- The SDK's 100% Assist Module slot-efficiency cap and 130% combined multiplier-efficiency cap, including test behavior.
- The SDK's substat pool and its separately tracked missing-from-chart/label discrepancies.
- The SDK's separate merge code model and community-guide table, including the unresolved discrepancy noted in source.

## What this source does not support

- Automatic verification of live-game behavior.
- Applying a model value to game versions not established by the source.
- Selecting a winner between the SDK merge recipe model and the separate community-guide table.
- Treating SDK version 0.14.1 as a game release version.
