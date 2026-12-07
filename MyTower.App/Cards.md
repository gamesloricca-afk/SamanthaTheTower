# MyTower.app — Cards

**Source theme:** Card detail pages, star progression, copies, gems, and Mastery  
**Inspection date:** 2026-12-05  
**Coverage:** Five card detail pages directly surfaced; this is not a complete card catalogue.

## Route family and page structure

The following individual routes were directly surfaced:

- [Critical Chance](https://mytower.app/cards/critical-chance)
- [Intro Sprint](https://mytower.app/cards/intro-sprint)
- [Berserker](https://mytower.app/cards/berserker)
- [Health Regen](https://mytower.app/cards/health-regen)
- [Land Mine Stun](https://mytower.app/cards/land-mine-stun)

The inspected detail pages expose rarity, Mastery cost in stones, card effect description, current star level, lifetime copies, gems spent on the card, star-level progression, cumulative copies, cumulative gems, and (where applicable) a Mastery name, description, and levels 0–9.

## Star progression observed

Critical Chance's own cumulative progression is:

| Star | Cumulative copies | Cumulative gems |
|---:|---:|---:|
| 1★ | 1 | 20 |
| 2★ | 3 | 60 |
| 3★ | 8 | 160 |
| 4★ | 16 | 320 |
| 5★ | 28 | 560 |
| 6★ | 48 | 960 |
| 7★ | 80 | 1,600 |

This progression was observed on Critical Chance and corroborated on other sample cards. Do not assume every card has the same per-star stat values or Mastery costs.

## Sample — Critical Chance

- Rarity: Common
- Mastery cost: 750 stones
- Description: increases critical chance by a flat percentage.
- Star values: 5, 6, 7, 8, 9, 10, 11 across 1★–7★.
- Mastery: Super Critical Chance; levels 0–9 show values 1–10.

Source: https://mytower.app/cards/critical-chance

## Sample — Intro Sprint

- Rarity: Rare
- Mastery cost: 1,250 stones
- Skips 10 waves at a time for the first configured number of waves, or up to the player's highest wave.
- A Boss spawns every wave during the effect.
- During Intro Sprint: no coins are earned, no modules or shards drop, Guardian does not fetch, and elites drop 20% of their cells; cash is earned normally.
- Star values: 20, 30, 40, 50, 60, 80, 100 for 1★–7★. Cumulative copies: 1, 4, 9, 17, 29, 49, 81. Cumulative gems: 20, 80, 180, 340, 580, 980, 1,620.
- Mastery: Warp Speed; levels 0–9 show 1.8, 3.6, 5.4, 7.2, 9, 10.8, 12.6, 14.4, 16.2, and 18.

Source: https://mytower.app/cards/intro-sprint

## Other inspected examples

- Berserker: Epic; Mastery cost 750 stones; its page describes damage gained from total damage absorbed this round, with a cap. Mastery is Viking Funeral.
- Health Regen: Common; Mastery cost 750 stones; its page lists Health Regen+ Mastery.
- Land Mine Stun: Rare; Mastery cost 1,000 stones; its page describes a 40% chance to stun non-Boss enemies; Mastery is Flashbang.

Sources:
- https://mytower.app/cards/berserker
- https://mytower.app/cards/health-regen
- https://mytower.app/cards/land-mine-stun

## Gaps

- Complete card route list not recovered.
- Not every card's star values, rarity, mastery cost, and Mastery table have been extracted.
- Card category/index page content was not readable in the current browser inspection.
- Do not infer uninspected card effects or Mastery values from other cards.


## Additional sample — Wave Accelerator

- Rarity: Epic
- Mastery cost: 1,000 stones
- Effect: reduces cooldown between waves.
- Star values: 30, 34, 38, 42, 46, 50, 54 across 1★–7★.
- Cumulative copies: 1, 4, 9, 17, 29, 49, 81.
- Cumulative gems: 20, 80, 180, 340, 580, 980, 1,620.
- Mastery: Spawn Accelerator; levels 0–9 show 110, 120, 130, 140, 150, 160, 170, 180, 190, 200.

Source: https://mytower.app/cards/wave-accelerator

This page shows a shared copy/gem progression with Intro Sprint, but the value progression and Mastery are card-specific. Continue to store each card's own table rather than infer its effect from rarity or star.


## Card interactions explicitly described by Ultimate Weapons Help

Source: https://mytower.app/help/ultimate-weapons (inspected 2026-12-05).

| Card / Mastery interaction | Help-described UW effect | Boundary |
|---|---|---|
| Ultimate Crit | Each eligible hit has the card's chance (Help gives 1%–3%) to be multiplied by Tower Crit Factor. For Chain Lightning, it rolls once per cast and applies to every bolt in that cast. | Help flags a Known Bugs note for Chain Lightning Ultimate Crit Mastery; do not infer the bug's current status |
| Super Tower + Super Tower Bonus lab | While active, multiplies five UW Damage stats and Spotlight Bonus by 35% of the card value, increased by 3% per Super Tower Bonus lab level. Spotlight can make the effect apply again to a UW hit on a lit enemy; Chain Lightning has additional stated multiplicative interactions. | Help statement; keep the described scopes separate |
| Area of Effect | Multiplies Smart Missile, Inner Land Mine, and Poison Swamp damage. Its Mastery also widens Smart Missile blast and Inner Mine blast radius. | Do not generalize to all UW damage |
| Intro Sprint | During Golden Combo payout, the coin lump is not paid during Intro Sprint, but the cash lump is. | This is a specific UW Plus interaction, not a complete Intro Sprint specification |

These interactions are cross-references only. The current card detail samples do not establish the complete star values, mastery values, or all card effects for these cards. Keep card-specific progression data in this file and the Help-derived interaction wording attributed to the Help article.

## Berserker — Mastery progression detail

**Source:** https://mytower.app/cards/berserker (indexed page snapshot, 2026-12-05).

- Rarity: Epic.
- Mastery cost shown: 750 stones.
- Card effect wording: increases damage by a multiple of total damage absorbed during the round, with a displayed cap of ×8 tower damage.
- Mastery name: **Viking Funeral**.
- The page describes the Mastery as increasing the damage cap from Berserk to ×500 for a limited time after Death Defy.

| Mastery level | Displayed value |
|---:|---:|
| 0 | 30 |
| 1 | 60 |
| 2 | 90 |
| 3 | 120 |
| 4 | 150 |
| 5 | 180 |
| 6 | 210 |
| 7 | 240 |
| 8 | 270 |
| 9 | 300 |

Keep the Mastery table distinct from the ordinary Berserker card star values. The indexed page does not establish the duration of the post-Death-Defy window in this excerpt, so no duration is added here. This is MyTower page content, not independent game verification.


## Full card catalogue cross-check — Tower Hub and TheTowerSDK 0.14.1 — 2026-12-06

The reference catalogue is now enumerated independently of the MyTower detail-page sample. Sources:
- Tower Hub Cards master page, last verified 2026-10-13: https://www.tower-hub.com/wiki/card
- Tower Hub individual card pages (Critical Chance and Intro Sprint, both last verified 2026-11-01).
- TheTowerSDK 0.14.1, pinned commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, file `src/data/cards/data.ts`.

### Reference catalogue: 32 cards

The table records SDK level-1 and level-7 values and SDK mastery labels; mastery stone costs are from Tower Hub's card master table. Values are raw displayed values; the unit/meaning is card-specific (percent, multiplier, duration, flat value). Do not compare raw numbers across different cards without their stat type.

| Card | Rarity | SDK L1 | SDK L7 | SDK mastery label | Tower Hub mastery cost (stones) |
|---|---|---:|---:|---|---:|
| Damage | Common | 1.5 | 4 | Damage+ | 750 |
| Attack Speed | Common | 1.25 | 2.15 | Attack Speed+ | 750 |
| Health | Common | 1.5 | 4 | Health+ | 750 |
| Health Regen | Common | 1.4 | 2.6 | Health Regen+ | 750 |
| Range | Common | 1.15 | 1.45 | Damage / Meter | 750 |
| Cash | Common | 1.2 | 2.4 | Elite Farming | 500 |
| Coins | Common | 1.15 | 1.45 | Coins+ | 1,250 |
| Slow Aura | Common | 13 | 31 | Slow Attack | 1,000 |
| Critical Chance | Common | 5 | 11 | Slow Attack* | 750 |
| Enemy Balance | Common | 1.3 | 1.9 | Elite Balance | 1,000 |
| Extra Defense | Common | 5 | 11 | Extra Defense+ | 1,000 |
| Fortress | Common | 1.3 | 2.2 | Fortress Walls | 750 |
| Free Upgrades | Rare | 4 | 10 | Locked Upgrade | 500 |
| Extra Orb | Rare | 0.3 | 0.9 | Coin Orb | 750 |
| Plasma Cannon | Rare | 30 | 54 | Elite Cannon | 1,250 |
| Critical Coin | Rare | 15 | 33 | Double Coins | 1,000 |
| Wave Skip | Rare | 9 | 19 | Double Wave Skip | 1,000 |
| Intro Sprint | Rare | 20 | 100 | Warp Speed | 1,250 |
| Land Mine Stun | Rare | 1.4 | 3.8 | Flashbang | 1,000 |
| Recovery Package Chance | Rare | 15 | 33 | Care Package | 1,000 |
| Cells | Rare | 2 | 14 | Cells+ | 1,000 |
| Death Ray | Epic | 2.3 | 4.9 | Enhanced Ray | 750 |
| Energy Net | Epic | 2.5 | 4.3 | Electrified Net | 750 |
| Super Tower | Epic | 2.5 | 5 | Ultimate Tower | 1,000 |
| Second Wind | Epic | 10 | 40 | Angel Wings | 1,000 |
| Demon Mode | Epic | 180 | 300 | Demon Revenge | 1,000 |
| Energy Shield | Epic | 20 | 8 | Repel | 1,000 |
| Wave Accelerator | Epic | 30 | 54 | Spawn Accelerator | 1,000 |
| Berserker | Epic | 0.8 | 1.4 | Viking Funeral | 750 |
| Ultimate Crit | Epic | 1 | 3 | Ultimate Crit+ | 750 |
| Nuke | Epic | 25 | 100 | Radiation | 750 |
| Area of Effect | Epic | 5 | 25 | Blast Zone | 1,000 |

**Catalogue count:** 32 cards = 12 Common + 9 Rare + 11 Epic. The pinned SDK `CARD_TEMPLATES` count is 32 and its rarity grouping is derived from the templates. Tower Hub's master page also lists 32 cards and the same rarity counts. This closes the *reference catalogue* count, not MyTower's direct-page capture coverage.

*SDK metadata anomaly:* the SDK `Critical Chance` card object labels `masteryName` as `Slow Attack`, the same label used by Slow Aura. However, the same object's mastery description says it increases Crit Chance, Super Crit Chance and Super Crit Factor; MyTower's Critical Chance page names the mastery **Super Critical Chance**, and Tower Hub's Critical Chance page confirms those three affected stats but does not show a mastery name in the captured text. Treat the SDK mastery label as a likely metadata naming defect, not as evidence that Critical Chance and Slow Aura share a mastery.

### Shared card acquisition and slot economics

| Item | Reconciled reference |
|---|---:|
| Card pull cost | 20 gems |
| Copies to reach 7★ | 80 |
| Gems represented by 80 pulls | 1,600 |
| Star cumulative copies | 1, 3, 8, 16, 28, 48, 80 |
| Star cumulative gems | 20, 60, 160, 320, 560, 960, 1,600 |
| Rarity chance in SDK | Common 80%, Rare 17%, Epic 3% |
| Gem-purchased slots | 22 |
| Total cost for 22 slots | 58,400 gems |
| Additional Harmony Vault slots | 6 |
| Maximum slots including Vault | 28 |

Tower Hub notes that maxed cards leave the draw pool; the 80/17/3 split is the base rarity chance, not a fixed per-card probability for every account state. The 1,600-gem figure is the value of 80 card pulls, not a guarantee that 1,600 gems will produce 80 copies of one selected card while other cards remain unmaxed.

### MyTower sample vs reference status

| MyTower page sample | Direct MyTower detail data in this file | SDK/Tower Hub comparison |
|---|---|---|
| Critical Chance | Star values 5–11; mastery effect values 1–10; mastery cost 750 stones | Card values and mastery effect values match SDK and Tower Hub. MyTower mastery name differs from SDK metadata label. |
| Intro Sprint | Star values 20–100; mastery values x1.8–x18; copy/gem progression also recorded | Star and mastery values match SDK and Tower Hub. The recorded MyTower cumulative copy figures conflict from 2★ onward; see discrepancy below. |
| Berserker | Effect description/cap and Viking Funeral mastery values 30–300 | Mastery values match SDK. Preserve ordinary card-star effect values separately from Mastery values. |
| Health Regen | Common rarity; mastery name Health Regen+; 750-stone cost | SDK catalogue supports rarity, L1/L7 values and mastery label; full MyTower detail table remains a sample only. |
| Land Mine Stun | Rare rarity; 40% stun chance; mastery Flashbang; 1,000-stone cost | SDK catalogue supports rarity, L1/L7 values and mastery label. |
| Wave Accelerator | Epic rarity; L1–L7 values 30–54; mastery Spawn Accelerator values 110–200 | Values and mastery label match SDK catalogue. |

### Explicit discrepancy: Intro Sprint copy progression

The Intro Sprint subsection above currently records cumulative copies as **1, 4, 9, 17, 29, 49, 81** and cumulative gems as **20, 80, 180, 340, 580, 980, 1,620**. That sequence conflicts with:
- MyTower's own Critical Chance progression recorded earlier in this file: **1, 3, 8, 16, 28, 48, 80**;
- Tower Hub's card cost table: 1, 3, 8, 16, 28, 48, 80 copies and 20, 60, 160, 320, 560, 960, 1,600 gems;
- SDK `CARD_MAX_COPIES = 80`.

Therefore, do not silently reuse the Intro Sprint copy figures as the universal progression, and do not overwrite the historical MyTower transcription without a fresh source capture. The most likely explanations are a MyTower indexed extraction/transcription error or a route-specific display anomaly; the evidence currently does not decide which. The reference progression is 80 total copies / 1,600 gems.

### Completeness and audit disposition

| Audit dimension | Status |
|---|---|
| Tower Hub + SDK card catalogue | **32/32 reference entries cross-checked** |
| Rarity distribution | **12/9/11 matches** |
| SDK L1/L7 values and mastery labels | **32/32 extracted from pinned SDK templates** |
| Tower Hub mastery stone costs | **32/32 transcribed from master table** |
| MyTower direct card detail pages | **6 samples recorded; not a full route inventory** |
| MyTower full card catalogue/index | **Still not recovered** |
| All MyTower mastery pages and every level table | **Not complete** |
| Card-copy discrepancy | **Open: Intro Sprint snapshot conflicts with 80-copy reference** |

**Disposition:** the reference-side Card catalogue is complete for this pinned source comparison. The MyTower-only Cards audit remains partial. No unobserved MyTower page data have been filled from SDK or Tower Hub.


## Cells card and newer Tower Hub card-index snapshot — 2026-12-07

The current Tower Hub indexed Cards result describes **32 cards**, including the Rare **Cells** card. Its dedicated Cells result states that the card unlocks at Tier 4, Wave 40; gives a flat +2 to +14 Cells per Elite kill across card levels 1–7 (after all other multipliers); and lists Cells+ mastery at 1,000 stones. The Cells mastery values are 1.05× at mastery level 0, then 1.08×, 1.11×, 1.14×, 1.17×, 1.20×, 1.23×, 1.26×, 1.29× and 1.32× at level 9.

| Cells+ mastery level | Value |
|---:|---:|
| 0 (unlock) | 1.05× |
| 1 | 1.08× |
| 2 | 1.11× |
| 3 | 1.14× |
| 4 | 1.17× |
| 5 | 1.20× |
| 6 | 1.23× |
| 7 | 1.26× |
| 8 | 1.29× |
| 9 | 1.32× |

The pinned SDK 0.14.1 `src/data/cards/data.ts` matches the Cells rarity, base card values, mastery name and all ten mastery values. The SDK source comment says the +2 to +14 flat Cells card effect applies **after all other multipliers**, and warns not to add it before multipliers. The mastery values are indexed 0–9: unlocking the mastery grants level 0, while the nine Mastery Lab levels advance levels 1–9. This agrees with the SDK's `CardTemplate` type and its tests.

### Preserve the Tower Hub Cards page snapshots separately

| Snapshot | Headline / visible state | What it means |
|---|---|---|
| Current indexed result, retrieved 2026-12-07 | 32 cards; includes Cells; 32-card masteries catalogue | Newer indexed card catalogue snapshot used for the reference cross-check |
| Opened Tower Hub Cards HTML | Last verified 2026-07-29; text says 31 cards / 49,600 Gems to max; milestone list omits Cells | Older HTML page snapshot; do not silently replace it or treat it as the current 32-card catalogue |
| Opened Tower Hub Card Masteries HTML | Last verified 2026-07-29; mastery overview says 31 rows | Older HTML mastery snapshot; the search-index result from 2026-11-01 says 32 masteries |

At 80 copies / 1,600 Gems per card, 31 cards imply 49,600 Gems and 32 cards imply 51,200 Gems. These are arithmetic consequences of the corresponding catalogue counts, not competing card prices. The older 31-card HTML page and newer 32-card indexed result are separate source snapshots. The older page also omits Cells from its milestone-locked card list, whereas the current indexed Cells result places it at Tier 4, Wave 40. Preserve this source delta until the live Tower Hub page is refreshed consistently.

### MyTower capture boundary

A new direct-page-open attempt for `/cards`, `/cards/cells` and `/cards/critical-chance` returned access errors. This does not prove the routes are missing or inaccessible in an ordinary browser. The Cells card and mastery rows above are SDK/Tower Hub reference data only; they do not fill a missing MyTower direct detail capture. The existing six MyTower sample pages and the Intro Sprint / Wave Accelerator copy-progression discrepancy remain as documented above.

Sources:
- [Tower Hub Cards — current indexed result](https://www.tower-hub.com/wiki/card)
- [Tower Hub Cells card — current indexed result](https://www.tower-hub.com/wiki/card/cards-cells)
- [Tower Hub Cards HTML snapshot](https://www.tower-hub.com/wiki/card/cards)
- [Tower Hub Card Masteries HTML snapshot](https://www.tower-hub.com/wiki/card/card-masteries)
- [SDK card templates — pinned 0.14.1](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/cards/data.ts)
- [SDK card template types](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/cards/types.ts)


## Complete SDK card and mastery level ladders — pinned 0.14.1 — 2026-12-07

The preceding 32-card crosswalk records level-1 and level-7 endpoints. This table fills the missing intermediate levels and all ten mastery effect values from the pinned SDK source. It is a complete **SDK reference table**, not a claim that MyTower exposed all 32 card routes or that Tower Hub's older HTML snapshot contained all 32.

**Provenance:** `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, `src/data/cards/data.ts`; schema: `src/data/cards/types.ts`. The SDK defines seven card levels (L1–L7), nine Mastery Lab levels (M1–M9), and ten mastery effects (M0–M9), because unlocking a mastery grants M0 before any lab research. Values retain the SDK's raw numeric representation; interpret them using the two type columns. Percent values are percentage points where the card/mastery type is `percent`; `multi` values are multipliers; `duration` values are seconds; `flat` values are raw counts or flat values.

| Card | Rarity | Card value type | L1 / L2 / L3 / L4 / L5 / L6 / L7 | Mastery | Mastery value type | M0 / M1 / M2 / M3 / M4 / M5 / M6 / M7 / M8 / M9 |
|---|---|---|---|---|---|---|---|
| Damage | common | multi | 1.5 / 2 / 2.4 / 2.8 / 3.2 / 3.6 / 4 | Damage+ | multi | 1.4 / 1.8 / 2.2 / 2.6 / 3 / 3.4 / 3.8 / 4.2 / 4.6 / 5 |
| Attack Speed | common | multi | 1.25 / 1.4 / 1.55 / 1.7 / 1.85 / 2 / 2.15 | Attack Speed+ | multi | 1.03 / 1.06 / 1.09 / 1.12 / 1.15 / 1.18 / 1.21 / 1.24 / 1.27 / 1.3 |
| Health | common | multi | 1.5 / 2 / 2.4 / 2.8 / 3.2 / 3.6 / 4 | Health+ | multi | 1.2 / 1.4 / 1.6 / 1.8 / 2 / 2.2 / 2.4 / 2.6 / 2.8 / 3 |
| Health Regen | common | multi | 1.4 / 1.6 / 1.8 / 2 / 2.2 / 2.4 / 2.6 | Health Regen+ | multi | 1.4 / 1.8 / 2.2 / 2.6 / 3 / 3.4 / 3.8 / 4.2 / 4.6 / 5 |
| Range | common | multi | 1.15 / 1.2 / 1.25 / 1.3 / 1.35 / 1.4 / 1.45 | Damage / Meter | multi | 1.2 / 1.4 / 1.6 / 1.8 / 2 / 2.2 / 2.4 / 2.6 / 2.8 / 3 |
| Cash | common | multi | 1.2 / 1.4 / 1.6 / 1.8 / 2 / 2.2 / 2.4 | Elite Farming | percent | 0.4 / 0.8 / 1.2 / 1.6 / 2 / 2.24 / 2.8 / 3.2 / 3.6 / 4 |
| Coins | common | multi | 1.15 / 1.2 / 1.25 / 1.3 / 1.35 / 1.4 / 1.45 | Coins+ | multi | 1.03 / 1.06 / 1.09 / 1.12 / 1.15 / 1.18 / 1.21 / 1.24 / 1.27 / 1.3 |
| Slow Aura | common | percent | 13 / 16 / 19 / 22 / 25 / 28 / 31 | Slow Attack | percent | 5 / 10 / 15 / 20 / 25 / 30 / 35 / 40 / 45 / 50 |
| Critical Chance | common | percent | 5 / 6 / 7 / 8 / 9 / 10 / 11 | Slow Attack | percent | 1 / 2 / 3 / 4 / 5 / 6 / 7 / 8 / 9 / 10 |
| Enemy Balance | common | multi | 1.3 / 1.4 / 1.5 / 1.6 / 1.7 / 1.8 / 1.9 | Elite Balance | percent | 6 / 12 / 18 / 24 / 30 / 36 / 42 / 48 / 54 / 60 |
| Extra Defense | common | percent | 5 / 6 / 7 / 8 / 9 / 10 / 11 | Extra Defense+ | percent | 0.7 / 1.4 / 2.1 / 2.8 / 3.5 / 4.2 / 4.9 / 5.6 / 6.3 / 7 |
| Fortress | common | multi | 1.3 / 1.45 / 1.6 / 1.75 / 1.9 / 2.05 / 2.2 | Fortress Walls | duration | 10 / 20 / 30 / 40 / 50 / 60 / 70 / 80 / 90 / 100 |
| Free Upgrades | rare | percent | 4 / 5 / 6 / 7 / 8 / 9 / 10 | Locked Upgrade | flat | 1 / 2 / 3 / 4 / 5 / 6 / 7 / 8 / 9 / 10 |
| Extra Orb | rare | flat | 0.3 / 0.4 / 0.5 / 0.6 / 0.7 / 0.8 / 0.9 | Coin Orb | multi | 1.04 / 1.08 / 1.12 / 1.16 / 1.2 / 1.24 / 1.28 / 1.32 / 1.36 / 1.4 |
| Plasma Cannon | rare | percent | 30 / 34 / 38 / 42 / 46 / 50 / 54 | Elite Cannon | percent | 5 / 10 / 15 / 20 / 25 / 30 / 35 / 40 / 45 / 50 |
| Critical Coin | rare | percent | 15 / 18 / 21 / 24 / 27 / 30 / 33 | Double Coins | percent | 10 / 20 / 30 / 40 / 50 / 60 / 70 / 80 / 90 / 100 |
| Wave Skip | rare | percent | 9 / 10 / 11 / 13 / 15 / 17 / 19 | Double Wave Skip | percent | 10 / 15 / 20 / 25 / 30 / 35 / 40 / 45 / 50 / 55 |
| Intro Sprint | rare | flat | 20 / 30 / 40 / 50 / 60 / 80 / 100 | Warp Speed | multi | 1.8 / 3.6 / 5.4 / 7.2 / 9 / 10.8 / 12.6 / 14.4 / 16.2 / 18 |
| Land Mine Stun | rare | duration | 1.4 / 1.8 / 2.2 / 2.6 / 3 / 3.4 / 3.8 | Flashbang | percent | 2.7 / 5.4 / 8.1 / 10.8 / 13.5 / 16.2 / 18.9 / 21.6 / 24.3 / 27 |
| Recovery Package Chance | rare | percent | 15 / 18 / 21 / 24 / 27 / 30 / 33 | Care Package | percent | 0.4 / 0.8 / 1.2 / 1.4 / 1.8 / 2.4 / 2.8 / 3.2 / 3.6 / 4 |
| Cells | rare | flat | 2 / 4 / 6 / 8 / 10 / 12 / 14 | Cells+ | multi | 1.05 / 1.08 / 1.11 / 1.14 / 1.17 / 1.2 / 1.23 / 1.26 / 1.29 / 1.32 |
| Death Ray | epic | duration | 2.3 / 2.7 / 3.1 / 3.5 / 3.9 / 4.4 / 4.9 | Enhanced Ray | percent | 5 / 10 / 15 / 20 / 25 / 30 / 35 / 40 / 45 / 50 |
| Energy Net | epic | duration | 2.5 / 2.8 / 3.1 / 3.4 / 3.7 / 4 / 4.3 | Electrified Net | multi | 2 / 4 / 6 / 8 / 10 / 12 / 14 / 16 / 18 / 20 |
| Super Tower | epic | multi | 2.5 / 2.9 / 3.3 / 3.7 / 4.1 / 4.5 / 5 | Ultimate Tower | duration | 3 / 6 / 9 / 12 / 15 / 18 / 21 / 24 / 27 / 30 |
| Second Wind | epic | duration | 10 / 15 / 20 / 25 / 30 / 35 / 40 | Angel Wings | multi | 1.9 / 2.8 / 3.7 / 4.6 / 5.5 / 6.4 / 7.3 / 8.2 / 9.1 / 10 |
| Demon Mode | epic | duration | 180 / 200 / 220 / 240 / 260 / 280 / 300 | Demon Revenge | multi | 1.5 / 2 / 2.5 / 3 / 3.5 / 4 / 4.5 / 5 / 5.5 / 6 |
| Energy Shield | epic | duration | 20 / 18 / 16 / 14 / 12 / 10 / 8 | Repel | percent | 5 / 10 / 15 / 20 / 25 / 30 / 35 / 40 / 45 / 50 |
| Wave Accelerator | epic | percent | 30 / 34 / 38 / 42 / 46 / 50 / 54 | Spawn Accelerator | percent | 110 / 120 / 130 / 140 / 150 / 160 / 170 / 180 / 190 / 200 |
| Berserker | epic | percent | 0.8 / 0.9 / 1 / 1.1 / 1.2 / 1.3 / 1.4 | Viking Funeral | duration | 30 / 60 / 90 / 120 / 150 / 180 / 210 / 240 / 270 / 300 |
| Ultimate Crit | epic | percent | 1 / 1.33 / 1.66 / 2 / 2.33 / 2.66 / 3 | Ultimate Crit+ | percent | 0.3 / 0.7 / 1 / 1.3 / 1.7 / 2 / 2.3 / 2.7 / 3 / 3.3 |
| Nuke | epic | percent | 25 / 35 / 45 / 55 / 65 / 80 / 100 | Radiation | percent | 5 / 10 / 15 / 20 / 25 / 30 / 35 / 40 / 45 / 50 |
| Area of Effect | epic | percent | 5 / 8 / 11 / 14 / 17 / 20 / 25 | Blast Zone | percent | 2.5 / 5 / 7.5 / 10 / 12.5 / 15 / 17.5 / 20 / 22.5 / 25 |

### Shared Card Mastery Lab time and coin costs — Tower Hub opened HTML snapshot

Tower Hub's opened Cards HTML page (last verified 2026-07-29) states that all card Mastery Labs share the same nine research costs and times. The rows below are transcribed from that page, not derived from the SDK.

| Mastery Lab level | Research time | Coin cost |
|---:|---|---:|
| 1 | 20d 20h 0m 0s | 1.10q |
| 2 | 31d 6h 0m 0s | 1.30q |
| 3 | 41d 16h 0m 0s | 2.00q |
| 4 | 52d 2h 0m 0s | 3.40q |
| 5 | 62d 12h 0m 0s | 5.60q |
| 6 | 72d 22h 0m 0s | 7.70q |
| 7 | 83d 8h 0m 0s | 9.10q |
| 8 | 93d 18h 0m 0s | 9.80q |
| 9 | 104d 4h 0m 0s | 10.00q |

This nine-row cost table is separate from the ten mastery effect values in the SDK table above. In particular, M0 is granted on unlock and has no Mastery Lab research cost.

### Tower Hub card source-version boundary

The opened Tower Hub Cards HTML page says 31 cards, 49,600 Gems to max, and 31 mastery rows (last verified 2026-07-29). The current indexed Cards result says 32 cards and includes Cells; the current indexed Cells page supplies the Cells card's Tier 4 Wave 40 unlock and Cells+ mastery. Therefore:
- The SDK table above has 32 card records, including Cells.
- The opened Tower Hub HTML snapshot remains a 31-card historical snapshot.
- The newer indexed Tower Hub catalogue is 32 cards, but the opened HTML table does not expose the complete 32-row mastery matrix.
- Tower Hub's opened mastery overview displays only its first 10 rows in the readable capture; it is not sufficient to independently verify all 32 mastery ladders.
- The Cells mastery is separately cross-checked against Tower Hub's indexed page; other full M0–M9 ladders in this appendix are SDK-sourced unless a MyTower sample above independently captures them.

Sources:
- [Pinned SDK card data](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/cards/data.ts)
- [Pinned SDK card types](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/cards/types.ts)
- [Tower Hub Cards HTML snapshot](https://www.tower-hub.com/wiki/card/cards)
- [Tower Hub current indexed Cards page](https://www.tower-hub.com/wiki/card)
- [Tower Hub Cells card](https://www.tower-hub.com/wiki/card/cards-cells)
