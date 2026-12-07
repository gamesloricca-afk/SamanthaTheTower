# MyTower.app — Lab discovery index

**Source:** MyTower's own [Lab EHP path](https://mytower.app/paths/lab-ehp), specifically its `Analyzed labs (current level)` and `Other labs (current level)` sections. This is a first-party discovery list from MyTower itself, not an imported SDK or third-party catalogue.

**Important scope note:** the EHP path is an optimization view. It exposes lab names and current-level/status labels; it does **not** expose every lab's complete level table. A name in this file is a candidate to inspect at its individual `/labs/{name}` route, not proof that the route was opened or all levels captured. Some labs may be locked, unavailable for the current build, or not directly indexed by search.

**Discovery snapshot:** 2026-12-05. The page's visible lists contain 34 entries under Analyzed labs and 196 under Other labs (230 unique names after exact-name deduplication). The list is preserved as shown by MyTower; overlapping names are not counted twice.

## Existing direct MyTower table snapshots

These lab pages already have table data transcribed in [Labs.md](Labs.md):
- [Death Wave Cells Bonus](https://mytower.app/labs/Death%20Wave%20Cells%20Bonus)
- [Spotlight Coin Bonus](https://mytower.app/labs/Spotlight%20Coin%20Bonus)
- [Free Upgrades Mastery](https://mytower.app/labs/Free%20Upgrades%20Mastery)
- [Energy Net Mastery](https://mytower.app/labs/Energy%20Net%20Mastery)
- [Berserker Mastery](https://mytower.app/labs/Berserker%20Mastery)
- [Range Mastery](https://mytower.app/labs/Range%20Mastery)
- [Demon Mode Mastery](https://mytower.app/labs/Demon%20Mode%20Mastery)
- [Ban Perks](https://mytower.app/labs/Ban%20Perks)
- [Perk Option Quantity](https://mytower.app/labs/Perk%20Option%20Quantity)
- [Generator Effect Bans](https://mytower.app/labs/Generator%20Effect%20Bans)
- [More Round Stats](https://mytower.app/labs/More%20Round%20Stats)
- [Auto Pick Perks](https://mytower.app/labs/Auto%20Pick%20Perks)
- [Energy Shield Extra Hit](https://mytower.app/labs/Energy%20Shield%20Extra%20Hit)
- [Flame Bot - Burn Stack](https://mytower.app/labs/Flame%20Bot%20-%20Burn%20Stack)
- [Light Speed Shots](https://mytower.app/labs/Light%20Speed%20Shots)
- [Swamp Stun](https://mytower.app/labs/Swamp%20Stun)
- [Shatter Shards](https://mytower.app/labs/Shatter%20Shards)
- [Thunder Bot - Linger Time](https://mytower.app/labs/Thunder%20Bot%20-%20Linger%20Time)

## Cross-source reference tables — 2026-12-07

The discovery list remains MyTower-derived. Use these separate references to compare names, level caps, base costs and research durations without treating external rows as MyTower page captures:

- [Complete TheTowerSDK 0.14.1 level catalogue](SDK-Lab-Catalog-0.14.1.md) — 234 runtime records and 6,043 positive level rows, pinned to commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. Includes 230 literal catalogue records plus four Primary Module Bonus records from the separate SDK source file.
- [211-candidate SDK / Tower Hub crosswalk](LabBacklog-Crosswalk-2026-12-07.md) — one row per outstanding MyTower discovery candidate, with SDK identity/slug/category/cap and Tower Hub wiki match disposition.
- [MyTower direct-table reconciliation](Labs.md#cross-source-reconciliation-for-every-direct-mytower-table--2026-12-07) — compares all 18 complete MyTower tables and the 5/20 Enemy Health Level Skip extract against SDK totals and Tower Hub wiki aggregates.
- [Tower Hub Labs wiki](https://www.tower-hub.com/wiki/lab) — 230 labs / 6,037 levels, aggregate base-time and coin totals.
- [Tower Hub Lab Calculator](https://www.tower-hub.com/tools/lab-calculator) — separate 217-lab calculator surface, labelled v29.

**Do not merge source counts:** MyTower discovery = 230 names; SDK runtime catalogue = 234 records; Tower Hub wiki = 230 labs / 6,037 levels; Tower Hub calculator = 217 labs. Two material SDK↔Tower Hub base-time differences remain recorded in Labs.md (Death Wave Cells Bonus and Generator Effect Bans). The 211 direct MyTower page-capture candidates remain open.

## Analyzed labs shown by MyTower's Lab EHP path

| Lab name | Discovery state |
|---|---|
| Health | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Health Mastery | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Standard Perks Bonus | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Death Wave Health | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Assist Module Bonus - Armor | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Primary Module Bonus - Armor | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Recovery Package Max | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Wall Health | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Wall Fortification | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Dissonant Echo - Defense | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Chrono Field Damage Reduction | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Chrono Field Reduction % | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Chain Thunder | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Overcharge Enemy Health | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Commander Enemy Health | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Saboteur Enemy Health | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Defense % | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Defense Absolute | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Extra Defense Mastery | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Assist Module Substats - Armor | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Assist Module Substats - Generator | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Improve Trade-off Perks | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Enemy Attack Level Skip | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Battle Condition Reduction | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Enemy Level Skip Reduction | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Basic Enemy Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Fast Enemy Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Ranged Enemy Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Tank Enemy Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Boss Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Vampire Enemy Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Scatter Enemy Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Ray Enemy Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |
| Overcharge Enemy Attack | Listed under Analyzed labs; individual level table not yet verified in this pass |

## Other labs shown by MyTower's Lab EHP path

| Lab name | Discovery state |
|---|---|
| Damage | Listed under Other labs; individual level table not yet verified in this pass |
| Attack Speed | Listed under Other labs; individual level table not yet verified in this pass |
| Critical Factor | Listed under Other labs; individual level table not yet verified in this pass |
| Range | Listed under Other labs; individual level table not yet verified in this pass |
| Damage / Meter | Listed under Other labs; individual level table not yet verified in this pass |
| Super Crit Chance | Listed under Other labs; individual level table not yet verified in this pass |
| Super Crit Mult | Listed under Other labs; individual level table not yet verified in this pass |
| Health Regen | Listed under Other labs; individual level table not yet verified in this pass |
| Orbs Speed | Listed under Other labs; individual level table not yet verified in this pass |
| Land Mine Damage | Listed under Other labs; individual level table not yet verified in this pass |
| Land Mine Decay | Listed under Other labs; individual level table not yet verified in this pass |
| Shockwave Size | Listed under Other labs; individual level table not yet verified in this pass |
| Orbs Boss Hit | Listed under Other labs; individual level table not yet verified in this pass |
| Recovery Package Amount | Listed under Other labs; individual level table not yet verified in this pass |
| Cash Bonus | Listed under Other labs; individual level table not yet verified in this pass |
| Cash / Wave | Listed under Other labs; individual level table not yet verified in this pass |
| Coins / Kill Bonus | Listed under Other labs; individual level table not yet verified in this pass |
| Coins / Wave | Listed under Other labs; individual level table not yet verified in this pass |
| Interest | Listed under Other labs; individual level table not yet verified in this pass |
| Max Interest | Listed under Other labs; individual level table not yet verified in this pass |
| Package After Boss | Listed under Other labs; individual level table not yet verified in this pass |
| Game Speed | Listed under Other labs; individual level table not yet verified in this pass |
| Starting Cash | Listed under Other labs; individual level table not yet verified in this pass |
| Workshop Attack Discount | Listed under Other labs; individual level table not yet verified in this pass |
| Workshop Defense Discount | Listed under Other labs; individual level table not yet verified in this pass |
| Workshop Utility Discount | Listed under Other labs; individual level table not yet verified in this pass |
| Labs Coin Discount | Listed under Other labs; individual level table not yet verified in this pass |
| Labs Speed | Listed under Other labs; individual level table not yet verified in this pass |
| Buy Multiplier | Listed under Other labs; individual level table not yet verified in this pass |
| More Round Stats | Complete table captured in Labs.md |
| Target Priority | Listed under Other labs; individual level table not yet verified in this pass |
| Presets | Listed under Other labs; individual level table not yet verified in this pass |
| Workshop Respec | Listed under Other labs; individual level table not yet verified in this pass |
| Missile Despawn Time | Listed under Other labs; individual level table not yet verified in this pass |
| Missiles Explosion | Listed under Other labs; individual level table not yet verified in this pass |
| Missile Radius | Listed under Other labs; individual level table not yet verified in this pass |
| Chrono Field Duration | Listed under Other labs; individual level table not yet verified in this pass |
| Swamp Radius | Listed under Other labs; individual level table not yet verified in this pass |
| Swamp Stun | Complete table captured in Labs.md |
| Swamp Stun Chance | Listed under Other labs; individual level table not yet verified in this pass |
| Swamp Stun Time | Listed under Other labs; individual level table not yet verified in this pass |
| Golden Tower Bonus | Listed under Other labs; individual level table not yet verified in this pass |
| Golden Tower Duration | Listed under Other labs; individual level table not yet verified in this pass |
| Chain Lightning Shock | Listed under Other labs; individual level table not yet verified in this pass |
| Shock Chance | Listed under Other labs; individual level table not yet verified in this pass |
| Shock Multiplier | Listed under Other labs; individual level table not yet verified in this pass |
| Death Wave Coin Bonus | Listed under Other labs; individual level table not yet verified in this pass |
| Inner Mine Blast Radius | Listed under Other labs; individual level table not yet verified in this pass |
| Inner Mine Rotation Speed | Listed under Other labs; individual level table not yet verified in this pass |
| Chrono Field Range | Listed under Other labs; individual level table not yet verified in this pass |
| Second Wind Blast | Listed under Other labs; individual level table not yet verified in this pass |
| Double Death Ray | Listed under Other labs; individual level table not yet verified in this pass |
| Extra Orb Adjuster | Listed under Other labs; individual level table not yet verified in this pass |
| Extra Extra Orbs | Listed under Other labs; individual level table not yet verified in this pass |
| Energy Shield Extra Hit | Complete table captured in Labs.md |
| Super Tower Bonus | Listed under Other labs; individual level table not yet verified in this pass |
| Unlock Perks | Listed under Other labs; individual level table not yet verified in this pass |
| Waves Required | Listed under Other labs; individual level table not yet verified in this pass |
| Auto Pick Perks | Complete table captured in Labs.md |
| Perk Option Quantity | Complete table captured in Labs.md |
| First Perk Choice | Listed under Other labs; individual level table not yet verified in this pass |
| Ban Perks | Complete table captured in Labs.md |
| Missile Amplifier | Listed under Other labs; individual level table not yet verified in this pass |
| Missile Barrage | Listed under Other labs; individual level table not yet verified in this pass |
| Missile Barrage Quantity | Listed under Other labs; individual level table not yet verified in this pass |
| Inner Mine Stun | Listed under Other labs; individual level table not yet verified in this pass |
| Black Hole Damage | Listed under Other labs; individual level table not yet verified in this pass |
| Extra Black Hole | Listed under Other labs; individual level table not yet verified in this pass |
| Black Hole Coin Bonus | Listed under Other labs; individual level table not yet verified in this pass |
| Spotlight Coin Bonus | Complete table captured in Labs.md |
| Spotlight Missiles | Listed under Other labs; individual level table not yet verified in this pass |
| Recovery Package Chance | Listed under Other labs; individual level table not yet verified in this pass |
| Flame Bot - Cooldown | Listed under Other labs; individual level table not yet verified in this pass |
| Thunder Bot - Cooldown | Listed under Other labs; individual level table not yet verified in this pass |
| Golden Bot - Cooldown | Listed under Other labs; individual level table not yet verified in this pass |
| Amplify Bot - Cooldown | Listed under Other labs; individual level table not yet verified in this pass |
| Flame Bot - Burn Stack | Complete table captured in Labs.md |
| Thunder Bot - Linger Time | Complete table captured in Labs.md |
| Golden Bot - Duration | Listed under Other labs; individual level table not yet verified in this pass |
| Amplify Bot - Duration | Listed under Other labs; individual level table not yet verified in this pass |
| Basic Enemy Health | Listed under Other labs; individual level table not yet verified in this pass |
| Fast Enemy Health | Listed under Other labs; individual level table not yet verified in this pass |
| Fast Enemy Speed | Listed under Other labs; individual level table not yet verified in this pass |
| Tank Enemy Health | Listed under Other labs; individual level table not yet verified in this pass |
| Ranged Enemy Health | Listed under Other labs; individual level table not yet verified in this pass |
| Boss Health | Listed under Other labs; individual level table not yet verified in this pass |
| Protector Health | Listed under Other labs; individual level table not yet verified in this pass |
| Protector Radius | Listed under Other labs; individual level table not yet verified in this pass |
| Protector Damage Reduction | Listed under Other labs; individual level table not yet verified in this pass |
| Enemy Health Level Skip | Partial: 5/20 rows captured in Labs.md |
| Wall Rebuild | Listed under Other labs; individual level table not yet verified in this pass |
| Wall Regen | Listed under Other labs; individual level table not yet verified in this pass |
| Wall Thorns | Listed under Other labs; individual level table not yet verified in this pass |
| Wall Invincibility | Listed under Other labs; individual level table not yet verified in this pass |
| Max Rend Armor Multiplier | Listed under Other labs; individual level table not yet verified in this pass |
| Light Speed Shots | Complete table captured in Labs.md |
| Black Hole disable Ranged Enemies | Listed under Other labs; individual level table not yet verified in this pass |
| Common Drop Chance | Listed under Other labs; individual level table not yet verified in this pass |
| Reroll Shards | Listed under Other labs; individual level table not yet verified in this pass |
| Daily Mission Shards | Listed under Other labs; individual level table not yet verified in this pass |
| Module Shard Cost | Listed under Other labs; individual level table not yet verified in this pass |
| Module Coin Cost | Listed under Other labs; individual level table not yet verified in this pass |
| Rare Drop Chance | Listed under Other labs; individual level table not yet verified in this pass |
| Recharge Second Wind | Listed under Other labs; individual level table not yet verified in this pass |
| Recharge Demon Mode | Listed under Other labs; individual level table not yet verified in this pass |
| Recharge Missile Barrage | Listed under Other labs; individual level table not yet verified in this pass |
| Reroll Daily Mission | Listed under Other labs; individual level table not yet verified in this pass |
| Recharge Nuke | Listed under Other labs; individual level table not yet verified in this pass |
| Workshop Enhancements | Listed under Other labs; individual level table not yet verified in this pass |
| Unmerge Module | Listed under Other labs; individual level table not yet verified in this pass |
| Shatter Shards | Complete table captured in Labs.md |
| Auto Pick Ranking | Listed under Other labs; individual level table not yet verified in this pass |
| Enhancement Attack - Coin Discount | Listed under Other labs; individual level table not yet verified in this pass |
| Enhancement Defense - Coin Discount | Listed under Other labs; individual level table not yet verified in this pass |
| Swamp Rend - Basic Enemies | Listed under Other labs; individual level table not yet verified in this pass |
| Swamp Rend - Additional Enemies | Listed under Other labs; individual level table not yet verified in this pass |
| Lightning Amplifier - Scatter | Listed under Other labs; individual level table not yet verified in this pass |
| Damage Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Attack Speed Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Health Regen Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Range Mastery | Complete table captured in Labs.md |
| Cash Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Coins Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Slow Aura Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Critical Chance Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Enemy Balance Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Fortress Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Free Upgrades Mastery | Complete table captured in Labs.md |
| Extra Orb Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Plasma Cannon Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Critical Coin Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Wave Skip Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Intro Sprint Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Land Mine Stun Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Recovery Package Chance Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Death Ray Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Energy Net Mastery | Complete table captured in Labs.md |
| Super Tower Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Second Wind Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Demon Mode Mastery | Complete table captured in Labs.md |
| Energy Shield Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Wave Accelerator Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Berserker Mastery | Complete table captured in Labs.md |
| Ultimate Crit Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Nuke Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Death Wave Cells Bonus | Complete table captured in Labs.md |
| Death Wave Damage Amplifier | Listed under Other labs; individual level table not yet verified in this pass |
| Death Wave Armor Stripping | Listed under Other labs; individual level table not yet verified in this pass |
| Garlic Thorns | Listed under Other labs; individual level table not yet verified in this pass |
| Cannon Effect Bans | Listed under Other labs; individual level table not yet verified in this pass |
| Armor Effect Bans | Listed under Other labs; individual level table not yet verified in this pass |
| Generator Effect Bans | Complete table captured in Labs.md |
| Core Effect Bans | Listed under Other labs; individual level table not yet verified in this pass |
| Inner Land Mine - Chrono Jump | Listed under Other labs; individual level table not yet verified in this pass |
| Area Of Effect Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Knockback Resistance | Listed under Other labs; individual level table not yet verified in this pass |
| Thorns Resistance | Listed under Other labs; individual level table not yet verified in this pass |
| Orb Resistance | Listed under Other labs; individual level table not yet verified in this pass |
| Plasma Cannon Resistance | Listed under Other labs; individual level table not yet verified in this pass |
| Death Ray Resistance | Listed under Other labs; individual level table not yet verified in this pass |
| Ultimate Weapon Durations | Listed under Other labs; individual level table not yet verified in this pass |
| Death Defy Down | Listed under Other labs; individual level table not yet verified in this pass |
| Energy Shields Down | Listed under Other labs; individual level table not yet verified in this pass |
| Fast's Ultimate | Listed under Other labs; individual level table not yet verified in this pass |
| Ranged Ultimate | Listed under Other labs; individual level table not yet verified in this pass |
| Boss's Ultimate | Listed under Other labs; individual level table not yet verified in this pass |
| Basic's Ultimate | Listed under Other labs; individual level table not yet verified in this pass |
| Tank's Ultimate | Listed under Other labs; individual level table not yet verified in this pass |
| Protector's Ultimate | Listed under Other labs; individual level table not yet verified in this pass |
| Armored Enemies | Listed under Other labs; individual level table not yet verified in this pass |
| Enemy Speed | Listed under Other labs; individual level table not yet verified in this pass |
| More Enemies | Listed under Other labs; individual level table not yet verified in this pass |
| Enemy Attack Speed | Listed under Other labs; individual level table not yet verified in this pass |
| Ray Enemy Health | Listed under Other labs; individual level table not yet verified in this pass |
| Vampire Enemy Health | Listed under Other labs; individual level table not yet verified in this pass |
| Scatter Enemy Health | Listed under Other labs; individual level table not yet verified in this pass |
| Ranged Enemy Range | Listed under Other labs; individual level table not yet verified in this pass |
| Enhancement Utility - Coin Discount | Listed under Other labs; individual level table not yet verified in this pass |
| Bot Bot - Cooldown | Listed under Other labs; individual level table not yet verified in this pass |
| Bot Bot - Duration | Listed under Other labs; individual level table not yet verified in this pass |
| Assist Module Substats - Cannon | Listed under Other labs; individual level table not yet verified in this pass |
| Assist Module Substats - Core | Listed under Other labs; individual level table not yet verified in this pass |
| Assist Module Bonus - Cannon | Listed under Other labs; individual level table not yet verified in this pass |
| Assist Module Bonus - Generator | Listed under Other labs; individual level table not yet verified in this pass |
| Assist Module Bonus - Core | Listed under Other labs; individual level table not yet verified in this pass |
| Dissonant Echo - Utility | Listed under Other labs; individual level table not yet verified in this pass |
| Dissonant Echo - Attack | Listed under Other labs; individual level table not yet verified in this pass |
| Dissonant Echo - Ultimate Weapons | Listed under Other labs; individual level table not yet verified in this pass |
| Overcharge Exponent Reducer | Listed under Other labs; individual level table not yet verified in this pass |
| Commander Radius | Listed under Other labs; individual level table not yet verified in this pass |
| Saboteur Attack Speed | Listed under Other labs; individual level table not yet verified in this pass |
| Cells Mastery | Listed under Other labs; individual level table not yet verified in this pass |
| Global Presets | Listed under Other labs; individual level table not yet verified in this pass |
| Primary Module Bonus - Cannon | Listed under Other labs; individual level table not yet verified in this pass |
| Primary Module Bonus - Generator | Listed under Other labs; individual level table not yet verified in this pass |
| Primary Module Bonus - Core | Listed under Other labs; individual level table not yet verified in this pass |

## Additional individually indexed MyTower route found in this pass

- [Enemy Health Level Skip](https://mytower.app/labs/Enemy%20Health%20Level%20Skip) — MyTower search index exposes the route and first rows, but the available extract is truncated before the full level table. Do not mark it complete until every row and column is captured.

## Extraction checklist and rules

1. Open the individual MyTower lab route for each candidate name.
2. Record the displayed maximum level and every displayed row, including level 0 if shown.
3. Preserve the exact visible column set for each lab; do not force a common schema if MyTower omits columns.
4. Record page input state: speedup, lab speed, relic bonus %, lab discount, and Gold Boxes.
5. Preserve exact displayed coins, cumulative coins, remaining coins, coins/hour, durations, cumulative durations, remaining durations, and gem values when present.
6. Keep missing columns and inaccessible pages explicit. Never extrapolate missing levels or calculate substitute values.
7. A page is complete only after the last displayed level and the source-rendered remaining-to-max summary have been checked.

## Current completion status

- Direct MyTower tables already captured: **18 lab/mastery pages** in Labs.md.
- Partial MyTower page extract: **1** (Enemy Health Level Skip, 5/20 rows).
- Remaining candidates without a complete direct page table: **211**.
- First-party discovery candidates in this index: **230 unique names**.
- No TheTowerSDK, Tower Hub, Tower Companion, or other external source is used to fill this index or the MyTower tables.


## Cross-source name reconciliation checkpoint — 2026-12-06

The pinned TheTowerSDK 0.14.1 runtime `LAB_CATALOG` contains 234 level-table records: 230 literal records in `catalog.data.ts` plus four Primary Module Bonus records imported from `primary-module-bonus.ts`. A normalized-name comparison with the 230 MyTower discovery names gives 220 common labels, 10 MyTower-only labels and 14 SDK-only labels. This is a *name-level* comparison only: it is not a page-availability check and not a proof that the unmatched labels represent 28 different labs.

Likely spelling/alias differences include:
- Berserker Mastery / Berzerker Mastery
- Missile Despawn Time / Missiles Despawn Time
- Missile Radius / Missiles Radius
- Overcharge Enemy Attack / Overcharge Enemy Damage
- MyTower's possessive Ultimate labels (Basic's Ultimate, Fast's Ultimate, etc.) versus SDK's shorter weapon labels

Card Presets/Presets, Card Mastery and the enemy-defense lab labels need stable-index/slug reconciliation before any names are merged. The four Primary Module Bonus labels are present in both catalogues; they were initially missed because the SDK defines them in a separate file and spreads them into `LAB_CATALOG`. Keep both source strings unchanged.

**Important:** Tower Hub's Lab Calculator count is 217, MyTower's discovery index has 230 names, and the SDK runtime catalogue has 234 records. Their inclusion rules differ. The three counts must remain source-labelled.

**Capture status unchanged:** 18 complete MyTower tables, 1 partial table (Enemy Health Level Skip 5/20), and 211 candidate names without a complete direct table.

## SDK and Tower Hub crosswalk — 2026-12-07

The 211 names without direct MyTower detail-table coverage have now been reconciled against the pinned TheTowerSDK 0.14.1 identity/catalogue data and Tower Hub's 230-lab wiki index / 217-lab calculator surfaces. This is a name-and-coverage crosswalk, **not** a claim that 211 MyTower pages were opened or captured.

- 211 candidates: 34 Analyzed + 177 Other.
- SDK: 205 have per-level arrays (including four Primary Module Bonus tables from the separate SDK file); four have identity/cap only; two need name/subject review; zero unmatched.
- Tower Hub: 197 direct/normalized wiki-name matches, 12 wiki-only rows, one label variant (Presets/Card Presets), and one subject review (Overcharge Enemy Attack vs Overcharge Enemy Damage).
- Capture order: P1 = 34 Analyzed; P2 = 52 module/enemy/Battle Condition candidates; P3 = 125 remaining candidates.
- One SDK cap discrepancy is recorded: Swamp Rend - Additional Enemies has catalogue levels through 9 while the generated research index declares max 11.

See the full 211-row mapping, SDK slugs/categories/caps, Tower Hub name variants and capture priority in [LabBacklog-Crosswalk-2026-12-07.md](LabBacklog-Crosswalk-2026-12-07.md).

## P1 direct-route access follow-up — 2026-12-07

The current browser reader was also unable to open seven P1 individual MyTower URLs (Health, Health Mastery, Standard Perks Bonus, Death Wave Health, Assist Module Bonus - Armor, Primary Module Bonus - Armor, and Recovery Package Max). This records a reader limitation only; it does not establish that the pages are missing, locked, or inaccessible in a normal browser. No new MyTower table rows were captured. Keep all 211 candidate counts and the 18-complete / 1-partial direct-table status unchanged. See the [route attempt log and Tower Hub category cross-check](LabBacklog-Crosswalk-2026-12-07.md#follow-up-capture-attempt-and-tower-hub-category-verification--2026-12-07).


## Version-aware discrepancy follow-up — 2026-12-07

See [Labs.md](Labs.md#version-aware-review-of-material-lab-time-discrepancies--2026-12-07) for the level-specific review of two previously known time conflicts:

- **Death Wave Cells Bonus:** pinned SDK 0.14.1 level 1 = 77:05:46; MyTower indexed page = 77:46:39; a separate generated SDK wiki explicitly labelled game v29.2.0 = 77:46:40. Keep these as versioned evidence, not a merged ladder.
- **Generator Effect Bans:** SDK 0.14.1 and Tower Hub agree at levels 1 and 3; level 2 differs by 37d 12h (SDK 162d 12h vs Tower Hub 125d). The source conflict remains unresolved.

This improves provenance and localizes the discrepancy; it does not change direct MyTower coverage (18 complete, 1 partial) or the 211-candidate detail-page backlog.


## Tower Hub detail-page fallback — selected backlog sample update — 2026-12-07

A focused external-reference pass added Tower Hub first-10-level tables for Health, Wall Health, Wall Fortification, Protector Health, Protector Damage Reduction, Chain Thunder, Chrono Field Reduction %, Chrono Field Range, Death Wave Health and Death Wave Coin Bonus, plus the complete one-level Chrono Field Damage Reduction row. Full transcriptions and per-source verification dates are in [Labs.md](Labs.md#tower-hub-detail-page-fallback--selected-backlog-sample-tables--2026-12-07).

These are Tower Hub reference rows, not MyTower observations. Most source pages expose only 10 rows of a longer table; the SDK appendix has the complete pinned per-level reference for the corresponding candidate. MyTower direct coverage remains 18 complete + 1 partial, and the 211-candidate capture backlog is unchanged.


### Additional P1 fallback rows — 2026-12-07

A second external-reference pass adds Tower Hub sample tables for Defense Absolute, Defense %, Dissonant Echo - Defense and Recovery Package Max. Together with the earlier batch, the selected fallback set now covers 15 MyTower backlog candidates: 11 P1, 2 P2 and 2 P3 (14 multi-level tables with first 10 rows retained, plus the complete one-level Chrono Field Damage Reduction table). Recovery Package Max is a search-index text capture because its page body could not be reopened. Full provenance and rows are in [Labs.md](Labs.md#additional-tower-hub-p1-fallback-tables--defense-echo-and-recovery--2026-12-07).

The 211 MyTower page-capture candidates and 18 complete + 1 partial direct-table count are unchanged.


## MyTower detail-route search retry — 2026-12-07

A site-restricted search retry for 10 P1 candidates surfaced the Lab EHP discovery page but no individual MyTower lab-detail tables. The result included save-derived account states; no personal values were copied. This does not prove the detail routes are absent and does not change the 18-complete / 1-partial direct coverage or 211-candidate backlog.


## SDK identity-only exceptions — 2026-12-07

Four of the 211 backlog candidates have SDK research identity/cap data but no per-level cost/time array in the pinned SDK hand catalogue: Overcharge Exponent Reducer (cap 30), Commander Radius (30), Saboteur Attack Speed (30) and Global Presets (1). These are unresolved data gaps, not zero-value or zero-duration rows. See the exact crosswalk rows in [LabBacklog-Crosswalk-2026-12-07.md](LabBacklog-Crosswalk-2026-12-07.md).
