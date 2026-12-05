# MyTower.app — Source Notes

**Purpose:** A structured, source-linked reference of important MyTower.app material for Samantha research. This is not a verbatim mirror and not canonical GKB content.

## Source identity

- Website: https://mytower.app/
- Help: https://mytower.app/help
- Source type: independent, fan-made tool for *The Tower: Idle Tower Defense*.
- Affiliation: MyTower states that it is not affiliated with The Tower or Tech Tree Games.
- Attribution: MyTower requests credit with a linkback when its data is used in another tool or resource. Keep the source links in this folder and provide a visible linkback.
- Inspection date: 2026-12-05.
- Scope status: expanded route and feature inventory; not every dynamically generated item/page has been enumerated or individually inspected.

## Documents

| Document | Theme |
|---|---|
| [Inventory.md](Inventory.md) | Route/feature inventory, coverage status, source confidence, unresolved routes |
| [Data.md](Data.md) | Data tables, costs, labs, workshop, spawns, battle conditions, unlock tables |
| [Cards.md](Cards.md) | Card rarity, star progression, copies, gem cost, Mastery levels |
| [Bots.md](Bots.md) | Bot upgrade tables, medal costs, standard/Plus values, estimated coverage |
| [Workshop.md](Workshop.md) | Workshop and Enhancement cost-table structure and sample rows |
| [Vault.md](Vault.md) | Vault node categories, key costs, levels, and integration notes |
| [Labs.md](Labs.md) | Direct MyTower lab/Mastery page schema, inputs, selected snapshots, and source caveats |
| [LabCatalog.SDK.md](LabCatalog.SDK.md) | Full TheTowerSDK 0.14.1 lab catalog: 234 records and 6,170 level cost/duration rows, with effect-value models and provenance |
| [Modules.md](Modules.md) | Module names and mechanics referenced by Help and calculator pages; catalogue gaps |
| [Relics.md](Relics.md) | Relic stat groupings and integrations referenced by paths and Help; catalogue gaps |
| [UltimateWeapons.md](UltimateWeapons.md) | UW unlock prices and per-weapon upgrade tables |
| [Tools.md](Tools.md) | Calculators, planners, simulators, visualizers, model inputs |
| [Paths.md](Paths.md) | Ranked upgrade paths, ROI logic, assumptions, path inputs |
| [Farm.md](Farm.md) | Cross-run tracker, run metadata, reported metrics |
| [Profile.md](Profile.md) | Player profile, public build sharing, profile comparison |
| [Help.md](Help.md) | Help documentation, UW mechanics, formulas, numeric rules, caveats |

## Reading rules

1. These notes preserve important claims and terminology from the cited MyTower pages; they are not a substitute for checking the live source.
2. Do not treat a calculator output, heuristic, or model assumption as verified in-game behavior.
3. Preserve page URLs and the date inspected. Recheck pages before using values as current.
4. Where the source does not establish a point, record it as **not established by inspected source** rather than filling it from general knowledge.
5. Distinguish direct MyTower page content from community announcements or third-party descriptions.
6. Numeric examples are snapshots of the page's displayed state and inputs, not universal constants unless the source explicitly says so.
7. This folder is staging/reference material on `TestAccount`; it is not a publication to canonical `GKB`.

## Primary source

- [MyTower.app](https://mytower.app/)
- [MyTower Help](https://mytower.app/help)
- [MyTower Changelog](https://mytower.app/changelog)
- [MyTower Terms](https://mytower.app/terms)


## Additional source inspection — 2026-12-05

A second indexed-page pass expanded direct observations for Gem Calculator, Advanced Enemy Stats, Farm Tracker, Lab Damage/EHP/Stone EHP/ILM+ Paths, Workshop Utility upgrades and Enhancements, Mastery pages, and the Tournament Heat data tab. See the corresponding documents and the latest section in Inventory.md.

The site remains a fan-made third-party source. Current page snapshots and interface labels are not independent game verification. The complete route catalogue, Help article index, and interactive calculator algorithms remain open.


## Continued inspection — 2026-12-05

A further route pass expanded existing reference files without creating new folders:
- Tools.md: Perk Monte Carlo configuration surface (Trials, Seed, target wave, Intro Sprint, perk lab values, 34-perk priority/bans section, Generate) and explicit limits on what its indexed output reveals.
- Labs.md: Demon Mode Mastery and Range Mastery, each shown as a 9-level page with their own value progression and the displayed default cost/time/gem snapshot.
- Bots.md: clarified that the captured Golden Bot and Thunder Bot numeric rows are Standard values; Plus tables remain unextracted.
- Workshop.md: added Coins / Kill Bonus, Enemy Level Skip +, Coin Bonus +, and cross-checks of Cash Bonus + and Free Utility Upgrade.
- Inventory.md: added these routes and recorded that guessed enemy/fleet/milestone Data slugs could not be confirmed from the current page reader.

The new snapshots remain MyTower-source observations. The Monte Carlo implementation, Bot coverage algorithm, Workshop cost formulas, complete Data route catalogue, and many interactive/save-dependent states remain unverified or unenumerated.


## Further inspection — 2026-12-05

A focused recheck of Data and Bots expanded existing documents:
- Data.md: Elite Spawns Single/Double Spawn threshold matrix, T1–T24 tier cell ranges, and the complete set of condition names/heat columns visible in Tournament Heat.
- Bots.md: Golden Bot Standard maximum levels and 56,100 displayed total medals; Thunder Bot Standard maximum levels and 30,600 displayed total medals. Plus tables and coverage formulas remain unverified.
- Inventory.md: expanded direct-route coverage and corrected literal line-break/duplicate-row formatting.

No new folders or branches were created. All observations are MyTower page snapshots; they are not independent verification of in-game mechanics. The Data route manifest, fleet/milestone pages, Bot Plus mode, and other Bot pages remain open.
## Additional Attack/Defense, Bot, and Mastery recheck — 2026-12-05

Existing domain notes were expanded in place:
- Workshop.md: direct Attack Critical Chance and Rend Armor Mult pages; Defense Absolute, Lifesteal, and Thorns pages; selected values, costs, and visible maximums.
- Bots.md: Bot names/lab tracks surfaced through Lab EHP, Bot uptime/coverage assumptions in Lab Damage, and Echoing Shot (Bot+) interactions described by Help. Direct Flame/Amplify Bot detail tables and Plus values remain open.
- Paths.md: distinction between objective-specific "not ranked" entries and zero/global value; Bot uptime and coverage model.
- Labs.md: Berserker Mastery value table and displayed default cost snapshot.
- Inventory.md: new direct route records and Bot/Mastery cross-references.

This pass exceeds ten distinct source findings across Workshop page limits and cost tables, Mastery value progression, Bot candidate tracks, Bot uptime/coverage treatment, and the Echoing Shot interaction. All numeric details remain MyTower page snapshots; the path and Help statements remain MyTower model/documentation claims, not independent game verification.

No new folder or branch was created. Changes remain on TestAccount.
## Ultimate Weapons Help recheck — 2026-12-05

The current indexed Ultimate Weapons Help page was reopened and a further 22+ distinct mechanics details were added to Help.md and UltimateWeapons.md. This pass expands the reference with weapon trigger/target rules, projectile behavior, tagging and damage-pool rules, mine persistence, kill eligibility, poison lifetime, capture exclusions, Spotlight coverage geometry, MVN cooldown offsets, switch behavior, and perk-granted UW limitations.

The findings are third-party MyTower Help statements. They are preserved as external-unverified documentation claims and are not treated as independently verified game mechanics. No folder or branch was added; existing files on TestAccount were updated in place.


## Standard Bot progression recheck — 2026-12-05

Bots.md now includes intermediate Standard-mode checkpoints for Golden Bot and Thunder Bot (Duration, Cooldown, Bonus/Linger, Range, and Estimated coverage), in addition to the previously captured initial and maximum values. The indexed tables show distinct level caps by track and a visible per-level medal-cost sequence. Plus-mode numeric rows and the Estimated coverage calculation remain unverified; no Plus values were inferred from Standard.


## Ultimate Weapon Help — unlock and timing rules — 2026-12-05

Help.md and UltimateWeapons.md were expanded with the nine-position UW/UW+ unlock price sequences, the stat-assembly order and named clamps, and additional cooldown behavior: overshoot carry, activation-start cadence, version-29.1 fresh-run readiness exception, weapon-specific retrigger rules, Galaxy Compressor reduction/exclusion, tournament duration floors, and saved-run continuation. These are MyTower Help statements and remain external-unverified rather than canonical game verification.

## Chrono Field and Berserker recheck — 2026-12-05

A direct MyTower page recheck added 25 Chrono Field upgrade-table row snapshots (ordinary Upgrades tab) to UltimateWeapons.md, covering levels 0–12 across Duration/Slow/Cooldown and Duration levels 13–24. The full page's additional Duration checkpoints through level 35, distinct track caps, and combined 9,946-stone remaining cost are also recorded. Plus values were not inferred.

Cards.md now records Berserker's Viking Funeral Mastery name, 750-stone Mastery cost, and its displayed level 0–9 values (30–300). Inventory.md indexes both source routes.

These are third-party MyTower page snapshots, not independently verified game mechanics. Existing files only were edited on TestAccount.

## Poison Swamp table extraction — 2026-12-05

A direct MyTower Poison Swamp page recheck added 50+ discrete table data points to UltimateWeapons.md: complete visible opening rows for Damage/Duration/Cooldown, plus the indexed higher Damage rows 17–35, including per-level and cumulative stone costs and remaining totals. Displayed caps and total track costs are recorded; missing levels 6–16 and the separate Plus table remain gaps.

This is a third-party page snapshot, not independent game verification.


## Death Wave Cells Bonus lab table — 2026-12-05

Labs.md now records the directly indexed 20-level Death Wave Cells Bonus table: level value, per-level and cumulative coin costs, and per-level gem costs (100 displayed numeric data points across five fields), plus the page's remaining-to-max summary. This is one MyTower page snapshot with configurable speedup/lab-speed/relic/discount/Gold Box inputs; it is not an official-game verification or a formula for other labs.

Source: https://mytower.app/labs/Death%20Wave%20Cells%20Bonus


## Spotlight Coin Bonus lab table — 2026-12-05

Labs.md now records the directly indexed 20-level Spotlight Coin Bonus table: level, multiplier value, per-level and cumulative coin costs, and per-level gem costs (100 displayed numeric data points across five fields), together with the page's remaining-to-max summary and input-state caveat. The Help article's separate effect description is also distinguished from the cost table.

Source: https://mytower.app/labs/Spotlight%20Coin%20Bonus


## Ultimate Weapon numeric reference — 2026-12-05

UltimateWeapons.md adds 100 structured numeric field entries from MyTower Help: slot-based unlock and Plus-unlock costs with cumulative totals (45 cells), five stated mechanic fields for each of the nine weapons (45 cells), and 10 global operational entries. Ranges/grouped values remain a single field when presented that way by the source. Lab/Plus endpoints and base weapon values are explicitly distinguished; no missing per-level stone-cost rows are interpolated.

Source: https://mytower.app/help/ultimate-weapons


## Three additional Mastery lab tables — 2026-12-05

Labs.md now contains complete indexed 9-level snapshots for Free Upgrades Mastery, Energy Net Mastery, and Berserker Mastery. Each table retains 13 fields per level, for 351 displayed field entries total. Their Value tracks are kept distinct; shared coin/time/gem columns are the source's default 1× speed and 1.000× Gold Box snapshot, not a universal formula.

Sources:
- https://mytower.app/labs/Free%20Upgrades%20Mastery
- https://mytower.app/labs/Energy%20Net%20Mastery
- https://mytower.app/labs/Berserker%20Mastery


## Two further Mastery lab tables — 2026-12-05

Labs.md adds complete indexed 9-level snapshots for Range Mastery (117 displayed fields) and Demon Mode Mastery (108 displayed fields). The Demon Mode page excerpt has one fewer column; no absent next-level coins/hour values were inferred.

Sources:
- https://mytower.app/labs/Range%20Mastery
- https://mytower.app/labs/Demon%20Mode%20Mastery


## Four more complete lab tables — 2026-12-05

Labs.md now includes complete indexed rows for Ban Perks (8 levels), Perk Option Quantity (2), Generator Effect Bans (3), and More Round Stats (1). This batch adds 179 displayed field entries across 14 level rows. Generator Effect Bans' source table has 12 columns per row; the other tables retain 13. No missing fields or levels were extrapolated.

These remain third-party MyTower default-input snapshots (1× total speed, 1.000× Gold Box bonus), not official-game verification.

Sources:
- https://mytower.app/labs/Ban%20Perks
- https://mytower.app/labs/Perk%20Option%20Quantity
- https://mytower.app/labs/Generator%20Effect%20Bans
- https://mytower.app/labs/More%20Round%20Stats


## 25 complete lab tables — milestone

Labs.md now contains 25 distinct lab tables with all source-displayed levels transcribed: 18 MyTower indexed-page tables and 7 separately attributed external cross-reference tables. The latest additions include seven complete MyTower pages (Auto Pick Perks, Energy Shield Extra Hit, Flame Bot Burn Stack, Light Speed Shots, Swamp Stun, Shatter Shards, Thunder Bot Linger Time) and seven external tables (Swamp Stun Chance/Time from TheTowerSDK-generated v29.2.0 data, Garlic Thorns, First Perk Choice, Unlock Perks, Improve Trade-Off Perks from Tower Hub, and Cash Mastery from Tower Companion).

The new MyTower batch contains 35 level rows and 426 displayed table fields. The external batch contains 91 level rows; its field sets are retained as published. Across the 25 tables, the transcription contains 225 level rows and 1,736 displayed data cells (with each source's own field schema preserved). The 25-table count refers to complete selected tables, not completion of the entire in-game lab catalogue. Source provenance and input-dependent calculator caveats are retained.

### Lab catalog provenance

`LabCatalog.SDK.md` is a complete transcription of the SDK 0.14.1 lab catalog at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` (234 records / 6,170 level rows). It is supporting reference data, not official game-engine verification. Tower Hub independently reports 230 labs / 6,037 levels, so the count difference remains unresolved. `Labs.md` remains the selected MyTower/external page snapshot collection; do not merge the sources or treat SDK costs/durations as MyTower's rendered values.
