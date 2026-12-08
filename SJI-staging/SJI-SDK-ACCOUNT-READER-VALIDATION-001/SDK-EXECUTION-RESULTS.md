# SDK Execution Results

**Task:** SJI-SDK-ACCOUNT-READER-VALIDATION-001  
**Result:** SINGLE-FIXTURE EXECUTION PASS — THREE ADDITIONAL FIXTURES LOCATED, NOT EXECUTED  
**SDK:** TowerSDK 0.14.1  
**Source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Runtime and input handling

The initial Loricca Tool Export JSON attachment was processed locally through the pinned browser ESM bundle. The public bundle API `readSjiBrowserExport(Blob)` completed successfully.

| Check | Observed result |
|---|---|
| Python runtime | 3.13.5 |
| Node.js runtime | 22.16.0 |
| Input byte length | 569,556 |
| SDK name/version | `thetowersdk` / `0.14.1` |
| Normalized SDK root | Object; 456 top-level fields |
| Compatibility status | `UNVERIFIED_GAME_VERSION` |
| Source authority | `SUPPORTING_ONLY` |

## Initial typed extractor results — Loricca only

| SDK domain | Result shape | Count / structure | Warnings |
|---|---|---:|---:|
| `workshop` | Object | 48 workshop stats; 18 enhancement stats; 1 preset object | 0 |
| `modules` | Object | 235 inventory records; 8 equipped/slot records | 0 |
| `cards` | Object | 40 card definitions; 16 equipped cards; 5 preset names; 0 presetSlots | 0 |
| `labs` | Object | 260 research records; 5 active queue positions; 10 favorite-lab positions | 0 |
| `perks` | Object | 8 banned indices; 34 auto-pick order entries | n/a |
| `relics` | Object | 350 relic records; 5 profile relic indices | 0 |
| `battleHistory` | Array | 17 records | n/a |

The seven typed extractor calls returned without exceptions for Loricca. Where an extractor does not expose a warning array, the table uses n/a rather than implying a warning check was performed.

## Additional fixture discovery

Repository-tree inspection on TestAccount located these existing files:

| Player fixture | Path | Status |
|---|---|---|
| Tr3 | `fixtures/player-saves/tr3.json` | FOUND — SDK execution not yet performed |
| Tom | `fixtures/player-saves/tom.json` | FOUND — SDK execution not yet performed |
| VX | `fixtures/player-saves/vxibes.json` | FOUND — SDK execution not yet performed |

These are discovery facts only. No claim is made about their parsed contents, account progression, schema compatibility, or extractor results. No fixture file was changed.

## Important normalized-root observations from initial fixture

The SDK normalized source keys to its canonical field names (for example, `userName`, `currentTier`, `highestWaveThisTier`, `ultimateWeaponUnlocked`, and `ultimateWeaponOn`). This is the required naming convention for SDK-backed reporting; source-style PascalCase labels from a manual inspection must not be represented as SDK field names.

The normalized root includes direct fields beyond the seven typed extractor domains, including lifetime counters, current-round values, Ultimate Weapon and UW+ state, Bots, Guardian, Tournament, Events, global presets, and module presets. Their presence in the root does not mean every domain has been semantically decoded by a typed extractor.

## Reconciliation findings to carry forward

1. Root balance/progression values are available under normalized SDK field names. Their report presentation must cite those exact field names and distinguish current balances from lifetime counters and round-local values.
2. `highestWaveThisTier` is an array. Tier/index semantics must remain explicitly unverified until the SDK/source contract establishes the offset.
3. Workshop typed output reports a single decoded preset object while the root exposes five workshop preset names. Do not infer the other preset contents from the active preset.
4. Cards typed output reports five preset names and 16 equipped cards, but `presetSlots` is empty. Resolve this representation before asserting the contents of any named preset.
5. Module extraction returned 235 inventory entries and eight slot records. Primary/Assist preset resolution must use GUID references and actual preset records; do not publish GUIDs in player-facing output.
6. Guardian root records contain saved preset data and unlock/slot flags. Saved preset presence must not be equated with usability.
7. Tournament root fields are present, but exact record/date/league/rank interpretation still requires record-level reconciliation.
8. SDK compatibility remains `UNVERIFIED_GAME_VERSION`; do not upgrade that status based only on a successful read.

## Multi-account interpretation

Only Loricca has a recorded SDK execution result in this task. Tr3, Tom, and VX are now known to exist as repository fixtures, but their SDK execution and semantic comparison remain pending. Do not infer cross-account compatibility from file discovery or from the successful Loricca run.

## Privacy

The original player saves and complete player-specific SDK extractions are not included in this task folder. This document contains only bounded technical execution metadata and fixture path/status metadata.
