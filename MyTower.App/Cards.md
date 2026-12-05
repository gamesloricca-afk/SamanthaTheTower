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
