# Tower Hub — External Data Reference

**Purpose:** Source-separated reference for Tower Hub tables and calculators that complement the MyTower.app notes. This is not MyTower-origin data and is not canonical GKB content.

## Source identity and provenance

- Website: https://www.tower-hub.com/
- Tools index: https://www.tower-hub.com/tools
- Source type: unofficial community/fan project; Tower Hub states it is not affiliated with or endorsed by TechTree Games.
- Data basis: the site describes its run dataset as coming from one live Legend League account, updated weekly.
- Snapshot inspected: 2026-12-05.
- Version labels on inspected calculators/tables: v29; some wiki tables explicitly identify v29.0.1 or v29.1.2.
- Attribution: link to the relevant Tower Hub page whenever a table or interpretation is reused.

**Evidence rule:** A calculator output is a model result. An account-derived metric is specific to that account and its runs. Neither should be promoted to a universal game constant without separate validation.

## Tool inventory

| Tool | Route | Inputs / purpose | Important limitation |
|---|---|---|---|
| Vault Planner | [/tools/vault-planner](https://www.tower-hub.com/tools/vault-planner) | Owned/target levels in Power, Harmony and Enemy trees; calculates keys including group unlocks and prerequisites | Values labelled v29 |
| Enemy Stats | [/tools/enemy-stats](https://www.tower-hub.com/tools/enemy-stats) | Enemy health/damage by tier, tournament league and wave; level skips and trade-off perks | Base values before enemy labs, Vault and battle conditions |
| Thunder Bot / Titan Shock | [/tools/thunder-bot](https://www.tower-hub.com/tools/thunder-bot) | Bot strike timing, Titan Shock pause, stacking slows and medal/stones/lab costs | Strike timing and coverage are estimates/simulations |
| Golden Bot / Bot Bot | [/tools/golden-bot](https://www.tower-hub.com/tools/golden-bot) | Kill coverage, coin multiplier, medal allocation, battle-report calibration | Site explicitly calls output an estimate; Bot Bot comparison cites one account/run |
| Lab Calculator | [/tools/lab-calculator](https://www.tower-hub.com/tools/lab-calculator) | 217 labs; level-range costs/time with Lab Speed, Labs Coin Discount and relics | v29; six labs, two Bot Bot labs and four Dissonant Echo labs are identified as community-table data |
| Pulsar Harvester | [/tools/pulsar-harvester](https://www.tower-hub.com/tools/pulsar-harvester) | Proc/level reduction, time estimate, hit savings by rarity | Time depends on user-supplied hits/sec; averages are not guaranteed per enemy |
| Run Tracker | Listed on [/tools](https://www.tower-hub.com/tools) | Battle-report tracking; farming/tournament/dissonant run separation | Player-entered/imported account data; keep separate from universal reference data |
| Tower Showcase | Listed on [/tools](https://www.tower-hub.com/tools) | Consolidated tower reference: modules, labs, UWs and tournaments | Account-specific snapshot |

## Enemy Stats — captured example

Source: https://www.tower-hub.com/tools/enemy-stats

The indexed page's displayed example corresponds to Tier 10, wave 1,000 in its all-tier comparison. These are the calculator's base values at that snapshot, before enemy labs, Vault and battle conditions.

| Enemy | Category | Health | Damage per hit |
|---|---|---:|---:|
| Basic | Normal | 32.04T | 10.56B |
| Fast | Normal | 32.04T | 10.56B |
| Tank | Normal | 160.23T | 10.56B |
| Ranged | Normal | 32.04T | 10.56B |
| Protector | Normal | 19.22T | 10.56B |
| Boss | Boss | 640.94T | 10.56B |
| Vampire | Elite | 64.09T | 10.56B |
| Ray | Elite | 32.04T | 21.12B |
| Scatter | Elite | 64.09T | 5.28B |
| Scatter child — first split | Elite | 32.04T | 5.28B |
| Scatter child — second split | Elite | 8.01T | 5.28B |
| Scatter child — third split | Elite | 3.56T | 5.28B |
| Scatter child — fourth split | Elite | 2T | 5.28B |
| Saboteur | Fleet | 640.94T | — |
| Commander | Fleet | 640.94T | — |
| Overcharge | Fleet | 640.94T | — |

Tower Hub notes that Saboteurs and Commanders do not attack in this calculator output; Overcharge's hit does not follow the same wave curve. Melee enemies gain 4% damage per hit landed.

### Basic enemy comparison across tiers

Same captured wave comparison; the final column is Tower Hub's wave with equal enemy health.

| Tier | Health | Damage | Same-health wave |
|---:|---:|---:|---:|
| 1 | 742.09M | 482.94K | 2,410 |
| 2 | 14.84B | 9.65M | 2,000 |
| 3 | 44.52B | 28.97M | 1,838 |
| 4 | 89.05B | 55.48M | 1,786 |
| 5 | 178.1B | 110.97M | 1,668 |
| 6 | 356.2B | 221.95M | 1,598 |
| 7 | 712.41B | 504.2M | 1,490 |
| 8 | 1.42T | 1.14B | 1,391 |
| 9 | 4.27T | 3.42B | 1,251 |
| 10 | 32.04T | 10.56B | 1,000 |
| 11 | 2.23q | 139.18B | 580 |
| 12 | 2.32Q | 9.32T | 141 |
| 13 | 2.65s | 111.42T | 14 |
| 14 | 2.09S | 804.89T | Before wave 1 |
| 15 | 1.76O | 5.89q | Before wave 1 |
| 16 | 88.4O | 49.13q | Before wave 1 |
| 17 | 2.65N | 294.78q | Before wave 1 |
| 18 | 66.3N | 1.47Q | Before wave 1 |
| 19 | 86.19D | 383.23Q | Before wave 1 |
| 20 | 103.43aa | 91.97s | Before wave 1 |
| 21 | 124.12ab | 22.07S | Before wave 1 |
| 22 | 14.89ad | 529.78O | Before wave 1 |
| 23 | 1.78af | 12.71D | Before wave 1 |
| 24 | 214.48ag | 305.15aa | Before wave 1 |

Do not compare these values directly with a build that has enemy labs, Vault upgrades or battle conditions applied.

## Lab Calculator — captured examples

Source: https://www.tower-hub.com/tools/lab-calculator

Page states 217 labs and values as of v29. The sample table below is the page's "from level 0 to max, without boosts" view; it excludes Lab Speed and Labs Coin Discount boosts.

| Lab | Max level | Coins | Research time |
|---|---:|---:|---:|
| Game Speed | 7 | 1.71M | 45d 7h |
| Lab Speed | 99 | 472.46M | 1,110d 15h |
| Labs Coin Discount | 99 | 360.23M | 2,751d |
| Damage | 100 | 115.99M | 1,495d 6h |
| Attack Speed | 99 | 111.68M | 1,445d |
| Health | 100 | 115.99M | 1,495d 6h |
| Coins / Kill Bonus | 99 | 111.68M | 1,445d |
| Cash Bonus | 99 | 111.68M | 1,445d |
| Enemy Attack Level Skip | 20 | 745.21B | 130d 7h |
| Enemy Health Level Skip | 20 | 745.21B | 130d 7h |

Damage example, first ten displayed level rows:

| Level | Coins | Time |
|---:|---:|---:|
| 1 | 30 | 15s |
| 2 | 71 | 6m |
| 3 | 178 | 16m |
| 4 | 398 | 31m |
| 5 | 772 | 52m |
| 6 | 1.33K | 1h 20m |
| 7 | 2.12K | 1h 56m |
| 8 | 3.17K | 2h 39m |
| 9 | 4.51K | 3h 31m |
| 10 | 6.17K | 4h 32m |

The page describes Lab Speed as +0.02 per level (x1.00 to x2.98 at level 99), and Labs Coin Discount as 0.3% per level (29.7% at level 99). It says relic speed bonuses add to one number and multiply with the Lab Speed lab. The calculator excludes cell speedups and gem finishes; coin costs can differ by one coin on a single level due to game rounding.

## Vault — v29 structure snapshot

Source: https://www.tower-hub.com/wiki/system/the-vault

| Tree | Groups | Nodes | Total levels | Group unlock costs |
|---|---:|---:|---:|---|
| Power | 4 | 47 | 223 | 25 Keys each |
| Harmony | 7 | 33 | 65 | Gameplay free; Cards / UWs / Modules 5; Bots / Workshop / Guardian 10 |
| Enemy | 4 | 36 | 1,080 | Simple free; Advanced 50; Elites 100; Fleets 150 |
| **Total** | **15** | **116** | **1,368** | **72,987 Keys to max** |

Tower Hub's total is 72,542 Keys for node levels plus 445 Keys for group unlocks. It dates this structure to the v29 rework and identifies the node totals as v29.0.1.

## Bots — community comparison table

Source: https://www.tower-hub.com/wiki/bot

| Bot | Described effect | Base → max effect | Medals to max |
|---|---|---:|---:|
| Golden Bot | Coins for enemies killed in its field | x2 → x8 coins | 56,100 |
| Amplify Bot | Damage against enemies in its field | x3.5 → x15.5 damage | 54,420 |
| Flame Bot | Reduces damage enemies deal to the tower | 20% → 95% reduction | 46,300 |
| Bot Bot | Multiplies other bot effects within its field | x1.05 → x2 | 44,440 |
| Thunder Bot | Stuns enemies, then slows them | 20% → 80% linger slow | 30,600 |

Tower Hub says the five bots are bought/upgraded with event medals. Its page lists unlock costs of 150, 300, 600, 900 and 1,200 medals, and a 25-level cooldown lab reducing cooldown by one second per level. Do not conflate this wiki summary with the Thunder Bot/Titan Shock calculator's separate Bot+ model.

## Tower Hub data and interpretation limits

- The site is explicitly unofficial.
- Its homepage says its run data is from one Legend League account and updated weekly; those metrics are not representative population averages.
- Calculator outputs can depend on tier, wave, league, level skips, perks, build values, battle-report percentages or other inputs. Capture those inputs with every copied result.
- Enemy Stats excludes enemy labs, Vault and battle conditions from its base outputs.
- Lab Calculator distinguishes game-derived tables from six community-table labs, two Bot Bot labs and four Dissonant Echo labs.
- Thunder Bot strike timing is a simulation; some movement/coverage inputs are measured estimates.
- Golden Bot/Bot Bot results are estimates; its cited seven-hour run is one calibration check, not a universal benchmark.
- Pulsar Harvester hit rate is an assumption and time/hit totals are averages.

## Reuse rules

1. Keep Tower Hub figures in this file or explicitly tagged as Tower Hub when used elsewhere.
2. Record the route, page version, snapshot date and all input settings.
3. Do not silently overwrite MyTower or SDK values when they differ.
4. Classify disagreements as source/version/context differences until the same inputs and version are compared.
5. Recheck live pages before using these snapshots as current values.


## Bot strategy and lab context — Tower Hub community guidance

Two additional Tower Hub guides expose bot progression guidance and research-unlock context beyond the static bot summary table. These are community recommendations, not game rules or universal optimization results.

### Medal Guide — stated spending order

Source: https://www.tower-hub.com/wiki/guide/medals-guide

Tower Hub recommends not unlocking all five bots before investing in an existing one. Its suggested priority is Golden Bot first (Range and Bonus; avoid Cooldown initially), then Amplify Bot (Range before Bonus), then Thunder Bot, with Flame Bot last. It explicitly frames the order as a guide and ties the value of Golden Bot cooldown to synchronization with Golden Tower / Black Hole. This is a subjective strategy recommendation and should not be stored as an objective mechanic.

The guide also states:
- Base Bot unlock sequence: 150 / 300 / 600 / 900 / 1,200 medals.
- Each stat level costs 100 medals plus 40 per level already bought.
- Bot respec costs 300 gems, once per event, with invested medals returned (including Bot+ stats).

### Tier-specific Guide — Bot lab unlock context

Source: https://www.tower-hub.com/wiki/guide/tier-specific-guide

The guide associates Tier 5 progression with the four standard Bot cooldown labs (Flame, Thunder, Golden, Amplify), each reducing cooldown by up to 25 seconds. It associates Tier 10 wave 50 with four duration/behavior labs: Flame Bot stacks (up to +7), Golden Bot duration (up to +10 s), Amplify Bot duration (up to +10 s), and Thunder Bot linger (up to +13 s).

Keep this guide's +13 s Thunder linger statement distinct from SDK's catalog metadata (+20 across 20 levels) and MyTower's separate indexed lab table. This is an explicit cross-source discrepancy in stated lab cap/adjustment, not grounds to silently select one. Verify the game's current UI/version before using either as canonical.

### Source disagreement / caution

Tower Hub's tier guide includes strategic judgments (for example, discouraging Flame Bot Burn Stack in some farming/devo contexts) and cooldown synchronization advice. Those statements are conditional recommendations, not universal mechanics. Retain them as community guidance with source and context; do not convert them into VERIFIED claims.


## Bot detail-page inventory — 2026-12-05

Beyond the overview table, Tower Hub exposes individual pages for all five Bots:

| Bot page | Route | Last-verified date displayed by opened page | Key page coverage |
|---|---|---|---|
| Golden Bot | [/wiki/bot/golden-bot](https://www.tower-hub.com/wiki/bot/golden-bot) | 2026-11-01 (current indexed page) | Four medal tracks; Bot+ Bonus Cells; Cooldown and Duration labs; sync warning |
| Amplify Bot | [/wiki/bot/amplify-bot](https://www.tower-hub.com/wiki/bot/amplify-bot) | 2026-11-01 (current indexed page) | Four medal tracks; Bot+ Echoing Shot; Cooldown and Duration labs; sync warning |
| Thunder Bot | [/wiki/bot/thunder-bot](https://www.tower-hub.com/wiki/bot/thunder-bot) | 2026-11-01 (current indexed page) | Four medal tracks; Bot+ Titan Shock; Cooldown and Linger Time labs; v29.1.2 enemy-category caveat |
| Flame Bot | [/wiki/bot/flame-bot](https://www.tower-hub.com/wiki/bot/flame-bot) | 2026-11-01 (current indexed page) | Four medal tracks; Bot+ Wildfire; Cooldown and Burn Stack labs; Damage Reduction interpretation |
| Bot Bot | [/wiki/bot/bot-bot](https://www.tower-hub.com/wiki/bot/bot-bot) | 2026-07-29 | Four medal tracks; Cooldown and Duration labs; page has stale/internally inconsistent track descriptions |

**Important Bot Bot provenance conflict:** the individual page states 25 m base Range with 18 levels and describes a 30-level Bonus track, while its own visible Bonus rows increase by 0.05 (not 0.5). The overview medal total is 44,440. The pinned TheTowerSDK 0.14.1 catalog instead declares 20 m base Range / 20 levels and 19 Bonus levels to 2.00×; those caps and the overview medal total agree with each other. Keep the dedicated-page values as a preserved older source conflict rather than silently replacing them. Full reconciliation is in [Bots.md](Bots.md).

**Thunder enemy interaction also has a versioned wording difference:** the opened older detail page says stun and linger are 50% effective against Bosses and Elites; the newer search-indexed v29.1.2 result says Bosses, Elites and Fleets are not stunned, move at half speed inside the field, and receive linger at 25% strength after leaving. Do not merge these descriptions without matching the game version.

The detailed Bot page summaries and the medal strategy are retained in [Bots.md](Bots.md). Tower Hub is an unofficial fan project; these pages are supporting community evidence, not official confirmation.


## Bot source refresh — indexed detail pages and Bot+ cross-check (2026-12-05)

A fresh search-index pass on 2026-12-05 returned current Tower Hub indexed detail pages for Golden, Amplify, Flame and Thunder, each marked **Last verified 2026-11-01**. Bot Bot remains on its older opened detail page marked **2026-07-29**. This is a source-page verification date, not a claim that the game patch itself was released on that date.

| Bot | Tower Hub current indexed medal endpoints | Bot+ named by Tower Hub | Source page date |
|---|---|---|---|
| Golden Bot | 20→35 s Duration; 120→75 s Cooldown; 2×→8× Bonus; 20→60 m Range; 56,100 medals | Bonus Cells: 1.25×→2.50×; 1,250 stones to unlock, then 25 medal levels | 2026-11-01 |
| Amplify Bot | 20→35 s Duration; 120→75 s Cooldown; 3.5×→15.5× Bonus; 25→61 m Range; 54,420 medals | Echoing Shot: 3→12; 1,250 stones to unlock, then 9 medal levels | 2026-11-01 |
| Flame Bot | 20→95% Damage Reduction; 75→30 s Cooldown; 50×→290× Damage; 30→90 m Range; 46,300 medals | Wildfire: 1.5×→3.5×; 1,250 stones to unlock, then 20 medal levels | 2026-11-01 |
| Thunder Bot | 5→15 s stun Duration; 120→75 s Cooldown; 20→80% Linger; 25→70 m Range; 30,600 medals | Titan Shock: 5%→25%; 1,250 stones to unlock, then 20 medal levels | 2026-11-01 |
| Bot Bot | Older detail page: 20→35 s Duration; 120→75 s Cooldown; Bonus narrative says 1.05× plus 0.5 × 30, while visible rows rise by 0.05; Range 25→61 m | Maximum Power: 1.25×→2.25×; 1,250 stones to unlock, then 20 medal levels | 2026-07-29 |

The current indexed Golden page states Bonus Cells affects Elite Cells, not coins. The current indexed Amplify page describes Echoing Shot as bullets in range counting as several bullets, with Ultimate Weapon projectiles receiving one third of the boost. The current indexed Flame page says Damage Reduction is separate from Defense %, does not count toward the 98% Defense cap, and is applied after Defense Absolute. The current indexed Thunder page (v29.1.2 wording) says Bosses, Elites and Fleets are not stunned; inside range they move at half speed, and post-field Linger slow is 25% strength.

### Bot Bot remains a preserved source conflict

The Tower Hub Bot Bot detail page still states a 25 m base Range with 18 levels and a 30-level Bonus narrative with +0.5 per level, but its displayed early rows are 1.05, 1.10, 1.15… (+0.05). The Tower Hub all-Bots overview reports 44,440 medals and 1.05×→2×. The pinned TheTowerSDK 0.14.1 catalog independently declares 20 m base Range / 20 levels and 19 Bonus levels / +0.05 to 2×; those SDK caps sum to the same 44,440 medal total. Preserve the older detail-page discrepancy; do not silently edit it into the SDK version.

### Bot+ cost cross-check from Tower Hub Events

The Events page's visible Bot+ cost rows confirm the common medal sequence 100, 150, 200, 250, … for Wildfire, Titan Shock, Bonus Cells and Maximum Power. Echoing Shot uses 100, 300, 500, … and is the exception. Tower Hub states each Bot+ costs 1,250 stones to unlock after all five base Bots are owned; all five unlocks then open Synchronicity. Synchronicity starts with two slots and each extra slot costs 1,500 stones, for 4,500 stones in additional slot upgrades to reach five slots.

**Source limitations:** Tower Hub is an unofficial fan project. Its pages say their numbers are cross-checked against community/account data; they are not official developer confirmation. The page verification date and game-version context should travel with every claim. The Bot Bot detail page is older and internally inconsistent; its overview total and the pinned SDK are corroborating evidence, not permission to erase the older page's original values.


## Workshop — cross-source reference expansion — 2026-12-05

This section adds Tower Hub's Workshop reference pages to this source-specific document. Values here remain Tower Hub claims; do not blend them into MyTower snapshots or SDK runtime data without preserving provenance.

### Page inventory inspected

| Page | Route | Retrieval evidence / page date | Coverage |
|---|---|---|---|
| Workshop Upgrades | [/wiki/workshop/workshop-upgrades](https://www.tower-hub.com/wiki/workshop/workshop-upgrades) | Opened HTML; last verified 2026-07-29; newer v29.0.5 indexed extract retrieved 2026-12-05 | Workshop structure, unlock, all 18 enhancement summary |
| Workshop Enhancement | [/wiki/workshop/workshop-enhancement](https://www.tower-hub.com/wiki/workshop/workshop-enhancement) | Opened HTML; last verified 2026-07-29; newer v29.0.5 indexed extract | Enhancement cost curves and old/new caps |
| Attack Upgrades | [/wiki/workshop/attack-upgrades](https://www.tower-hub.com/wiki/workshop/attack-upgrades) | Opened HTML; last verified 2026-07-29 | 17 data tables; attack descriptions and selected cost tables |
| Attack Speed | [/wiki/workshop/attack-speed](https://www.tower-hub.com/wiki/workshop/attack-speed) | Opened HTML; last verified 2026-07-29 | 99 Workshop levels; 75-level old Attack Speed enhancement |
| Health | [/wiki/workshop/health](https://www.tower-hub.com/wiki/workshop/health) | Opened HTML; last verified 2026-07-29; newer indexed extract last verified 2026-11-01 | 6,000 base levels; old 400 vs newer 600 Health enhancement |
| Health Regen | [/wiki/workshop/health-regen](https://www.tower-hub.com/wiki/workshop/health-regen) | Opened HTML; last verified 2026-07-29 | 6,000 base levels; older page rounds early displayed value; enhancement old cap 400 |
| Defense Enhancements | [/wiki/workshop/workshop-enhancement-defense](https://www.tower-hub.com/wiki/workshop/workshop-enhancement-defense) | Opened HTML; last verified 2026-07-29; newer indexed extract retrieved 2026-12-05 | Health, Health Regen, Defense Absolute, Land Mines, Wall Health, Orb Size |
| Defense Absolute | [/wiki/workshop/defense-absolute](https://www.tower-hub.com/wiki/workshop/defense-absolute) | Search-index extract; last verified 2026-11-01 | 5,000 base levels; 600-level Defense Absolute enhancement in newer extract |
| Land Mine | [/wiki/workshop/land-mine](https://www.tower-hub.com/wiki/workshop/land-mine) | Opened HTML; last verified 2026-07-29; search extract retrieved 2026-12-05 | 200 Land Mine Damage levels; 100% base +10%/level = 2,100% |
| Lifesteal | [/wiki/workshop/lifesteal](https://www.tower-hub.com/wiki/workshop/lifesteal) | Search-index extract; last verified 2026-11-01 | 80 levels; maximum 4.46% |
| Thorn Damage | [/wiki/workshop/thorn-damage](https://www.tower-hub.com/wiki/workshop/thorn-damage) | Search-index extract; last verified 2026-11-01 | 99 levels; 99% max; enemy-category notes |
| Coins Per Kill Bonus | [/wiki/workshop/coins-per-kill-bonus](https://www.tower-hub.com/wiki/workshop/coins-per-kill-bonus) | Opened HTML; last verified 2026-07-29; newer index retrieved 2026-12-05 | 149 levels; 1.00× to 2.49×; Coin Bonus enhancement old/new cap |
| Free Upgrades | [/wiki/workshop/free-upgrades](https://www.tower-hub.com/wiki/workshop/free-upgrades) | Opened HTML; last verified 2026-07-29; newer index last verified 2026-11-01 | 99 base levels for each workshop; enhancement old 100 vs newer 150 |
| Recovery Packages | [/wiki/workshop/recovery-packages](https://www.tower-hub.com/wiki/workshop/recovery-packages) | Search-index extract; last verified 2026-11-01 | Recovery Amount 300, Max Recovery 500, Package Chance 60 levels |
| Enemy Level Skip | [/wiki/workshop/enemy-level-skip](https://www.tower-hub.com/wiki/workshop/enemy-level-skip) | Search-index extract; last verified 2026-11-01 | Attack/Health skip tracks; 699 levels each; 35% max; 60-level ELS enhancement |
| Utility Upgrades | [/wiki/workshop/utility-upgrades](https://www.tower-hub.com/wiki/workshop/utility-upgrades) | Opened HTML; last verified 2026-07-29 | Category description and related-page list, not a complete utility cost catalogue |

### Base Workshop facts from Tower Hub

- Workshop upgrades are permanent coin purchases between rounds, distinct from temporary in-run cash upgrades.
- Workshop has Attack, Defense and Utility categories; Workshop Enhancements mirror those three categories.
- Attack Speed: 99 purchases, 1.00 base and +0.05 per level to 5.95. Opening rows match MyTower and SDK.
- Critical Chance: 79 purchases, +1 percentage point per level to 80%.
- Health and Health Regen: 6,000 purchases each.
- Defense Absolute: 5,000 purchases.
- Land Mine Damage: 200 purchases, base 100%, +10 percentage points per level to 2,100%.
- Lifesteal: 80 purchases, 0 base to 4.46%.
- Thorn Damage: 99 purchases, up to 99%.
- Coins Per Kill: 149 purchases, x1.00 to x2.49.
- Free Attack, Free Defense and Free Utility Upgrade each have 99 purchases; each adds 0.5 percentage points per level to a maximum 49.5% from the Workshop track alone.
- Recovery Packages opens three tracks: Recovery Amount (300), Max Recovery (500), and Package Chance (60).
- Enemy Attack Level Skip and Enemy Health Level Skip each have 699 purchases and a stated 35% maximum.

### Enhancement cap revisions — do not merge page revisions

Tower Hub's opened HTML pages last verified 2026-07-29 still contain older cap statements. The later search-indexed v29.0.5 summary retrieved on 2026-12-05 states:

| Enhancement family | Older opened HTML | Newer indexed v29.0.5 |
|---|---:|---:|
| Twelve standard enhancements | 400 levels | 600 levels |
| Attack Speed | 75 | 100 |
| Orb Size | 200 | 250 |
| Coin Bonus | 200 | 300 |
| Cells / Kill Bonus | 200 | 300 |
| Free Upgrades | 100 | 150 |
| Enemy Level Skips | 60 | 60 |

The v29.0.5 extract says the twelve standard 600-level enhancements cost 441.24s each before discounts; special curves include Attack Speed 100, Orb Size 250, Coin Bonus and Cells/Kill 300, Free Upgrades 150, and Enemy Level Skips 60. The opened older HTML says 400/75/200/200/100/60. These are preserved as source-page revision differences. The newer search extract is not an opened page body, so its retrieval method is explicitly recorded.

### Source limitations

- Tower Hub is an unofficial fan project and says it is not affiliated with or endorsed by TechTree Games.
- The site describes some run data as coming from one live Legend League account; account-derived metrics must not be treated as universal.
- Search-indexed text and opened HTML can represent different page revisions. Retain retrieval date and page's own “last verified” label separately.
- Cost tables may exclude Enhancement Coin Discount labs and Vault discounts; capture this condition before comparing raw prices.
- Tower Hub pages often show selected checkpoints, not necessarily every row in a table.
- These pages support cross-checking and discovery, but are not official developer confirmation.



## Tower Hub source refresh — 2026-12-07

The live indexed Tower Hub pages were rechecked on 2026-12-07. This section records newer page-version labels and catalog scope without deleting the earlier 2026-12-05 snapshot history above.

| Reference | Current indexed result | Scope and version boundary |
|---|---|---|
| [Labs Wiki](https://www.tower-hub.com/wiki/lab) | 230 labs / 6,037 levels | Aggregate base research time and coin totals; base lab speed and before Labs Coin Discount, relics and boosts |
| [Lab Calculator](https://www.tower-hub.com/tools/lab-calculator) | 217 labs | Per-level calculations and planning, values as of v29; selected inputs modify output |
| [Vault](https://www.tower-hub.com/wiki/system/the-vault) | 3 trees, 15 groups, 116 nodes, 1,368 levels; 72,987 Keys | Power 47/223; Harmony 33/65; Enemy 36/1,080; v29.0.1 structure |
| [Relics](https://www.tower-hub.com/wiki/system/relics) | 332 relics | Current indexed page reports v29.2.1; 16 order rows matched to SDK and 11 Tower Hub-only names captured; full join pending |
| [Cards](https://www.tower-hub.com/wiki/card) | 32 cards | Seven card levels each; Level 1/Level 7 effects and mastery stone costs in the indexed overview |
| [Modules](https://www.tower-hub.com/wiki/module/modules) | Four module families | Acquisition, merge progression, main effects, sub-module effects and unique effects; dedicated page is last verified 2026-10-28 |
| [Module Sub-Module Effects](https://www.tower-hub.com/wiki/module/sub-module-effects) | 73 substats | Rarity tables for Cannon, Armor, Generator and Core; last verified 2026-10-28 |
| [Ultimate Weapons](https://www.tower-hub.com/wiki/uw/ultimate-weapons) | Nine UWs and nine UW+ abilities | Basic stat endpoints, unlock order, UW+ unlock pricing and level-cost ladders; current indexed result includes v29.1.2 UW+ tables |
| [Workshop Enhancements](https://www.tower-hub.com/wiki/workshop/workshop-upgrades) | 18 enhancements | v29 caps, unlock thresholds and aggregate coin costs; enhancement cost detail page carries its own verification date |

### Interpretation and version controls

- The live indexed Labs Wiki aggregate and Lab Calculator have different counts (230 vs 217); do not treat one as an error or assume identical coverage. The calculator explicitly states v29.
- Tower Hub's Relics index now reports 332 relics at v29.2.1, while the previously opened HTML snapshot was older and listed 288. Retain the page-version difference; do not replace historical snapshots without noting it.
- Tower Hub's Cards overview lists 32 cards and seven levels each. Its Card Mastery page is a separate reference for mastery effects, stone costs and shared lab costs.
- Module Sub-Module Effects is a distinct 73-entry dataset; do not conflate its effect count with the number of named modules.
- UW overview and individual UW pages may carry different last-verified dates and version labels. Preserve each page's date and don't assume every stone table was refreshed together.
- Tower Hub is an unofficial fan reference. Its indexed snippets and opened HTML can expose different revisions; record retrieval date and page's own verification date separately.

## Tower Hub wiki index and relic recheck — 2026-12-07

A further read of the public Tower Hub wiki index and its current search-indexed pages adds a distinct page-inventory snapshot. This supplements, and does not overwrite, the 2026-12-05 source captures and the earlier 2026-12-07 count table.

### Wiki index snapshot

The opened [Tower Hub Wiki index](https://www.tower-hub.com/wiki) identifies **234 reference pages** and breaks them into these page categories:

| Category | Linked pages |
|---|---:|
| Ultimate Weapons | 10 |
| Workshop Upgrades | 48 |
| Labs | 21 |
| Bots | 5 |
| Cards | 35 |
| Modules | 6 |
| Enemies | 14 |
| Currencies | 11 |
| Guides | 32 |
| Patch Notes | 28 |
| Game Systems | 24 |
| **Total** | **234** |

These are category-page/link counts, not counts of unique game mechanics or numeric tables. In particular, the Cards category includes overview/system pages such as Cards, Card Slots, Card Presets and Card Masteries; do not interpret its 35 links as 35 individual cards. The Labs category is a directory of lab pages/categories, not a total lab research count.

The Tower Hub home page separately displays **199 labs tracked** as an account/site metric. This is not interchangeable with the previously captured **230-lab wiki index** or **217-lab Lab Calculator** counts. Keep all three counts with their own page, date and scope.

### New relic rows captured

The Tower Hub Relics search-index result now exposes rows **306–332** under its v29.2.1 / 332-relic statement. Orders 306–321 are matched by name/effect/unlock context to 16 pinned SDK templates; orders 322–332 are 11 names absent by name from the SDK catalogue and are transcribed separately in [Relics.md](Relics.md). The full 305:332 one-to-one join remains pending.

The search result labels the page **Last verified 2026-11-27**. The older opened HTML snapshot still says **Last verified 2026-07-29** and exposes 288 rows. Do not merge those snapshots or replace the older source record.

### Scope and provenance controls

- The current wiki index snapshot was opened from [tower-hub.com/wiki](https://www.tower-hub.com/wiki); its category counts describe indexed reference pages.
- The current relic search-index result is a separate page snapshot with its own last-verified date and v29.2.1 count.
- The Tower Hub homepage's 199-lab metric is a site/account metric, not a lab-table completeness claim.
- Existing 230 wiki / 217 calculator / 234 SDK runtime lab counts remain separate source datasets; the current index's 21 Labs links are directory pages and cannot be compared numerically to those lab-record totals.
- Tower Hub is an unofficial fan project. Values remain external reference data and must not be relabelled as MyTower observations or SDK declarations.


## Tower Hub index refresh — newer search-index snapshot — 2026-12-07

A newer Tower Hub Wiki search-index result now reports **239 reference pages**. The previously opened HTML index snapshot still reports **234 pages** and exposes the category-link breakdown recorded above. These are preserved as separate snapshots because the current 239-page search result did not expose a replacement category breakdown in the retrieved text. Do not infer which categories account for the five-page difference.

The newer indexed Cards result reports **32 cards** and includes the Cells card; the opened Cards HTML snapshot last verified 2026-07-29 still says **31 cards** and its visible milestone list omits Cells. The newer indexed Cards result and Cells-specific page provide the 32-card/Cells reference data, while the older HTML snapshot remains preserved as a historical page state. See [Cards.md](Cards.md) for the detailed 31-versus-32 comparison and the full Cells+ mastery progression.

The newer search-index snapshots are useful for identifying changed page counts and card additions, but they do not by themselves establish the complete current contents of every hidden table. Continue to label search-index extracts separately from opened HTML page captures.

Sources: [Tower Hub Wiki current indexed result](https://www.tower-hub.com/wiki) · [Tower Hub Cards current indexed result](https://www.tower-hub.com/wiki/card) · [Tower Hub Cards opened HTML](https://www.tower-hub.com/wiki/card/cards).


## Enemy and tier reference refresh — current indexed snapshots — 2026-12-07

This section records newer indexed Tower Hub references for enemy behavior, enemy-stat calculations and static tier battle conditions. It supplements the earlier captured Tier 10 / wave 1,000 Enemy Stats example; it does not replace the historical page snapshots above.

### Enemy Stats Calculator — v29 base-stat scope

The current indexed [Enemy Stats Calculator](https://www.tower-hub.com/tools/enemy-stats) describes health and damage for every enemy type at a selected tier, tournament league and wave. Its values are explicitly **before enemy labs, Vault and battle conditions**, with level skips and trade-off perks included according to the calculator's inputs. The currently indexed example remains Tier 10 / wave 1,000 and matches the 16-row enemy table already recorded earlier in this file.

The calculator also compares Basic enemy health/damage across Tiers 1–24 and gives a same-health wave for each tier. Those figures are scenario outputs, not fixed base constants independent of wave. Keep tier, wave, tournament/farm mode, level skips, trade-off perks, enemy labs, Vault and battle conditions aligned before comparing with MyTower or SDK results.

### Enemy wiki — v29.1.2 and source caveats

The current indexed [Enemies page](https://www.tower-hub.com/wiki/enemy/enemies) states **Last verified 2026-11-01**, with 16 data tables. It records:

- Four categories: Normal, Elite, Fleet and Boss.
- Shared mechanics: melee hit damage rises 4% per landed hit; enemies surviving more than three waves lose 50% coin value; enemy mass increases 4% per surviving wave.
- Normal enemies: Basic, Fast, Ranged, Tank and Protector.
- Elite enemies: Vampire, Ray and Scatter; the page describes a staged spawn chance and up to two elites per wave at higher progression.
- Bosses: normally every 10 waves, subject to battle conditions; immunity and drop rules are described separately.
- Fleets: Saboteur, Commander and Overcharge, with separate behavior, immunity and reward tables.

The page says Tier 16–24 wave tables are defaults as of **v29.1.2**, may be overridden by the server, and only Tier 18 has been checked against real runs. Preserve that explicit limitation; do not present every Tier 16–24 row as a live-account observation.

The page also reports a community figure of roughly 150 simultaneous enemies (120 Normal, 20 Elite, 10 Boss) and says Fleets do not count toward the Normal cap. It labels this as player-reported, not confirmed. Keep it unverified rather than treating it as a guaranteed hard cap.

### Static tier conditions — v29.1.2

The current indexed [Tiers page](https://www.tower-hub.com/wiki/system/tiers) states there are 24 tiers, that Tiers 2–15 unlock at wave 100 of the preceding tier, and Tiers 16–24 at wave 300. Static farming-tier Battle Conditions begin at Tier 14. The page's current table is labelled v29.1.2; its visible text extract exposes only part of the 24-row tier table and part of the full Battle Condition table.

The page distinguishes fixed farming-tier conditions from tournament conditions, which can be fixed by league, random, or wave-triggered overheat. It also describes two late-run overheat effects: Skip Decay and More Fleets. Do not fill unexposed tier rows or condition levels from the prose summary.

### Cross-source comparison boundary

| Topic | MyTower evidence in this folder | SDK 0.14.1 | Tower Hub current indexed reference |
|---|---|---|---|
| Enemy categories / behavior | MyTower Data and Help snapshots; route inventory incomplete | `src/data/enemies/data.ts` declares categories, caps, shared behavior, Fleet facts, boss cadence, spawn/reward rows | Enemies page, 16 tables; Tier 16–24 wave rows explicitly defaults v29.1.2 with limited real-run validation |
| Enemy stats by tier/wave | MyTower Elite Spawns and Data snapshots; some tables/columns incomplete | `src/mechanics/enemies/stats-simplified.ts`, `wave-stats.ts`, `level-skip.ts` implement inputs and calculations | Enemy Stats Calculator gives scenario outputs before enemy labs, Vault and BCs |
| Static tier BCs | MyTower Tournament Heat captures 17 rows; full 19-column table incomplete | `src/data/tiers/data.ts` has Tier 1–24 data and BC definitions; generated heat index is a separate 30-key index | Tiers page v29.1.2; only part of tier and BC tables exposed in current text result |
| Elite spawn | MyTower indexed Elite Spawns snapshots | `src/mechanics/enemies/elite-spawn-chance.ts` uses tier/wave thresholds and a separate double-spawn model | Enemies page summarizes staged chance; exact MyTower table is not replaced by the summary |

### Disposition

- Keep the existing Tier 10 / wave 1,000 calculator values as one captured scenario, not a universal enemy table.
- Use the SDK's pinned code/data to compare model structure and source-declared values, but do not label SDK data as independent in-game verification.
- Preserve Tower Hub's v29.1.2 Tier 16–24 caveat and its unconfirmed 150-enemy cap report.
- The current indexed Tower Hub snippets do not expose every tier row, all 16 enemy tables, or the full Battle Condition matrix. Leave those unexposed rows pending; do not infer them.

Sources:
- [Tower Hub Enemy Stats Calculator](https://www.tower-hub.com/tools/enemy-stats)
- [Tower Hub Enemies wiki](https://www.tower-hub.com/wiki/enemy/enemies)
- [Tower Hub Tiers wiki](https://www.tower-hub.com/wiki/system/tiers)
- [SDK enemy data — pinned 0.14.1](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/enemies/data.ts)
- [SDK tier data — pinned 0.14.1](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/tiers/data.ts)
- [SDK enemy stat model — pinned 0.14.1](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/enemies/stats-simplified.ts)
- [SDK elite spawn model — pinned 0.14.1](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/enemies/elite-spawn-chance.ts)


## Vault glossary aggregate conflict — 2026-12-07

The current Tower Hub Glossary search result states **73,022 Keys** and **67 Harmony levels**, while Tower Hub's dedicated Vault wiki and Vault Planner state **72,987 Keys**; the dedicated wiki lists Harmony at **65 levels**. The dedicated wiki gives 72,542 node-level Keys plus 445 group-unlock Keys. Preserve the glossary statement as a separate conflicting source extract; no missing 35-Key rows or two Harmony levels are inferred. See [Vault.md](Vault.md#tower-hub-internal-vault-total-discrepancy--2026-12-07) for the source comparison and the SDK generated tree's unverified flag.


## Vault page snapshot divergence — 2026-12-07

The current indexed Vault page (last verified 2026-10-28) describes the v29 three-tree structure with 116 nodes, 1,368 levels and 72,987 Keys across 16 data tables. Opening the same public URL through the older HTML capture returns a page last verified 2026-07-29, with only Power and Harmony trees and one Harmony description table. This is a historical pre-rework snapshot, not a contradiction to the later v29 index. Keep both captures separately dated; do not combine their row contents or count their visible tables as if they came from one revision. See [Vault.md](Vault.md#tower-hub-page-rendering-snapshot-caveat--2026-12-07).


## Current Tower Hub index revalidation — 2026-12-07

A fresh retrieval of the Tower Hub public wiki index and its separate Tier List Maker confirms several different counting systems. These counts must not be merged:

| Tower Hub surface | Current displayed count / version | Interpretation |
|---|---|---|
| Main Wiki index | 239 reference pages | Number of wiki articles, not game objects |
| Wiki category listing | Ultimate Weapons 10; Workshop Upgrades 48; Labs 21 category/overview entries; Bots 5; Cards 37; Modules 6; Enemies 14; Currencies 11; Guides 35; Patch Notes 28; Game Systems 24 | Article/category navigation counts; not a card/bot/module item count |
| Tier List Maker | Cards 32; Ultimate Weapons 9; Modules 24; Perks 34; Labs 201; Relics 332; Enemies 12 | Rankable item-set counts in that tool, not the wiki article count or Tower Hub Lab catalogue count |
| Labs wiki | 230 labs / 6,037 levels | Detailed lab catalogue |
| Relics page | 332 relics; v29.2.1; last verified 2026-11-27 | Current aggregate relic snapshot |
| Tiers page | 24 tiers; v29.1.2; last verified 2026-11-19 | Current retrieved tier/condition snapshot |
| Module Sub-Module Effects | 73 effects across four families; last verified 2026-10-28 | 17 Cannon, 17 Armor, 13 Generator, 26 Core |
| Vault page | 116 nodes; 1,368 levels; 72,987 Keys; last verified 2026-10-28 | Dedicated Vault page; glossary separately states 73,022 Keys / 67 Harmony levels |
| Cards index | 32 cards | Newer indexed result includes Cells; opened HTML page remains 31-card snapshot |
| Workshop | 48 base upgrades and 18 Enhancements | Enhancement caps are described as v29 / v29.0.5; page last verified 2026-10-28 |

**Important count rule:** Tower Hub's wiki category "Cards 37" is a page/navigation count and must not be interpreted as 37 in-game cards. The Tier List Maker's 32 cards and the Cards page's newer 32-card index are item counts. Similarly, Tier List Maker's 201 Labs is not the 230-lab detailed research catalogue.

The current index refresh does not replace the dated detail-page captures already stored in the domain files. Where the same public URL returns an older opened HTML snapshot and a newer search-index result, both versions remain separately recorded. No MyTower observation is inferred from Tower Hub.

Sources:
- [Tower Hub Wiki index](https://www.tower-hub.com/wiki)
- [Tower Hub Tier List Maker](https://www.tower-hub.com/tierlist)
- [Tower Hub Labs](https://www.tower-hub.com/wiki/lab)
- [Tower Hub Relics](https://www.tower-hub.com/wiki/system/relics)
- [Tower Hub Tiers](https://www.tower-hub.com/wiki/system/tiers)
- [Tower Hub Module Sub-Module Effects](https://www.tower-hub.com/wiki/module/sub-module-effects)
- [Tower Hub Vault](https://www.tower-hub.com/wiki/system/the-vault)
- [Tower Hub Cards](https://www.tower-hub.com/wiki/card)
- [Tower Hub Workshop Upgrades](https://www.tower-hub.com/wiki/workshop/workshop-upgrades)
