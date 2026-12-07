# TheTowerSDK — External Data and API Reference

**Purpose:** Version-pinned reference to TheTowerSDK data catalogs, save readers, formula modules and provenance. This is supporting software evidence, not automatic proof of in-game behavior and not canonical GKB content.

## Source identity

- Repository: https://github.com/TmRxJD/TheTowerSDK
- Documentation: https://tmrxjd.github.io/TheTowerSDK/
- Package: thetowersdk
- Target version: **0.14.1**
- Inspected ref: main
- Commit: 9a95672578fa064d71ddd54fad2ce5027a310b3a
- Release commit message: Release thetowersdk 0.14.1
- Package manifest blob SHA: 6956cab352e6af0b08932f753f83273186faa50a
- License: MIT
- Node engine: >=20
- Runtime dependency: zod ^4.3.6
- Inspection date: 2026-12-05.

The package manifest is the version authority. README.md at the inspected commit still contains an older npm install command for thetowersdk@0.13.0; do not use that stale line to identify the checked-out package version. The website install documentation and package.json identify 0.14.1.

## Public package entry points

The inspected package manifest exports these public surfaces. Prefer explicit subpaths.

| Entry point | Purpose | Browser-safe |
|---|---|---|
| thetowersdk | Main re-export of data, save and formatting | Yes |
| thetowersdk/data | Game tables, costs, levels, effects and catalogs | Yes |
| thetowersdk/save | Readers operating on decoded save roots | Yes |
| thetowersdk/node | Node save decoder | No |
| thetowersdk/save-decoder | Decoder without Node imports | Yes |
| thetowersdk/formatting | Number and duration formatting | Yes |
| thetowersdk/builders | Ready-made calculators/builders | Yes |
| thetowersdk/calculators | Calculator declarations/metadata | Node |
| thetowersdk/mechanics | Game formula functions | Yes |
| thetowersdk/wiki | Fandom wikitext conversion/fetch helpers | Yes |
| thetowersdk/charts | Curated chart registry and datasets | Yes |
| thetowersdk/contributions | Contribution/attribution data | Yes |
| thetowersdk/knowledge | Mechanics knowledge graph and patch-note knowledge | Yes |
| thetowersdk/knowledge-graph.json | Knowledge graph JSON artifact | Yes |
| thetowersdk/knowledge.schema.json | Knowledge graph schema | Yes |
| thetowersdk/sheets | Google Sheets integration | Yes |
| thetowersdk/bot | Calculator command registry | Yes |
| thetowersdk/assets | Artwork path helpers; artwork itself is supplied separately | Yes |
| thetowersdk/package.json | Package manifest | Yes |

## Data catalog families

The SDK's agent guide identifies these key catalogs and data surfaces:

| Domain | Catalogs / API family | Data represented |
|---|---|---|
| Labs | LAB_CATALOG, lab research catalogs | Levels, coin costs, durations, caps, research identifiers |
| Workshop | getWorkshopStatDefinitions(), workshop data | Attack, defense, utility and enhancement progression |
| Cards | CARD_IMPORT_CATALOG | Card identifiers, rarities and per-level effects |
| Modules | MODULE_TEMPLATES, MODULE_SUBSTAT_CANONICAL_DATA | Module templates, rarity and canonical substats |
| Ultimate Weapons | ULTIMATE_WEAPON_IMPORT_CATALOG | Nine UWs, stats and Plus levels |
| Bots | BOT_IMPORT_CATALOG | Bot definitions and imported progression |
| Guardians | GUARDIAN_CHIP_IMPORT_CATALOG | Guardian chips and upgrades |
| Vault | VAULT_POWER_IMPORT_CATALOG, VAULT_HARMONY_IMPORT_CATALOG | Power and Harmony tree data; generated v29 tables are separately marked unverified |
| Relics | RELIC_IMPORT_CATALOG | Relic names and bonus types; units require interpretation from descriptions |
| Player fields | PLAYER_DATA_FIELD_CATALOG | Named fields stored in the official export |
| Enums | CURRENCY_DEFINITIONS, TOWER_MODULE_TYPE_ENUM, RESEARCH_CATEGORY_ENUM | Currency, module type and research category identifiers |
| Enemies | thetowersdk/data enemy catalogs | Enemy facts, fleet/boss spawn rows and reward rows |
| Charts | thetowersdk/charts | Plot-ready curated series |

## Mechanics/formula coverage

The public thetowersdk/mechanics entry point re-exports formula modules for:

- Enemy scaling: tier/wave base health and damage, enemy type multipliers, level skips, elite spawn chance and wave-info panel.
- Combat: critical chance/factor, multishot, bounce shot, rend armor, thorns, shockwave, land mines, knockback, tower fire and range.
- Ultimate weapons: shared hit/absorb pipeline and weapon-specific mechanics including Chrono Field, Poison Swamp and Inner Land Mines.
- Economy: coins, enemy drops, interest, ROI scaling and workshop cost tables.
- Workshop stats: attack, defense and utility curves.
- Bots and guardians: hit multipliers, effective range/coverage, cooldowns, medal planning and simulations.
- Labs, modules, cards, perks and battle conditions.
- Effective Paths planners for eHP, eRegen, eDamage and eEcon variants.

**Accuracy warning from the SDK:** its mechanics documentation says many formulas are approximations fitted to observed behavior and may be close but not exact, particularly at very high waves and tiers. The SDK distinguishes exact game-derived tables from formula implementations; preserve that distinction.

## SDK enemy data — inspected source excerpt

Source file at the pinned commit: src/data/enemies/data.ts.

The source defines four categories: Normal, Elite, Fleet and Boss. It also states shared mechanics in source facts, including 4% damage heat-up per hit, 50% coin decay after more than three waves alive, and 4% mass growth per wave survived. Treat these as SDK-sourced facts and check the linked source evidence before promoting them.

### Boss wave cadence rows

| Tier | Boss every N waves |
|---:|---:|
| 14 | 9 |
| 15 | 8 |
| 16 | 7 |
| 17 | 6 |
| 18–24 | 5 |

The SDK defines a default interval of 10 waves for tiers without an explicit row. The source comment labels these standard-run rows and notes the More Bosses battle condition can affect cadence.

### Fleet spawn rows

| Tier | First wave | Repeat interval | Fleets per spawn |
|---:|---:|---:|---:|
| 14 | 2,495 | 1,000 | 1 |
| 15 | 1,495 | 750 | 1 |
| 16 | 995 | 500 | 1 |
| 17 | 495 | 250 | 1 |
| 18 | 95 | 100 | 1 |
| 19 | 45 | 50 | 1 |
| 20 | 5 | 10 | 1 |
| 21 | 5 | 10 | 2 |
| 22 | 5 | 10 | 2 |
| 23 | 5 | 10 | 3 |
| 24 | 5 | 10 | 3 |

### Fleet reward rows

| Tier | Reroll shards | Module shards per type |
|---:|---:|---:|
| 14 | 1,080 | 5 |
| 15 | 1,200 | 6 |
| 16 | 1,350 | 7 |
| 17 | 1,500 | 8 |
| 18 | 1,650 | 9 |
| 19 | 1,800 | 10 |
| 20 | 1,950 | 11 |
| 21 | 2,100 | 12 |
| 22 | 2,250 | 13 |
| 23 | 2,400 | 14 |
| 24 | 2,550 | 15 |

### Enemy-type summaries from the same source

| Enemy | SDK summary |
|---|---|
| Basic | Baseline enemy |
| Fast | 2× basic speed; 2 base coins |
| Tank | 0.5× basic speed; 5× basic health; 4 base coins |
| Ranged | Ranged attacker; 2 base coins |
| Protector | Aura blocks insta-kills and reduces nearby damage taken |
| Boss | 0.3× speed and 20× basic health in the stated baseline |
| Vampire | 2× basic health; drains 2% tower max health per second; suppresses regen effects |
| Ray | Basic health; charges 30 seconds then fires for 2× basic enemy damage |
| Scatter | 2× basic health and repeatedly splits with halved health |
| Saboteur | 20× basic health; attacks lower one UW main-stat level until killed |
| Commander | 20× basic health; pulse increases nearby enemy health, mass and speed by 15%; mass/speed boosts capped at eight |
| Overcharge | 20× basic health; damage starts at tier wave-one damage and gains 1.4× per successful hit, with an in-range parting shot |

These are transcribed from SDK source, not independent game observations. Do not resolve differences against Tower Hub or MyTower by choosing one source without checking versions, inputs and source basis.

## Save-reading boundary and privacy

The SDK supports the official tool_export.json flow. Its documentation says private binary save files and encrypted containers are unsupported; it does not provide decryption keys or bypass functionality.

Relevant readers include:

| Reader | Output |
|---|---|
| readLabsFromSaveRoot | Research levels, maxed labs and active queue |
| readWorkshopFromSaveRoot | Workshop upgrades, enhancements and presets |
| readModulesFromSaveRoot | Owned modules, rarity, substats and equipped state |
| readCardsFromSaveRoot | Card levels, copies, mastery and equipped slots |
| readUltimateWeaponsFromSaveRoot | UW unlocks, levels, Plus levels and stones |
| readBotsFromSaveRoot | Bot levels, Bot+ unlocks, synchronicity and medals spent |
| readGuardiansFromSaveRoot | Guardian levels and upgrades |
| readVaultFromSaveRoot | Vault progress |
| readRelicsFromSaveRoot | Owned relics |
| listImportableBattleRuns | Stored battle-run history |

The SDK says feature readers return null when the save lacks that feature and expose warnings for unrecognized values. Account exports contain personal account data; keep player-specific data separate from universal reference tables and do not commit genuine player exports to this folder.

## Integration guidance for MyTower reference notes

1. Pin SDK version and commit whenever copying data or documenting an integration.
2. Prefer SDK data catalogs for structured tables and SDK mechanics for reusable calculations, but retain each formula's accuracy note.
3. Treat thetowersdk/save output as account-specific and keep it separate from universal game data.
4. Do not assume every exported data row is current in-game behavior. The SDK itself marks some generated v29 data (including Vault data) unverified.
5. Do not infer missing values, units, caps or relationships from names.
6. Preserve conflicts with Tower Hub and MyTower as source/version/context differences until reconciled.

## Source links

- [Repository at pinned commit](https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a)
- [Package manifest at pinned commit](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/package.json)
- [SDK data barrel](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a/src/data/index.ts)
- [SDK enemy data](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a/src/data/enemies/data.ts)
- [SDK mechanics barrel](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a/src/mechanics/index.ts)
- [SDK installation docs](https://tmrxjd.github.io/TheTowerSDK/docs/install/)


## Bot catalog — source-level details at 0.14.1

The pinned `src/data/bots/data.ts` exports five ordered `BOT_UPGRADES_DATA` entries. Each bot carries an explicit `statOrder`, typed base/per-level/max-level/unit definitions, a medal cost ladder, lab metadata and optional Bot+ metadata. The stat order is load-bearing for save decoding; do not assume a uniform stat order across bots.

### Base stat ladder definitions

| Bot | Stat | Base | Per level | Max level | Unit |
|---|---|---:|---:|---:|---|
| Flame | Damage Reduction | 20 | +3 | 25 | % |
| Flame | Cooldown | 75 | −3 | 15 | s |
| Flame | Damage | 50 | +8 | 30 | × |
| Flame | Range | 30 | +4 | 15 | m |
| Thunder | Duration | 5 | +0.5 | 20 | s |
| Thunder | Cooldown | 120 | −3 | 15 | s |
| Thunder | Linger | 20 | +3 | 20 | % |
| Thunder | Range | 25 | +3 | 15 | m |
| Golden | Duration | 20 | +0.5 | 30 | s |
| Golden | Cooldown | 120 | −3 | 15 | s |
| Golden | Bonus | 2 | +0.2 | 30 | × |
| Golden | Range | 20 | +2 | 20 | m |
| Amplify | Duration | 20 | +0.5 | 30 | s |
| Amplify | Cooldown | 120 | −3 | 15 | s |
| Amplify | Bonus | 3.5 | +0.4 | 30 | × |
| Amplify | Range | 25 | +2 | 18 | m |
| Bot Bot | Duration | 20 | +0.5 | 30 | s |
| Bot Bot | Cooldown | 120 | −3 | 15 | s |
| Bot Bot | Bonus | 1.05 | +0.05 | 19 | × |
| Bot Bot | Range | 20 | +2 | 20 | m |

The common base cost array begins at 100 medals for level 1 and increases by 40 per subsequent level, through the level-30 array. The catalog explicitly caps each stat independently. Flame Bot has a fixed 3-second duration and no Duration stat; its Cooldown lab and Burn Stack lab are separate.

### Bot+ and research metadata

| Bot | Bot+ stat | Base | Per level | Max level | Bot+ unlock |
|---|---|---:|---:|---:|---:|
| Flame | Wildfire | 1.5× | +0.1× | 20 | 1,250 stones |
| Thunder | Titan Shock | 5% | +1 percentage point | 20 | 1,250 stones |
| Golden | Bonus Cell | 1.25× | +0.05× | 25 | 1,250 stones |
| Amplify | Echoing Shot | 3× | +1× | 9 | 1,250 stones |
| Bot Bot | Maximum Power | 1.25× | +0.05× | 20 | 1,250 stones |

Amplify Bot Echoing Shot has a distinct cost ladder (100, then +200 per level); the other Bot+ definitions use the shared Bot+ ladder. Bot synchronicity is a separate feature: 1,500-stone unlock and separately priced additional slots.

| Bot | Lab metadata | Max level | Max adjustment |
|---|---|---:|---:|
| Flame | Cooldown; Burn Stack | 25; 5 | −25 s; +5 |
| Thunder | Cooldown; Linger Time | 25; 20 | −25 s; +20 |
| Golden | Duration; Cooldown | 20; 25 | +10 s; −25 s |
| Amplify | Duration; Cooldown | 20; 25 | +10 s; −25 s |
| Bot Bot | Duration; Cooldown | 20; 25 | +10 s; −25 s |

### Save decoding and index caveats

- `BOT_IMPORT_CATALOG` maps save indices to bot identity; the SDK helper `findBotCatalogRow(index)` searches by the explicit `index` field, not array position.
- Bot save levels are not read in the same order as the display stat order. The reader remaps save order `[secondary, range, cooldown, primary]` to display order `[primary, cooldown, secondary, range]`.
- SDK comments document a prior mapping defect where equal values in test fixtures concealed the swapped positions; a fixture with distinct levels exposed an impossible level on Bot Bot. This is important provenance for imported bot data.
- The save reader handles legacy flat fields and v28+ per-bot presets, plus selected levels, unlocked/active flags, Bot+ unlock/level and cooldown lab levels.
- Flame Bot's `Damage` field is not straightforward ordinary burn DPS: source comments connect its use to the duration of Flame Bot+ Enflamed amplification. Preserve the SDK field name and its limitation.

Source files, pinned commit:
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/bots/data.ts
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/save/bots/read.ts
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/save/catalogs/bots.ts


## Additional SDK source audit — Labs, Vault, Paths and calculator registry — 2026-12-06

Pinned source remains TheTowerSDK 0.14.1 at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

### Labs

- `src/data/labs/catalog.data.ts` contains 230 literal level-table records.
- It spreads in four additional Primary Module Bonus records from `src/data/labs/primary-module-bonus.ts`, making the runtime `LAB_CATALOG` 234 records.
- `src/data/generated/labs-research.generated.ts` declares 260 save/research index slots. This is an identity/index layer, not a level-table count.
- A comment in `src/data/labs/research.ts` still describes the hand catalogue as 231 of 253 labs. That comment conflicts with the current visible source composition (230 + 4); treat it as stale or unresolved until a test or generated manifest establishes the intended count.
- The level catalogue stores absolute coin costs and durations. It is hand-owned front-end data; the file states there is no upstream Lab API.

### Vault

The pinned SDK 0.14.1 contains two distinct Vault source layers; earlier notes that treated the legacy API tree as the only SDK Vault data were incomplete.

- **Legacy API tree:** `src/data/vault/tree.ts` describes Power and Harmony only: 46 Power nodes / 112 cost entries / 4,560 Keys and 48 Harmony nodes / 48 cost entries / 745 Keys. Combined legacy API representation: 94 nodes, 160 cost entries, 5,305 literal Keys. No Enemy tree is present in this API layer.
- **Versioned v29.0.0 reference:** `src/data/generated/vault-v29.generated.ts` separately defines Power (47 nodes / 223 levels / 11,405 Keys), Harmony (33 / 65 / 1,305), and Enemy (36 / 1,080 / 59,832). Combined: 116 nodes, 1,368 levels, 72,542 node-level Keys plus 445 group-unlock Keys = 72,987.
- **Verification boundary:** this generated file explicitly sets `VAULT_V29_VERIFIED = false`; its provenance says 80/80 nodes were cross-confirmed against MyTower.app. That count equals Power + Harmony (47 + 33), not the full 116-node dataset, so the 36-node Enemy tree is outside that stated 80-node cross-check. In-game spot-checks remain pending. Do not present it as verified game behavior.

The generated v29.0.0 structure and aggregate costs match Tower Hub's v29.0.1 headline counts and totals. This is structural/aggregate corroboration, not two independent in-game verifications. The separate legacy API tree is not the right dataset for comparing the current v29 tree structure.

### Effective Paths

The SDK's `src/mechanics/effective-paths/planner.ts` implements a generic greedy planner. It repeatedly evaluates each eligible next level, divides gain by a configured cost/denominator, chooses the best score, applies the level and re-evaluates the settled state. It supports candidate exclusions, skip reasons, alternative relative-gain ranking and tie handling. Its own comments warn that greedy is not globally optimal.

The eDamage implementation is a port of the community Effective Paths workbook. Its documented composition adds bullet and UW damage as separate components, applies Spotlight coverage to the bullet component, then scales the combined result by Slow. This model must not be conflated with a MyTower page's selected-UW Lab Damage evaluation window.

### Calculator registry

The SDK's `src/calculators/registry.ts` declares a selective calculator metadata registry. `src/calculators/run.ts` dispatches handles through explicit imported functions rather than dynamic evaluation. The source says this is not a sandbox. This is SDK architecture, not evidence about MyTower's own tools.

### Source-specific links

- [SDK Lab catalogue](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/labs/catalog.data.ts)
- [SDK Primary Module Bonus labs](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/labs/primary-module-bonus.ts)
- [SDK generated lab research index](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/generated/labs-research.generated.ts)
- [SDK Vault tree](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/vault/tree.ts)
- [SDK generic path planner](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/effective-paths/planner.ts)
- [SDK calculator registry](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/calculators/registry.ts)
- [SDK calculator runner](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/calculators/run.ts)


## Additional SDK catalogues revalidated — modules, relics, cards and Ultimate Weapons — 2026-12-07

All references below use the pinned TheTowerSDK 0.14.1 commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. These are software-maintained reference datasets, not official developer confirmation or direct MyTower page captures.

### Ultimate Weapons

- `src/data/ultimate-weapons/stones.data.ts` contains level-by-level value and stone-cost ladders for all nine Ultimate Weapons and their nine UW+ abilities.
- The MyTower.App [UltimateWeapons.md](UltimateWeapons.md) crosswalk now records all nine ordinary upgrade track caps, aggregate costs, UW+ per-level totals and Tower Hub page links.
- One aggregate discrepancy remains: Inner Land Mines ordinary upgrades sum to 23,042 in the pinned SDK data, while Tower Hub v29.0.5 states 23,032. The 10-stone difference is preserved; do not silently normalize it.

### Modules

- `src/data/modules/info.data.ts` contains 52 named module records: 13 each in Cannon, Defense/Armor, Generator and Core families. Save `infoIndex` values are identity indices, not progression levels.
- `src/data/modules/substats.ts` contains 72 chart-mirrored substat definitions plus one separately exposed Core definition (Death Wave - Quantity) that the source comments identify as missing from the chart-mirrored list: 73 SDK definitions total.
- The MyTower.App [Modules.md](Modules.md) now includes all SDK substat values by rarity. It preserves literal anomalies (for example Chrono Field - Duration Legendary `43s`, Shockwave Frequency Mythic `+-3`) and the known Critical Chance mismatch against Tower Hub.

### Relics

- `src/data/relics/data.ts` contains 305 `RELIC_TEMPLATES`: 195 Standard, 71 Premium, 24 Milestone, 9 Tournament and 6 Anniversary.
- The MyTower.App [Relics.md](Relics.md) now includes the complete 305-row pinned SDK template table.
- Tower Hub's current indexed page reports 332 relics (v29.2.1), leaving a 27-record count difference against this older SDK snapshot. No identities are inferred for those 27 records.
- The SDK source itself warns that aggregate Lab Speed totals conflict between old published comments, the literal total table and a sum of individual templates. Keep that internal conflict unresolved.

### Cards

- `src/data/cards/data.ts` defines 32 cards, seven ordinary card levels, nine mastery lab levels and ten mastery effect levels (0–9, including the unlock effect).
- The MyTower.App [Cards.md](Cards.md) reference table covers all 32 SDK entries and Tower Hub mastery costs. It preserves the SDK Critical Chance mastery-label anomaly rather than silently correcting the source.

### Source links

- [UW stone ladders](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/ultimate-weapons/stones.data.ts)
- [Module identities](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/modules/info.data.ts)
- [Module substats](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/modules/substats.ts)
- [Relic templates and totals](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/relics/data.ts)
- [Card catalogue](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/cards/data.ts)


### Bot mechanics/formula implementation — additional source audit — 2026-12-07

The pinned source also includes `facts/v29.0.0/bots.json` and `facts/v29.0.0/bot-formulas.json`, plus formula helpers under `src/mechanics/bots/`. These fixtures are the SDK's versioned reference contract; tests in the repository compare implementation to those bundled fixtures and are regression checks, not a new independent capture of the game binary.

| Formula area | SDK representation | Important boundary |
|---|---|---|
| Stat value | `baseBenefit + benefitPerLevel × purchasedLevel` | Each bot has its own stat slots; only Range and Cooldown are common across all five |
| Standard cooldown | `max(50, 120 − 3 × level − cooldownLabLevel)` seconds | Applies to Thunder, Golden, Amplify and Bot Bot; purchased cooldown level is capped at 15 and lab at 25 |
| Flame cooldown | Base ladder `max(30, 75 − 3 × level)`, then cooldown lab with a 5s floor | Flame starts at 75s; fixed 3s activation duration, no Duration stat/lab |
| Thunder duration | `min(15, 5 + 0.5 × level)` seconds | Level 0–20; SDK formula has no duration-lab term |
| Other duration | `20 + 0.5 × level + 0.5 × durationLabLevel` seconds | Golden, Amplify and Bot Bot; stat level 0–30, duration lab 0–20 |
| Uptime | `durationSeconds / cooldownSeconds` | Flame uses fixed 3s duration |
| Bot Bot base amplification | `baseEffect × (1 + (Bonus − 1) × P)` | SDK fixture applies to Amplify Bonus, Golden coin bonus and Thunder Linger; excludes Flame damage reduction |
| Bot Bot application fraction | Temporal overlap × spatial overlap | Spatial share alone is not the probability an enemy is in range |

**Range model:** the SDK fixture interpolates a tower factor from 0.7 to 1.3 over internal tower max-distance 3–12 world units; bot world radius is `(rangeStat / 10) × towerFactor × 0.5`; roam-disc radius is `1.3 × sqrt(towerMaxDistanceWorldUnits)`; spatial share is the clamped square of radius ratio. The source cautions that enemy distribution is not uniform over the roam disc and Bot Bot must be active. This is not interchangeable with MyTower's undisclosed Estimated coverage formula.

**External inputs:** the fixture lists Singularity Harness as an additive modifier to the five Range slots, Vault Bot Range as additive, and Vault cooldown sliders as a selected-cooldown control rather than a multiplier. Save data distinguishes purchased `levels` from `selectedLevels`; do not treat them as the same state.

**Bot+ axes:** the SDK maps Wildfire to damage, Titan Shock to survivability, Bonus Cells to cells, Echoing Shot to Amplify's core damage axis, and Maximum Power to other Bots' Bot+ abilities. These are not one shared multiplier on every base Bot stat. The SDK's player-weighting logic for off-axis values is a planner assumption, not an in-game constant.

Additional pinned sources:
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/facts/v29.0.0/bots.json
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/facts/v29.0.0/bot-formulas.json
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/bots/compute.ts
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/bots/overlap.ts
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/bots/geometry.ts
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/tests/mechanics/bot-formulas-match-the-game.test.ts
