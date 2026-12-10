# TowerSDK 0.14.1 — Reader Capability Inventory

**Pinned source:** `thetowersdk@0.14.1`  
**SDK source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Repository mirror:** `TheTowerData/upstream/thetowersdk/0.14.1/src/save/`  
**Inventory status:** source-export verified; runtime bridge added in this staging task; browser entrypoint integration remains pending.

## 1. Public save-root readers inventoried

These functions are exported through `thetowersdk/save` in the pinned SDK. The first 11 are primary UAP/account-data domains; the remaining six are supplemental account or run context.

| # | Domain | SDK export | UAP relevance | SJI bridge |
|---:|---|---|---|---|
| 1 | Workshop | `readWorkshopFromSaveRoot` | Workshop & Enhancements | INCLUDED |
| 2 | Modules | `readModulesFromSaveRoot` | Modules & Equipment | INCLUDED |
| 3 | Cards | `readCardsFromSaveRoot` | Cards & Masteries | INCLUDED |
| 4 | Labs | `readLabsFromSaveRoot` | Research & Labs | INCLUDED |
| 5 | Perks | `readPerkChoicesFromSaveRoot` | Perks / run context | INCLUDED |
| 6 | Relics | `readRelicsFromSaveRoot` | Relics | INCLUDED |
| 7 | Bots | `readBotsFromSaveRoot` | Bots | INCLUDED |
| 8 | Guardians | `readGuardiansFromSaveRoot` | Guardians & Chips | INCLUDED |
| 9 | Ultimate Weapons | `readUltimateWeaponsFromSaveRoot` | Ultimate Weapons | INCLUDED |
| 10 | Lifetime | `readLifetimeFromSaveRoot` | Progression & Economy | INCLUDED |
| 11 | Battle History | `listImportableBattleRuns` | Tournament & Battle Records; farming history | INCLUDED |
| 12 | Purchases | `readPurchasesFromSaveRoot` | Permanent purchase/unlock evidence | INCLUDED |
| 13 | Vault | `readVaultFromSaveRoot` | Milestones, progression and unlock context | INCLUDED |
| 14 | Themes | `readCollectedThemeNamesFromSaveRoot` | Cosmetic collection / account overview | INCLUDED |
| 15 | Current Run | `readCurrentRunFromSaveRoot` | Current-run context; not permanent account progression | INCLUDED |
| 16 | Runtime Controls | `readRuntimeControlsFromSaveRoot` | Current controls/settings context | INCLUDED |
| 17 | Dissonance Cycle Waves | `readDissonanceCycleWavesFromSaveRoot` | Run modifiers / specialized progression context | INCLUDED |

**Count:** 17 public root-reader/helper functions are orchestrated by the staged bridge. This is not a count of the 16 UAP sections and does not mean all 16 sections are complete.

## 2. Important SDK helpers and catalogs

These are supporting APIs, not additional standalone root domains in the bridge:

- `findBattleHistoryItems` — locates serialized Battle History list data.
- `listImportableBattleRuns` — applies SDK importability filtering and canonical legacy / `*ThisRound` field stitching.
- `normalizeBattleHistorySaveEntry` — maps supported historical field aliases to canonical keys.
- `readDurationSecondsFromSave` — interprets SDK duration encodings; SJI should delegate duration decoding here rather than maintain a parallel heuristic.
- `getKilledByFromSave` / `readKilledByEnumIndex` — helper-level enemy identity resolution.
- `coerceSaveNumber`, `readSaveBoolean`, `readSaveListItems` — generic save-value access helpers.
- Save catalogs resolve Bot, Guardian, UW, Workshop, Module, Card, Perk, Relic and other indexed identifiers. Catalog presence does not prove that every player-save identifier is mapped or game-version compatible.

## 3. Reader behavior that SJI must preserve

1. A reader returning `null` means no data was available for that domain; it is not the same as an empty array or a zero value.
2. Empty arrays remain explicitly empty.
3. Missing SDK exports and thrown reader errors are reported per-domain; successful domains are retained.
4. Raw `sdkRoot` is retained unchanged alongside typed results.
5. Bot stat ordering, Guardian chip-slot indexing, and UW level-index semantics must remain SDK-owned; SJI must not re-decode those positional arrays.
6. Battle History must use SDK importable-run filtering and canonical field stitching. Duration conversion must use `readDurationSecondsFromSave`.
7. Run classification remains unknown unless the SDK row contains a boolean `isTournament`.
8. SDK reader success is not a save-version compatibility verdict. Current envelope still reports `UNVERIFIED_GAME_VERSION` and `SUPPORTING_ONLY`.

## 4. 16-section UAP relationship

- Direct typed coverage is strongest for Workshop, Labs, UW, Cards, Modules, Bots, Guardians, Perks, Relics, Lifetime/Economy and Battle History.
- Account Overview still needs safe metadata selection and privacy projection.
- Milestones/Unlocks can draw on Vault and Purchases plus raw root and catalogs; section semantics still need a field-level registry.
- Tournament result/rank interpretation is not closed merely because Battle History is readable. Tournament result records still require an explicit schema/reader trace.
- Data Quality, Unmapped Identifiers and Provenance are SJI-generated validation/traceability layers, not game-save reader domains.
- Effective module contributions, CPH statistics, strategic observations and recommendations remain SJI/SDE calculations or interpretations, not direct SDK reader values.

## 5. Evidence and limits

Source exports verified from the pinned SDK mirror:

- `src/save/index.ts` exports the per-feature reader modules.
- `src/save/bots/read.ts`, `guardians/read.ts`, and `ultimate-weapons/read.ts` implement the three previously omitted readers.
- `src/save/battle/history.ts` exports importable Battle History helpers.
- Supplemental exports are defined in the `vault`, `themes`, `purchases`, `current-run`, `runtime-controls`, and `dissonance` reader modules.

The staged bridge is unit-tested with synthetic reader stubs. This does not replace an SDK-backed bundle build, execution against an official export, save-version validation, or 16-section semantic acceptance.
