# Enemies and Mechanics

**Document ID:** ENEMIES-MECHANICS-DOCUMENT-001  
**Status:** Staged reference documentation  
**Scope:** All 13 enemy types and every interaction row in the supplied Enemy Effects matrix  
**Primary in-repository references:** [Enemies.md](./Enemies.md), [Battle-Conditions.md](./Battle-Conditions.md), [Enemies and Waves](./Enemies%20and%20Waves.md)

## 1. Purpose and reading rules

This document explains how the Tower's mechanics interact with each enemy type. It covers the five mechanic groups in the source matrix: Tower, Cards, Ultimate Weapons, Bots, and Guardian.

The status terms mean:

- **Affected (✓):** the mechanic affects the enemy as described.
- **Partly affected (◐):** the mechanic has a restricted, reduced, conditional, or otherwise incomplete effect. The relevant restriction is stated in the enemy entry where the source documentation specifies it.
- **Not affected (✕):** the mechanic does not affect the enemy in the relevant way.
- **Dot marker (•):** the supplied matrix marks this cell for additional detail. The dot is retained in the cross-reference matrix. It is not a fourth effectiveness status and does not, by itself, mean partial effect.

A mechanic can have a ✓ status while still having a special rule (for example, an effect can work but be subject to a particular condition). Conversely, some detailed rules are more specific than the compact matrix. Read the per-enemy notes together with the matrix.

### Ultimate-condition view

The normal interaction status is the baseline. The Ultimate-condition view applies each enemy's own Ultimate Battle Condition only to that enemy's column: Tank's Ultimate to Tank, Boss's Ultimate to Boss, and so on. It does not apply one enemy's Ultimate to every column.

Where the documented Ultimate changes a mechanic interaction, that change is called out in the relevant enemy section. If the Ultimate changes enemy behaviour but leaves the interaction list unchanged, that is stated explicitly. The supplied matrix's dot markers are reproduced in the matrix appendix; the original interactive tooltip text associated with those dots was not included in the supplied table and is therefore not invented here.

## 2. Mechanics covered

### Tower
1. Tower shots
2. Knockback
3. Rend Armor
4. Thorns
5. Shockwave push
6. Land Mines

### Cards
7. Orbs
8. Death Ray
9. Nuke
10. Plasma Cannon
11. Energy Net
12. Land Mine Stun
13. Slow Aura

### Ultimate Weapons
14. Chain Lightning
15. Smart Missiles
16. Death Wave
17. Chrono Field
18. Inner Land Mines
19. Inner Mine Stun
20. Poison Swamp
21. Swamp Stun
22. Black Hole
23. The Dome

### Bots
24. Flame Bot
25. Thunder Bot stun
26. Thunder Bot slow
27. Amplify Bot

### Guardian
28. Guardian Attack
29. Guardian Ally
30. Guardian Bounty

**Important scope note:** The supplied interaction matrix contains 30 named mechanics, counting The Dome. Golden Tower, Golden Bot, Bot Bot, Fetch/Summon/Scout chips, and module effects are outside that matrix. They are not assigned interaction statuses in this document.

---

## 3. Enemy profiles and complete interaction explanations

Each profile gives the enemy's role and behaviour, then accounts for all 30 mechanics. “Affected” does not necessarily mean that the effect kills the enemy or applies full damage; qualifications are written explicitly.

## 3.1 Basic

**Role and behaviour.** Basic is the common spawn-table enemy. It walks toward the wall and then the Tower, attacking in melee every 2 seconds. Its successive attacks become 4% stronger. Its baseline health and contact damage are each 1× the wave base, before applicable labs.

**Tower**
- **Tower shots — Affected:** ordinary Tower shots hit Basic.
- **Knockback — Affected:** knockback pushes Basic.
- **Rend Armor — Affected:** Rend Armor can reduce its armor.
- **Thorns — Affected:** its melee contact can trigger Thorns damage.
- **Shockwave push — Affected:** Shockwave can push it.
- **Land Mines — Affected:** it can take Land Mine damage.

**Cards**
- **Orbs — Affected:** contact with an Orb destroys Basic. Under Orb Resistance, the Orb instead removes the resistance-adjusted share of its maximum health. A Basic inside a Protector's bubble is safe from Orbs.
- **Death Ray — Affected:** contact with Death Ray destroys Basic. Under Death Ray Resistance, it instead removes the resistance-adjusted share of maximum health. Inside a Protector's bubble, only Death Ray card-mastery damage applies.
- **Nuke — Affected:** Nuke affects Basic.
- **Plasma Cannon — Not affected:** Plasma Cannon does not affect Basic.
- **Energy Net — Not affected:** Energy Net does not affect Basic.
- **Land Mine Stun — Affected:** Land Mine Stun can stun Basic.
- **Slow Aura — Affected:** Slow Aura can slow Basic.

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected:** its slow can affect Basic.
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected.**
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected.**
- **Black Hole — Affected:** Basic can be captured and affected by Black Hole.
- **The Dome — Affected:** The Dome blocks Basic's hits on the Tower and the wall.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Affected.**
- **Thunder Bot slow — Affected.**
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Affected.**
- **Guardian Bounty — Not affected:** Guardian Bounty does not affect Basic.

**Basic's Ultimate.** A spawning Basic can be replaced by a Fast, Tank, Ranged, Boss, or Protector according to the condition's effective level and spawn chances. If the enemy remains a Basic, its interaction list above is unchanged.

## 3.2 Fast

**Role and behaviour.** Fast appears in the spawn table and can also escort a Saboteur fleet. It moves about twice as fast as Basic, with additional speed scaling from wave 100, and attacks in melee like Basic. The Fast Enemy Speed lab slows it. Its baseline health and contact damage are each 1× the wave base.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Affected.**
- **Rend Armor — Affected.**
- **Thorns — Affected:** melee contact can trigger Thorns, subject to Fast's Ultimate below.
- **Shockwave push — Affected.**
- **Land Mines — Affected.**

**Cards**
- **Orbs — Affected:** Orb contact destroys Fast; under Orb Resistance it removes the applicable share of maximum health. It is safe from Orbs inside a Protector bubble.
- **Death Ray — Affected:** Death Ray contact destroys Fast; under Death Ray Resistance it removes the applicable share of maximum health. Inside a Protector bubble, only card-mastery damage applies.
- **Nuke — Affected.**
- **Plasma Cannon — Not affected.**
- **Energy Net — Not affected.**
- **Land Mine Stun — Affected.**
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected.**
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected.**
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected.**
- **Black Hole — Affected** in the baseline state.
- **The Dome — Affected:** its hits on the Tower and wall are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Affected.**
- **Thunder Bot slow — Affected.**
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Affected.**
- **Guardian Bounty — Affected.**

**Fast's Ultimate.** Each Fast links nearby enemies (up to the condition's level-based link count); linked enemies move at that Fast's speed. While the Ultimate is active, ordinary Fast enemies are treated as Bosses for several mechanics:
- **Thorns:** deals half damage.
- **Orbs:** cannot kill Fast outright; instead, it loses the share of maximum health specified by the Orbs Boss Hit lab. Without that lab's contribution, Orbs do not remove health through this rule.
- **Death Ray:** ignored; it does not affect Fast while the Ultimate is active.
- **Black Hole:** cannot capture Fast while the Ultimate is active.
- **Thunder Bot slow:** the lingering slow after Fast leaves the field is weakened by 1% per level of Fast's Ultimate; no lab reduces that level.
- The remaining interactions are unchanged from the baseline list.

## 3.3 Tank

**Role and behaviour.** Tank appears in the spawn table and can escort a Commander fleet. It moves at about half Basic's speed and has greater mass, so knockback moves it less. It attacks in melee. Its baseline health is 5× the wave base and contact damage is 1×.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Affected:** it can be pushed, but its greater mass reduces the distance.
- **Rend Armor — Affected.**
- **Thorns — Affected:** melee contact can trigger Thorns; Tank's Ultimate reduces this damage while active.
- **Shockwave push — Affected** in the baseline state.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Affected:** Orb contact destroys Tank; under Orb Resistance it removes the applicable share of maximum health. It is safe from Orbs inside a Protector bubble.
- **Death Ray — Affected:** Death Ray contact destroys Tank; under Death Ray Resistance it removes the applicable share of maximum health. Inside a Protector bubble, only card-mastery damage applies.
- **Nuke — Affected.**
- **Plasma Cannon — Not affected.**
- **Energy Net — Not affected.**
- **Land Mine Stun — Affected** in the baseline state.
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected.**
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected.**
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected.**
- **Black Hole — Affected** in the baseline state.
- **The Dome — Affected:** its hits on the Tower and wall are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Affected.**
- **Thunder Bot slow — Affected.**
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Affected** in the baseline state.
- **Guardian Bounty — Affected** in the baseline state.

**Tank's Ultimate.** The condition runs in shared windows lasting effective level × 3 seconds in each 300-second cycle. During a window, Tanks are treated as Bosses and stop at the line where Ranged enemies stop to fire when the Ranged Distance / Ranged Damage trade-off perk is taken. Ranged Enemy Range lab and vault node also move that line; the perk itself does not move it. Their health, speed, damage, and coins do not change.
- **Knockback:** does not push Tank during the window.
- **Thorns:** deals half damage while the Ultimate is active.
- **Shockwave push:** does not push Tank during the window.
- **Orbs:** cannot kill Tank outright; it loses only the maximum-health share specified by Orbs Boss Hit.
- **Death Ray:** ignored during the window.
- **Land Mine Stun:** does not stun Tank during the window.
- **Black Hole:** cannot capture Tank during the window. A Tank already inside is captured again when the window closes.
- **Guardian Ally and Guardian Bounty:** neither affects Tank during the window.
- Other interactions remain as in the baseline list.

## 3.4 Ranged

**Role and behaviour.** Ranged appears in the spawn table and can escort an Overcharge fleet. It stops at its firing distance and shoots every 2.5 seconds, with a 0.5-second wind-up before its first shot. Its shots do not gain the Basic enemy's 4% attack ramp. The Ranged Enemy Range lab shortens its firing distance. Baseline health and contact damage are each 1× the wave base.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Affected.**
- **Rend Armor — Affected.**
- **Thorns — Affected:** its contact with the Tower can trigger Thorns; Ranged's Ultimate halves Thorns damage while active.
- **Shockwave push — Affected.**
- **Land Mines — Affected.**

**Cards**
- **Orbs — Affected:** Orb contact destroys Ranged; under Orb Resistance it removes the applicable share of maximum health. It is safe from Orbs inside a Protector bubble.
- **Death Ray — Affected:** Death Ray contact destroys Ranged; under Death Ray Resistance it removes the applicable share of maximum health. Inside a Protector bubble, only card-mastery damage applies.
- **Nuke — Affected.**
- **Plasma Cannon — Not affected.**
- **Energy Net — Not affected.**
- **Land Mine Stun — Affected.**
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected.**
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected.**
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected.**
- **Black Hole — Affected** in the baseline state.
- **The Dome — Affected:** its shots are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Affected.**
- **Thunder Bot slow — Affected.**
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Affected.**
- **Guardian Bounty — Affected.**

**Ranged's Ultimate.** A Ranged hit silences the Tower for a duration based on the condition's effective level; the Tower stops shooting, while weapons and bots continue. While the Ultimate is active, ordinary Ranged enemies are treated as Bosses for these interactions:
- **Thorns:** half damage.
- **Orbs:** cannot kill Ranged outright; it loses only the maximum-health share specified by Orbs Boss Hit.
- **Death Ray:** ignored.
- **Black Hole:** cannot capture Ranged.
- The remaining interactions are unchanged from the baseline list.

## 3.5 Protector

**Role and behaviour.** Protectors appear from Tier 2 onward, with at most one spawning per wave and at most 10 alive at once. A Protector shields nearby enemies in its bubble. Enemies inside the bubble, and the Protector itself, take 60% of normal damage (with the Protector Damage Reduction lab increasing the reduction). Orbs never damage enemies protected by the bubble. A Protector attacks in melee. Its baseline health is 0.6× the wave base; contact damage is 1×.

**Tower**
- **Tower shots — Affected:** the Protector can be hit, but its damage reduction applies.
- **Knockback — Affected** in the baseline state.
- **Rend Armor — Affected.**
- **Thorns — Partly affected:** it takes 70% of the usual Thorns damage; the Protector Damage Reduction lab raises the reduction. The same reduction applies to enemies inside its bubble.
- **Shockwave push — Affected** in the baseline state.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Not affected:** Orbs never hurt a Protector.
- **Death Ray — Partly affected:** only Death Ray card-mastery damage applies, as a share of maximum health.
- **Nuke — Affected.**
- **Plasma Cannon — Not affected.**
- **Energy Net — Not affected.**
- **Land Mine Stun — Affected** in the baseline state.
- **Slow Aura — Affected** in the baseline state.

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected** in the baseline state.
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected** in the baseline state.
- **Poison Swamp — Affected** in the baseline state.
- **Swamp Stun — Affected** in the baseline state.
- **Black Hole — Affected** in the baseline state.
- **The Dome — Affected:** its hits on the Tower and wall are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Affected** in the baseline state.
- **Thunder Bot slow — Affected** in the baseline state.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Affected** in the baseline state.
- **Guardian Bounty — Affected** in the baseline state.

**Protector's Ultimate.** It runs in shared windows lasting effective level × 3 seconds in each 300-second cycle. During a window, Protectors and enemies inside their bubbles, except Vampires and Rays, move at a fixed speed equal to a wave-1 Basic's speed. The fixed speed overrides their normal speed and ignores slows.
- **Knockback and Shockwave push:** the Protector and enemies inside its bubble cannot be knocked back or pushed during the window. The no-push rule also applies to a Vampire inside the bubble.
- **Thorns:** the Protector takes half of its normal 70%-adjusted Thorns damage while the window is active.
- **Land Mine Stun, Inner Mine Stun, Swamp Stun, and Thunder Bot stun:** the stun can land, but the fixed-speed rule keeps the affected enemy moving.
- **Slow Aura, Chrono Field, and Thunder Bot slow:** the fixed speed ignores the slow.
- **Poison Swamp:** the Protector takes the damage but not the slow during the window.
- **Black Hole:** the Protector and enemies in its bubble can be held by Black Hole but take no Black Hole damage during the window.
- **Guardian Ally and Guardian Bounty:** do not affect the Protector during the window.
- Orbs never hurt shielded enemies, whether or not the Ultimate window is active. The Protector Ultimate's bubble rules extend to protected enemies: all except Vampires and Rays use the fixed speed; none can be knocked back or Shockwave-pushed; and none take Black Hole damage.

## 3.6 Boss

**Role and behaviour.** A Boss arrives on every wave divisible by 10, with frequency increased by More Bosses. It is slow, heavy, and attacks in melee. Its baseline health is 20× the wave base and contact damage is 1×. Bosses can also drop reroll shards and Common or Rare modules under the documented drop rules.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Not affected:** Boss is never knocked back.
- **Rend Armor — Affected.**
- **Thorns — Partly affected:** Boss takes half Thorns damage.
- **Shockwave push — Not affected:** Boss is not pushed. The Anti-Cube Portal module's damage boost still applies.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Partly affected:** each Orb contact removes only the maximum-health share specified by the Orbs Boss Hit lab; without that lab's contribution, Orbs do not damage Boss.
- **Death Ray — Not affected.**
- **Nuke — Affected.**
- **Plasma Cannon — Affected.**
- **Energy Net — Affected.**
- **Land Mine Stun — Not affected.**
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected.**
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected:** Boss can be stunned by Inner Mine Stun.
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected:** Boss can be stunned by Swamp Stun.
- **Black Hole — Not affected:** Boss is never captured and therefore takes no Black Hole damage.
- **The Dome — Affected:** its hits on the Tower and wall are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Not affected.**
- **Thunder Bot slow — Partly affected:** full slow applies while Boss is inside the field; the lingering slow after it leaves is one quarter as strong.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Partly affected:** Boss takes half Guardian Attack damage.
- **Guardian Ally — Not affected.**
- **Guardian Bounty — Not affected.**

**Boss's Ultimate.** Bosses spawn with additional health, scaled by the condition's effective level. The Ultimate does not otherwise change the interaction list above.

## 3.7 Vampire

**Role and behaviour.** Vampire is an Elite. When close to the Tower, it drains 0.2% of the Tower's maximum health every 0.1 seconds, bypassing defenses and stopping health regeneration. A stunned Vampire does not drain. If it reaches the wall or Tower, it also attacks in melee. Its baseline health is 2× the wave base and contact damage is 1×. It drops cells under the Elite drop rules; Cash Mastery can also allow reroll-shard drops.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Affected with a restriction:** Vampire is heavy, so knockback moves it only a small distance.
- **Rend Armor — Affected.**
- **Thorns — Affected:** Thorns applies to its melee hits; with the Garlic Thorns lab, it also applies to its health drain.
- **Shockwave push — Not affected:** Vampire is not pushed. Anti-Cube Portal's damage boost still applies.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Not affected:** Orbs do not damage Vampire.
- **Death Ray — Not affected.**
- **Nuke — Affected.**
- **Plasma Cannon — Partly affected:** only Plasma Cannon card-mastery damage applies, scaled by the Plasma Cannon Mastery lab.
- **Energy Net — Not affected.**
- **Land Mine Stun — Affected.**
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected.**
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected.**
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected.**
- **Black Hole — Not affected:** Vampire is never captured and therefore takes no Black Hole damage.
- **The Dome — Partly affected:** its melee hits are blocked, but its health drain is not blocked and does not reset The Dome.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Not affected.**
- **Thunder Bot slow — Partly affected:** full slow applies inside the field; the lingering slow after Vampire leaves the field is one quarter as strong.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Not affected.**
- **Guardian Bounty — Not affected.**

**Vampire's Ultimate.** Vampire drains more Tower health, with the increase scaled by effective level. While the Ultimate is active, Thorns damage against Vampire is halved. The remaining interactions are unchanged.

## 3.8 Ray

**Role and behaviour.** Ray is an Elite. It stops at about 86% of Tower range and fires a charged shot every 30 seconds for twice its normal damage. Its baseline health and contact damage are each 1× the wave base. It drops cells under the Elite drop rules; Cash Mastery can also allow reroll-shard drops.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Not affected:** Ray is never knocked back.
- **Rend Armor — Affected.**
- **Thorns — Affected.**
- **Shockwave push — Not affected:** Ray is not pushed. Anti-Cube Portal's damage boost still applies.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Not affected.**
- **Death Ray — Not affected.**
- **Nuke — Affected.**
- **Plasma Cannon — Partly affected:** only Plasma Cannon card-mastery damage applies, scaled by the Plasma Cannon Mastery lab.
- **Energy Net — Not affected.**
- **Land Mine Stun — Affected.**
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected.**
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected.**
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected.**
- **Black Hole — Not affected:** Ray is never captured and therefore takes no Black Hole damage.
- **The Dome — Affected:** its charged shots are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Not affected.**
- **Thunder Bot slow — Partly affected:** full slow applies inside the field; the lingering slow after Ray leaves the field is one quarter as strong.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Not affected.**
- **Guardian Bounty — Not affected.**

**Ray's Ultimate.** Ray charges its shot faster, with the speed increase determined by effective level. While the Ultimate is active, Thorns damage against Ray is halved. Other interactions remain unchanged.

## 3.9 Scatter

**Role and behaviour.** Scatter is an Elite. When it dies, it splits into two Scatter Children near the point where it died. Its baseline health is 2× the wave base and contact damage is 0.5×. Scatter drops cells under the Elite drop rules; its children do not drop cells.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Affected with a restriction:** Scatter is heavy, so knockback moves it only a small distance.
- **Rend Armor — Affected.**
- **Thorns — Affected.**
- **Shockwave push — Not affected:** Scatter is not pushed. Anti-Cube Portal's damage boost still applies.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Not affected.**
- **Death Ray — Not affected.**
- **Nuke — Affected.**
- **Plasma Cannon — Partly affected:** only Plasma Cannon card-mastery damage applies, scaled by the Plasma Cannon Mastery lab.
- **Energy Net — Not affected.**
- **Land Mine Stun — Affected.**
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected:** the Lightning Amplifier - Scatter lab makes each later Chain Lightning bolt on Scatter hit harder.
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected.**
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected.**
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected.**
- **Black Hole — Not affected:** Scatter is never captured and therefore takes no Black Hole damage.
- **The Dome — Affected:** its hits on the Tower and wall are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Not affected.**
- **Thunder Bot slow — Partly affected:** full slow applies inside the field; the lingering slow after Scatter leaves the field is one quarter as strong.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Not affected.**
- **Guardian Bounty — Not affected.**

**Scatter's Ultimate.** Scatter Children gain additional health, scaled by effective level. While the Ultimate is active, Thorns damage against Scatter is halved. Its other interactions remain unchanged.

## 3.10 Scatter Child

**Role and behaviour.** Scatter Children are created when a Scatter splits. Each child can split into two more children, across four generations: 30 children in total, with at most 20 alive simultaneously. The first generation has the wave-base health; each following generation has half the health of the preceding generation. Their health ranges from 1× to 0.125× the wave base and their contact damage is 0.5×. Scatter Children do not drop cells; only the parent Scatter can do so.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Affected with a restriction:** Scatter Children are heavy, so knockback moves them only a small distance.
- **Rend Armor — Affected.**
- **Thorns — Affected.**
- **Shockwave push — Not affected:** they are not pushed. Anti-Cube Portal's damage boost still applies.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Not affected.**
- **Death Ray — Not affected.**
- **Nuke — Affected.**
- **Plasma Cannon — Not affected:** Plasma Cannon targets the parent Scatter, not its children.
- **Energy Net — Not affected.**
- **Land Mine Stun — Affected.**
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected:** the Lightning Amplifier - Scatter lab makes each later Chain Lightning bolt on a Scatter Child hit harder.
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Affected.**
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Affected.**
- **Poison Swamp — Affected.**
- **Swamp Stun — Affected.**
- **Black Hole — Not affected:** Scatter Children are never captured and therefore take no Black Hole damage.
- **The Dome — Affected:** its hits on the Tower and wall are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Not affected.**
- **Thunder Bot slow — Partly affected:** full slow applies inside the field; the lingering slow after a child leaves the field is one quarter as strong.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Affected.**
- **Guardian Ally — Not affected.**
- **Guardian Bounty — Not affected.**

**Scatter's Ultimate.** The Scatter Ultimate also increases the health of Scatter Children. While the Ultimate is active, Thorns damage against Scatter Children is halved. Other interactions remain unchanged.

## 3.11 Saboteur

**Role and behaviour.** Saboteur is a fleet leader with Fast escorts. It walks toward the Tower and attacks on a timer that becomes shorter as the run progresses. Its attacks deal no direct damage. At the Tower, its first attack randomly selects one Ultimate Weapon and removes one level from that weapon's main stat per attack (Block % for The Dome); a weapon switches off if its level reaches zero. While the wall stands, Saboteur attacks only the wall. Its health is 20× the wave base and it has no contact damage. It drops module shards or reroll shards under fleet drop rules. Its escorts are ordinary Fast enemies and follow the Fast entry.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Partly affected:** ordinary shots can push Saboteur, but shots under the Light Speed Shots lab do not. Its high mass makes the push small.
- **Rend Armor — Affected.**
- **Thorns — Partly affected:** it takes 15% of the usual share, calculated from its current health rather than maximum health. Thorns Resistance does not apply to this special calculation.
- **Shockwave push — Not affected:** it is not pushed. Anti-Cube Portal's damage boost still applies.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Not affected.**
- **Death Ray — Not affected.**
- **Nuke — Affected.**
- **Plasma Cannon — Not affected.**
- **Energy Net — Not affected.**
- **Land Mine Stun — Partly affected:** stun duration is halved.
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Partly affected:** slow is halved.
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Partly affected:** stun duration is halved.
- **Poison Swamp — Affected.**
- **Swamp Stun — Partly affected:** stun duration is halved.
- **Black Hole — Not affected:** Saboteur is never captured and therefore takes no Black Hole damage.
- **The Dome — Not affected:** Saboteur's attacks deal no damage, so there is no attack damage for The Dome to block; the attacks do not reset The Dome. Saboteur can nevertheless drain The Dome's Block % levels.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Not affected.**
- **Thunder Bot slow — Partly affected:** full slow applies inside the field; the lingering slow after Saboteur leaves the field is one quarter as strong.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Not affected.**
- **Guardian Ally — Not affected.**
- **Guardian Bounty — Not affected.**

**Saboteur's Ultimate.** While the wall stands, Saboteur has a chance based on effective level to send its attack through the wall to the Tower. This changes the target route of its attack, not the interaction list above.

## 3.12 Commander

**Role and behaviour.** Commander is a fleet leader with Tank escorts. It stops at about 86% of Tower range and pulses on a timer that becomes shorter as the run progresses. Each pulse makes nearby enemies tougher and faster, except Bosses and other fleet leaders. Commander does not attack the player directly. Its health is 20× the wave base and it has no contact damage. It drops module shards or reroll shards under fleet drop rules. Its escorts are ordinary Tank enemies and follow the Tank entry.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Partly affected:** ordinary shots can push Commander, but shots under the Light Speed Shots lab do not. Its high mass makes the push small.
- **Rend Armor — Affected.**
- **Thorns — Not affected:** Commander never attacks the Tower, so Thorns do not trigger against it.
- **Shockwave push — Not affected:** it is not pushed. Anti-Cube Portal's damage boost still applies.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Not affected.**
- **Death Ray — Not affected.**
- **Nuke — Affected.**
- **Plasma Cannon — Not affected.**
- **Energy Net — Not affected.**
- **Land Mine Stun — Partly affected:** stun duration is halved.
- **Slow Aura — Affected.**

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Partly affected:** slow is halved.
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Partly affected:** stun duration is halved.
- **Poison Swamp — Affected.**
- **Swamp Stun — Partly affected:** stun duration is halved.
- **Black Hole — Not affected:** Commander is never captured and therefore takes no Black Hole damage.
- **The Dome — Not affected:** Commander does not attack the player, so The Dome has no attack to block.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Not affected.**
- **Thunder Bot slow — Partly affected:** full slow applies inside the field; the lingering slow after Commander leaves the field is one quarter as strong.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Not affected.**
- **Guardian Ally — Not affected.**
- **Guardian Bounty — Not affected.**

**Commander's Ultimate.** During shared windows lasting effective level × 3 seconds in each 300-second cycle, each pulse from Commander at its firing position removes one level from the player's Workshop Damage and Health for the rest of the run. This Ultimate does not otherwise change the interaction list above.

## 3.13 Overcharge

**Role and behaviour.** Overcharge is a fleet leader with Ranged escorts. It stops at about 86% of Tower range, charges for 3 seconds, and fires a bolt starting at the tier's wave-1 damage. Each successive bolt is 1.4× the preceding bolt, without a cap, until Overcharge dies. If it dies after reaching its firing position, it fires one final parting bolt equal to the next bolt it would have fired; the target is the wall while the wall stands, otherwise the Tower. Slow Aura card mastery, Nuke mastery, and Titan Shock can extend its wait and charge only until its first bolt hits the wall or Tower. Thereafter it ignores those timing effects. Pulsar Harvester is the only effect that lowers the bolt itself; Chain Thunder also cuts each bolt. Overcharge has 20× wave-base health and no contact damage. It drops module shards or reroll shards under fleet drop rules. Its escorts are ordinary Ranged enemies and follow the Ranged entry.

**Tower**
- **Tower shots — Affected.**
- **Knockback — Partly affected:** normal shots can push it, but shots under the Light Speed Shots lab cannot. Its high mass makes the push small.
- **Rend Armor — Affected.**
- **Thorns — Partly affected:** it takes 15% of the usual share, calculated from current health rather than maximum health. Thorns Resistance does not apply to this special calculation.
- **Shockwave push — Not affected:** it is not pushed. Anti-Cube Portal's damage boost still applies.
- **Land Mines — Affected.**

**Cards**
- **Orbs — Not affected.**
- **Death Ray — Not affected.**
- **Nuke — Affected.**
- **Plasma Cannon — Not affected.**
- **Energy Net — Not affected.**
- **Land Mine Stun — Partly affected:** stun duration is halved.
- **Slow Aura — Partly affected:** it slows Overcharge while it walks toward its firing position. Slow Aura mastery can slow its attack timing only until its first bolt hits the wall or Tower.

**Ultimate Weapons**
- **Chain Lightning — Affected.**
- **Smart Missiles — Affected.**
- **Death Wave — Affected.**
- **Chrono Field — Partly affected:** slow is halved.
- **Inner Land Mines — Affected.**
- **Inner Mine Stun — Partly affected:** stun duration is halved.
- **Poison Swamp — Affected.**
- **Swamp Stun — Partly affected:** stun duration is halved.
- **Black Hole — Not affected:** Overcharge is never captured and therefore takes no Black Hole damage.
- **The Dome — Affected:** its bolts and parting blow are blocked.

**Bots**
- **Flame Bot — Affected.**
- **Thunder Bot stun — Not affected.**
- **Thunder Bot slow — Partly affected:** full slow applies inside the field; the lingering slow after Overcharge leaves the field is one quarter as strong.
- **Amplify Bot — Affected.**

**Guardian**
- **Guardian Attack — Not affected.**
- **Guardian Ally — Not affected.**
- **Guardian Bounty — Not affected.**

**Overcharge's Ultimate.** Each Overcharge bolt grows faster than the preceding bolt, with the growth factor increased by effective level. This does not change which mechanics affect Overcharge; its interaction list remains unchanged.

---

## 4. Complete interaction matrix (baseline)

The following matrix preserves every status and every dot marker from the supplied table. Columns are enemy types; rows are mechanics. A dot is retained exactly where it appeared in the supplied matrix.

Legend: ✓ = Affected; ◐ = Partly affected; ✕ = Not affected; • = source matrix's additional-detail marker.

| Group | Effect | Basic | Fast | Tank | Ranged | Protector | Boss | Vampire | Ray | Scatter | Scatter Child | Saboteur | Commander | Overcharge |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Tower | Tower shots | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Tower | Knockback | ✓ | ✓ | ✓ | ✓ | ✓ | ✕• | ✓• | ✕• | ✓• | ✓• | ◐• | ◐• | ◐• |
| Tower | Rend Armor | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Tower | Thorns | ✓ | ✓ | ✓ | ✓ | ◐• | ◐• | ✓• | ✓ | ✓ | ✓ | ◐• | ✕• | ◐• |
| Tower | Shockwave push | ✓ | ✓ | ✓ | ✓ | ✓ | ✕• | ✕• | ✕• | ✕• | ✕• | ✕• | ✕• | ✕• |
| Tower | Land Mines | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Cards | Orbs | ✓• | ✓• | ✓• | ✓• | ✕• | ◐• | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ |
| Cards | Death Ray | ✓• | ✓• | ✓• | ✓• | ◐• | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ |
| Cards | Nuke | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Cards | Plasma Cannon | ✕ | ✕ | ✕ | ✕ | ✕ | ✓ | ◐• | ◐• | ◐• | ✕• | ✕ | ✕ | ✕ |
| Cards | Energy Net | ✕ | ✕ | ✕ | ✕ | ✕ | ✓ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ |
| Cards | Land Mine Stun | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ◐• | ◐• | ◐• |
| Cards | Slow Aura | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ◐• |
| Ultimate Weapons | Chain Lightning | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓• | ✓• | ✓ | ✓ | ✓ |
| Ultimate Weapons | Smart Missiles | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Ultimate Weapons | Death Wave | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Ultimate Weapons | Chrono Field | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ◐• | ◐• | ◐• |
| Ultimate Weapons | Inner Land Mines | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Ultimate Weapons | Inner Mine Stun | ✓ | ✓ | ✓ | ✓ | ✓ | ✓• | ✓ | ✓ | ✓ | ✓ | ◐• | ◐• | ◐• |
| Ultimate Weapons | Poison Swamp | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Ultimate Weapons | Swamp Stun | ✓ | ✓ | ✓ | ✓ | ✓ | ✓• | ✓ | ✓ | ✓ | ✓ | ◐• | ◐• | ◐• |
| Ultimate Weapons | Black Hole | ✓ | ✓ | ✓ | ✓ | ✓ | ✕• | ✕• | ✕• | ✕• | ✕• | ✕• | ✕• | ✕• |
| Ultimate Weapons | The Dome | ✓• | ✓• | ✓• | ✓• | ✓• | ✓• | ◐• | ✓• | ✓• | ✓• | ✕• | ✕• | ✓• |
| Bots | Flame Bot | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Bots | Thunder Bot stun | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ |
| Bots | Thunder Bot slow | ✓ | ✓ | ✓ | ✓ | ✓ | ◐• | ◐• | ◐• | ◐• | ◐• | ◐• | ◐• | ◐• |
| Bots | Amplify Bot | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Guardian | Guardian Attack | ✓ | ✓ | ✓ | ✓ | ✓ | ◐• | ✓ | ✓ | ✓ | ✓ | ✕ | ✕ | ✕ |
| Guardian | Guardian Ally | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ |
| Guardian | Guardian Bounty | ✕ | ✓ | ✓ | ✓ | ✓ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ | ✕ |

## 5. Ultimate Battle Condition summary by enemy

This section isolates the behaviour introduced by each enemy's own Ultimate. It is not a global Ultimate applied to all enemies.

| Enemy | Its own Ultimate condition | Interaction changes documented |
|---|---|---|
| Basic | A spawning Basic may become Fast, Tank, Ranged, Boss, or Protector. | No change to the interactions of a Basic that remains Basic. |
| Fast | Links nearby enemies, which move at Fast's speed. | Thorns half damage; Orbs use Boss-hit behaviour; Death Ray ignored; Black Hole cannot capture; Thunder Bot slow linger weakened. |
| Tank | Periodic windows; Tank behaves like a Boss and stops at the Ranged firing line. | No knockback or Shockwave push; half Thorns; Orbs use Boss-hit behaviour; Death Ray ignored; no Land Mine stun; no Black Hole capture during window; Guardian Ally and Bounty disabled during window. |
| Ranged | Its hit temporarily silences Tower shooting. | Thorns half damage; Orbs use Boss-hit behaviour; Death Ray ignored; Black Hole cannot capture. |
| Protector | Periodic fixed-speed windows for Protector and most enemies in its bubble. | Fixed speed ignores slows; no knockback or Shockwave push; half Thorns on Protector; stuns can land without stopping movement; Poison Swamp damage without slow; Black Hole holds but deals no damage; Guardian Ally/Bounty disabled during window. |
| Boss | Spawns with additional health. | No change to its interaction list. |
| Vampire | Its health drain increases. | Thorns half damage while Ultimate is active. |
| Ray | Charges its shot faster. | Thorns half damage while Ultimate is active. |
| Scatter | Its children gain additional health. | Thorns half damage while Ultimate is active. |
| Scatter Child | Inherits Scatter's Ultimate health effect. | Thorns half damage while Ultimate is active. |
| Saboteur | Can attack through the wall with a level-based chance. | No change to its interaction list. |
| Commander | During windows, pulses reduce Workshop Damage and Health by one level for the rest of the run. | No change to its interaction list. |
| Overcharge | Each bolt grows faster than the preceding bolt. | No change to its interaction list. |

## 6. Important interpretation notes

1. **“Affected” is not synonymous with “instantly killed.”** For example, Boss takes only the Orbs Boss Hit lab's health share per Orb contact; Protector is not damaged by Orbs; and Plasma Cannon's Elite interactions may require its card mastery.
2. **Crowd-control effects and damage effects are different.** An enemy may take damage while resisting a push, slow, or stun. Protector's Ultimate is a clear example: some stuns land, but its fixed-speed rule allows movement to continue.
3. **The Dome is a defensive interaction.** “Affected” means The Dome blocks the specified enemy attack against the Tower or wall. It does not mean The Dome damages that enemy.
4. **Fleet leaders do not behave like ordinary spawn-table enemies.** Saboteur, Commander, and Overcharge have special mechanics and their escorts are ordinary Fast, Tank, and Ranged enemies respectively.
5. **Protector's bubble changes interactions for protected enemies.** In particular, Orbs do not hurt shielded enemies. Protector Ultimate's fixed-speed, push-immunity, and Black Hole damage rules also extend to enemies in its bubble, with the exceptions described in the Protector section.
6. **A dot marker is a source annotation, not a status.** The exact tooltip text for each dot was not supplied with the matrix. The detailed rules available in the repository's Enemies reference have been incorporated above; no unsupported tooltip wording has been fabricated.
7. **The Ultimate matrix is a separate state.** The baseline matrix above preserves the supplied table exactly. Ultimate-specific changes are described per enemy in Sections 3 and 5; do not silently replace baseline values with Ultimate values.

## 7. Source and maintenance notes

- The baseline status matrix in Section 4 is transcribed from the interaction table supplied for this document.
- Per-enemy behaviour and detailed mechanic qualifications are cross-checked against the repository's `MyTower.App/Files/Enemies.md` and `MyTower.App/Files/Battle-Conditions.md`.
- When upstream game mechanics change, update the relevant enemy profile, Ultimate summary, and baseline matrix together. Preserve the distinction between baseline interaction and that enemy's own Ultimate condition.
- Do not infer damage multipliers, kill times, or strategy rankings from ✓ / ◐ / ✕ alone. Those require separate numerical data.
