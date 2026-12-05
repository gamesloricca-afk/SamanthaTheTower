# MyTower.app — Page and Feature Inventory

**Inspection date:** 2026-12-05  
**Scope:** Publicly discoverable MyTower.app routes and features surfaced by direct page indexing, MyTower's own navigation/help, and clearly marked community discovery.  
**Status:** Expanded but not exhaustive. The app is heavily interactive/dynamic; the search index did not expose a complete route manifest or readable category index pages. No route should be marked fully reviewed solely because it appears in this inventory.

## 1. Top-level navigation

| Section | Purpose stated by MyTower | Route |
|---|---|---|
| Home | Overview and entry points | https://mytower.app/ |
| Data | Upgrade costs/graphs, unlocks, spawns, milestones, game data | https://mytower.app/data |
| Tools | Calculators, planners, visualizers | https://mytower.app/tools |
| Paths | Ranked upgrade paths for Labs, Stones, Bots, Modules, Workshop | https://mytower.app/paths |
| Farm | Cross-run farming tracker | https://mytower.app/farm |
| Profile | Optional public build/profile | https://mytower.app/me |

The /data, /tools, and /paths category pages were reachable as URLs but did not return readable lines in the browser inspection. Their child routes are therefore enumerated from indexed individual pages and Help references, not a complete live menu scrape.

## 2. Individual routes directly surfaced

### Data and upgrade tables

| Page / route | Type | Status |
|---|---|---|
| /data/battle-conditions?tab=tournament-heat | Battle Condition values, Tournament Heat tab | Indexed page content inspected |
| /data/elite-spawns | Elite spawn thresholds, tier/cell table | Indexed page content inspected |
| /workshop/upgrade/utility/Max%20Recovery | Workshop upgrade table | Indexed page content inspected |
| /workshop/upgrade/utility/Recovery%20Amount | Workshop upgrade table | Indexed page content inspected |
| /workshop/upgrade/utility/Free%20Utility%20Upgrade | Workshop upgrade table | Indexed page content inspected |
| /workshop/upgrade/defense/Land%20Mine%20Damage | Workshop upgrade table | Indexed page content inspected |
| /workshop/enhancement/utility/Free%20Upgrades%20%2B | Workshop Enhancement table | Indexed page content inspected |
| /labs/Enemy%20Health%20Level%20Skip | Lab table | Identified; partial initial inspection |
| /labs/Swamp%20Rend%20-%20Additional%20Enemies | Lab table | Indexed page identified |
| /labs/Auto%20Pick%20Perks | Lab table | Indexed page identified |
| /labs/Free%20Upgrades%20Mastery | Lab table | Indexed page content inspected |
| /labs/Flame%20Bot%20-%20Burn%20Stack | Lab table | Indexed page content inspected |
| /labs/Spotlight%20Coin%20Bonus | Lab table | Indexed page content inspected |
| /labs/Energy%20Shield%20Extra%20Hit | Lab table | Indexed page content inspected |

### Cards and Ultimate Weapons

| Page / route | Function | Status |
|---|---|---|
| /cards/critical-chance | Card details, rarity, star levels, copies/gems, Mastery | Indexed page content inspected |
| /cards/intro-sprint | Card details and Mastery | Indexed page content inspected |
| /cards/berserker | Card details and Mastery | Indexed page content inspected |
| /cards/health-regen | Card details and Mastery | Indexed page content inspected |
| /cards/land-mine-stun | Card details and Mastery | Indexed page content inspected |
| /uws/unlocks | Positional Ultimate Weapon unlock stone costs | Indexed page content inspected |
| /uws/Chrono%20Field | UW upgrade table: Duration, Slow %, Cooldown | Indexed page content inspected |
| /uws/Poison%20Swamp | UW upgrade table: Damage, Duration, Cooldown | Indexed page content inspected |

The `/cards/` and `/uws/` route families are now established. The examples above are not a complete card or UW inventory; each item requires separate enumeration.

### Labs and Masteries

| Page / route | Function | Status |
|---|---|---|
| /labs/Ban%20Perks | Lab table and cost/time/gem progression | Indexed page inspected |
| /labs/Perk%20Option%20Quantity | Lab table and cost/time/gem progression | Indexed page inspected |
| /labs/Auto%20Pick%20Perks | Lab table and cost/time/gem progression | Indexed page inspected |
| /labs/Flame%20Bot%20-%20Burn%20Stack | Bot lab table | Indexed page inspected |
| /labs/Thunder%20Bot%20-%20Linger%20Time | Bot lab table | Indexed page inspected |
| /labs/Spotlight%20Coin%20Bonus | UW lab table | Indexed page inspected |
| /labs/Energy%20Shield%20Extra%20Hit | Lab table | Indexed page inspected |
| /labs/More%20Round%20Stats | Lab table | Indexed page inspected |
| /labs/Berserker%20Mastery | Card Mastery table | Indexed page inspected |
| /labs/Energy%20Net%20Mastery | Card Mastery table | Indexed page inspected |
| /labs/Free%20Upgrades%20Mastery | Card Mastery table | Indexed page inspected |

### Workshop and Workshop Enhancements

| Page / route | Function | Status |
|---|---|---|
| /workshop/upgrade/attack/Attack%20Speed | Attack upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/upgrade/attack/Critical%20Chance | Attack upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/upgrade/defense/Health | Defense upgrade values, coin/cash costs; level ceiling 6,000 | Indexed page content inspected |
| /workshop/upgrade/defense/Health%20Regen | Defense upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/upgrade/defense/Defense%20Absolute | Defense upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/upgrade/utility/Recovery%20Amount | Utility upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/upgrade/utility/Max%20Recovery | Utility upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/upgrade/utility/Enemy%20Health%20Level%20Skip | Utility upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/upgrade/utility/Coins%20%2F%20Kill%20Bonus | Utility upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/upgrade/utility/Free%20Utility%20Upgrade | Utility upgrade values, coin/cash costs | Indexed page content inspected |
| /workshop/enhancement/defense/Health%20%2B | Enhancement multiplier and coin table | Indexed page content inspected |
| /workshop/enhancement/utility/Coin%20Bonus%20%2B | Enhancement multiplier and coin table | Indexed page content inspected |
| /workshop/enhancement/utility/Cash%20Bonus%20%2B | Enhancement multiplier and coin table | Indexed page content inspected |
| /workshop/enhancement/utility/Free%20Upgrades%20%2B | Enhancement multiplier and coin table | Indexed page content inspected |

The listed upgrade/enhancement pages are sample routes only, not a complete route catalogue.

### Data reference pages

| Page / route | Function | Status |
|---|---|---|
| /data/elite-spawns | Single/double elite spawn thresholds and tier cell ranges | Indexed table inspected |
| /data/battle-conditions?tab=tournament-heat | Tournament Heat battle-condition values by heat/level | Indexed table inspected |

### Modules and Relics

| Topic | Evidence | Status |
|---|---|---|
| Modules | UW Help names Dimension Core, Tactical Barrage, Harmony Conductor, Om Chip, Galaxy Compressor, Multiverse Nexus, Space Displacer, Magnetic Hook; path/tools read module substats | Interaction references documented; full catalogue unavailable |
| Relics | Lab Damage/Lab EHP show attack/defense relic groups; UW Help describes Ultimate Damage relic multiplier | Stat groupings documented; full catalogue unavailable |

### Vault

| Page / route | Harmony category | Status |
|---|---|---|
| /vault/Life%20Saving%20Ordering | Cards | Indexed node inspected |
| /vault/Damage%20Cap%20Slider | Gameplay | Indexed node inspected |
| /vault/Workshop%20Orb%20Adjuster | Workshop | Indexed node inspected |
| /vault/Guardian%20Respec%20Discount | Guardian | Indexed node inspected |

The four examples establish that Vault nodes are individual pages grouped by Harmony category and that key cost/remaining-key tables vary by node. They do not establish a complete Vault catalogue.

### Cards — additional page

| Page / route | Function | Status |
|---|---|---|
| /cards/wave-accelerator | Card star values, copies/gems, Mastery table | Indexed page content inspected |


| Page / route | Function | Status |
|---|---|---|
| /bots/Golden%20Bot | Golden Bot Standard/Plus upgrade table | Indexed page content inspected |
| /bots/Thunder%20Bot | Thunder Bot Standard/Plus upgrade table | Indexed page content inspected |

Bot page tables expose multiple stat tracks, medal costs, cumulative/remaining medals, and estimated coverage. Only these two Bot pages were directly identified in this pass; other Bot pages remain to be enumerated.

### Tools

| Page / route | Function | Status |
|---|---|---|
| /tools/gem-calculator | Gem Rush duration/cost calculator and Gold Box efficiency | Indexed page content inspected |
| /tools/enemy-stats/advanced | Advanced enemy stats, save autofill, EHLS/EALS wave thresholds | Indexed page content inspected |
| /tools/perk-monte-carlo | Monte Carlo simulation of perk selection | Indexed page content inspected |


| Page / route | Function | Status |
|---|---|---|
| /tools/perk-monte-carlo | Monte Carlo simulation of perk selection | Indexed page content inspected |


| Page / route | Function | Status |
|---|---|---|
| /tools/gem-calculator | Gem Rush duration/cost calculator | Indexed page content inspected |
| /tools/enemy-stats/advanced?from=lab-ehp-path | Enemy Stats; Wave Thresholds and Stats | Indexed page content inspected |
| Range Visualizer | Range/shockwave/Black Hole/ILM/enemy movement visualizer | Announced by community; route not established |
| Lab Planner | Plan/chart labs | Announced by community; route not established |
| UW Timing / Sync Visualizer | Weapon cycle synchronization | Named in MyTower Help; standalone route not established |
| Perma view | Permanent uptime evaluation with Galaxy Compressor/MVN | Named in MyTower Help |
| MVN Cooldown view | Shared cooldown calculator | Named in MyTower Help |
| SM Damage Calculator | Smart Missile hit calculator | Named in MyTower Help |
| Coverage | Weapon field coverage | Named in MyTower Help |
| Golden Combo | Golden Tower Plus lump calculator | Named in MyTower Help |
| Upgrade graph/visualizer | Per-level change visualization | Community announcement; Spotlight graph example |

### Paths

| Page / route | Function | Status |
|---|---|---|
| /paths/lab-damage | Ranked lab path for damage objective | Indexed page content inspected |
| /paths/lab-ehp | Ranked lab path for EHP objective | Indexed page content inspected |
| /paths/stone-ehp | Stone path for EHP/defense levers | Indexed page content inspected |
| /paths/ilm-plus | Inner Land Mines Plus burst path | Indexed page content inspected |
| UW Plus Path | Ordering of UW Plus upgrades | Named in Help; route not established |
| Spotlight Coverage Path | Orders Spotlight Angle/Quantity for coverage | Named in Help; route not established |
| Bot paths | Advertised family | Individual routes not enumerated |
| Module paths | Advertised family | Individual routes not enumerated |
| Workshop paths | Advertised family | Individual routes not enumerated |
| Other Lab/Stone paths | Advertised families | Individual routes not enumerated |

### Farm and Profile

| Page / route | Function | Status |
|---|---|---|
| /farm | Cross-run tracker; import save/manual Battle Report | Indexed page content inspected |
| /me | Profile configuration entry | Indexed page content inspected |
| /me/profile | Profile setup/configuration | Identified in prior page inspection |
| Profile comparison | Compare another shared profile with own tower | Community announcement; exact interface/schema not inspected |
| Run sharing | Share a farming/tournament run | Community announcement; exact route/schema not inspected |

### Help and site information

| Page / route | Function | Status |
|---|---|---|
| /help | Help landing/library | URL known; full article index not readable |
| /help/ultimate-weapons | UW mechanics, calculations, timers, simulator | Indexed article content reviewed in depth |
| /about/info | Support, creator code, acknowledgements | Indexed page content inspected |
| /changelog | Change history | Link surfaced on home page; entries not enumerated |
| /privacy | Privacy information | Link surfaced on home page; content not inspected |
| /terms | Terms and attribution | Link surfaced on home page; content not fully inspected |

## 3. Community discovery leads — not direct page verification

A community announcement about MyTower additions reports:
- Milestone page for tier progression unlocks
- Fleet spawn/drop-rate tables
- Elite spawn/drop tables
- Lab Planner
- Range Visualizer
- Profile comparison
- Farm metrics: module shards/hour and reroll shards/hour
- Run sharing
- Per-level upgrade visualizations/graphs

Source: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new_features_and_changes_to_mytowerapp/

These are discovery leads only. They do not establish current route names, current availability, formulas, or complete data fields. Recheck the live MyTower app before relying on them.

## 4. Inventory gaps and next review targets

1. Obtain a complete route list from MyTower's own navigation or a public route manifest; sitemap.xml and robots.txt were not accessible through the current web reader.
2. Enumerate every Workshop upgrade family and every upgrade route.
3. Enumerate every Workshop Enhancement family and every enhancement route.
4. Enumerate every Lab and Mastery page, including all table columns and input defaults.
5. Enumerate all card detail pages and their Mastery tables; enumerate all UW and UW+ detail pages and cost tables.
6. Enumerate complete Data pages for enemies, fleets, battle conditions, milestones, unlocks, modules, bots, relics, Vault, and perks.
7. Inspect every Tools calculator and visualizer directly, recording inputs, outputs, formulas, rounding, and edge cases.
8. Enumerate all Path routes, including Bot, Module, Workshop, UW Plus, Spotlight Coverage, and the Stone EHP path.
9. Enumerate the Help article index beyond Ultimate Weapons.
10. Inspect Changelog, Privacy, and Terms directly.
11. Record whether each route is dynamic, account-gated, save-dependent, or query/tab-dependent.

## 5. Source and confidence rules

- **Direct page:** MyTower page content was visible in search-indexed page output.
- **Help mention:** A feature is named in MyTower Help, but its own page was not inspected.
- **Community lead:** A feature was reported in a community post; confirm on MyTower before treating it as current.
- **Route known, content unavailable:** The URL is known but the page did not expose readable content.
- **Not enumerated:** No complete route list was recovered; absence from this file does not mean the feature/page does not exist.

MyTower describes itself as fan-made and not affiliated with The Tower or Tech Tree Games. It requests attribution with a linkback when its data is reused: https://mytower.app/terms


## 6. Additional route and table coverage verified in the latest pass

The following routes have now been individually surfaced in MyTower's indexed page output and incorporated into the topic documents:

**Workshop upgrades**
- /workshop/upgrade/attack/Attack%20Speed
- /workshop/upgrade/attack/Critical%20Chance
- /workshop/upgrade/defense/Health
- /workshop/upgrade/defense/Health%20Regen
- /workshop/upgrade/defense/Defense%20Absolute
- /workshop/upgrade/utility/Recovery%20Amount
- /workshop/upgrade/utility/Max%20Recovery
- /workshop/upgrade/utility/Enemy%20Health%20Level%20Skip
- /workshop/upgrade/utility/Coins%20%2F%20Kill%20Bonus
- /workshop/upgrade/utility/Free%20Utility%20Upgrade

**Workshop Enhancements**
- /workshop/enhancement/defense/Health%20%2B
- /workshop/enhancement/utility/Coin%20Bonus%20%2B
- /workshop/enhancement/utility/Cash%20Bonus%20%2B
- /workshop/enhancement/utility/Free%20Upgrades%20%2B

**Tools**
- /tools/gem-calculator
- /tools/enemy-stats/advanced
- /tools/perk-monte-carlo

**Data**
- /data/elite-spawns
- /data/battle-conditions?tab=tournament-heat

These are verified examples, not proof that each route family is fully enumerated. The category pages for Data, Tools, and Paths returned no readable text in the browser inspection; sitemap.xml and robots.txt were not accessible through the current reader.


## 7. Path-family status clarification

The MyTower home page advertises ranked paths for Labs, Stones, Bots, Modules, and Workshop. Individual Lab Damage and Lab EHP pages have been directly inspected. UW Plus Path and Spotlight Coverage Path are named in the Ultimate Weapons Help article. Bot Paths and Module Paths appear as prior discovery leads.

| Path family | Evidence | Status |
|---|---|---|
| Lab Damage | Direct page | Inspected in depth |
| Lab EHP | Direct page | Inspected in depth |
| UW Plus | Help article mention | Route/configuration not directly inspected |
| Spotlight Coverage | Help article mention | Route/configuration not directly inspected |
| Bot | Home-page category and discovery lead | Individual route not confirmed |
| Module | Home-page category and discovery lead | Individual route not confirmed |
| Workshop | Home-page category | Individual route not confirmed |
| Other Stones | Home-page category | Individual route not enumerated |

The category landing page /paths did not expose readable lines, so the route inventory cannot be closed as exhaustive.
