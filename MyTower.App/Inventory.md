# MyTower.app — Page and Feature Inventory

**Inspection date:** 2026-12-05  
**Scope:** Publicly discoverable MyTower.app routes and features surfaced by MyTower navigation, indexed individual pages, Help content, and clearly marked community discovery.  
**Status:** MyTower-only lab discovery and partial extraction. The Lab EHP path exposes a first-party candidate inventory; individual lab routes and their complete rendered tables still require page-by-page inspection.

## 1. Top-level navigation

| Section | Purpose stated by MyTower | Route | Inspection |
|---|---|---|---|
| Home | Entry points; load save or enter build | / | Inspected |
| Data | Upgrade costs/graphs, unlocks, spawns, milestones, game data | /data | URL reachable; no readable page text |
| Tools | Calculators, planners, visualizers | /tools | URL reachable; no readable page text |
| Paths | Ranked paths for Labs, Stones, Bots, Modules, Workshop | /paths | URL reachable; no readable page text |
| Farm | Cross-run farming tracker | /farm | Inspected |
| Profile | Optional public build/profile | /me | Inspected |

## 2. Individual routes surfaced

### Data tables and reference pages

| Route | Function | Status |
|---|---|---|
| /data/elite-spawns | Single/double elite spawn thresholds, tier cell ranges | Indexed table inspected |
| /data/battle-conditions?tab=tournament-heat | Tournament Heat BC values | Indexed table inspected |

The indexed Data category landing page did not expose the complete list of data tables. MyTower Help and paths refer to enemy health, enemy stats, unlocks, milestones, and other tables, but their complete individual routes were not recovered. Direct attempts to open guessed /data/enemies, /data/fleets, and /data/milestones paths returned no readable page content; these guessed slugs are not confirmed routes.

### Workshop upgrades

| Route | Family | Status |
|---|---|---|
| /workshop/upgrade/attack/Attack%20Speed | Attack | Indexed table inspected |
| /workshop/upgrade/attack/Critical%20Chance | Attack | Indexed table inspected |
| /workshop/upgrade/defense/Health | Defense | Indexed table inspected; page cap 6,000 |
| /workshop/upgrade/defense/Health%20Regen | Defense | Indexed table inspected |
| /workshop/upgrade/defense/Defense%20Absolute | Defense | Indexed table inspected |
| /workshop/upgrade/defense/Land%20Mine%20Damage | Defense | Indexed route identified |
| /workshop/upgrade/utility/Recovery%20Amount | Utility | Indexed table inspected |
| /workshop/upgrade/utility/Max%20Recovery | Utility | Indexed table inspected |
| /workshop/upgrade/utility/Enemy%20Health%20Level%20Skip | Utility | Indexed table inspected |
| /workshop/upgrade/utility/Coins%20%2F%20Kill%20Bonus | Utility | Indexed table inspected |
| /workshop/upgrade/utility/Free%20Utility%20Upgrade | Utility | Indexed table inspected |
| /workshop/upgrade/utility/Cash%20%2F%20Wave | Utility | Indexed route identified |

### Workshop Enhancements

| Route | Family | Status |
|---|---|---|
| /workshop/enhancement/defense/Health%20%2B | Defense | Indexed table inspected |
| /workshop/enhancement/utility/Coin%20Bonus%20%2B | Utility | Indexed table inspected |
| /workshop/enhancement/utility/Cash%20Bonus%20%2B | Utility | Indexed table inspected |
| /workshop/enhancement/utility/Free%20Upgrades%20%2B | Utility | Indexed table inspected |
| /workshop/enhancement/utility/Enemy%20Level%20Skip%20%2B | Utility | Indexed table inspected |

### Labs and Masteries

| Route | Type | Status |
|---|---|---|
| /labs/Ban%20Perks | Lab | Indexed table inspected |
| /labs/Perk%20Option%20Quantity | Lab | Indexed table inspected |
| /labs/Auto%20Pick%20Perks | Lab | Indexed table inspected |
| /labs/Flame%20Bot%20-%20Burn%20Stack | Bot lab | Indexed table inspected |
| /labs/Thunder%20Bot%20-%20Linger%20Time | Bot lab | Indexed table inspected |
| /labs/Spotlight%20Coin%20Bonus | UW lab | Indexed table inspected |
| /labs/Energy%20Shield%20Extra%20Hit | Lab | Indexed table inspected |
| /labs/More%20Round%20Stats | Lab | Indexed table inspected |
| /labs/Berserker%20Mastery | Mastery | Indexed table inspected |
| /labs/Energy%20Net%20Mastery | Mastery | Indexed table inspected |
| /labs/Free%20Upgrades%20Mastery | Mastery | Indexed table inspected |
| /labs/Enemy%20Health%20Level%20Skip | Lab | Identified; partial initial inspection |
| /labs/Swamp%20Rend%20-%20Additional%20Enemies | Lab | Indexed route identified |
| /labs/Demon%20Mode%20Mastery | Mastery | Indexed table inspected |
| /labs/Range%20Mastery | Mastery | Indexed table inspected |

MyTower's first-party discovery inventory is documented in [LabIndex.md](LabIndex.md). It is a route candidate list, not a claim that every lab page has been directly inspected.

### Cards

| Route | Function | Status |
|---|---|---|
| /cards/critical-chance | Card rarity, stars, copies/gems, Mastery | Indexed page inspected |
| /cards/intro-sprint | Card effect, stars, copies/gems, Mastery | Indexed page inspected |
| /cards/berserker | Card effect, rarity, Mastery | Indexed page inspected |
| /cards/health-regen | Card effect, rarity, Mastery | Indexed page inspected |
| /cards/land-mine-stun | Card effect, rarity, Mastery | Indexed page inspected |
| /cards/wave-accelerator | Card effect, stars, copies/gems, Mastery | Indexed page inspected |

The card route family is confirmed, but these examples are not a complete card list.

### Ultimate Weapons

| Route | Function | Status |
|---|---|---|
| /uws/unlocks | Positional UW unlock stone costs | Indexed table inspected |
| /uws/Chrono%20Field | Duration, Slow %, Cooldown table | Indexed table inspected |
| /uws/Poison%20Swamp | Damage, Duration, Cooldown table | Indexed table inspected |
| /help/ultimate-weapons | Ultimate Weapon reference | 100 structured numeric field entries indexed in UltimateWeapons.md: 45 unlock/Plus price cells, 45 weapon-mechanics cells, and 10 global operational entries |

The nine-UW route family is established, but individual upgrade and Plus tables for all weapons have not been enumerated.

### Bots

| Route | Function | Status |
|---|---|---|
| /bots/Golden%20Bot | Standard/Plus upgrade table, medal costs, coverage | Indexed table inspected; Standard rows captured |
| /bots/Thunder%20Bot | Standard/Plus upgrade table, medal costs, coverage | Indexed table inspected; Standard rows captured |

Only these two Bot detail pages were directly surfaced in this pass. Other Bot pages and Plus tables remain open.

### Vault

| Route | Harmony category | Status |
|---|---|---|
| /vault/Life%20Saving%20Ordering | Cards | Indexed node inspected |
| /vault/Damage%20Cap%20Slider | Gameplay | Indexed node inspected |
| /vault/Workshop%20Orb%20Adjuster | Workshop | Indexed node inspected |
| /vault/Guardian%20Respec%20Discount | Guardian | Indexed node inspected |

Vault node pages expose level/key-cost tables, but the full node index and categories were not recovered.

### Tools and simulators

| Route/name | Function | Status |
|---|---|---|
| /tools/gem-calculator | Gem Rush duration/cost and Gold Box efficiency | Indexed page inspected |
| /tools/enemy-stats/advanced | Save autofill, Stats and Wave Thresholds, EHLS/EALS | Indexed page inspected |
| /tools/perk-monte-carlo | Monte Carlo perk selection | Indexed page inspected; input controls captured, result schema not readable |
| UW Timing / Sync Visualizer | Weapon cycles and synchronization | Named in Help; standalone route not established |
| Perma view | Perma uptime with Galaxy Compressor/MVN | Named in Help |
| MVN Cooldown view | Shared cooldown calculator | Named in Help |
| SM Damage Calculator | Smart Missile hit calculation | Named in Help |
| Coverage | Weapon field coverage | Named in Help |
| Golden Combo | Golden Tower Plus coin/cash lump | Named in Help |
| Range Visualizer | Shockwave, Black Hole, ILM, enemy movement | Community announcement; current route not verified |
| Lab Planner | Plan/chart labs | Community announcement; current route not verified |

### Paths

| Route/name | Function | Status |
|---|---|---|
| /paths/lab-damage | Ranked Lab Damage path | Indexed page inspected in depth |
| /paths/lab-ehp | Ranked Lab EHP path | Indexed page inspected |
| /paths/stone-ehp | Stone-lever EHP path | Indexed page inspected |
| /paths/ilm-plus | ILM+ burst/ROI path | Indexed page inspected |
| UW Plus Path | Order Plus upgrades | Named in Help; direct route not established |
| Spotlight Coverage Path | Orders Spotlight Angle/Quantity | Named in Help; direct route not established |
| Bot paths | Ranked Bot path family | Advertised on home; individual routes not enumerated |
| Module paths | Ranked Module path family | Advertised on home; individual routes not enumerated |
| Workshop paths | Ranked Workshop path family | Advertised on home; individual routes not enumerated |
| Other Stone paths | Ranked Stone path family | Advertised on home; individual routes not enumerated |

### Farm, Profile, and site information

| Route | Function | Status |
|---|---|---|
| /farm | Import save/manual Battle Report, cross-run tracking | Indexed page inspected |
| /me | Profile configuration entry | Indexed page inspected |
| /me/profile | Profile setup/configuration | Identified in prior page inspection |
| Profile comparison | Compare public profiles | Community announcement; interface/schema not inspected |
| Run sharing | Share a Farm run | Community announcement; route/schema not inspected |
| /about/info | Support, creator code, acknowledgements | Indexed page inspected |
| /help | Help landing/library | Landing index not readable; /help/ultimate-weapons directly inspected in depth |
| /changelog | Change history | Link on home; route content not accessible in this reader |
| /privacy | Privacy information | Link on home; route content not accessible in this reader |
| /terms | Terms and attribution | Link on home; route content not accessible in this reader |

## 3. Modules and Relics — evidence without full catalogues

Modules explicitly named in Help include Dimension Core, Tactical Barrage, Harmony Conductor, Om Chip, Galaxy Compressor, Multiverse Nexus, Space Displacer, and Magnetic Hook. The path/tools pages also read module substats and equipped-module state. See Modules.md.

Relic stat groupings visible in Lab Damage/Lab EHP include Tower Damage, Attack Speed, Critical Chance, Crit Factor, Super Crit Chance, Super Crit Mult, Ultimate Damage, Tower Health, and Defense %. UW Help describes Ultimate Damage relic multipliers. See Relics.md.

Neither the complete Module nor Relic catalogue was recovered.

## 4. Community discovery leads — not direct page verification

A community announcement reports:
- Milestone page for tier progression unlocks
- Fleet spawn/drop-rate tables
- Lab Planner
- Range Visualizer
- Profile comparison
- Farm metrics for module shards/hour and reroll shards/hour
- Run sharing
- Per-level upgrade graphs/visualizations

Source: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new_features_and_changes_to_mytowerapp/

These are discovery leads only; they do not establish current route names, current availability, formulas, or complete data fields.

## 5. Coverage gaps and closure criteria

The inventory is not exhaustive. To close it, the following work remains:

1. Recover the complete route list from MyTower navigation, a public route manifest, or direct in-app navigation. sitemap.xml and robots.txt were not accessible through the current reader.
2. Enumerate every Workshop upgrade and Enhancement route, then capture full level tables.
3. Use only MyTower's Lab EHP path inventory and direct MyTower lab routes to close page-by-page coverage.
4. Enumerate every Card, every UW and UW+ detail page, and every Bot page, including Standard/Plus tables.
5. Recover all Data tables: enemies, fleets, milestones, unlocks, Modules, Relics, Vault, Perks, and all BC tabs.
6. Inspect every Tool/Visualizer and record input/output behavior, formulas, rounding, assumptions, and edge cases.
7. Enumerate every path route, including Bot, Module, Workshop, UW Plus, Spotlight Coverage, and any other Stone path.
8. Complete Help coverage remains open: /help/ultimate-weapons has been inspected in depth; enumerate the landing-page article index and inspect each remaining article.
9. Inspect Changelog, Privacy, and Terms contents.
10. Test account-gated, save-dependent, query-dependent, and tab-dependent states.

## 6. Source confidence labels

- **Direct page:** MyTower page content was visible in indexed output.
- **Help mention:** Feature is named in MyTower Help; its standalone page was not inspected.
- **Community lead:** Feature was reported in a community post; verify on MyTower before treating as current.
- **Route known, content unavailable:** URL is known but the reader exposed no content.
- **Not enumerated:** No complete route list was recovered; absence here does not mean the feature does not exist.

MyTower states it is fan-made and not affiliated with The Tower or Tech Tree Games. It requests attribution with a linkback when its data is reused: https://mytower.app/terms

## 7. Help coverage update — 2026-12-05

The direct article https://mytower.app/help/ultimate-weapons has now been inspected in depth and cross-referenced into:
- Help.md — full mechanics, calculation order, damage interactions, timers, switching, perks, and Simulator workflow
- UltimateWeapons.md — link between table data and explanatory mechanics
- Tools.md — Simulator views, reproducible test workflow, and Help-named calculators
- Modules.md — UW-related module interactions
- Labs.md — UW lab effects named in Help
- Cards.md — card/Mastery interactions named in Help
- Data.md — enemy and Battle Condition exceptions named in Help

This does not close the entire Help section. The /help landing-page article index was not recovered, so other Help articles remain unenumerated and uninspected. The inventory status must not be read as a claim that all Help content is covered.

## 8. Supplemental Help recheck — Poison Swamp

On 2026-12-05, the indexed content for [Ultimate Weapons Help](https://mytower.app/help/ultimate-weapons) was rechecked. Additional Poison Swamp detail visible in the current indexed article was copied into existing domain files:
- Help.md — Swamp Stun, Swamp Rend, enemy-level ordering, Ray/Known bugs qualification, and Harmony Conductor interaction
- Labs.md — Swamp Rend lab names and stated enemy progression; Swamp Stun values and limits of extraction
- Modules.md — Harmony Conductor's poisoned-enemy miss interaction
- Data.md — affected enemy categories and the explicit Ray exception

The page index/search continues to surface the Ultimate Weapons article only. The /help landing page itself remains inaccessible to the current reader, and searches did not recover a complete article catalogue. Therefore this supplemental pass does not establish that other Help articles do not exist, and it does not close Help coverage. Standalone Swamp Rend/Swamp Stun lab pages, Harmony Conductor detail, and the separate Known bugs entry remain uninspected.

## 9. Additional direct page observations — 2026-12-05

A further indexed-page pass surfaced the following MyTower routes and interface details. These are direct page observations unless otherwise marked.

### Tools
- /tools/gem-calculator — duration fields, Gold Boxes, maxed-labs control, Reset/Refresh from save, gem cost, Gem Rush efficiency, cost multiplier, and raw pre-reduction cost. Indexed page inspected.
- /tools/enemy-stats/advanced?from=lab-ehp-path — save autofill, Reset to empty, Stats and Wave Thresholds views, EHLS/EALS wave thresholds, bulk adjustment and Fill controls. Indexed page inspected.
- /tools/perk-monte-carlo — Trials, Seed, Target wave, Intro Sprint end wave, Standard Perks Bonus, Auto Pick Ranking, Waves Required, Perk Option Quantity, an expandable 34-perk priority/bans/first-perk/graph-picks section, and Generate. Input controls captured; result schema and simulation internals not exposed.

### Farm
- /farm — cross-run macro tracker; import save or paste Battle Report manually; Tier/Type filtering, archived-run toggle, and pin-live-run action. Indexed page inspected.

### Paths
- /paths/lab-damage — further indexed output confirms a build snapshot with damage multipliers, counted perks, Workshop, Relics/Vault, Dissonance, lab-speed inputs, and Batch/Budget run controls.
- /paths/lab-ehp and /paths/stone-ehp — defensive summary and explicit locked/not-analyzed input states; both are labelled heuristic starting points, not advice.
- /paths/ilm-plus — burst scenario inputs and ROI-per-stone output; indexed example values are scenario-bound.

### Workshop
- /workshop/upgrade/utility/Max%20Recovery — per-level/cumulative Coin and Cash columns.
- /workshop/upgrade/utility/Recovery%20Amount — per-level/cumulative Coin and Cash columns.
- /workshop/upgrade/utility/Enemy%20Health%20Level%20Skip — page states levels above 6000 cannot be bought; Table/Graph and purchase-step controls visible.
- /workshop/upgrade/defense/Health — page also states levels above 6000 cannot be bought.
- /workshop/enhancement/utility/Free%20Upgrades%20%2B, /workshop/enhancement/utility/Cash%20Bonus%20%2B, /workshop/enhancement/utility/Coin%20Bonus%20%2B, and /workshop/enhancement/utility/Enemy%20Level%20Skip%20%2B — enhancement tables and graph controls; indexed rows inspected.
- /workshop/upgrade/utility/Coins%20%2F%20Kill%20Bonus — paired Coins/Cash table; selected rows inspected.

### Labs / Masteries
- /labs/Demon%20Mode%20Mastery — indexed 9-level Mastery page with values 2.00 through 6.00, plus level/value, Coin, time, and Gem columns.
- /labs/Range%20Mastery — indexed 9-level Mastery page with values 1.40 through 3.00 and the same broad cost/time/gem table structure.
- Both newly surfaced pages show the same default snapshot cost progression as the other sampled 9-level Mastery pages: 50.00q coins, 1 year 197 days 12 hours, and 53,110 gems to max. Treat this as a displayed input-dependent snapshot, not a universal Mastery formula.

### Bots
- /bots/Golden%20Bot — Standard/Plus selector and per-track Duration, Cooldown, Bonus, Range, medal costs, cumulative/remaining totals, and Estimated coverage. Standard sample rows captured; Plus values remain unextracted.
- /bots/Thunder%20Bot — Standard/Plus selector and per-track Duration, Cooldown, Linger, Range, medal costs, cumulative/remaining totals, and Estimated coverage. Standard sample rows captured; Plus values remain unextracted.

### Data
- /data/battle-conditions?tab=tournament-heat — indexed Tournament Heat table exposes Start and Heat 20–1,000 columns and condition rows for resistances, enemy speed/attack speed, More Enemies, Energy Shields Down, Death Defy Down, enemy Ultimates, and other condition-specific units. It is a tab-specific snapshot, not a complete Battle Conditions catalogue.
- /data/elite-spawns — Single/Double Spawn thresholds, T1–T24 cell ranges, and per-tier threshold-wave matrix; selected rows inspected.
- Guessed direct paths /data/enemies, /data/fleets, and /data/milestones could not be read by the current page reader. Their route names remain unconfirmed and no page contents are recorded.

### Coverage status
The new pages improve coverage but do not close the site inventory. The category landing pages still have not yielded a complete route manifest; many dynamically generated Workshop/Lab/Card/UW/Bot/Module/Data routes remain unenumerated. Interactive tabs, save-specific states, and complete tables require separate direct inspection.

Sources: direct MyTower page results linked in Tools.md, Farm.md, Paths.md, Workshop.md, Labs.md, and Bots.md.


## Expanded Data and Bot table recheck — 2026-12-05

### Direct Data pages

- **/data/elite-spawns** — the indexed page exposes separate Single Spawn and Double Spawn percentage columns, tier cell ranges T1–T24, and threshold waves for each tier. See Data.md for selected threshold rows and the interpretation limits.
- **/data/battle-conditions?tab=tournament-heat** — the indexed table exposes Start and Heat 20–1,000 columns and 17 condition rows, including resistances, enemy speed/attack speed, More Enemies, Energy Shields Down, Death Defy Down, Protector/Tank/Boss/Basic/Fast/Ranged Ultimates. See Data.md for condition units and source caveats.

The complete Data route list remains unavailable. Fleet drop-rate and milestone pages are still community-discovery leads, not directly inspected route pages.

### Bot table expansion

- **Golden Bot — Standard:** all four track maximums and the displayed combined 56,100-medal total are now recorded in Bots.md.
- **Thunder Bot — Standard:** all four track maximums and the displayed combined 30,600-medal total are now recorded in Bots.md.
- Both pages expose Standard/Plus selection. The current indexed captures returned Standard rows only; Plus values remain unextracted.
- Estimated coverage is a displayed derived column. Its algorithm is not exposed by the inspected page output.

The inventory file formatting was normalized in this pass; duplicated route rows and literal escaped line-break artifacts were cleaned up. This is a documentation cleanup, not a change to the MyTower source.
## 10. Attack/Defense and Bot cross-reference recheck — 2026-12-05

### Additional direct Workshop pages

The following individual pages were surfaced as readable indexed MyTower routes and added to Workshop.md:
- `/workshop/upgrade/attack/Critical%20Chance` — visible level/value/cost table; maximum level 79 in the captured state.
- `/workshop/upgrade/attack/Rend%20Armor%20Mult` — visible level/value/cost table; maximum level 299; early values are rounded in the page output.
- `/workshop/upgrade/defense/Defense%20Absolute` — visible table; maximum level 5,000 in the captured state.
- `/workshop/upgrade/defense/Lifesteal` — visible table; maximum level 80 in the captured state.
- `/workshop/upgrade/defense/Thorns` — visible table; maximum level 99 in the captured state.

Earlier direct routes also rechecked:
- `/workshop/upgrade/attack/Attack%20Speed`
- `/workshop/upgrade/defense/Health` — page explicitly states levels above 6,000 cannot be bought.

These are individual route observations, not an exhaustive Attack/Defense catalogue or full level extraction.

### Bot evidence surfaced through other MyTower pages

- Lab EHP lists Flame Bot, Thunder Bot, Golden Bot, Amplify Bot, and Bot Bot cooldown/duration research, plus Flame Bot Burn Stack and Thunder Bot Linger Time. The path marks these not ranked for its EHP objective; this is not a global value judgement.
- Lab Damage describes Amp Bot contribution in terms of uptime and field coverage, with additional value for overlap with Bot Bot; Amp Bot+ and Flame Bot+ use the same uptime/coverage approach.
- Ultimate Weapons Help says Amplify Bot Echoing Shot (Bot+) repeats Smart Missile and Inner Land Mine hits in its aura and can repeat Death Wave tags.

Sources:
- https://mytower.app/workshop/upgrade/attack/Critical%20Chance
- https://mytower.app/workshop/upgrade/attack/Rend%20Armor%20Mult
- https://mytower.app/workshop/upgrade/defense/Defense%20Absolute
- https://mytower.app/workshop/upgrade/defense/Lifesteal
- https://mytower.app/workshop/upgrade/defense/Thorns
- https://mytower.app/paths/lab-damage
- https://mytower.app/paths/lab-ehp
- https://mytower.app/help/ultimate-weapons

### Mastery recheck

- `/labs/Berserker%20Mastery` — direct 9-level table; values 60 through 300 in increments of 30; displayed default total 50.00q coins, 1 year 197 days 12 hours, and 53,110 gems.
- `/labs/Demon%20Mode%20Mastery` — direct 9-level table; values 2.00 through 6.00.
- `/labs/Range%20Mastery` — direct 9-level table; values 1.40 through 3.00.

The three pages' captured default cost progression should be treated as page snapshots, not as a universal Mastery cost rule.
## 11. Ultimate Weapons Help mechanics — additional extraction, 2026-12-05

The current Help article yielded more than 15 distinct mechanics details suitable for later comparison with GRE and TheTowerSDK. They are recorded in Help.md and cross-indexed in UltimateWeapons.md. Highlights include:
- Chain Lightning's projectile-hit trigger, initial-target exception, and Light Speed Shots frame grouping.
- Smart Missile search/homing, retargeting, cross-wave persistence, and 150-flight cap.
- Death Wave tag exclusions, shared wall damage pool, and overlapping-wall behavior.
- Chrono Field Range side effects and enemy-specific half-slow exceptions.
- Inner Land Mine armed-position persistence and wasted cooldown condition.
- Golden Tower kill eligibility and Golden Combo spawn-window eligibility.
- Poison Swamp poison lifetime after leaving the swamp.
- Black Hole capture exclusions and Protector exception.
- Spotlight beam rotation and Boss angular allowance.
- Multiverse Nexus shared cooldown offsets, UW switch behavior/limit, and perk-granted UW Plus exclusion.

Primary source: https://mytower.app/help/ultimate-weapons (indexed page rechecked 2026-12-05).

All are MyTower Help statements, not official-game verification. Keep the original exceptions and provenance when reconciling them against GRE or SDK source.


## Standard Bot progression recheck — 2026-12-05

The indexed Standard tables for Golden Bot and Thunder Bot were rechecked beyond the initial/max rows. Bots.md now records representative intermediate checkpoints for Duration, Cooldown, Bonus/Linger, Range, and Estimated coverage, plus the visible per-level medal cost sequence. The page shows track-specific caps: Golden Bot Duration/Bonus to level 30, Cooldown to 15, Range to 20; Thunder Bot Duration/Linger to 20, Cooldown/Range to 15. Coverage is not displayed beyond its last applicable row.

These are Standard-mode page values only. The selector exposes Plus, but no Plus numeric table was returned by the indexed source; Plus remains an explicit coverage gap. The Estimated coverage algorithm is also not exposed.

Sources:
- https://mytower.app/bots/Golden%20Bot
- https://mytower.app/bots/Thunder%20Bot


## Ultimate Weapon Help — unlock, stat-order, and cooldown rules — 2026-12-05

Help.md and UltimateWeapons.md now record the indexed Help article's nine-step UW and UW+ unlock-price sequences, the order for assembling upgraded stats (table value, labs, selected perk/Vault multipliers, Core substats, damage multipliers, flat perks, clamps), and the named clamps for Inner Land Mines cooldown, Chrono Field Slow %, and Chain Lightning Chance %.

The timer section now distinguishes in-game-time cooldown, overshoot carry, activation-start cadence, fresh-run readiness (including the page's since-29.1 exception), weapon-specific re-trigger behavior, Galaxy Compressor's Recovery Package reduction and Poison Swamp exclusion, tournament duration floors, and saved-run continuation. These remain MyTower Help claims; they are not independently verified game behavior.

Source: https://mytower.app/help/ultimate-weapons. The route is a third-party reference; keep version and exception details attached.

## Direct page recheck — Chrono Field and Berserker, 2026-12-05

- /uws/Chrono%20Field — ordinary upgrade table directly indexed for Duration (levels 0–35), Slow (0–11), and Cooldown (0–12). The three tracks have distinct caps and costs; Plus remains a separate tab and was not inferred from these rows.
- /cards/berserker — direct card page confirms Epic rarity, 750-stone Mastery cost, Berserker effect wording, Viking Funeral Mastery, and values 30–300 for Mastery levels 0–9.

Sources:
- https://mytower.app/uws/Chrono%20Field
- https://mytower.app/cards/berserker

All values are MyTower indexed snapshots. They are third-party references, not independent game verification.

## Direct page recheck — Poison Swamp, 2026-12-05

- /uws/Poison%20Swamp — ordinary Upgrades table directly indexed. Captured complete rows 0–5 across Damage, Duration, and Cooldown; captured Damage rows 17–35. The page displays caps Damage 35, Duration 14, Cooldown 15, and track totals 28,716 / 3,500 / 2,010 stones (34,226 combined).
- Levels 6–16 of Damage are not present in the indexed excerpt; Plus values are separate and were not inferred.

Source: https://mytower.app/uws/Poison%20Swamp

The indexed page is a third-party data snapshot. These rows are not independently verified game data.


### Additional lab route — Death Wave Cells Bonus

| Route | Type | Status |
|---|---|---|
| /labs/Death%20Wave%20Cells%20Bonus | Death Wave lab | Indexed 20-level table inspected; full level/value/coin/gem snapshot recorded in Labs.md |

Source: https://mytower.app/labs/Death%20Wave%20Cells%20Bonus. The captured table is an input-dependent MyTower snapshot; other Death Wave lab routes remain separate and are not inferred from this page.


### Additional lab route — Spotlight Coin Bonus

| Route | Type | Status |
|---|---|---|
| /labs/Spotlight%20Coin%20Bonus | Ultimate Weapon lab | Indexed 20-level table inspected; full level/value/coin/gem snapshot recorded in Labs.md |

Source: https://mytower.app/labs/Spotlight%20Coin%20Bonus. The displayed cost/time totals are input-dependent page snapshots; do not generalize them to other labs.


### Ultimate Weapon numeric reference — unlock and mechanics

| Route / source | Type | Status |
|---|---|---|
| /help/ultimate-weapons | Ultimate Weapon reference | 100 numeric datapoints indexed in UltimateWeapons.md: 45 unlock/Plus price fields, 45 weapon-mechanics endpoints, and 10 global operational values |

The price progression is slot-based (not weapon-specific). Weapon stat endpoints, lab limits, and operational values remain separately labelled; this appendix does not infer per-level upgrade costs.

Source: https://mytower.app/help/ultimate-weapons (MyTower third-party Help page, snapshot inspected 2026-12-05).


### Additional Mastery lab snapshots — three complete tables

| Route | Type | Status |
|---|---|---|
| /labs/Free%20Upgrades%20Mastery | Lab Mastery | Complete indexed 9-level snapshot (117 displayed fields) in Labs.md |
| /labs/Energy%20Net%20Mastery | Lab Mastery | Complete indexed 9-level snapshot (117 displayed fields) in Labs.md |
| /labs/Berserker%20Mastery | Lab Mastery | Complete indexed 9-level snapshot (117 displayed fields) in Labs.md |

Each table preserves the page's Value, coin costs/totals, coins-per-hour fields, time fields, and gem costs/totals. Time and throughput columns are tied to the captured default inputs (1× total speed, 1.000× Gold Box bonus); they are not universal rates.

Sources:
- https://mytower.app/labs/Free%20Upgrades%20Mastery
- https://mytower.app/labs/Energy%20Net%20Mastery
- https://mytower.app/labs/Berserker%20Mastery


### Further Mastery lab snapshots

| Route | Type | Status |
|---|---|---|
| /labs/Range%20Mastery | Lab Mastery | Complete indexed 9-level snapshot (117 displayed fields) in Labs.md |
| /labs/Demon%20Mode%20Mastery | Lab Mastery | Complete indexed 9-level snapshot (108 displayed fields) in Labs.md |

These tables preserve their own Value tracks and the visible cost/time/gem columns. Demon Mode's indexed excerpt has no next-level coins/hour column; it was not added or inferred.

Sources:
- https://mytower.app/labs/Range%20Mastery
- https://mytower.app/labs/Demon%20Mode%20Mastery


### Four complete lab snapshots — additional routes

| /labs/Ban%20Perks | Lab | Complete 8-level indexed snapshot (104 displayed fields) in Labs.md |
| /labs/Perk%20Option%20Quantity | Lab | Complete 2-level indexed snapshot (26 displayed fields) in Labs.md |
| /labs/Generator%20Effect%20Bans | Lab | Complete 3-level indexed snapshot (36 displayed fields) in Labs.md |
| /labs/More%20Round%20Stats | Lab | Complete 1-level indexed snapshot (13 displayed fields) in Labs.md |

These 14 rows preserve each page's actual visible columns. Generator Effect Bans has 12 fields per row; the other three tables have 13. All cost/time/gem data are page snapshots at total speed 1× and Gold Box bonus 1.000×, not invariant mechanics.

Sources:
- https://mytower.app/labs/Ban%20Perks
- https://mytower.app/labs/Perk%20Option%20Quantity
- https://mytower.app/labs/Generator%20Effect%20Bans
- https://mytower.app/labs/More%20Round%20Stats


### 25-lab milestone — additional complete routes

The current Labs.md milestone contains 25 distinct tables with all source-displayed levels transcribed. The 14 routes below were added in the latest two batches; their source classes remain distinct.

**MyTower indexed snapshots (7):**

| Route | Status |
|---|---|
| /labs/Auto%20Pick%20Perks | Complete 1-level table |
| /labs/Energy%20Shield%20Extra%20Hit | Complete 2-level table |
| /labs/Flame%20Bot%20-%20Burn%20Stack | Complete 5-level table |
| /labs/Light%20Speed%20Shots | Complete 1-level table |
| /labs/Swamp%20Stun | Complete 1-level table |
| /labs/Shatter%20Shards | Complete 5-level table |
| /labs/Thunder%20Bot%20-%20Linger%20Time | Complete 20-level table |

**MyTower-only coverage:** the direct tables above are the currently retained page snapshots. The first-party discovery list in [LabIndex.md](LabIndex.md) contains 230 unique names surfaced by MyTower's Lab EHP path; individual page tables beyond the retained snapshots remain to be opened and verified. The Enemy Health Level Skip page is currently only a partial 5/20-row extract.


## Help section — focused copy checkpoint — 2026-12-05

| Route | Content/coverage | Status |
|---|---|---|
| /help | Help landing page and article catalogue | Route identified; page body not readable through available public reader; catalogue not enumerated |
| /help/ultimate-weapons | Weapon mechanics, stat calculation order, cooldown/duration, sync, modules/perks, and Simulator guidance | Indexed article rechecked; detailed notes retained in Help.md; not official-game verification |

The landing-page gap must not be treated as evidence that no further Help articles exist. Do not invent article slugs. Continue by capturing the actual rendered /help link list, then inspect every linked article and record per-article status in Help.md. Preserve MyTower linkback attribution.

## User-supplied MyTower Help routes — 2026-12-05

The following exact route list was supplied for the Help-copy task. Status reflects direct inspection with the available public reader, not assumptions based on route existence.

| Route | URL | Coverage status |
|---|---|---|
| /help | https://mytower.app/help | Identified; direct reader inaccessible; landing-page contents and article catalogue not copied |
| /help/ultimate-weapons | https://mytower.app/help/ultimate-weapons | Indexed article text available; existing detailed notes in Help.md rechecked |
| /help/perks | https://mytower.app/help/perks | Live reader inaccessible; owner-provided article text supplied | Detailed structured summary is in Help.md; not a direct live-page capture |
| /help/enemies-and-waves | https://mytower.app/help/enemies-and-waves | Live reader inaccessible; owner-provided article text received 2026-12-08 | Detailed structured summary is in Help.md; not a direct live-page capture |
| /help/tower-stats | https://mytower.app/help/tower-stats | Live reader inaccessible; owner supplied full article text on 2026-12-08 | Detailed structured summary is in Help.md; not a direct live-page capture |
| /help/builds | https://mytower.app/help/builds | Identified; direct reader inaccessible; article content not copied |
| /help/glossary | https://mytower.app/help/glossary | Live reader inaccessible; owner-provided glossary text supplied | Structured glossary is in Help.md; not a direct live-page capture |

**Coverage result:** 1 child article has indexed text; 4 additional child articles (Perks, Enemies and Waves, Tower Stats, Glossary) have owner-provided text summarized in Help.md; Builds remains without supplied content; Help index identified but not copied. Do not mark this Help set complete. No missing content was inferred. See Help.md for the per-route audit trail and next action.


## Ultimate Weapons Help internal links — 2026-12-05

A link-label inventory was extracted from the full indexed text of https://mytower.app/help/ultimate-weapons. The indexed text does not expose anchor href attributes, so the exact href for most named links cannot yet be reconstructed. The current inventory is recorded in Help.md.

| Measurement | Result |
|---|---:|
| Link/reference labels identified (including in-page references) | 22 |
| Exact article anchor hrefs recovered | 0 |
| Related MyTower URLs independently surfaced and tested | 3 |
| Related URLs with indexed page content | 3 |
| Direct-reader failures/empty extraction among those 3 | 3 |
| Confirmed broken links | 0 |

Related URLs surfaced:
- https://mytower.app/data/battle-conditions?tab=tournament-heat — indexed Tournament Heat table; direct reader inaccessible.
- https://mytower.app/uws/Chrono%20Field — indexed Chrono Field input table; page shell opened with zero readable lines.
- https://mytower.app/uws/Poison%20Swamp — indexed Poison Swamp input table; direct reader inaccessible.

These results describe the available reader/search index, not authoritative HTTP status. Do not classify the links as broken. Exact href extraction remains blocked pending rendered DOM/anchor metadata.


## Builds Help — Cards anchor search recheck — 2026-12-05

| Target | Search/direct-open result | Coverage |
|---|---|---|
| https://mytower.app/help/builds#cards | Base route direct open inaccessible; exact URL/site searches returned no Builds article text attributable to the Cards section | NOT EXTRACTED |
| https://mytower.app/cards/critical-chance | Separate card detail page indexed | Existing Cards.md sample; not Builds Help evidence |
| https://mytower.app/cards/intro-sprint | Separate card detail page indexed | Existing Cards.md sample; not Builds Help evidence |
| https://mytower.app/cards/health-regen | Separate card detail page indexed | Existing Cards.md sample; not Builds Help evidence |
| https://mytower.app/cards/wave-accelerator | Separate card detail page indexed | Existing Cards.md sample; not Builds Help evidence |

The card-detail results are distinct routes and must not be substituted for the requested Help section. No new section text or anchor hrefs were recovered. The reader/search limitation does not establish that the Builds page is broken.


## Bot route recheck — 2026-12-05

| Candidate route | Direct-reader result | Coverage |
|---|---|---|
| /bots/Flame%20Bot | Access error | NOT EXTRACTED; do not infer route is broken |
| /bots/Amplify%20Bot | Access error | NOT EXTRACTED; do not infer route is broken |
| /bots/Bot%20Bot | Access error | NOT EXTRACTED; do not infer route is broken |

The SDK 0.14.1 bot catalog was independently inspected at its pinned commit and transcribed to Bots.md / TheTowerSDK.md. It fills the SDK-side stat/Bot+ reference gap but does not substitute for direct MyTower page inspection. Tower Hub's Thunder Bot linger lab claim (+13 s) and SDK's metadata (+20) remain distinct pending versioned in-game verification.


## Workshop route expansion — indexed page captures — 2026-12-05

| Route | Category | Maximum shown | Captured coverage |
|---|---|---:|---|
| /workshop/upgrade/attack/Multishot%20Chance | Attack upgrade | 99 | Indexed opening rows 0–11; partial |
| /workshop/upgrade/defense/Health%20Regen | Defense upgrade | 6,000 | Indexed opening rows 0–12; page says levels above 6,000 cannot be bought |
| /workshop/upgrade/defense/Land%20Mine%20Damage | Defense upgrade | 200 | Indexed opening rows 0–12; partial |
| /workshop/enhancement/defense/Health%20%2B | Defense Enhancement | 600 | Indexed rows 0–21; partial excerpt |

The four routes above were added to the existing Workshop reference file. The available page reader did not provide a usable interactive page body for these exact routes; the recorded values come from MyTower's indexed text captures. None is a complete level-table export. The captured coin/cash totals and discount states are page snapshots, not universal account data.

Sources:
- https://mytower.app/workshop/upgrade/attack/Multishot%20Chance
- https://mytower.app/workshop/upgrade/defense/Health%20Regen
- https://mytower.app/workshop/upgrade/defense/Land%20Mine%20Damage
- https://mytower.app/workshop/enhancement/defense/Health%20%2B


## Audit continuation checkpoint — Labs, Bots, Vault, Paths and Tools — 2026-12-06

The Workshop MyTower page-capture limitation no longer blocks work on other domains. This checkpoint records the latest source-separated status; it does not change the original route observations above.

| Domain | MyTower evidence | External reference cross-check | Remaining gap |
|---|---|---|---|
| Labs / Masteries | 18 complete page tables (134 rows) + Enemy Health Level Skip partial 5/20; 230 discovery names | SDK runtime catalog 234 records (230 literal + 4 Primary Module Bonus); Tower Hub Lab Calculator 217 | 211 routes lack direct MyTower page tables (Owner-closed; no further check required); cross-source identity reconciliation is complete |
| Bots | Golden and Thunder Standard complete; other 3 Standard pages inaccessible; Plus numeric tables 0/5 | Tower Hub and SDK five-Bot / Bot+ catalog cross-checked | Direct MyTower Standard/Plus detail tables remain incomplete |
| Vault | Four direct node examples | SDK generated v29.0.0 and Tower Hub v29.0.1 both: 3 trees / 116 nodes / 1,368 levels / 72,542 node Keys + 445 group Keys = 72,987; SDK legacy API tree remains a separate 2-tree model | Full MyTower node index absent; generated SDK reference remains VAULT_V29_VERIFIED=false |
| Paths | Lab Damage, Lab EHP, Stone EHP and ILM+ indexed page observations | SDK generic greedy planner and separate eDamage/eHP models inspected | MyTower internal formulas and all path families are not independently validated |
| Tools | Gem Calculator, Enemy Stats Advanced and Perk Monte Carlo input surfaces captured; UW tools Help-referenced | SDK calculator registry/runner architecture inspected | MyTower output schemas, formulas, RNG and edge-case behavior remain unverified |
| Workshop | Indexed partial captures and external catalogues retained | Tower Hub/SDK references already expanded | Direct MyTower numeric reconciliation remains incomplete; no longer blocks other domains |

### Current evidence policy

- A page listed as inaccessible remains **not extracted**, not "route broken".
- An SDK/Tower Hub catalogue may complete the reference side while MyTower direct-page capture remains partial.
- Name-count equality does not establish identical coverage; join by stable IDs/slugs or page evidence.
- Preserve source version, retrieval method, cost currency, input state and known conflicts.
- No missing MyTower value has been filled from an external reference.


## Cross-source audit checkpoint — 2026-12-07

This checkpoint records what is complete on the **reference side** versus what remains missing from direct MyTower page captures. It is not a claim that every MyTower route has been captured.

| MyTower.App file | SDK reference coverage | Tower Hub reference coverage | Remaining MyTower-side gap / disposition |
|---|---|---|---|
| README.md | Version/provenance links | Source index links | Navigation/status document; no numeric catalogue expected |
| Bots.md | Five-bot and Bot+ data inspected | Five bot pages and overview cross-checked | Direct detail pages remain incomplete; Bot Bot and Thunder source-version conflicts retained |
| Cards.md | 32 cards, level 1/7 values and mastery metadata | 32 cards, mastery costs and slot economics | Six MyTower detail samples only; full MyTower page catalogue absent |
| Data.md | Enemy data plus 30-key generated Battle Condition index and tournament heat formula cross-checked | Enemy Stats v29 calculator captured; separate from BC levels | Only Elite Spawns and Tournament Heat direct Data pages confirmed; 17 MyTower BC rows vs 30 SDK index keys; full MyTower heat-cell extraction incomplete |
| Farm.md | No directly matching SDK dataset | No directly matching Tower Hub table | Descriptive MyTower farm-tool notes; no external numeric table to import |
| Help.md | SDK code provides selected mechanics context | UW/card/module pages provide contextual comparisons | Help prose remains MyTower-sourced; not every statement has independent source corroboration |
| Inventory.md | Source/version counts tracked | Source/version counts tracked | Inventory/navigation artifact, not a game-stat table |
| LabBacklog-Crosswalk-2026-12-07.md | SDK lab names/cost tables crosswalked | Tower Hub wiki/calculator names crosswalked | 211 MyTower candidates still lack complete direct tables |
| LabIndex.md | 234 SDK runtime records indexed | 230 Wiki / 217 Calculator counts indexed | Discovery inventory is not proof of direct page capture |
| Labs.md | Full pinned SDK level catalogue linked and compared | Wiki aggregate and calculator reference compared | 18 complete direct tables + 1 partial; 211 candidate pages remain |
| Modules.md | 52 named modules and 73 substat definitions (72 chart-mirrored + 1 SDK data-only) | Four families and 73 substats | Nine named MyTower modules are Help/path references, not full detail-page captures; Critical Chance and other literal mismatches retained |
| Paths.md | Generic planner and formula source inspected | Supporting calculators referenced | Internal MyTower formulas and path-family coverage remain partial |
| Profile.md | No directly matching SDK dataset | No directly matching Tower Hub table | Account/profile display notes; no external numeric table to import |
| Relics.md | Full 305-template SDK catalogue transcribed | Tower Hub v29.2.1 rows 306–321 matched to 16 SDK templates; rows 322–332 are 11 named Tower Hub-only records | Full 305:332 one-to-one join still pending; MyTower individual relic pages absent |
| SDK-Lab-Catalog-0.14.1.md | Full SDK lab tables | Crosswalk to Tower Hub counts | SDK reference appendix complete for its pinned source, not a MyTower capture |
| TheTowerSDK.md | Pinned source index and code/data provenance | Links to Tower Hub comparisons | SDK source comments/version variants retained; not official game verification |
| Tools.md | Calculator registry and selected SDK implementations | Tool inventory and selected calculator outputs | MyTower formulas/output edge cases not fully validated |
| TowerHub.md | SDK comparisons and provenance notes | External source inventory refreshed | Tower Hub remains unofficial; per-page version dates must travel with copied data |
| UltimateWeapons.md | All nine ordinary UW ladders and nine UW+ ladders indexed from SDK | All nine individual UW pages linked and aggregate costs compared | Only Chrono Field and Poison Swamp have direct MyTower table captures; seven UWs and all Plus pages remain unextracted; ILM total differs by 10 stones |
| Vault.md | Generated v29.0.0 3-tree reference + legacy API tree separated | v29.0.1 3-tree summary | Four direct MyTower node examples only; full MyTower node catalogue absent |
| Workshop.md | Base and enhancement catalogues inspected | v29.0.5 full enhancement reference | Direct MyTower numeric tables remain unavailable/incomplete |

### Rules for the remaining fill work

1. Fill missing **reference-side** values only when the SDK or Tower Hub source exposes the complete table and the source/version can be named.
2. Keep external reference values in clearly labelled sections; never insert them into a MyTower-observed table as if they came from MyTower.
3. Where a full Tower Hub table is hidden behind a page control or only a partial indexed extract is available, record the count and exact visible rows; do not fabricate the unexposed rows.
4. Do not silently reconcile source conflicts: retain the source literals, their versions, and the affected fields.
5. Continue direct MyTower capture separately for the remaining Labs, UW, Modules, Relics, Vault, Bots, Cards and Data page gaps.

## Tower Hub follow-up reconciliation — 2026-12-07

A second Tower Hub index/relic check was added after the earlier cross-source checkpoint.

| Area | Newly observed Tower Hub scope | MyTower.App / SDK disposition |
|---|---|---|
| Wiki index | 234 reference pages: 10 UW, 48 Workshop, 21 Labs, 5 Bots, 35 Cards, 6 Modules, 14 Enemies, 11 Currencies, 32 Guides, 28 Patch Notes and 24 Game Systems | Directory-link counts only; do not treat them as game-item counts or table counts |
| Labs | Homepage shows 199 labs tracked; wiki directory has 21 linked category/pages; earlier wiki/calculator snapshots list 230 / 217 lab records | Three different scopes; preserve separately, do not normalize into one count |
| Cards | Cards directory has 35 linked pages including overview, slots, presets and mastery pages | Not 35 individual card items; existing card catalogue remains separately reconciled |
| Relics | v29.2.1 page states 332 relics; 16 rows (306–321) matched to SDK; 11 rows (322–332) captured as Tower Hub-only; visible aggregate totals cross-checked against SDK 0.14.1 | The earlier nominal 16-row residual is now identified as SDK-overlapping rows; exhaustive 305:332 join still pending |
| Relics historical snapshot | Opened HTML says 288 rows / last verified 2026-07-29; later index says 332 / last verified 2026-11-27 | Preserve as separate page revisions |

The 16 Tower Hub rows 306–321 are now explicitly matched to SDK templates; the 11 rows 322–332 are a separate Tower Hub-only reference addition. The full 305:332 identity join remains pending. Direct MyTower page-capture gaps remain open and no external values have been inserted into MyTower-observed tables.


## Tower Hub relic aggregate refresh — 2026-12-07

Relics.md now records the visible Tower Hub v29.2.1 aggregate totals alongside the pinned SDK 0.14.1 literal aggregate values. The page shows 79% Lab Speed, 12m Bot Range, 144% Damage, 52% Ultimate Damage, 20% Attack Speed, 18% Critical Chance, 120% Critical Factor, 98% Damage / Meter and 6% Super Critical Chance in the current indexed extract. The SDK literal aggregate table differs on several rows; these are preserved as source/version deltas, not MyTower observations or verified game totals. The complete Tower Hub aggregate table is not exposed in the current text extract. The identity-level relic join remains incomplete.


## Module sub-stat rules refresh — 2026-12-07

Modules.md now includes Tower Hub's 2026-10-28 sub-module effect rule snapshot: rarity ceiling tied to parent module rarity, assist substat bonuses do not break hard caps, and the stated caps for Defense (98%), Chrono Field speed reduction (90%), Wall rebuild (150s), Shockwave Frequency (7s), and Inner Land Mine cooldown (37s). The page's four family counts remain 17/17/13/26 (73 total); the current text capture still exposes only the first 10 rows in each family. These are Tower Hub statements, not MyTower direct observations.


## Bots mechanics formula and accessibility refresh — 2026-12-07

Bots.md and TheTowerSDK.md now include the pinned SDK's v29.0.0 mechanics fixtures and implementation cross-check: cooldown/duration/uptime formulas, Bot Bot amplification targets, separate Bot+ effect axes, the SDK range/roam model, and save-state distinctions between purchased and selected levels. These are SDK-side formula/reference claims; the SDK tests compare implementation against bundled fixtures and are not independent live-game verification. A fresh direct page-open retry for all five MyTower Bot routes returned access errors. Existing indexed MyTower Standard tables remain captured for Golden and Thunder only; Plus tables remain 0/5. Direct MyTower Bot detail audit remains partial.


## Cards reference refresh — 2026-12-07

Cards.md now includes the Cells card's full Cells+ mastery progression (level 0 1.05× through level 9 1.32×), 1,000-stone unlock cost, Tier 4 Wave 40 milestone and +2 to +14 flat Cells values. The pinned SDK 0.14.1 card template matches these values. Tower Hub's newer indexed result says 32 cards, while the opened HTML Cards page (last verified 2026-07-29) still reports 31 cards / 49,600 Gems and omits Cells; preserve both snapshots. The current indexed card result implies 32 × 1,600 = 51,200 Gems at 80 copies/card. Direct MyTower /cards, /cards/cells and /cards/critical-chance page opens returned access errors; MyTower full catalogue/mastery capture remains incomplete.


## Bot save-source correction — 2026-12-07

Reopened the raw attached save JSON after the earlier Bot audit. The prior statement that the Bot Bot cooldown-selected root field was absent is incorrect: the field is present. Bots.md now supersedes that absence claim. Its numeric value is intentionally not copied into the repository, following the Profile.md privacy boundary against adding personal account data to Samantha files.



## Ultimate Weapons ILM cost-snapshot correction — 2026-12-07

UltimateWeapons.md now preserves three separate Inner Land Mines ordinary-upgrade snapshots: Tower Hub opened HTML (2026-07-29) at 30 Damage levels / 13,522 total stones; Tower Hub indexed v29.0.5 (2026-11-01) at 35 levels / 23,032; and pinned SDK 0.14.1 at 35 levels / 23,042. The SDK vs Tower Hub 10-stone Damage-track difference remains unresolved because the current Tower Hub text extract exposes only 10 of 37 rows. This does not close the MyTower direct ILM table gap.


## Ultimate Weapons direct-route retry — 2026-12-07

Seven previously uncaptured individual UW routes were retried. Black Hole, Chain Lightning, Inner Land Mines, Smart Missiles, and Spotlight were not accessible to the current page reader; Death Wave and Golden Tower returned page shells with zero readable lines. No numeric table was extracted. These results describe retrieval access only and do not establish that the routes are missing. Current direct numeric table coverage in UltimateWeapons.md remains Chrono Field and Poison Swamp only; all UW+ per-level tables remain unextracted. The readable Help article supplies mechanics and unlock prose but not the missing per-level cost rows.


## Ultimate Weapons Plus and unlock-route retry — 2026-12-07

Direct retries of /uws/Chrono%20Field?tab=plus, /uws/Poison%20Swamp?tab=plus, and /uws/unlocks were inaccessible to the current reader. No new values were extracted. Earlier indexed ordinary-upgrade snapshots for Chrono Field and Poison Swamp remain recorded; their Plus tables are still unextracted. The Help article's positional Plus-unlock prices remain Help-sourced and must not be treated as a fresh capture of the dedicated unlock page.


## Ultimate Weapons reference fallback populated — 2026-12-07

The MyTower direct-page access gap was supplemented rather than left empty. UltimateWeapons.md now includes all 27 ordinary upgrade tracks and all 9 UW+ tracks, with per-level values and stone costs transcribed from TheTowerSDK 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, source `src/data/ultimate-weapons/stones.data.ts`. Tower Hub indexed snapshots dated 2026-11-01 were cross-checked (v29.0.5 retained only where explicitly stated): ordinary aggregates agree for eight weapons; UW+ aggregates agree for all nine; ILM ordinary aggregate differs by 10 stones (SDK 23,042; Tower Hub 23,032). Earlier July 2026 Tower Hub HTML snapshots remain separately preserved. These are supporting reference tables, not MyTower captures or official game verification.


## Farm Tracker and Tools cross-source pass — 2026-12-07

Two app-facing files received a source comparison against the pinned SDK and the current Tower Hub tools directory:

| File | New comparison added | Result / remaining gap |
|---|---|---|
| [Farm.md](Farm.md) | SDK BattleHistory reader, battle-report field mapping, derived per-hour metrics and run-history demo; Tower Hub Run Tracker workflow and privacy description | SDK fills the reference-side save-history schema. MyTower's complete metric schema, aggregation, tags, archive/share behavior and storage remain unknown. |
| [Tools.md](Tools.md) | Tower Hub tool directory mapped to MyTower tools; SDK calculator registry scope clarified | Tool/function overlap identified, but no calculator implementation is assumed equivalent. MyTower formula/output gaps remain open. |

The SDK's RunTrackerDemo contains illustrative sample rows, not actual game run data. The SDK's separate game-stat coins/hour helper averages the three best eligible runs; this is not the same as the demo's aggregate coins divided by aggregate duration. Tower Hub explicitly separates Farming, Tournament and Dissonant runs. These differences are recorded rather than normalized into a single shared model.

Sources and pinned commit details are recorded in the two domain files. No player-specific run data were copied into the repository.


## Folder-wide source comparison register — first pass, 2026-12-07

Scope: all 21 files listed in `MyTower.App/` on `TestAccount`. This is a file-level coverage register based on the current documents and their explicit audit notes; it is **not yet a claim that every row in every source table has been independently rechecked**. `Profile.md` is excluded from content inspection to avoid processing personal account information; its privacy boundary remains in force.

| File | MyTower-side coverage recorded | TheTowerSDK comparison | Tower Hub comparison | Open work / disposition |
|---|---|---|---|---|
| `Bots.md` | Golden + Thunder Standard tables; no Plus numeric tables | Five-Bot base/Bot+ catalog and mechanics fixtures inspected | Five-Bot references; Bot Bot source conflict preserved | MyTower Standard 2/5; Plus 0/5; Tower Hub page revisions/conflict need careful version matching |
| `Cards.md` | Six sample pages; full MyTower index/mastery capture missing | 32 card templates and mastery values compared | Newer 32-card index vs older 31-card HTML retained | MyTower catalogue/mastery pages still missing; Intro Sprint copy discrepancy open |
| `Data.md` | Selected Elite Spawns and 17 Tournament Heat condition rows | 30 heat-condition keys, aliases and heat model inspected | Enemy Stats calculator is related but not a substitute for MyTower heat tables | Complete MyTower heat matrix and Data route inventory remain incomplete |
| `Farm.md` | Tracker controls and empty-state sample; schema incomplete | BattleHistory reader, report-field mapping and derived rates now compared | Run Tracker ingestion and run-type separation now compared | MyTower full schema, aggregation, archive/tag/share and persistence details remain unknown |
| `Help.md` | Ultimate Weapons article deeply captured; other Help articles not copied | One related SDK formula/source reference; not a substitute for article text | No Help article-equivalent source captured | Enumerate and inspect every accessible Help article; keep inaccessible article content unknown |
| `Inventory.md` | Route and feature inventory | Cross-source catalogues linked | Cross-source catalogues linked | Keep updating from each completed file batch; do not treat route leads as inspected pages |
| `LabBacklog-Crosswalk-2026-12-07.md` | 18 complete + 1 partial; 211 detail candidates | 234 runtime records and SDK exceptions crosswalked | 230-lab wiki / 217-lab calculator scopes recorded | 211 candidate detail pages still not captured; identity aliases require review |
| `Priority-Roadmap.md` | P1–P3 priority definitions and completed 211-candidate cross-source reconciliation | P0 and P4–P9 intentionally undefined; MyTower direct-page capture remains separate |
| `LabIndex.md` | 230 MyTower discovery names | SDK name/category mapping | Tower Hub category references | 10 MyTower-only and 14 SDK-only normalized names remain to identity-resolve; no candidate auto-promoted to a captured table |
| `Labs.md` | 18 complete tables + 1 partial | 234 runtime records; pinned catalogue and timing conflicts reviewed | 230 wiki labs / 217 calculator labs; timing cross-check | 211 detail candidates remain; two time discrepancies preserved, not resolved |
| `Modules.md` | Standalone MyTower module detail pages not captured | 52 named records; 72 chart entries + 1 Core data-only exception | Four families total 73; text capture exposes only first 10 rows per family | Remaining Tower Hub row values and full MyTower module pages need capture; Critical Chance rarity mismatch remains |
| `Paths.md` | Four individual paths identified; broader route list incomplete | Related Effective Paths planner/model inspected | No one-to-one Tower Hub path equivalent established | Bot Paths / Module Paths and complete route inventory remain unknown; do not equate SDK planner with MyTower |
| `README.md` | Folder-level status and links | Pinned SDK provenance | Tower Hub provenance | Update only after domain batches and verify all linked counts |
| `Relics.md` | No full MyTower relic catalogue/detail tables | 305 templates and literal aggregate arrays | 332 v29.2.1 headline; 16 Tower Hub rows matched to SDK; 11 Tower Hub-only rows; aggregates partial | Full 305:332 identity join and aggregate table remain incomplete; MyTower catalogue gap remains |
| `SDK-Lab-Catalog-0.14.1.md` | Not a MyTower observation file | 234 runtime records and level rows documented | Tower Hub lab counts compared in Labs files | Keep as pinned SDK appendix; no mixing with later SDK wiki/version rows |
| `TheTowerSDK.md` | Source/provenance guide for MyTower comparisons | Package 0.14.1, commit pinned; data/mechanics/source layers sampled across domains | Cross-reference pointers | Continue auditing any SDK family not yet represented in its domain file; retain SDK's own warnings and tests' fixture provenance |
| `Tools.md` | Four principal MyTower tools and Help-linked utilities | Selective calculator registry/runner compared | Current tools directory mapped to closest MyTower tools | MyTower formula/result contracts remain incomplete for Gem Calculator, Enemy Stats, Perk Monte Carlo and UW Simulator |
| `TowerHub.md` | External source register only | SDK version/source pointers | Wiki index and page snapshots; 239 current indexed pages vs earlier 234 HTML snapshot | Keep every retrieval date and page verification date separate; no index page count used as game-item count |
| `UltimateWeapons.md` | Two partial MyTower ordinary tables; Plus tabs not captured | All 27 ordinary tracks + 9 UW+ tracks populated from pinned SDK | Aggregate cross-check for nine weapons | MyTower direct 2/9 partial, Plus 0/9; ILM ordinary 10-stone conflict remains |
| `Vault.md` | Four direct node examples | Generated v29.0.0 reference: 116 nodes / 72,987 total Keys incl. groups; separately marked unverified | v29.0.1 counts/aggregates match SDK | MyTower full node pages remain incomplete; do not confuse SDK legacy API tree with generated v29 tree |
| `Workshop.md` | 15/48 historical indexed base-upgrade captures; 5 earlier enhancement captures; fresh direct pass returned no readable tables | 48 raw base table names (47 public mapped definitions + raw-only Death Defy); all 18 enhancement price arrays; SDK cap-layer conflict retained | Base catalogue and v29.0.5 enhancement summary/caps | Reference catalogue is filled, but MyTower per-level reconciliation remains incomplete; raw-only Death Defy and SDK enhancement cap-layer mismatch remain explicit |
| `Profile.md` | Not inspected in this pass | Not compared | Not compared | Privacy-protected; do not copy personal account data into repository reference files |

### Working rule for completing the folder

- A file is **reference-complete** only when its relevant SDK and Tower Hub records have been enumerated, compared by identity/level/unit/version, and discrepancies are logged.
- A file is **MyTower-complete** only when the corresponding MyTower page/table or an explicit MyTower source export has been captured at the required granularity. External references do not satisfy this condition.
- A missing Tower Hub row is not silently filled from SDK and vice versa. If one source does not expose the full table, record the exact exposed range and leave the remainder pending.
- Continue file-by-file, preserving earlier snapshots. Update this register after each batch; do not mark the whole folder complete while any row-level or source-identity gap remains.


## Enemy / tier cross-source refresh — 2026-12-07

[Data.md](Data.md) and [TowerHub.md](TowerHub.md) now include the current Tower Hub indexed Enemies and Tiers references alongside the pinned SDK 0.14.1 enemy/tier source review. The current Tower Hub Enemies page is last verified 2026-11-01 and states Tier 16–24 wave tables are v29.1.2 defaults, server-overridable, with only Tier 18 checked against real runs. Its Tiers page states 24 tiers and static farming Battle Conditions from Tier 14; only part of its tables were exposed in the current text extract. The SDK declares Tier 1–24 data and separate enemy spawn/stat mechanics. MyTower's 17 directly indexed Tournament Heat condition rows and incomplete Data route/table captures remain unchanged; no missing MyTower values were inferred.


## UW Help mechanics cross-source pass — 2026-12-07

[Help.md](Help.md) now compares MyTower's UW timer and damage-model wording with Tower Hub's current UW overview and SDK 0.14.1's Effective Paths critical multiplier implementation. Tower Hub and SDK explicitly include Critical Chance in the super-critical factor; MyTower Help's phrase “same form applies to super crits” does not specify whether that conditional factor is implicit. It is recorded as AMBIGUOUS / POTENTIAL_CONFLICT, not resolved. SDK tests validate against Effective Paths sheet fixtures, not independent game captures.


## Path planner cross-source pass — 2026-12-07

[Paths.md](Paths.md) now distinguishes MyTower's documented one-step greedy Lab Damage Path, the pinned SDK Effective Paths formula/planner layer, Tower Hub's own Tower Advisor (personalized ROI-ranked UW/lab advice), and the separate community Effective Paths link in Tower Hub's directory. The public Tower Hub summary does not expose its full inputs, formulas or result schema. Bot Paths and Module Paths remain unverified MyTower route leads.


## Modules Core damage-substat formula check — 2026-12-07

[Modules.md](Modules.md) now records Tower Hub's explicit rule that Core UW Damage [x] substats are added to the weapon's own damage multiplier, not multiplied by it. SDK 0.14.1 Effective Paths functions for Chain Lightning, Death Wave, Smart Missiles and Inner Land Mines implement `(base + substat)` before subsequent modifiers. This is distinct from the Core module main-effect multiplier. Tower Hub's Core table still exposes only 10/26 rows in the current text capture, and MyTower standalone module pages remain incomplete.


## Vault aggregate source conflict — 2026-12-07

[Vault.md](Vault.md) and [TowerHub.md](TowerHub.md) now preserve a newly found Tower Hub internal discrepancy: the dedicated Vault wiki / Vault Planner state 72,987 Keys and 65 Harmony levels, while the current Glossary extract states 73,022 Keys and 67 Harmony levels. The SDK generated v29 tree agrees with 72,987 / 65 but is explicitly marked unverified in-game. The 35-Key / two-level difference remains unresolved; it is not filled by arithmetic inference. MyTower direct node coverage remains four examples.


## Vault reference table completion — SDK v29.0.0 — 2026-12-07

[Vault.md](Vault.md) now includes all **116 SDK generated v29.0.0 nodes** and all **1,368 per-level Key-cost rows**, parsed directly from the pinned SDK literal arrays: 47 Power, 33 Harmony and 36 Enemy nodes. Each row records category, node/enemy stat, Vault ID, dependency where supplied, level count, exact Keys-per-level sequence and node total; group unlock costs are tabulated separately. This completes the SDK-side cost table, not MyTower direct page coverage or all effect magnitudes. The SDK source explicitly remains `VAULT_V29_VERIFIED = false`; the Tower Hub Glossary's 73,022 / 67-Harmony discrepancy remains separate and unresolved.


## Vault source revision audit — 2026-12-07

The Vault comparison now records that the current Tower Hub indexed page (v29.0.1, last verified 2026-10-28) describes 116 nodes across three trees, while the opened HTML capture for the same URL is an older 2026-07-29 two-tree page with one visible Harmony table. The older HTML is preserved as historical pre-rework evidence, not merged into the current v29 reference. Vault.md also now contains all 116 SDK-generated v29.0.0 node-cost rows (1,368 level costs) and separately preserves the Tower Hub Glossary 73,022-Key / 67-Harmony conflict.


## Labs Tower Hub detail fallback — selected backlog — 2026-12-07

[Labs.md](Labs.md) now includes Tower Hub first-10-level fallback tables for 10 multi-level P1 candidates (Health, Wall Health, Wall Fortification, Protector Health, Protector Damage Reduction, Chain Thunder, Chrono Field Reduction %, Chrono Field Range, Death Wave Health and Death Wave Coin Bonus) and the complete one-level Chrono Field Damage Reduction table. First-10 coin costs and effect values align with pinned SDK 0.14.1 at displayed precision; minute-rounded Tower Hub times remain lower precision than SDK seconds. This is external reference enrichment only: MyTower direct coverage remains 18 complete + 1 partial, and 211 candidates still lack complete MyTower detail tables.


## Labs P1 fallback expansion — second pass — 2026-12-07

The Tower Hub external fallback set in [Labs.md](Labs.md) now covers **15 MyTower backlog candidates**: 14 multi-level tables with the first 10 rows retained, plus the complete one-level Chrono Field Damage Reduction table. The second pass adds Defense Absolute, Defense %, Dissonant Echo - Defense and Recovery Package Max; the latter is based on search-index text because its page body could not be reopened. These are external references, not MyTower page captures. Direct MyTower coverage remains 18 complete + 1 partial and 211 candidates remain without complete MyTower detail tables.


## Labs MyTower route-search retry — 2026-12-07

A fresh site-restricted search for 10 P1 lab names returned the Lab EHP discovery page but no individual numeric lab-detail tables. The search result contained save-derived personal states and was not copied. No new MyTower rows were captured; the direct count remains 18 complete + 1 partial and 211 candidates without complete detail tables.


## Labs SDK identity-only gap clarification — 2026-12-07

The four candidates without SDK `LAB_CATALOG` per-level cost/time arrays are Overcharge Exponent Reducer, Commander Radius, Saboteur Attack Speed and Global Presets. The generated research index provides identity/cap only. Two additional candidates require separate review: Presets vs Card Presets (identity) and Overcharge Enemy Attack vs Overcharge Enemy Damage (subject). No values are inferred; the 205-array / 4-identity-only / 2-review partition is now explicit in Labs.md and the crosswalk.


## Complete Workshop SDK arrays persisted — 2026-12-07

Two exact source copies now supplement the incomplete MyTower direct numeric tables:
- [SDK-Workshop-Catalog-0.14.1.json](SDK-Workshop-Catalog-0.14.1.json): 48 raw tables / 31,155 indexed rows (47 runtime-mapped keys plus raw-only Death Defy); each row preserves value, cash and coin fields.
- [SDK-Workshop-Enhancement-Costs-0.14.1.json](SDK-Workshop-Enhancement-Costs-0.14.1.json): all 18 Enhancement price arrays / 8,360 level costs. Array index 0 is the price to reach level 1.

Both are pinned to SDK 0.14.1 commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. They fill the SDK reference-data gap only; they do not alter the MyTower direct capture counts or convert SDK values into MyTower observations.


## Cards reference ladders completed — 2026-12-07

[Cards.md](Cards.md) now includes all seven SDK card levels and all ten mastery effect levels (M0–M9) for 32 cards, plus the shared nine-level Mastery Lab time/coin schedule from the Tower Hub opened HTML snapshot. The full card/mastery ladders are SDK-derived from `src/data/cards/data.ts`; M0 is granted at mastery unlock, while M1–M9 are the nine lab levels. Tower Hub's opened HTML page remains a 31-card historical snapshot; its newer indexed result and the SDK include Cells as card 32. The complete mastery table is not independently visible in the older Tower Hub HTML capture, so provenance remains separated.


## Tower Hub index-count revalidation — 2026-12-07

[TowerHub.md](TowerHub.md) now separates the current 239-page wiki index from item-set counts in Tier List Maker (32 cards, 9 UWs, 24 modules, 34 perks, 201 labs, 332 relics, 12 enemies), the 230-lab / 6,037-level research catalogue, and other domain totals. The wiki category's "Cards 37" is a page/navigation count, not 37 in-game cards. Current versioned anchors include Relics v29.2.1 (332, last verified 2026-11-27), Tiers v29.1.2 (24, last verified 2026-11-19), and Vault 116 nodes / 72,987 Keys (last verified 2026-10-28; glossary conflict retained). These are Tower Hub reference snapshots, not MyTower observations.


## Modules unique-effect value matrix — 2026-12-07

[Modules.md](Modules.md) now includes the full pinned SDK rarity-value ladder for all 28 unique module templates (Epic / Legendary / Mythic / Ancestral), with the SDK effect descriptions and a warning that raw units vary by module. This fills a missing SDK reference matrix; it does not imply direct MyTower detail-page capture or resolve the separately documented Tower Hub vs SDK substat mismatch.


## Modules unique-effect table QA correction — 2026-12-07

The 28-row SDK unique-module matrix is now present in [Modules.md](Modules.md). The Multiverse Nexus description explicitly lists its rarity offsets (+20s / +10s / +1s / -10s), and Gilded Sniper's raw 0.1/0.2/0.3/0.4 values are rendered as 10%/20%/30%/40% in the effect description. Raw source values remain preserved in their separate numeric column.


## Modules Tower Hub visible-row transcription — 2026-12-07

[Modules.md](Modules.md) now transcribes the first 10 Tower Hub substat rows in each of four families (40 rows total). The exact remaining page-body visibility gap is 33 rows: Cannon 7, Armor 7, Generator 3 and Core 16. These are not filled from SDK values; the full SDK tables remain separately available. The Critical Chance rarity discrepancy and unit-representation differences are retained.


## Folder-wide comparison ledger — current pass — 2026-12-07

Scope rechecked: all 23 files in `MyTower.App`: 21 Markdown files and two SDK Workshop JSON reference artifacts. The 22 non-Profile files (20 Markdown/reference files plus two JSON artifacts) are in scope; `Profile.md` remains intentionally excluded because it may contain private save/account information.

| File | What is now available in the folder | Remaining MyTower/source gap |
|---|---|---|
| `Bots.md` | Five base Bot tracks, five Bot+ tracks and SDK research/formula references; MyTower Golden/Thunder Standard tables captured | Other direct Bot pages and all direct Plus tables remain incomplete; Bot Bot source conflict retained |
| `Cards.md` | 32-card SDK L1–L7 and mastery M0–M9 ladders; shared Tower Hub Mastery Lab cost/time table; 6 MyTower samples | Full MyTower card catalogue/mastery route capture not recovered; old Tower Hub 31-card HTML vs newer 32-card index preserved |
| `Data.md` | 30 SDK condition keys, SDK Tournament Heat model, Tower Hub enemy/tier references | MyTower Tournament Heat still only 17 directly indexed condition rows; full table not captured |
| `Farm.md` | MyTower tracker concepts; SDK BattleHistory schema/rates; Tower Hub Run Tracker ingestion/type separation; separate Tower Hub privacy upload-field disclosure | Exact MyTower live record schema, aggregation, tags, archive/share behavior and persistence remain unknown; Tower Hub privacy payload is not the Run Tracker row schema |
| `Help.md` | Deep extraction of Ultimate Weapons Help and SDK/Tower Hub cross-checks | Other Help articles remain inventoried but not all fully extracted |
| `Labs.md` | MyTower 18 complete + 1 partial tables; SDK level catalog; 15 Tower Hub candidate fallback tables | 211 routes have no direct MyTower table capture (Owner-closed; 0 active checks); four SDK identity-only and two name/subject review cases retained |
| `LabIndex.md` | MyTower discovery index and candidate checklist | 211 individual detail tables still open |
| `LabBacklog-Crosswalk-2026-12-07.md` | 211 candidates classified against SDK and Tower Hub | Individual MyTower capture and two semantic/name reviews remain |
| `Modules.md` | 52 SDK module identities, all 28 unique-effect rarity ladders, 73 SDK substats, 40 visible Tower Hub rows, raw-literal discrepancy QA | 33 Tower Hub rows not exposed (7 Cannon, 7 Armor, 3 Generator, 16 Core); standalone MyTower module pages incomplete; Critical Chance, Critical Factor, Multishot Chance, Golden Tower Cooldown and Chrono Field Duration source differences retained; Damage / Meter units unresolved |
| `Paths.md` | MyTower Lab Damage/EHP/Stone EHP/ILM+ path notes and SDK/Tower Hub planner comparison | Bot Paths and Module Paths remain unverified |
| `Relics.md` | 305 SDK templates; 16 Tower Hub orders 306–321 matched to SDK; 11 Tower Hub-only rows 322–332; aggregate comparisons | Full 305:332 one-to-one join and full Tower Hub aggregate table remain incomplete; MyTower detail pages absent |
| `Tools.md` | MyTower calculator observations, SDK calculator registry and Tower Hub tools directory | Some individual calculator formulas/input/output contracts remain incomplete |
| `TowerHub.md` | Current 239-page index, separate Tier List Maker counts, dated version snapshots and conflicts | Tower Hub page-level tables are still only transcribed where readable; no source values are inferred for hidden rows |
| `UltimateWeapons.md` | All 9 SDK ordinary tracks and 9 UW+ tracks; Tower Hub aggregate cross-check | MyTower ordinary tables remain 2/9 partial; Plus tables 0/9; ILM 10-stone source conflict retained |
| `Vault.md` | SDK cost reference for all 116 nodes / 1,368 levels; Tower Hub key totals and conflict | MyTower direct capture remains 4 node examples; effects not exposed by sources remain missing |
| `Workshop.md` | 48 SDK base tables / 31,155 indexed rows; 18 Enhancement cost arrays / 8,360 prices; Tower Hub cap/price summaries | Current MyTower direct numeric recheck remains 0/48 base and 0/18 Enhancement; historical partial captures retained |
| `TheTowerSDK.md` | SDK 0.14.1 source identity, exports, catalogues and mechanics audit | SDK remains supporting evidence, not independent proof of current game behavior |
| `SDK-Lab-Catalog-0.14.1.md` | Full pinned SDK lab-level reference appendix | SDK rows do not substitute for missing MyTower captures or current Tower Hub versions |
| `SDK-Workshop-Catalog-0.14.1.json` | Exact SDK base Workshop JSON: 48 tables / 31,155 rows | External SDK data only |
| `SDK-Workshop-Enhancement-Costs-0.14.1.json` | Exact SDK Enhancement cost JSON: 18 arrays / 8,360 prices | External SDK costs only; not effect-value or MyTower tables |
| `README.md` and `Inventory.md` | Source identity, audit history, file coverage and remaining gaps | Must continue to be updated as individual gaps are closed |

**Completion rule:** a complete SDK or Tower Hub reference table closes only that source's reference-data gap. It does not close a MyTower observation gap. Every remaining unavailable row stays explicitly unavailable; no source's value is silently copied into another source's column.


## Folder-wide audit continuation — Farm and Modules — 2026-12-07

- `Farm.md`: added Tower Hub's disclosed account-upload field inventory from its Privacy page, explicitly separated from the Run Tracker's internal row schema and from MyTower's unknown schema.
- `Modules.md`: rechecked the 40 Tower Hub-visible substat rows against the pinned SDK 0.14.1 raw source. Additional mismatches are recorded for Cannon Critical Factor (Epic), Common Multishot Chance availability/value and Golden Tower Cooldown (Legendary); the SDK Chrono Field Duration literal `43s` remains preserved against Tower Hub `+4s`. Damage / Meter remains a unit/scale question. The 33 Tower Hub rows not exposed by the current page capture remain unobserved.
- No external value has been substituted into a MyTower column, and no unresolved source conflict has been silently resolved.


## Labs P1 mastery-effect reference — Health Mastery — 2026-12-07

[Labs.md](Labs.md) now records Tower Hub's complete Health Mastery effect progression (levels 0–9) and its activation condition. The pinned SDK 0.14.1 independently identifies the 9-level `health_mastery` record. The shared Mastery Lab coin/time schedule remains in [Cards.md](Cards.md); no duplicated cost schedule or MyTower route capture is claimed. MyTower direct-table coverage remains 18 complete + one partial; the 211 routes without direct capture were subsequently closed by Owner disposition (0 active checks).


## P1–P3 priority processing — 2026-12-07

- Added [Priority-Roadmap.md](Priority-Roadmap.md) as the central status and priority ledger for P1 (34), P2 (52) and P3 (125).
- Completed cross-source identity reconciliation for all 211 candidates against the pinned TheTowerSDK 0.14.1 catalogue and Tower Hub's separate 230-lab wiki / 217-lab v29 calculator inventories.
- Disposition: 205 candidates have SDK per-level arrays; four remain SDK identity-only; two remain explicit subject/name review cases. All six exceptions remain visible and unresolved; no level arrays or semantic joins were fabricated.
- Added Tower Hub's first 10 Vampire Enemy Attack rows to Labs.md and cross-checked the displayed costs/durations against SDK 0.14.1. The remaining 20 Tower Hub rows were not exposed.
- Tower Hub detail-page fallback coverage is now 16 lab candidates (15 multi-level first-10 tables plus one complete one-level table). Health Mastery effect values are a separate effect reference.
- Backlog de-duplication at the time of this entry: P1–P3 cross-source reconciliation was 0/211; the separate direct-page evidence gap was 211 routes. The Owner later closed those checks without requiring further inspection; see the Owner disposition entry below. Evidence remains 18 complete + one partial direct MyTower table.
- No canonical GKB or main branch changes were made. These are TestAccount source notes only.


## P1–P3 direct capture blocker — 2026-12-07

A direct-route retry for four representative candidate pages (P1 Standard Perks Bonus, P1 Assist Module Bonus - Armor, P1 Basic Enemy Attack, P3 Damage) returned inaccessible page-reader results. This does not prove the routes are absent, and no direct MyTower table values were captured. At the time of this entry the route checks were blocked; the Owner subsequently declared them complete for project purposes and instructed that no further checks are required. The Owner disposition below supersedes this historical blocker status.


## Owner disposition — P1–P3 MyTower route-check backlog — 2026-12-07

The Owner declared the remaining 211 route checks complete and not requiring further verification. Representative MyTower detail routes were inaccessible to the available page reader. Active check backlog is **closed by Owner disposition: 211 → 0 open**. Direct evidence coverage is unchanged at 18 complete + 1 partial table; 211 routes still have no captured MyTower detail table. This is not a data-capture or validation claim. Do not re-check unless explicitly reopened by the Owner or materially new accessible evidence is provided.


## Enemy Types and Enemy Effects — owner-provided Help transcription — 2026-12-08

- Added a full transcription to [Help.md](Help.md#enemy-types-and-enemy-effects--owner-provided-help-transcription), attributed to https://mytower.app/help/enemies.md.
- The transcription includes the enemy health/contact-damage multiplier table for 13 types, individual enemy effect interactions and Ultimate-condition exceptions, plus the quick immunity matrix.
- The text was supplied by the repository owner. The live URL was not independently retrieved in this pass; the transcription is therefore **USER-PROVIDED / EXTERNAL-UNVERIFIED**, not a direct page capture and not independent gameplay verification.
- The supplied source note describes /data/enemy-types and /data/enemy-effects as browser-rendered pages and calls the Help article their readable equivalent. This equivalence has not been independently checked.
- Do not conflate this exact /help/enemies.md source with the separately inventoried /help/enemies-and-waves route. The latter remains listed in the earlier user-supplied route audit as inaccessible to the available reader.
- Data.md now points to the full transcription. No new standalone file was created; no SDK/Tower Hub values were substituted and no canonical GKB claims were published.
---

## Tower Stats Help notes — owner-provided — 2026-12-08

- Added the condensed Tower Stats notes to [Help.md](Help.md#tower-stats--condensed-owner-provided-notes).
- [Data.md](Data.md#tower-stats--help-reference) now indexes the Help summary.
- Coverage includes core stat composition; Tower Damage, Attack Speed, target priority, Rapid Fire, Multishot, critical hits, Range, Damage/Meter, Bounce Shot, Rend Armor, hit resolution, Orbs, Land Mines, Thorns, Knockback, Shockwave and frame-rate behavior; and defense mechanics for Health, Health Regen, hit ordering, Defense %, Defense Absolute, reductions, Wall, Lifesteal, Recovery Packages, life savers, eHP and eRec.
- The notes preserve the supplied formulas, numeric examples, thresholds, multipliers, timing values, tool links and related Help references. They are a condensed working summary, not a full copy of the source article.
- Source URL: https://mytower.app/help/tower-stats.md.
- The text was supplied by the repository owner. The live page was not independently retrieved during this update; status is **USER-PROVIDED / EXTERNAL-UNVERIFIED**, not direct MyTower page capture and not independent gameplay verification.
- No SDK/Tower Hub data was substituted, no game-version applicability was inferred, and no canonical GKB claim was created or published. Account/save-dependent values remain excluded from universal reference claims.


## Glossary Help transcription — owner-provided — 2026-12-08

- Added the supplied Glossary content to [Help.md](Help.md#glossary--owner-provided-transcription), source URL https://mytower.app/help/glossary.
- Coverage includes notation grammar (Plus, r/p prefixes, stat suffixes, card mastery #, trade-off TO and numeric suffixes); abbreviations and terms across UWs, Bots/Guardian, Workshop/stats, Cards, Modules, Perks, Enemies/Battle Conditions, Resources, Runs/build styles and site UI; commonly misnamed terms; and condensed lab-name vocabulary.
- [Data.md](Data.md#glossary--help-reference) now indexes the glossary reference.
- The text was supplied by the repository owner. The live page was not independently retrieved in this update; status is **USER-PROVIDED / EXTERNAL-UNVERIFIED**, not a direct MyTower capture and not independent gameplay verification.
- Preserve the glossary's distinction between time-based UW Sync and spatial bot Synchronicity, context-sensitive abbreviations (e.g. CC, GC, PC, SW, WS, TB), and the explicit account/save-specific data caveat.
- No SDK/Tower Hub values were substituted, no game-version applicability was inferred, no new files were created, and no canonical GKB claims were created or published.


## Ultimate Weapons Help update — The Dome / Preservation — 2026-12-08

- The repository owner supplied the full updated article text attributed to https://mytower.app/help/ultimate-weapons.
- Existing Help.md notes already contain the detailed source statements for the nine earlier Ultimate Weapon families, their Plus upgrades, stat calculation order, timers, synchronization, switching, perk grants and Simulator testing. The new transcription was reconciled against those existing notes to avoid duplicating the entire article.
- Added the tenth weapon's new source-attributed coverage: The Dome (introduced in 30.0 per the supplied text), Block % / Amplification / Cooldown progression, compounding block formula, Core substats, perk modifier, hit-resolution and reset rules, Saboteur and Vampire exceptions, wave-skip behavior, switch behavior, Damage Blocked row, and The Dome+ / Preservation.
- Added the tenth ordinary unlock price (3,650 stones) and tenth Plus unlock price (4,800 stones); the full ten-step schedules are retained in Help.md.
- Added The Dome's 85% Block % cap to the stat-order/clamp reference.
- [Data.md](Data.md#the-dome--ultimate-weapons-help-update) now indexes the update.
- Source URL: https://mytower.app/help/ultimate-weapons.
- The full text was supplied by the repository owner. The live page was not independently retrieved during this update; status is **USER-PROVIDED / EXTERNAL-UNVERIFIED**, not a direct MyTower capture or independent gameplay verification. The stated game-version references remain source claims only.
- No SDK/Tower Hub values were substituted, no missing weapon values were inferred, no new files were created, and no canonical GKB claims were created or published.



## Perks Help transcription — owner-provided — 2026-12-08

- Added the supplied Perks article notes to [Help.md](Help.md#perks--owner-provided-help-transcription--2026-12-08), attributed to https://mytower.app/help/perks.
- Coverage includes pick schedule and due-pick handling; offer draw probabilities, group fallback and eligibility; perk groups/copy limits; perk labs; auto-pick ranking; bans; First Perk Choice; stacking and Standard Perks Bonus examples; special Increase Max Game Speed and Unlock Random Ultimate Weapon behavior; tournament exclusion; and Perk Monte-Carlo / Simulator testing.
- [Data.md](Data.md#perks--help-reference-update) now indexes this reference.
- The full text was supplied by the repository owner. The live page was not independently retrieved in this update; status is **USER-PROVIDED / EXTERNAL-UNVERIFIED**, not a direct MyTower capture or independent gameplay verification.
- Preserve the supplied 80-copy count, schedule thresholds, probability values, copy caps, 98% Defense % cutoff, lab effects and examples as source-attributed statements. Do not infer missing perk values from other sources.
- No SDK/Tower Hub values were substituted, no game-version applicability was independently inferred, no new files were created, and no canonical GKB claims were created or published.


## Owner-provided Help additions — Enemies and Waves / Tower Stats — 2026-12-08

- Added owner-provided article content for https://mytower.app/help/enemies-and-waves and https://mytower.app/help/tower-stats to Help.md; Data.md indexes both.
- Enemies and Waves covers tier/tournament curves, wave clock, enemy health/damage/speed/mass, attacks, enemy types, spawn caps/rolls, Boss/Protector/Elite/Fleet schedules, Wave Skip, Intro Sprint, Enemy Level Skip, Battle Conditions, knockback/stuns and Simulator workflow.
- Tower Stats covers attack formulas, projectile/crit behavior, range/Damage per Meter, Rend, orbs/mines/thorns/knockback/shockwave, frame-rate effects, health/regen, damage-reduction order, Defense %, Defense Absolute, wall, lifesteal, packages, life savers and eHP/eRec.
- Preserve all numbers/caveats as supplied; this is not a live page capture or independent gameplay verification.
- Reconciliation flags: Tower Stats says Protector/shielded enemies take 70% thorns (30% reduction), a third source occurrence relevant to open CNF-D04-TH-001 (SDK implementation 30% penalty vs wiki-cited 60% penalty). It also provides a Damage Taken order relevant to open CNF-D04-DR-001. Neither conflict is resolved.
- Domain routing: Enemies and Waves is primarily Domain 02 with Domain 03 cross-links; it is added to the source corpus but does not reopen closed Domain 02. Tower Stats is primarily Domain 04, with cross-domain details routed only when those domains are active.
- Provenance: USER-PROVIDED / EXTERNAL-UNVERIFIED; 2026-12-08 is owner-submission date, not live-site retrieval. Page publication date/game version unknown. No canonical GKB claims are implied by this source-corpus update.
