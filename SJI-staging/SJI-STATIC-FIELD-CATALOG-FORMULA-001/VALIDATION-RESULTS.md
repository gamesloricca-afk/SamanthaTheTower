# Validation Results

**Status:** Static reconciliation artifact completed with open mappings preserved  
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
| Ten-section source completeness | PARTIAL | Six-plus specific gaps remain listed in FIELD-CATALOG-RECONCILIATION.md. |
| Full Core→UW and module→Workshop formula coverage | OPEN | Source inspection establishes examples and caveats, not complete target mapping. |
| Tournament rank/league source mapping | OPEN | Relevant tournament-specific source/catalog was not fully reconciled. |

## Synthetic report cases
- 10/10 cases authored with expected safe behavior.
- These are acceptance expectations, not executed SDK tests.
- No player JSON was loaded and no SDK function was invoked in this task.

## Explicitly not established
- No current save SDK execution.
- No current account field values.
- No complete report rendering against an account.
- No automatic upload handoff or cross-session persistence.
- No live acceptance.
- Samantha remains **NOT OPERATIONAL**.

## Completion interpretation
This task is complete as a static reconciliation pass, not as complete report implementation or operational validation. Open mapping items remain backlog work.
