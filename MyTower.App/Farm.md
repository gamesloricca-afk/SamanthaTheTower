# MyTower.app — Farm

**Source theme:** Cross-run farming tracker  
**Inspection date:** 2026-12-05

## Purpose

MyTower describes Farm as a way to track farming runs and watch coins, cells, and progress over time.

The Farm Tracker page describes cross-run macro tracking. It supports adding runs by importing a save and manually adding a Battle Report when a run was not captured through import.

Source: https://mytower.app/farm

## Visible tracker controls and concepts

The inspected page exposes:
- Run list and run count
- Tier filter
- Run type filter
- Text filter
- Show archived
- Pin live run
- Manually add
- Selection controls

The page instructs the user to paste a Battle Report through the manual-add action for runs that were missed.

## Additional metrics and sharing reported by community

A MyTower community announcement reports further Farm Tracker additions:
- Mod shards per hour
- Reroll shards per hour
- Tags that can be used to filter and sort runs
- Run sharing, intended to share recent coins-per-hour results or tournament performance

These are announcement-level findings. The live page's complete metric schema, units, aggregation windows, tag behavior, and share payload were not individually inspected here.

Community discovery source: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new-features-and-changes-to-mytowerapp/

## Knowledge value and limits

Potentially useful as a source for farming-history structure and observed run metrics, particularly coins, cells, progression, module shards, and reroll shards over time.

However:
- A tracker record is player/run-specific evidence, not a universal game mechanic.
- Run data should not be added to universal GKB as if it were a game constant.
- Any later analysis should preserve the run's tier, type, date/context, and source of the imported/manual data.
- The page inspected here does not establish the complete metric schema or every aggregation method.
- Shared runs remain observations from a specific player/run and need context before comparison.

## Source

- https://mytower.app/farm
- Community feature announcement: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new_features_and_changes_to_mytowerapp/

## Farm Tracker — direct interface recheck

Rechecked route: https://mytower.app/farm (indexed 2026-12-05).

The visible page identifies Farm Tracker as cross-run macro tracking. It supports:
- Importing a save to add runs
- Manually adding a run by pasting a Battle Report through the + Manually add action
- Filtering the run list by Tier and Type
- A further filter/input control
- Showing archived runs
- Pinning a live run

The indexed empty-state example displays Runs (0 of 0) and prompts the user to paste a Battle Report. This is an empty account/session snapshot, not evidence that the tracker has no stored run support.

The direct page excerpt does not reveal the complete run record schema, exact macro metrics, aggregation formulas, archive semantics, or live-run pin behavior. Keep the previously reported module-shards/hour, reroll-shards/hour, tags, and run-sharing items marked as community-announcement leads until their live UI is inspected.

Source: https://mytower.app/farm


## Cross-source run-history comparison — TheTowerSDK 0.14.1 and Tower Hub — 2026-12-07

This section compares run-tracking concepts and save-derived fields. It does not treat any example run, personal tracker dashboard, or derived farming rate as a universal game constant.

### TheTowerSDK 0.14.1 — actual save history reader vs illustrative tracker demo

Pinned source identity: `thetowersdk@0.14.1`, release commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` (2026-11-06).

The SDK contains a real save-history reader at `src/save/battle/history.ts`:

- `findBattleHistoryItems` locates the save's BattleHistory collection and reads the collection's live `_size`, not its backing-array capacity. This prevents stale unused slots from being imported as runs.
- `looksLikeBattleRun` accepts entries with identifying fields such as tier, wave, battle date, tournament flag, killed-by, or coins earned.
- `listImportableBattleRuns` returns normalized entries from the decoded save.
- `countImportableBattleRuns` counts only entries passing that predicate.
- The SDK's save decoder exposes the importable battle-run count alongside the decoded root.

The source also exposes report-field mapping in `src/save/battle/report-fields.ts`. Core run fields used by the SDK include tier, wave, real-time duration, battle date, tournament state, killed-by, coins earned, cells earned and reroll shards earned. Extended report fields include enemy counts and kill causes, enemy hits, free upgrades, coins by source, gems/medals/shards/modules fetched, level skips, and several UW/Bot interaction counters. Some values are read through version-compatible save-key aliases; others are derived. Specifically, coins/hour, cells/hour and reroll-shards/hour are calculated from the matching amount divided by run duration, while coins/kill uses coins divided by total enemies.

**Important distinction:** the SDK's `site/src/lib/demos/RunTrackerDemo.svelte` uses five illustrative sample rows (tier, wave, seconds, coins, timestamp) to demonstrate sorting/filtering, run totals, best wave and aggregate coins/hour. The demo comment explicitly says sample rows stand in for decoded save data. Do not treat those five sample rows as real game records or as the complete save schema.

The SDK also defines `computeCoinsPerHourFromSaveRoot`: it calculates each eligible run's coins/hour, sorts rates descending, then averages the **three best runs** (or fewer if fewer qualify). The SDK source describes this as the game's peak-style stat-panel input, not a sustained weekly farming rate. This differs from the demo's aggregate `total coins / total duration` calculation; those two rates must not be conflated.

### Tower Hub Run Tracker — current public tool description

Tower Hub's current Tools page lists a Run Tracker whose stated workflow is to paste battle reports, keep farming, tournament and dissonant runs separate, and inspect what each upgrade changed. Its homepage separately reports an account-specific dashboard of 743 battle reports, best wave, median wave, best coins/hour and hours in runs. Those figures describe Tower Hub's own tracked account at retrieval time, not a reusable benchmark for another player.

Tower Hub also lists its Run Tracker among tools that work with the user's own account and runs. Its privacy page says the Run Tracker and game-export import operate in the browser and use local storage. These details describe Tower Hub's implementation, not MyTower's storage behavior.

### Three-way comparison

| Dimension | MyTower Farm Tracker | TheTowerSDK 0.14.1 | Tower Hub Run Tracker |
|---|---|---|---|
| Run ingestion | Import save; manually paste a Battle Report | Decode save and enumerate normalized BattleHistory entries | Paste Battle Reports; game-export import is also listed among browser-local tools |
| Run types | Page exposes Tier and Type filters; exact type taxonomy not fully captured | Save field includes tournament state; normalization can label Tournament vs Regular/Farming | Explicitly separates Farming, Tournament and Dissonant runs |
| Core run values | Coins, cells and progression are mentioned; full live schema not captured | Tier, wave, real-time, battle date, tournament, killed-by, coins, cells, reroll shards | Battle reports and per-run comparisons; complete field list not exposed in current page text |
| Rate metrics | Community announcement mentions mod shards/hour and reroll shards/hour; current page schema not fully captured | Derives coins/hour, cells/hour, reroll-shards/hour and coins/kill from run fields | Homepage displays best coins/hour; exact calculation not exposed in the tool listing |
| Aggregation | Cross-run macro tracking advertised; formulas not inspected | Demo computes aggregate totals; separate game-stat helper averages the three best coins/hour runs | Upgrade-change comparison advertised; internal aggregation not exposed |
| Persistence/privacy | Not established by the captured MyTower page | SDK parses supplied save data; no MyTower storage behavior implied | Tower Hub privacy page says tracker/export data stay in browser local storage |

### Reconciliation and missing-data disposition

1. The SDK provides a concrete save-history data contract and a reader, so it fills the **reference-side schema description** missing from the earlier Farm note.
2. Tower Hub independently confirms the practical tracker workflow and explicit Farming/Tournament/Dissonant segmentation, but does not expose a complete field-by-field schema in the current tool-directory text.
3. MyTower's own direct page capture still does not expose the full record schema, all aggregation formulas, tags, archive behavior, share payload, or storage model. Those fields remain **UNKNOWN**; SDK/Tower Hub behavior must not be copied into the MyTower column.
4. The five SDK demo rows are illustrative fixtures only and are deliberately not transcribed as data.
5. No account-specific run values or private save data are added to this repository.

Sources:
- [SDK battle history reader](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/save/battle/history.ts)
- [SDK battle-report field mapping](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/save/battle/report-fields.ts)
- [SDK run-history demo](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/site/src/lib/demos/RunTrackerDemo.svelte)
- [Tower Hub Tools directory](https://www.tower-hub.com/tools)
- [Tower Hub homepage / Run Tracker overview](https://www.tower-hub.com/)
- [Tower Hub privacy page](https://www.tower-hub.com/privacy)
- [MyTower Farm Tracker](https://mytower.app/farm)


## Tower Hub privacy disclosure — account-upload fields, not Run Tracker schema — 2026-12-07

A current search-indexed capture of Tower Hub's Privacy page adds a useful boundary for the account data Tower Hub says may be included in an upload. This is **not** a field-by-field specification of the Run Tracker's internal record model, and it must not be copied into the MyTower column.

The disclosure lists these per-upload/account-summary fields:

- Upload date; lab levels and currently researching labs; Ultimate Weapon levels; current tier and wave; best wave per tier; Stones on hand.
- Equipped modules and their substats; cards owned, card stars, equipped cards, and unlocked masteries.
- The last 10 Battle Report runs: tier, wave, time, coins, coins by source, cells, cash, gems, reroll shards, enemies, damage, and what killed the tower.
- The last 10 tournament results and the player's league.
- Lifetime totals: coins, cells, damage, waves, enemies, research, and Stones earned.

The same privacy disclosure says the accompanying Ultimate Weapon screen adds best Dissonance wave per tier, unlocked relics that raise UW damage, UW Vault upgrades, and the Black Hole size slider; it explicitly says no other relics or Vault upgrades are sent.

**Interpretation:** these fields describe the disclosed upload payload/context for Tower Hub's account-sharing workflow. They do not establish that every field is stored in each Run Tracker row, how run metrics are aggregated, or whether MyTower exposes matching fields. The Run Tracker tool description still only establishes Battle Report ingestion, Farming/Tournament/Dissonant separation, and upgrade-change comparison. MyTower's own full run schema remains unknown from the inspected page.

Source: [Tower Hub Privacy](https://www.tower-hub.com/privacy) (retrieved 2026-12-07); [Tower Hub Tools](https://www.tower-hub.com/tools).
