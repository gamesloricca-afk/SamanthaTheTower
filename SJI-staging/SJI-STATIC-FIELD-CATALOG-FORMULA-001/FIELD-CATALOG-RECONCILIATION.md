# Field and Catalog Reconciliation

**Baseline:** TowerSDK 0.14.1 · commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Method:** source constants/types inspected in `TheTowerData/upstream/thetowersdk/0.14.1/src/` on TestAccount. Raw save keys below are not interchangeable with typed extractor properties.

## Ten-section register

| Report section | SDK raw save keys / source | Typed SDK contract or catalog | Result / unresolved point |
|---|---|---|---|
| 1. Lifetime Resources | `save/lifetime/read.ts`: lifetime totals include `totalCoinsEarned`, `totalCashEarned`, `totalStonesEarned`, `totalKeysEarned`, `totalCellsEarned_v2` with legacy fallback `totalCellsEarned`; also `totalDamageDealt`, `totalEnemiesDestroyed`, `totalWavesCompleted`, `totalUpgradesBought`, `totalWorkshopUpgradesBought`, `totalCoinsSpentWorkshop`, `researchesComplete`, `totalCoinsSpentOnResearch`, `totalFreeAttackUpgrades`, `totalFreeDefenseUpgrades`, `totalFreeUtilityUpgrades`, `totalCashEarnedFromInterest`, `totalEnemiesDestroyedByOrbs` with pre-v29 typo fallback `totalEnemiesDestryoedByOrbs`, `totalEnemiesDestroyedByDeathRay`, `totalDamageByThorn`, `totalWavesSkipped`. | `LifetimeSaveExtract.values`, `warnings`; target keys include `coinsEarned`, `cashEarned`, `stonesEarned`, `keysEarned`, optional `cellsEarned`, plus other lifetime counters. | Lifetime totals VERIFIED at SDK source level. The report's six **Current** balances (Coins, Gems, Stones, Medals, Cells, Cash) are not supplied by this lifetime totals reader; current balance key mapping remains OPEN and must come from the appropriate account/root reader. Do not label lifetime earned as current. |
| 2. Tourney Preset — Bots | `save/bots/read.ts`: `botsUnlocked`, `botsActive`, `botsLevel`, `botsLevelPresets`, `botsLevelSelectionPresets`, `botsUnlockedPresets`, `botsActivePresets`, `currentBotPreset`, `botPresetName`; v28 per-bot keys `flameBotPresets`, `thunderBotPresets`, `goldenBotPresets`, `amplifyBotPresets`, `botBotPresets`. | `BotsSaveExtract.currentPreset`, `presetNames`, `bots`, `presets`; `BotSaveRow.statLevels`, `plusUnlocked`, `plusLevel`. `BOT_UPGRADES_DATA` supplies each bot's stat order, per-stat max, and value ladder. `BOT_IMPORT_CATALOG` resolves saved index via `findBotCatalogRow(index)`. | Typed domain VERIFIED. Save stat order is `[secondary, range, cooldown, primary]`; display order is restored by `remapBotLevelsFromGameSaveOrder` to `[primary, cooldown, secondary, range]`. Never apply one bot's stat names to another. Bot+ data index order is Flame, Thunder, Golden, Amplify, Bot. Exact tourney preset selection semantics and Guardian tourney subsection remain partially OPEN pending full relevant reader paths and source-backed acceptance. |
| 2. Tourney Preset — Workshop | `save/workshop/read.ts`: `upgradeWorkshopLevel`, `upgradeWorkshopDefenseLevel`, `upgradeWorkshopUtilityLevel`; enhancement keys `enhancementLevel`, `enhancementDefenseLevel`, `enhancementUtilityLevel`; preset keys `presetUpgradeWorkshopLevel`, `presetUpgradeWorkshopDefenseLevel`, `presetUpgradeWorkshopUtilityLevel`, `presetEnhancementLevel`, `presetEnhancementDefenseLevel`, `presetEnhancementUtilityLevel`. | `WorkshopSaveExtract.meta`, `active`, `presets`; snapshots have `levels` and `enhancementLevels`; category ordering from `listWorkshopCatalogRows()`. | Keys and typed shape VERIFIED. Reader defines `WORKSHOP_PRESET_COUNT=5`. Coin levels and enhancement levels must remain distinct. Exact chosen Tourney preset name/category-local index and Workshop+ mapping still OPEN; don't infer a preset from a display label. |
| 3. Ultimate Weapons | `ultimateWeaponLevel`, `ultimateWeaponUnlocked`, `ultimateWeaponOn`, system key `ultimateWeaponsSystemUnlocked`. | `UltimateWeaponsSaveExtract.meta`, `slots`, `rawWeaponLevels`, `baseStatChunkingPlausible`, `warnings`; slot carries `slotIndex`, `unlocked`, `active`, `baseStatLevels`. Catalog is `ULTIMATE_WEAPON_IMPORT_CATALOG`, resolved by save index (not display array assumptions). | Raw keys, 3 base-stat levels per slot, typed contract VERIFIED. Values are stone-chart indices, not stat values; display value must be looked up in weapon stat ladder. Exact account-specific stat level/value rendering still requires current UAP plus catalog lookup. |
| 4. UW+ | `ultimateWeaponPlusLevel`, `ultimateWeaponPlusUnlocked`, `ultimateWeaponPlusOn`. | Same slot contract: `plusLevel`, `plusUnlocked`, `plusOn`; base UW unlock is separate. | Separate UW+ save keys/typed flags VERIFIED. Report rule “if none unlocked, show only UW+ : Locked” is a presentation rule; evaluate only the explicit plus-unlocked flags, not base UW unlock or system unlock. |
| 5. Cards — Min Range | `cardLevel`, `cardCount`, `cardUnlocked`, `cardActive`, `cardMasteryUnlocked`, `slotsUnlocked`, `cardsBoughtTotal`, `currentPreset`, `presetName`, `slotPresetCardInt`, `slotPresetCardAssignedBool`. | `CardsSaveExtract`: `currentPreset`, `presetNames`, `cards`, `equippedCards`, `presetSlots`; each card has `index`, `slug`, `name`, `level`, `count`, `unlocked`, `active`, `masteryUnlocked`. Names resolve through `CARDS_ASSET_TABLE.cardNames[saveIndex]` then fallback `CARD_IMPORT_CATALOG`. | Keys/contract/catalog route VERIFIED. Min Range is a specific saved preset content, not derivable from preset label alone. Which preset index corresponds to Min Range is account/config dependent and remains OPEN until actual saved preset rows are read. |
| 6. Workshop / Workshop+ | Same base and enhancement keys as Section 2. | `WorkshopSaveExtract.active` and `presets[]`; each snapshot has `levels` and `enhancementLevels`. Workshop catalog provides canonical category and positional identity. | Base Workshop raw/typed fields VERIFIED. Do not merge coin-purchased levels, in-run cash levels, enhancement levels, Workshop+ levels, or module contributions. Exact Workshop+ save source/key is not fully closed in the inspected reader excerpt: OPEN. |
| 7. Modules — Tourney | `moduleEquipped`, `assistModuleSlots`, `slotLevels`, `hasMigratedModuleLevelsToSlots`, `inventory`; shard keys `moduleCannonShards`, `moduleArmorShards`, `moduleGeneratorShards`, `moduleCoreShards`; reroll currency `moduleRerollCurrency`, tickets `moduleTickets`. | `ModulesSaveExtract`; primary order `Cannon, Armor, Generator, Core`; assist enum 0–3 maps same order. Equipped item has `slotKey`, `role`, `category`, `level`, `rarityLabel`, `effects[]`, `effectLocked[]`, GUID and metadata. Effect decoder `decodeModuleSubstats` preserves eight positional output slots (null for empty); known/unknown IDs are distinguished. | Keys, primary/assist order, effect arrays and positional lock pairing VERIFIED. Empty positions must not shift. The full selected Tourney module preset/loadout selector and any account-specific equipped values remain OPEN. Migrated slot levels take precedence where migration flag applies. |
| 8. UW Effects Influenced by Core | Core module effects from Section 7; UW base levels from `ultimateWeaponLevel`; UW identity from catalog. | `mechanics/effective-paths/ultimate-weapons.ts` contains parameter-specific functions; `mechanics/effective-paths/assist-efficiency.ts` supplies Assist scaling. | Source formula families VERIFIED, but a universal “Core substat simply adds to UW base” rule is FALSE. Some parameters floor, some apply perk/vault factors, cooldown has Golden Combo/MVN handling. Only map a Core effect to a target parameter when the effective-path definition explicitly supports it. Per-target rounding/cap and exact account input mapping remain OPEN. |
| 9. Workshop Effects Influenced by Modules | Primary/Assist module fields from `moduleEquipped`/`assistModuleSlots`; Workshop purchased levels from the three base level arrays. | `mechanics/effective-paths/workshop-values.ts` provides `WORKSHOP_STAT_MAPPINGS`, unit scales, and explicit divergent/absent stats; `mechanics/effective-paths/assist-efficiency.ts` provides substat efficiency. | Mapping categories Cannon→Attack, Armor→Defense, Generator→Utility are documented in Samantha standard. SDK path mapping does not imply every module substat affects every stat. Seven Workshop values cannot be converted against stale sheet fallback curves; exact per-effect support must be checked. Full target map/formula coverage OPEN. |
| 10. Tournament Results / Farm Run History | Battle-history reader normalizes current and legacy fields: `realTime` from `realTimeThisRound` or `gameplayTimeThisRound`; `coinsEarned` from `coinsEarnedThisRound`; `cellsEarned` from `cellsEarnedThisRound`; `totalEnemies` from `totalEnemiesDestroyedThisRound`; plus canonical fields for damage, waves skipped, etc. | `findBattleHistoryItems` normalizes entries; `normalizeBattleHistorySaveEntry` preserves raw fields and fills canonical values. Farm filtering needs `isTournament` from the record. Tournament Results additionally require tournament-history reader/catalog not fully examined here. | Farm history normalization VERIFIED; filter `isTournament=false`, sort by date desc, take five is report-level rule. Killed By, tier, wave, and timestamp availability must be checked per entry. Tournament rank/league/latest result mapping remains OPEN; do not infer from farm runs. |

## Cross-cutting catalog and index constraints

1. Bot catalog lookup is by explicit save `index`; bot save stat levels are positional and remapped before display.
2. UW catalog lookup is by explicit save index; `ultimateWeaponLevel` stores stone-chart level indices. Three base stats per slot; UW+ is separate.
3. Card arrays are positional against card catalog; preset slots must resolve card index through catalog.
4. Workshop arrays are positional against category-specific catalog entries; the three categories have separate keys and preset arrays.
5. Module primary array order is Cannon, Armor, Generator, Core; Assist enum mapping is explicit. Effects and lock flags share the same zero-based position.
6. Keep `null`, `false`, zero, empty array, missing, and unknown catalog identity distinct.

## Source files inspected

- `save/lifetime/read.ts`, `save/lifetime/types.ts`
- `save/bots/read.ts`, `save/bots/types.ts`, `data/bots/data.ts`, `save/catalogs/bots.ts`
- `save/ultimate-weapons/read.ts`, `save/ultimate-weapons/types.ts`, `save/catalogs/ultimate-weapons.ts`, `data/ultimate-weapons/stats.ts`
- `save/cards/read.ts`, `save/cards/types.ts`
- `save/workshop/read.ts`, `save/workshop/types.ts`
- `save/modules/read.ts`, `save/modules/types.ts`, `save/modules/decode.ts`
- `save/battle/history.ts`, `save/battle/history-normalize.ts`, `save/battle/reports.ts`
- `mechanics/effective-paths/assist-efficiency.ts`, `mechanics/effective-paths/ultimate-weapons.ts`, `mechanics/effective-paths/workshop-values.ts`

## Explicit unresolved work
- Current balance mapping for six Lifetime Resources.
- Exact Tourney preset selection and Guardian tourney details.
- Account-specific Min Range preset resolution.
- Workshop+ reader/source mapping.
- Complete Core→UW and module→Workshop supported target map, including all rounding/caps.
- Tournament Results source mapping.
- Synthetic section test is not equivalent to live SDK or player report acceptance.


## 2026-12-07 — Mapping closure review (source-only)

Pinned source recheck: TowerSDK 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

### Closure decisions

| Previously open item | Source evidence | Closure status | Safe report rule |
|---|---|---|---|
| Six current Lifetime balances | `save/lifetime/read.ts` exports `LIFETIME_SAVE_FIELD_ROWS`; rows map `totalCoinsEarned`, `totalCashEarned`, `totalStonesEarned`, `totalKeysEarned`, `totalCellsEarned_v2` (fallback `totalCellsEarned`), and `moduleRerollCurrencyLifetime`. They are all lifetime earned/cumulative counters. No current-balance contract is exposed by this reader. | **CLOSED AS UNSUPPORTED BY THIS READER; CURRENT BALANCE FIELD MAPPING REMAINS OPEN** | Never relabel these counters as current balances. A different authoritative save reader/field source is required. |
| Tourney / Guardian preset selection | `save/workshop/read.ts` reads `currentWorkshopPreset`, `workshopPresetName`, and up to five Workshop snapshots. It does not establish which preset is Tournament or Guardian. | **OPEN** | Use only explicit saved preset index/name/content. Do not infer a semantic role from index or name. |
| Min Range Cards preset | `save/cards/read.ts` reads `currentPreset`, `presetName`, `slotPresetCardInt`, and `slotPresetCardAssignedBool`; it emits `presetSlots[]` with `presetIndex`, `slotIndex`, `cardIndex`, and resolved card. It does not label any preset “Min Range”. | **CLOSED AS NOT INFERABLE FROM SDK CONTRACT; ACCOUNT PRESET RESOLUTION OPEN** | Resolve only from the actual account's saved preset rows and explicit owner-provided meaning. No fixed preset index assumption. |
| Workshop+ | The inspected `save/workshop/read.ts` exports base Workshop and enhancement keys/matrices; no Workshop+ reader/key was established in this source review. | **OPEN — SOURCE NOT LOCATED** | Do not derive Workshop+ from base Workshop or module values. |
| Tournament rank / league / latest result | `save/battle/history-normalize.ts` canonicalizes farm/run fields including `realTime`, `coinsEarned`, `cellsEarned`, `rerollShardsEarned`, `totalEnemies`, and other run counters. It does not define Tournament rank/league/result contract. | **OPEN — TOURNAMENT-SPECIFIC SOURCE REQUIRED** | Battle history is not proof of tournament ranking. Do not infer rank/league from farm runs. |

### Confirmed positional contract for Cards

- `slotPresetCardInt[presetIndex][slotIndex]` is read only when the parallel `slotPresetCardAssignedBool[presetIndex][slotIndex]` is true.
- Unassigned positions become `cardIndex: null`; do not treat stored integer values in unassigned positions as equipped cards.
- Assigned card indices resolve against the `cards[]` array built from the SDK catalog index.
- Preset name/index alone does not prove that a preset is Min Range.

### Confirmed Workshop reader boundary

- Active Workshop levels: `upgradeWorkshopLevel`, `upgradeWorkshopDefenseLevel`, `upgradeWorkshopUtilityLevel`.
- Active enhancement levels: `enhancementLevel`, `enhancementDefenseLevel`, `enhancementUtilityLevel`.
- Preset matrices use corresponding `presetUpgradeWorkshop*` and `presetEnhancement*` keys.
- Active preset index: `currentWorkshopPreset`; names: `workshopPresetName`; reader caps imported snapshots at five.
- These are base Workshop/enhancement fields, not evidence for Workshop+.


## 2026-12-07 — Consumer/catalog crosswalk follow-up

Pinned SDK source: TowerSDK 0.14.1 under `TheTowerData/upstream/thetowersdk/0.14.1/src/`.

### Current balances — source fields found

The generated player-data schema `data/player-stats/fields.data.ts` declares current-value fields (distinct from Lifetime earned counters):

| Save field | Schema type | Domain / evidence |
|---|---|---|
| `coins` | `double` | player-data schema |
| `cash` | `double` | player-data schema |
| `gems` | `int` | player-data schema |
| `stones` | `int` | player-data schema |
| `cells` | `int` | player-data schema |
| `keys` | `int` | `vault` domain |
| `medals` | `int` | player-data schema |
| `tokens` | `long` | player-data schema; retain as its own currency field |
| `moduleRerollCurrency` | `int` | Modules reader |
| `moduleCannonShards`, `moduleArmorShards`, `moduleGeneratorShards`, `moduleCoreShards` | `int` each | Modules reader shard balances |

**Decision:** current balance field identities are now **VERIFIED at schema level**. Lifetime reader still must not be used for these balances. This does not yet mean the SJI report extractor emits every balance: its reader/assembler integration must be checked separately. Also keep semantically distinct currencies separate; do not collapse tokens, medals, reroll currency, or module shards into a generic balance.

### Tournament preset selector

Schema declares `tournamentPreset` as `int`, alongside `globalPresets`, `currentGlobalPreset`, `globalPresetApplied`, `tierPreset`, and `dissonantPreset`. **Selector existence is VERIFIED.** The inspected source has not yet established the full index→global preset→domain loadout consumer contract, nor a distinct Guardian preset selector. Do not infer Guardian selection from `tournamentPreset`.

### Cards preset semantic names / Min Range

`readIdsCardPresets(grid)` reads the `Cards Presets` block and returns `presetNames[]` plus ordered `slots[]` carrying `presetIndex`, `presetName`, `slotIndex`, `cardName`, and resolved `saveIndex`. This supplies a grounded way to identify a named preset such as Min Range **when the player's IDS grid is available**. Save-root `readCardsFromSaveRoot` independently resolves assigned slots through `slotPresetCardInt[preset][slot]` gated by `slotPresetCardAssignedBool`. Static SDK contract verified; account-specific Min Range name/content remains **DATA-DEPENDENT / OPEN** until the relevant IDS/account rows are provided and matched.

### Workshop+ source

The IDS progression reader exports `readIdsEnhancements(grid)` for the `WS+` block. It resolves names against `getWorkshopEnhancementDefinitions()`, records category/categoryIndex, and reads each preset's level column. The column immediately after the name is a resulting multiplier, not the level; the parser deliberately reads level columns marked `WS+` (or the documented fallback columns). `readIdsPresetNames(grid, 'WS+', 'WS+')` reads corresponding preset names. **Workshop+ source and positional extraction are VERIFIED for IDS.** The save-root Workshop reader remains a separate path; do not claim WS+ is read from the save root unless another explicit save field/reader is located.

### Tournament result fields

Schema declares `leagueID:int`, `highestLeague:int`, `lastAttempt:object`, and `tournamentRecords:list`, in addition to tournament flags/counters. This verifies candidate save fields for current league/history. The schema does not type the inner `tournamentRecords` list or expose a verified rank/result row reader in the inspected battle-history functions. **Current league fields VERIFIED at schema level; rank/latest-result interpretation remains OPEN.**
