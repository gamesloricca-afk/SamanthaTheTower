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
