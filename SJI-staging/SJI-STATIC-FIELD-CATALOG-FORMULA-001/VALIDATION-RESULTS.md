# Validation Results

**Status:** Static reconciliation complete with open mappings preserved  
**Live test:** Deferred by owner; not executed

## Static source checks
| Check | Result | Evidence |
|---|---|---|
| Pinned SDK identity | PASS | Existing SDK parity audit identifies TowerSDK 0.14.1 / commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. |
| Lifetime typed shape and legacy fallbacks | PASS | `save/lifetime/read.ts`, `save/lifetime/types.ts`. |
| Bot save keys, stat permutation, per-bot catalog rule | PASS | `save/bots/read.ts`, `save/bots/types.ts`, `data/bots/data.ts`, `save/catalogs/bots.ts`. |
| UW save keys, 3-stat stride, typed slot shape | PASS | `save/ultimate-weapons/read.ts`, `save/ultimate-weapons/types.ts`, `save/catalogs/ultimate-weapons.ts`. |
| Card keys, typed preset slot and catalog route | PASS | `save/cards/read.ts`, `save/cards/types.ts`. |
| Workshop raw keys and typed snapshot | PASS | `save/workshop/read.ts`, `save/workshop/types.ts`. |
| Module primary/assist order and raw keys | PASS | `save/modules/read.ts`, `save/modules/types.ts`. |
| Module empty positional slots | PASS | `save/modules/decode.ts`. |
| Battle-history canonical key normalization | PASS | `save/battle/history-normalize.ts`. |
| Assist substat formula and independent caps | PASS | `mechanics/effective-paths/assist-efficiency.ts`. |
| UW target-specific formulas | PASS | `mechanics/effective-paths/ultimate-weapons.ts`. |
| Workshop name/scale caveats | PASS | `mechanics/effective-paths/workshop-values.ts`. |
| Ten-section source completeness | PARTIAL | Specific gaps remain listed in FIELD-CATALOG-RECONCILIATION.md. |
| Full Core→UW and module→Workshop formula coverage | OPEN | Source inspection establishes examples and caveats, not complete target mapping. |
| Tournament rank/league source mapping | OPEN | Tournament-specific source/catalog not fully reconciled. |

## Synthetic report-case structural validation
**<badge>6/6 PASS</badge>** Static assertions were executed against SYNTHETIC-REPORT-CASES.md:
1. Exactly ten case rows exist.
2. Case IDs are unique.
3. IDs are ordered SR-01 through SR-10.
4. Every case row has the expected table-column structure.
5. Every case contains a non-empty expected-behavior statement.
6. Negative assertions explicitly cover inference and false SDK-execution claims.

This verifies the synthetic test registry's structure and coverage only. It does not execute the SDK, render a full ten-section report, or validate live account output.

## Explicitly not established
- No current save SDK execution.
- No current account field values.
- No complete report rendering against an account.
- No automatic upload handoff or cross-session persistence.
- No live acceptance.
- Samantha remains **NOT OPERATIONAL**.

## Completion interpretation
This task is complete as a static source reconciliation and synthetic-case registry check, not as complete report implementation or operational validation. Open mapping items remain backlog work.


## 2026-12-07 — Mapping closure review results

**Review mode:** static source inspection only; pinned TowerSDK 0.14.1 / `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

| Item | Result | Evidence / limitation |
|---|---|---|
| Lifetime current balances | NOT FOUND in Lifetime reader | Reader exposes lifetime earned counters; no current-balance mapping established. |
| Workshop active/preset index structure | PASS | `currentWorkshopPreset`, `workshopPresetName`, five-snapshot cap and base/enhancement matrices. |
| Tournament/Guardian semantic preset selector | OPEN | No source evidence in inspected reader. |
| Cards preset positional resolution | PASS | Assigned boolean gates card index; typed rows retain preset and slot indices. |
| Min Range semantic preset identification | OPEN | SDK contract does not assign that label to a preset index. |
| Workshop+ reader | OPEN | No reader/key established in inspected source. |
| Core → UW listed formula functions | PASS | Thirteen target behaviors documented in FORMULA-RECONCILIATION.md. |
| Complete Core effect-ID → UW target crosswalk | OPEN | Formula functions do not prove full effect-ID coverage. |
| Workshop unit/refusal behavior | PASS | Per-stat scales, seven diverging stats, one absent stat, null refusal behavior. |
| Complete module effect-ID → Workshop target crosswalk | OPEN | Workshop adapter does not establish module-effect support mapping. |
| Battle history normalization | PASS | Canonical run-field mappings confirmed. |
| Tournament rank/league/latest result | OPEN | Tournament-specific source not established. |

No synthetic report assembly was run. No player JSON, live SDK execution, or live attachment test was used. Existing six synthetic-case-registry structural assertions remain 6/6 PASS; they are not evidence of ten-section rendering.

**Gate decision:** DO NOT START full synthetic ten-section report assembly yet. Required source mappings remain open for balances, semantic presets, Workshop+, complete effect crosswalks, and Tournament Results. Samantha remains **NOT OPERATIONAL**.


## 2026-12-07 — Consumer/catalog crosswalk follow-up

| Item | Result | Evidence / boundary |
|---|---|---|
| Current balance field names | PASS — schema-level | `coins`, `cash`, `gems`, `stones`, `cells`, `keys`, `medals`, `tokens`; module currencies/shards separately identified. |
| Current balance report extractor integration | OPEN | Schema declaration is not proof the report reads/emits every field. |
| Tournament preset selector | PARTIAL | `tournamentPreset:int` exists; global preset consumer/index mapping not fully verified. |
| Guardian preset selector | OPEN | No distinct selector/consumer confirmed. |
| Min Range named Cards preset | PARTIAL | IDS reader returns names and ordered card rows; actual account preset rows are required to identify the correct named preset. |
| Workshop+ | PASS — IDS source-level | `readIdsEnhancements`, `getWorkshopEnhancementDefinitions`, and WS+ preset-name extraction verified. Save-root WS+ reader not established. |
| Core effect ID → target label | PASS — catalog-level | Effect ID resolves through asset row clusterIndex to category/label/rarity. |
| Core effect → final formula coverage | PARTIAL | Not all 27 Core catalog effects have an identified final-value consumer formula. |
| Module → Workshop contribution | OPEN | No complete consumer formula map; label similarity is insufficient. |
| Tournament current league | PASS — schema-level | `leagueID:int`, `highestLeague:int`. |
| Tournament rank/latest result | OPEN | `tournamentRecords:list` and `lastAttempt:object` lack a verified inner schema/reader in reviewed source. |

No player IDS/account data was used to resolve the data-dependent items. No runtime test or ten-section report assembly was run.



## 2026-12-07 — Validation status correction and consolidation

This entry supersedes earlier rows that treated the current-balance source, Workshop+ parser, or Core effect target identity as entirely unlocated. Later source inspection found schema/catalog/IDS-level evidence; the remaining integration and consumer contracts are still open.

| Area | Latest result | What is and is not proven |
|---|---|---|
| Current balance names | PASS — schema-level | `coins`, `cash`, `gems`, `stones`, `cells`, `keys`, `medals`, `tokens` exist in player-data schema. |
| Module currencies/shards | PASS — reader/schema-level | Reroll currency and Cannon/Armor/Generator/Core shard fields are separate. |
| Balance report integration | OPEN | SJI report extractor consumption/output not verified. |
| Tournament preset | PARTIAL | `tournamentPreset:int` exists; global/domain consumer chain remains unverified. |
| Guardian selector | OPEN | No distinct selector/consumer established. |
| Named Cards preset parser | PASS — IDS-level | Preset names and ordered slot rows are returned; actual Min Range account selection requires IDS data. |
| Workshop+ parser | PASS — IDS-level | `readIdsEnhancements` and WS+ preset-name extraction verified; save-root reader not established. |
| Module effect target identity | PASS — catalog-level | Effect ID → row → clusterIndex → label/category/rarity verified. |
| Core final formula coverage | PARTIAL | Not all Core catalog effects have a verified consumer/final-value formula. |
| Module→Workshop contribution | OPEN | Complete consumer/formula map not found. |
| Tournament league fields | PASS — schema-level | `leagueID`, `highestLeague` exist. |
| Tournament rank/latest result | OPEN | `tournamentRecords` inner schema and result reader not verified. |

**Test boundary:** No player IDS/save data used. No runtime test or ten-section report assembly run. Synthetic case registry structural assertions remain 6/6 PASS only. Live test remains deferred by Owner. Samantha remains NOT OPERATIONAL.
