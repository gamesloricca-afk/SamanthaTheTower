# MyTower.app — Help

**Source theme:** Help articles and mechanics explanations  
**Inspection date:** 2026-12-05  
**Coverage:** /help/ultimate-weapons reviewed in depth on 2026-12-05. Detailed weapon behavior, switching, perk, and Simulator sections are captured below; the full Help article catalogue is still not enumerated.

## Role of Help

The Help section provides explanatory material beyond raw data tables and interactive tools. It is potentially useful for documenting mechanics, timing, interactions, and the assumptions behind MyTower's tools.

## Ultimate Weapons article — calculation order

The article states that each UW stat starts from the upgrade table value at the current level. It then applies modifiers in this order:

1. Add the applicable lab.
2. For Black Hole Size only, multiply by the Black Hole Size Vault node; for Golden Tower Bonus only, multiply by the Golden Tower Bonus perk.
3. Add Core module substats for that upgrade.
4. For Golden Tower Bonus only, multiply by the Golden Tower Bonus Vault node.
5. For a damage stat (UW Damage upgrades and Spotlight Bonus), multiply by Ultimate Damage relics, Ultimate Damage Vault node, the weapon's own Vault node, Ultimate Weapon Dissonance boost, and the weapon's damage perk if it has one.
6. Add flat perks (Extra Smart Missiles, Death Wave Bonus Wave, Chrono Field Duration, Black Hole Duration).
7. Clamp to the stat limit, where applicable.

Limits explicitly named:
- Inner Land Mines cooldown: minimum 37 s.
- Chrono Field Slow %: maximum 90%.
- Chain Lightning Chance %: maximum 100%.

### Golden Tower Bonus example

The article's worked example uses:
- Table value at level 20: 21
- Maxed lab addition: +3.75
- Golden Tower Bonus perk: ×1.5
- Core substats: +8
- Vault node: +5%

It calculates:

`(21 + 3.75) × 1.5 + 8 = 45.125`

Then applies the vault multiplier:

`45.125 × 1.05 = 47.38125`

The article displays this rounded as 47.38.

The article notes that the Ultimate Damage Vault node and a weapon-specific damage Vault node multiply each other. At +25% each, the combined multiplier is ×1.5625. Those damage nodes do not affect Golden Tower Bonus or Black Hole Size, which have separate nodes.

## Ultimate Weapon timers and activation behavior

The article describes the timer as counting in game time. When it passes zero, the weapon fires and a full cooldown is added; overshoot carries over. This means the next activation is one cooldown after the previous activation started, not after it ended.

Other stated rules:
- Weapons fire on cooldown even when there are no enemies to hit.
- At a fresh run, timers start at full cooldown.
- Since game version 29.1, Chrono Field, Poison Swamp, Golden Tower, or Black Hole starts ready if its cooldown is at or below its duration. Death Wave does not, except through Multiverse Nexus.
- A run begins without perks; the initial readiness check uses stats without perks.
- Golden Tower and Black Hole queue a new activation until the current one ends.
- Chrono Field restarts its duration.
- Poison Swamp adds another swamp.
- Death Wave adds waves to those still pending.
- Smart Missiles and Inner Land Mines are instant.
- Galaxy Compressor reduces cooldown timers on recovery-package pickup by 10, 13, 17, or 20 s according to rarity; Poison Swamp is excluded.
- In tournaments, Ultimate Weapon Durations shortens Golden Tower, Black Hole, Chrono Field, and Poison Swamp duration, with minimums of 15 s, 15 s, 5 s, and 2 s respectively. The length is fixed when an activation starts.
- Resuming a saved run resumes an active Black Hole, Golden Tower, Chrono Field, or Death Wave volley.

Source: https://mytower.app/help/ultimate-weapons

## Damage model shared by Ultimate Weapons

For Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, and Poison Swamp, the article describes damage as a share of tower damage:

`Tower damage × UW Damage × Core module factor × enemy damage-taken multipliers`

Tower damage includes effects such as Berserker, Amplifying Strike, and Project Funding. Enemy damage-taken multipliers include Shock and Spotlight.

Crit and super-crit upgrades contribute through their average effect. The article gives the critical average factor as:

`1 + (crit factor × crit chance)`

The same form applies to super crits.

Additional interactions noted:
- Ultimate Crit card can multiply a hit by tower crit factor; for Chain Lightning it rolls once per cast and applies to all bolts.
- Smart Missile, Inner Land Mine, and Poison Swamp hits cannot crit an enemy that still has armor from Armored Enemies.
- Area of Effect card multiplies Smart Missile, Inner Land Mine, and Poison Swamp damage.
- Ultimate Weapon Dissonance runs disable UW activations, cooldowns, Plus effects, and coin windows.

## Weapon-specific numeric rules captured from the article

These values are source statements from MyTower Help, not independent verification of current game behavior.

### Chain Lightning

- No cooldown; projectile hits can trigger a cast.
- A cast sends one bolt to each of the nearest `Bolts` enemies around the hit enemy.
- Damage begins at ×2; Bolts range 1–5; Chance ranges 5%–27.5% before other additions, capped at 100%.
- Light Speed Shots changes hit rolls: all hits on an enemy in one frame roll together and can cast at most once in that frame.
- Smite (Plus) gives each bolt another chance roll; a successful hit deals 0.05%–0.60% of a normal enemy's wave health by Plus level. An enemy can take at most 100 Smite hits in its life.
- Chain Thunder lab damage reduction is described as `(5/3) × ((Chain Lightning damage + Smite damage taken) / max health)`, capped by lab level: 3% per level, 90% at level 30, reached at 54% of health.

### Smart Missiles

- Launches Quantity missiles 0.23 s apart per cooldown.
- Missile search/despawn: 30 s plus Missile Despawn Time lab (+1 s per level).
- Quantity: 5–20; cooldown: 180 s down to 20 s.
- Maximum in-flight missiles: 150; launches above the cap are lost.
- Missile Amplifier hit progression is described as ×1, ×s, ×2s, ×3s, etc., where `s` is the lab value (up to 38.5); hit count lasts for the enemy's life.
- Missile Barrage: 20 missiles plus 5 per Missile Barrage Quantity level.
- Spotlight Missiles: one missile every 20 s minus lab level, down to 2 s.

### Death Wave

- Sends Quantity effect waves; first wave immediately, following waves 4 s apart unless compressed by cooldown.
- Quantity: 1–5 base, up to 9 with substats and Death Wave Bonus Wave.
- Cooldown: 300 s down to 50 s.
- Damage Amplifier lab: ×5 without research up to ×50.
- Each tag strips one armor layer per Death Wave Armor Stripping level.
- Tower max-health multiplier rises by 0.0005 per kill of a tagged enemy; cap described as ×5 without research up to ×12.5.
- Death Wave Coin Bonus: ×1.5 without research up to ×2.5.
- Death Wave Cells Bonus applies to cells from tagged elite kills.
- Overlapping activations queue waves; a later wall adds its damage to a live wall's pool, but enemies already hit by that wall are not hit again.

### Chrono Field

- Duration: 5–40 s base; Chrono Field Duration lab adds up to 30 s, with substats and a +5 s perk also noted.
- Slow: 20%–75% base, with substats up to a 90% cap.
- Cooldown: 180 s down to 60 s.
- Saboteurs, Commanders, and Overcharge receive half slow; enemies in Black Hole are not slowed.
- Chrono Field Damage Reduction lab: 10% less enemy damage, up to 25% with Chrono Field Reduction %.
- Chrono Field Range lab adds +3 m per level, up to +60 m.

### Inner Land Mines

- Quantity: 3–6 mines.
- Cooldown: 200 s down to 50 s, but never below 37 s even with substats.
- Mines persist across waves until triggered; a cooldown only re-arms empty positions.
- Inner Mine Stun lab: 2.4 s stun, half duration for fleet leaders.
- Inner Mine Rotation Speed lab: up to about 14°/s.
- Charge Mines (Plus) damage grows as `1 + (Plus value × seconds)`; the article gives 0.5/s at level 0 up to 50.9/s.

### Golden Tower

- Bonus: ×5 to ×21 (+0.8 per level).
- Golden Tower Bonus lab: +0.15 per level, up to +3.75.
- Golden Tower Bonus perk multiplies the stone+lab portion by 1.5.
- Core substats add up to +4; Vault node multiplies total by up to 1.05.
- Duration: 15–53 s; lab adds 1 s per level up to +20 s.
- Cooldown: 300–100 s; only substats reduce it further.
- Bonus applies to coins and cash from kills during the active window; it does not increase Coins/Wave, Cash/Wave, interest, or Fetch's coins.
- Golden Combo (Plus) counts only kills of enemies spawned during the window. The coin/cash lump is the extra share per kill multiplied by `((1 + rate)^combo − 1)`; rate is 0.03%–0.45% by level.

### Poison Swamp

- Duration: 30–100 s; cooldown: 125–50 s.
- Enemies poisoned by a swamp keep taking one poison tick per second for life, even outside the swamp.
- Poison ticks increase linearly: nth tick = `n × ramp factor × swamp damage`.
- Ramp factor: 1.5 without Plus; Death Creep (Plus) changes it to 1 + Plus value, with 2.2 at level 0 up to 12.1.
- Galaxy Compressor and Multiverse Nexus do not speed/sync Poison Swamp.
- Swamp Stun chance: 5% + 2.5% per level; stun duration: 1 s + 0.3 s per level.

### Black Hole

- One hole by default, two with Extra Black Hole lab, three with Primordial Collapse equipped.
- Ring placement is about 84% of range; holes rotate to a new random angle on activation.
- Size: 30–70 base; Vault node multiplies stone value and substats add on top. Example: `70 × 1.25 + 6 = 93.5`.
- Duration: 15–38 s; Black Hole Duration perk adds 12 s.
- Cooldown: 200–50 s.
- Black Hole Damage lab: 0.2% of max health per second per level, 2%/s at level 10; armor blocks it.
- Black Hole Coin Bonus lab: ×1 + 0.5 per level, up to ×11; affects coins, not cash.
- Bosses, Vampires, Scatters, Rays, Saboteurs, Commanders, Overcharge, and certain enemies while their Ultimate is active cannot be caught; Protectors can be caught.

### Spotlight

- No cooldown and no direct damage.
- Beam count: 1–4; beams rotate at 2°/s (full turn every 3 minutes).
- Enemy counts as lit within half the beam angle plus 2°; Bosses get an additional 12°.
- Bonus starts at ×8; Angle ranges 30°–90°.
- Spotlight Coin Bonus lab: ×1 + 0.1 per level, up to ×3.
- Om Chip locks a beam onto a spawned Boss; nearby enemies take additional damage (×2–×15 by rarity).
- Light Range (Plus) scales extra damage by distance from tower.

## Multiverse Nexus (MVN) cooldown

MVN places Death Wave, Golden Tower, and Black Hole on a shared timer. Only unlocked and switched-on members are included.

`Shared cooldown = rounded average of active member cooldowns + rarity offset`

Offsets stated by the article:
- Epic: +20 s
- Legendary: +10 s
- Mythic: +1 s
- Ancestral: −10 s

A .5 tie rounds to the even integer before adding the offset (banker's rounding). Example in the article: average 78.5 with Mythic becomes 78 + 1 = 79 s.

Further behavior:
- At run start, the timer is set to the unrounded average plus offset.
- If that initial timer is at or below Golden Tower or Black Hole duration, all three start ready and fire together.
- With all three active, lowering one member's cooldown changes the average by one third of that reduction before rounding.
- Death Wave effect-wave spacing uses the shared cooldown.
- Switching one of the three on mid-run resets all three timers to the new average.

Source: https://mytower.app/help/ultimate-weapons

## Other article topics and linked tools

The article also covers Saboteur, perma uptime, synchronization, perk-granted weapons, UW perks, testing in the Simulator, and the following named tools/paths:
- Sync Visualizer
- Perma view
- MVN Cooldown view
- SM Damage Calculator
- Coverage
- Golden Combo
- Spotlight Coverage Path
- UW Plus Path

The article names these features, but their separate pages/routes were not individually reviewed in this pass.

## Important source distinction

This is a MyTower explanation of game mechanics. It should be recorded as a third-party source statement, not automatically treated as official game documentation or verified game behavior.

For each mechanic extracted later:
1. Keep the original Help page URL.
2. Preserve exact numeric conditions and exceptions.
3. Record the date inspected and applicable game version if the source supplies one.
4. Cross-check against GRE, TheTowerSDK, and independent game evidence.
5. Preserve disagreement instead of silently choosing one account.


## Expanded weapon behavior captured from the Help article

The details below preserve mechanics that are more specific than the numeric summary above. They remain statements made by MyTower Help, not independent verification of the game engine.

### Chain Lightning — target selection and hit handling

- A projectile hit can trigger a cast even if that projectile killed the enemy.
- Without Light Speed Shots, each hit rolls separately; bounce hits and Echoing Shot repeats count as additional hits.
- With Light Speed Shots, hits on the same enemy in one frame are grouped into one roll, with at most one cast for that enemy in that frame. The cast carries the grouped hit damage.
- The enemy hit by the tower projectile is not itself damaged by the Chain Lightning cast unless Dimension Core is equipped. If it is the only enemy present, the cast does nothing even with Dimension Core.
- A bolt carries the Shock, Spotlight, and other damage-taken modifiers of the enemy that triggered the cast, rather than the modifiers of the enemy the bolt hits.
- Dimension Core is described as having a 60% chance to strike the initially hit enemy as well, doubling Shock Chance and Shock Multiplier bonus and allowing Shock stacks (5–20 by rarity).
- Smite proc damage is based on a share of normal enemy wave health and ignores tower damage, crits, and damage-taken modifiers. Enemy-health increases/decreases still affect it. An armor point blocks the hit but still consumes the proc and counts toward the 100-hit lifetime cap.
- The Help article gives special examples for Bosses/fleets, Protectors, Scatter children, and Rays; those examples should not be generalized beyond the stated health multipliers and conditions.

### Smart Missiles — flight, retargeting, and supporting systems

- Missiles launch 0.23 seconds apart, start on random headings, weave while searching, and home at three times their search speed once a target enters the search circle.
- A missile explodes on touching any enemy, not only its selected target. If its target dies first, it resumes searching from its current position.
- Missiles can persist across waves and disappear after 30 seconds plus Missile Despawn Time lab.
- Without Missiles Explosion, a missile hits only the enemy it touches. With the lab, it also damages enemies in a small blast; the Help article says the search circle and blast are fixed sizes and do not grow with Range.
- Tactical Barrage doubles Missile Radius and Missile Amplifier bonuses. Its periodic homing missile targets the enemy with the most Smart Missile hits (ties: target priority, then nearest); on impact, missiles already in flight switch to that enemy.
- Spotlight Missiles is a separate lab-driven launch stream: it targets a random enemy in Spotlight and uses Smart Missiles Damage and Missile Amplifier count. It requires Spotlight and has its own run switch.
- Missile Barrage is a lab/button, not an ordinary UW upgrade. It holds one charge; Recharge Missile Barrage controls recharge by waves. The Vault automation options have distinct trigger behavior.

### Death Wave — tags, damage pool, and repeated activations

- Each effect wave is followed by a tagging pass over enemies currently on the field; enemies already certain to die to a projectile in flight are skipped.
- Tags last for the enemy's life. Each tag sets/adds Death Wave amplifier according to the Damage Amplifier lab and strips armor layers according to Death Wave Armor Stripping.
- The damaging wall uses a shared damage pool. Each enemy it reaches is hit once, scaled by that enemy's amplifier. A kill spends the amount used; a surviving enemy consumes the remaining pool and ends the wall. The wall ignores armor.
- Death Penalty-marked enemies die to the wall without spending its pool.
- Kill Wall (Plus) multiplies the wall pool. Its multiplier starts at 1 each activation; the first tag sets it to the Plus value and subsequent tags add that value again.
- A new activation while waves are pending queues its effect waves. Each activation still produces its own wall. If a wall appears while another wall is active, its pool is added to the live wall; enemies already hit by that wall are not hit again.
- Tagged kills by any source increase Tower max-health multiplier by 0.0005, up to the Death Wave Health lab cap. The article says current Tower health and Wall health grow proportionally; skipped waves repeat the health gain of the wave played.
- Tagged kills grant the Death Wave Coin Bonus; tagged elite kills receive the Death Wave Cells Bonus.

### Chrono Field — range and Plus behavior

- The Chrono Field Range lab expands the field and also moves the enemy spawn ring, Tower/Wall size, Poison Swamp placement, and Inner Land Mine ring outward. The article explicitly says it does not change Tower Range.
- Slow multiplies with other slows. Saboteurs, Commanders, and Overcharge receive half the normal slow; enemies caught in Black Hole are not slowed by Chrono Field.
- Chrono Loop (Plus) makes moving enemies circle the Tower while closing in. Its turning rate is half the Plus value in radians per second and is not reduced by slows; inward speed is reduced by a further 5% per Plus level.
- Chrono Loop does not move enemies beneath a Protector shield or enemies that are stopped.

### Inner Land Mines — placement and charging

- Mines occupy evenly spaced positions on a ring. Cooldown only rearms empty positions; an armed mine persists across waves until triggered. A cooldown that finds every position armed is wasted.
- An enemy that stops before reaching the ring does not trigger a mine.
- A triggered mine hits every enemy in its blast radius once. The blast radius is affected by the Inner Mine Blast Radius lab and Area of Effect Mastery; the Area of Effect card itself multiplies damage.
- The Extra Inner Mines perk creates a separate outer ring of six mines, rearmed with the normal ring.
- Charge Mines (Plus) charge while armed and reset their charge when the position rearms. Inner Land Mine - Chrono Jump lab (requires Plus) adds charge after a mine hits, with a larger jump for enemies previously hit by mines.
- Space Displacer and Magnetic Hook can place additional mines that use Inner Land Mines damage even if the UW is not unlocked.

### Golden Tower — kill eligibility and Golden Combo

- Golden Tower has no area or target requirement: the relevant condition is that the enemy dies during the active window.
- The bonus applies to kill coins and cash, not Coins/Wave, Cash/Wave, interest, or Fetch's coins. A wave skip copies the previous wave's coin payout, including the boosted amount if that previous wave was affected.
- Golden Tower multiplies with other coin bonuses, including Black Hole, Spotlight, and Death Wave.
- Golden Combo counts only enemies that spawned during the active window and were killed during it. Enemies already on the field when the window opens do not increase the combo.
- At the end of a window with at least one combo, the Plus pays a coin/cash lump based on the extra Golden Tower share multiplied by ((1 + rate)^combo - 1). Each queued activation pays its own lump.
- During Intro Sprint the coin lump is not paid, but the cash lump is. A run ending during the window pays no lump for that window.

### Poison Swamp — poison lifetime and overlap

- Swamps are placed at a random angle near the Tower. A new activation adds another swamp while older swamps remain; multiple swamps can coexist when duration exceeds cooldown.
- Touching a swamp applies poison for the enemy's remaining life. The enemy continues to take one poison tick each second even after leaving the swamp or after the swamp disappears, and moves at 75% speed.
- Swamp Radius lab, Area of Effect Mastery, and Poison Swamp Radius perk affect swamp size. The Swamp Range Slider Vault node can select a lower Swamp Radius level for a run.
- The Help article distinguishes normal poison ramp (1.5) from Death Creep Plus ramp (1 + Plus value). Do not conflate poison ticks with Swamp Stun or Swamp Rend.
- Galaxy Compressor does not reduce Poison Swamp cooldown, and Multiverse Nexus does not synchronize it.

### Black Hole — caught enemies and Consume

- Enemies touching a hole are pulled toward its centre at a fixed slow speed, cannot be knocked back, are not slowed by Chrono Field, and melee enemies cannot attack while caught.
- Enemies are released when they leave the hole or it closes. Ranged enemies can still shoot unless the Black Hole disable-Ranged-Enemies lab is researched.
- The Help article lists Bosses, Vampires, Scatters, Rays, Saboteurs, Commanders, and Overcharge as uncapturable, plus Tanks/Fast/Ranged enemies while their Ultimate is active. Protectors can be caught.
- Black Hole Damage removes a percentage of max health per second from caught enemies; armor blocks it and damage bonuses do not raise it.
- Black Hole Coin Bonus applies to coins of an enemy that has ever touched a hole, even if the enemy cannot be caught (Boss is the example); it does not increase cash. Gilded Sniper is a stated exception to ordinary location/active-hole assumptions.
- Consume (Plus) damages every enemy still caught when an activation ends, once per enemy, ignoring armor. Lower enemy-health levels also reduce Consume damage.

### Spotlight — coverage and damage exceptions

- Beams rotate at 2 degrees per second, are evenly spaced, and have no range limit. Beam coverage can overlap.
- The Help article defines a lit enemy by half the beam angle plus 2 degrees, with an additional 12 degrees for Bosses.
- Spotlight Bonus is a damage stat and receives Ultimate Damage relic/Vault effects and the Spotlight Bonus Vault node. The shared Ultimate Damage/Dissonance/Super Tower multipliers can therefore apply both to the UW hit and again through Spotlight Bonus.
- Smite is explicitly excluded from Spotlight's damage increase.
- Om Chip locks a beam to a spawned Boss until it dies; nearby enemies receive the module's additional damage effect.

## Saboteur, uptime, and synchronization

### Saboteur

The article says each Saboteur attack removes one level from the first upgrade of one owned UW (Damage, Bonus, or Size; Chrono Field Slow %), including a weapon that is switched off. If that upgrade is already zero, the attack disables the weapon instead; its cooldown continues but it does not fire. Removed levels return when the Saboteur dies or leaves.

### Perma uptime and synchronization

- A weapon is perma when duration is at least cooldown, after applicable Galaxy Compressor cooldown reductions.
- Golden Tower and Black Hole queue activations, Chrono Field restarts its duration, and Poison Swamp overlaps swamps; the article describes each as remaining active when its duration exceeds cooldown.
- Equal cooldowns that start together remain synchronized because timer overshoot carries forward. Unequal cooldowns drift and can realign at a common multiple.
- Golden Tower's coin value is greatest when its window overlaps with the weapons responsible for the most kills.
- The Sync Visualizer and Perma views in UW Timing display cycles and uptime; the MVN Cooldown view calculates the shared cooldown.

### Switching weapons on and off

- A switched-off UW has no activations, coin windows, or Plus effect; its timer freezes.
- Switching a weapon on resumes its frozen timer rather than resetting it. A weapon kept off since run start therefore waits one full cooldown after being turned on, unless it is already ready. Spotlight resumes lighting immediately.
- Switching a cooldown weapon off resets its timer to full cooldown. Spotlight beams continue rotating while switched off.
- The article states a limit of 40 switches per run. Once exhausted, a switch can still turn something on but cannot turn something off.
- With Multiverse Nexus, turning on Death Wave, Golden Tower, or Black Hole during a run recalculates and resets the shared timers for all three.
- Simulator In-Run Settings exposes the same UW and UW+ switches. Turn On At starts the run with a selected weapon off and turns it on at a configured time or wave; the Events tab records Turned On.

## Perk-granted Ultimate Weapons and UW perks

- Unlock Random Ultimate Weapon grants one unowned UW for the remainder of the run at fixed upgrade levels added to the player's own levels (zero if not owned). Labs, substats, and Vault nodes still apply; Plus does not.
- The grant does not start or reset the UW timer. The article says the timer was initialized at run start using the level-0 cooldown and remains frozen until the grant; the granted UW then fires after that initial cooldown. A granted Death Wave, Golden Tower, or Black Hole joins the MVN shared timer.
- A perk-granted Spotlight does not count for target priority.
- Each UW perk is offered only if the player owns that UW, even if it is switched off; each can be taken once, and labs do not change the perk's stated effect.
- The nine perk effects are: Chain Lightning Damage ×2; Extra Smart Missiles +4 per volley; Death Wave Bonus Wave +1; Chrono Field Duration +5 s; Extra Inner Mines +6 mines in an outer ring; Golden Tower Bonus ×1.5 on the stone-and-lab portion; Poison Swamp Radius ×1.5; Black Hole Duration +12 s; Spotlight Damage Bonus ×1.5.
- A perk taken mid-run changes the weapon from that point onward.

## Simulator testing workflow

The Help article distinguishes live-run views from post-run results:
- During a run: Ultimate Weapons and Timers show activity/timers; Layers toggles visible effects; Inspect shows an enemy's Death Wave amplifier and Spotlight bonus; Events logs activations and switch events.
- Results: Ultimate Weapons shows when each weapon was active; Damage Dealt shows each weapon's contribution.
- To test an upgrade, create a scratch build, change the UW level, and compare runs in Simulator.
- To test a stagger, use Turn On At; to test without a weapon, switch it off in In-Run Settings.

## Source and verification boundary

Source: [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons) (inspected 2026-12-05).

These are source-attributed explanations. Preserve exact exceptions and the Help URL. They do not by themselves establish official game-engine behavior, and any conflict with GRE, SDK declarations, or other evidence must remain visible rather than being silently reconciled.


## Poison Swamp — additional lab and enemy interactions

The currently indexed Ultimate Weapons Help article also exposes the following Poison Swamp details, which are recorded separately from the basic poison lifetime/ramp behavior above:

- **Swamp Stun** uses the Swamp Stun, Swamp Stun Chance, and Swamp Stun Time labs. Each swamp an enemy enters can trigger a stun. The article states a chance of 5% plus 2.5% per level and a duration of 1 s plus 0.3 s per level.
- Bosses can be stunned; fleet leaders receive half the stated stun duration. The feature has its own in-run switch.
- **Swamp Rend - Basic Enemies** and **Swamp Rend - Additional Enemies** make poison hits harder, with a stronger effect on enemies carrying Rend Armor stacks.
- The Basic Enemies lab covers Basic enemies. The Additional Enemies lab adds enemy types in this order by level: Ranged, Fast, Tank, Protector, Boss, Vampire, Scatter children at level 7, Scatter itself at level 8, then Saboteur, Commander, and Overcharge. The Help text says its level-8 wording names “Scatter and Ray”, but also says Rays never receive the effect and points to Known bugs. Preserve this internal qualification rather than resolving it.
- **Harmony Conductor** is named as a module interaction: poisoned enemies sometimes miss their attacks.

Source: [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons), indexed result rechecked 2026-12-05. These remain third-party Help statements; the separate Known bugs entry and standalone lab/module pages were not inspected in this pass.
## Additional targeted recheck — 22 discrete mechanics findings

The indexed Help article was rechecked on 2026-12-05. This section is an audit-friendly index of 22 mechanics details to make later GRE/SDK reconciliation easier; it does not replace the longer descriptions above.

1. **Chain Lightning kill-trigger:** projectile hits can trigger a cast even if the projectile kills its target.
2. **Chain Lightning range:** bolts target nearest enemies without a range limit.
3. **Chain Lightning initial target:** the projectile-hit enemy is not itself damaged by the cast unless Dimension Core is equipped.
4. **Light Speed Shots:** hit rolls on the same enemy within one frame are grouped into at most one cast roll for that enemy/frame.
5. **Smart Missile search:** missiles begin on random headings, weave, then home at three times search speed once an enemy enters their search circle.
6. **Smart Missile retargeting:** if the target dies first, the missile resumes searching from its current position.
7. **Smart Missile wave persistence:** missiles can carry across waves; empty searches expire after 30 s plus Missile Despawn Time.
8. **Smart Missile flight cap:** at most 150 missiles can be in flight; excess launches are lost.
9. **Death Wave tag exclusion:** enemies already certain to die to a projectile in flight are skipped by the tagging pass.
10. **Death Wave wall pool:** each enemy is hit once; a survivor consumes the remaining pool and ends the wall; the wall ignores armor.
11. **Death Wave wall overlap:** a later wall adds its pool to an existing live wall, without hitting already-hit enemies again.
12. **Chrono Field Range side effects:** the lab shifts spawn ring, Tower/Wall size, Poison Swamp placement, and Inner Land Mine ring; it does not change Tower Range.
13. **Chrono Field special resistance:** Saboteurs, Commanders, and Overcharge receive half slow; Black Hole-caught enemies are not slowed.
14. **Inner Land Mine persistence:** armed mines remain across waves; cooldown only rearms empty positions and can be wasted if all positions remain armed.
15. **Golden Tower kill eligibility:** the enemy must die during the active window; the bonus does not apply to Coins/Wave, Cash/Wave, interest, or Fetch's coins.
16. **Golden Combo eligibility:** only enemies spawned during the active window can add to its kill combo.
17. **Poison lifetime:** poison continues ticking once per second for the enemy's remaining life, even outside or after the swamp.
18. **Black Hole capture exclusions:** Help lists Bosses, Vampires, Scatters, Rays, Saboteurs, Commanders, Overcharge, and certain Ultimate-active enemies as uncapturable; Protectors can be caught.
19. **Spotlight rotation:** beams rotate at 2°/s and complete a revolution every three minutes.
20. **Spotlight Boss allowance:** the lit-angle check adds 12° for Bosses to the half-angle plus 2° base condition.
21. **MVN shared cooldown:** Death Wave, Golden Tower, and Black Hole use the average cooldown of active unlocked/switched-on members, with rarity offsets.
22. **UW switch limit and state:** Help states 40 switches per run; switching a cooldown UW off resets its timer, while switching it back on resumes from the frozen timer. Spotlight continues rotating while off.
23. **Perk-granted Plus exclusion:** a granted UW receives applicable labs/substats/Vault effects but not its Plus; the grant itself does not reset the timer.

Source: https://mytower.app/help/ultimate-weapons (rechecked 2026-12-05). The Help article is a third-party explanation. Preserve these as EXTERNAL-UNVERIFIED source statements until independently corroborated; do not promote them to verified mechanics solely because the page states them.


## Ultimate Weapon unlock, stat-order, and timer rules — additional extraction

The current indexed Help article exposes a broader ruleset than the previously captured weapon-specific mechanics. The following statements preserve the page's stated values and ordering.

### Unlock prices

The Help article gives unlock prices by the number of UWs already owned, not by weapon identity:

| Unlock order | UW unlock (stones) | UW Plus unlock (stones) |
|---:|---:|---:|
| 1 | 5 | 500 |
| 2 | 50 | 625 |
| 3 | 150 | 750 |
| 4 | 300 | 975 |
| 5 | 800 | 1,250 |
| 6 | 1,250 | 1,650 |
| 7 | 1,750 | 2,200 |
| 8 | 2,400 | 2,900 |
| 9 | 3,000 | 3,800 |
| 10 | 3,650 | 4,800 |

The page says each weapon has three ordinary upgrades purchased level-by-level with stones, while Plus has its own levels and separate Plus cost table. These unlock-price sequences are not per-weapon upgrade-level costs.

### Order for assembling an Ultimate Weapon stat

The Help article specifies this order:

1. Start from the weapon upgrade's table value at the selected level.
2. Add the applicable lab bonus.
3. For Black Hole Size only, multiply by the Black Hole Size Vault node; for Golden Tower Bonus only, multiply by the Golden Tower Bonus perk.
4. Add the relevant Core module substats.
5. For Golden Tower Bonus only, multiply by its Vault node.
6. For damage stats, multiply by Ultimate Damage relics, Ultimate Damage Vault, the weapon-specific damage Vault node, Ultimate Weapon Dissonance boost, and the weapon's damage perk if applicable.
7. Add applicable flat perks (the page examples include Extra Smart Missiles, Death Wave Bonus Wave, Chrono Field Duration, and Black Hole Duration).
8. Apply the stated stat clamp, if any.

The Help page's example for Golden Tower Bonus at level 20 uses table value 21, max lab +3.75, ×1.5 perk, +8 Core substats, then ×1.05 Vault, yielding 47.38 after rounding. This is an example of the page's ordering, not a universal value.

The article specifically names these clamps:
- Inner Land Mines cooldown cannot fall below 37 s.
- Chrono Field Slow % cannot exceed 90%.
- Chain Lightning Chance % cannot exceed 100%.
- The Dome Block % cannot exceed 85% (including Core substats).

### Cooldown timer behavior

- Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Golden Tower, Poison Swamp, and Black Hole count cooldown in game time.
- When a timer passes zero, the weapon fires and one full cooldown is added; timer overshoot carries forward. The page says this yields one activation per cooldown on average at any game speed.
- A timer counts while the weapon is active. The next activation is one cooldown after the previous activation started, not after its duration ended.
- A cooldown weapon fires when its timer expires even if there are no enemies to hit.
- On a fresh run, timers start at full cooldown, so ordinarily nothing fires immediately. The article states an exception since game version 29.1: Chrono Field, Poison Swamp, Golden Tower, or Black Hole starts ready if its cooldown is at or below its duration. Death Wave does not, except through Multiverse Nexus.
- The round-start readiness check uses stats without perks because a run starts with no perks.
- If a weapon fires while its previous activation is still active, behavior is weapon-specific: Golden Tower and Black Hole queue; Chrono Field restarts duration; Poison Swamp adds another swamp; Death Wave queues its waves; Smart Missiles and Inner Land Mines are instant.
- Galaxy Compressor reduces cooldown timers when a Recovery Package is collected by 10, 13, 17, or 20 seconds by rarity. Poison Swamp is explicitly excluded.
- In tournaments, Ultimate Weapon Durations shortens Golden Tower, Black Hole, Chrono Field, and Poison Swamp, but not below 15 s, 15 s, 5 s, and 2 s respectively. The duration is fixed when that activation starts. Death Wave is not shortened by this condition.
- Resuming a saved run resumes an active Black Hole, Golden Tower, or Chrono Field and a Death Wave volley already in progress.

### Provenance and interpretation boundary

Source: https://mytower.app/help/ultimate-weapons (indexed page rechecked 2026-12-05). These are MyTower Help statements and examples, not independent official-game verification. The version-specific statement “since 29.1” must remain attached to the fresh-run readiness exception. Preserve the distinction between cooldown timer behavior, active duration, queued activation, and a weapon's in-run switch state.

## Help landing-page copy checkpoint — 2026-12-05

**Requested source:** https://mytower.app/help

**Landing-page access result:** the exact /help landing route could not be opened by the available public text reader, and search indexing did not return its article catalogue. Therefore, the complete Help index, article count, and any links not independently surfaced are still unknown. No guessed article URLs or unobserved article contents have been added.

**Accessible Help article rechecked:** https://mytower.app/help/ultimate-weapons (indexed page, returned 2026-12-05). Its content was compared against this document's existing Ultimate Weapons notes. The existing notes already retain the article's calculation order, named clamps, timer/activation rules, cooldown and duration exceptions, and source/version caveats. The current indexed source also exposes detailed sections for Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Golden Tower, Poison Swamp, Black Hole, Spotlight, weapon damage, Saboteur, perma/sync, Multiverse Nexus, switching, perk-granted weapons, UW perks, and Simulator testing. These sections are represented in the existing body where previously transcribed; this checkpoint does not assert that the inaccessible top-level Help catalogue has been fully copied.

**Copy/coverage status:** existing detailed article notes retained and source rechecked; top-level Help catalogue NOT ENUMERATED; other Help articles NOT YET VERIFIED/COPIED. All article statements remain MyTower documentation claims, not independent official-game verification. Preserve the source's version qualifiers (including “since 29.1”), exceptions, terminology, and linkback attribution.

**Next priority:** obtain the rendered /help index or its article links, enumerate the catalogue, then inspect and transcribe each article into this file or the appropriate topic document. Mark each article complete only after its source page is directly readable and its content has been compared against the retained notes.

## Help article URL inventory supplied — 2026-12-05

The user supplied the following exact MyTower Help URLs for this copy task. Each route was attempted directly with the available public page reader on 2026-12-05. The reader could not open the landing page or five of the six child articles; the Ultimate Weapons article was available as an indexed search result and is already represented in the detailed notes above.

| Page | URL | Inspection result | Copy status |
|---|---|---|---|
| Help index | https://mytower.app/help | Direct page reader inaccessible; no rendered article list returned | NOT COPIED; catalogue remains unknown |
| Ultimate Weapons | https://mytower.app/help/ultimate-weapons | Indexed article text available; existing notes rechecked against it | Existing notes retained; recheck complete |
| Perks | https://mytower.app/help/perks | Live reader inaccessible; owner-provided article text supplied in conversation | Detailed structured summary captured in Help.md; not a direct live-page capture |
| Enemies and Waves | https://mytower.app/help/enemies-and-waves | Live reader inaccessible; owner-provided article text received 2026-12-08 | Detailed structured summary captured below; not a direct live-page capture |
| Tower Stats | https://mytower.app/help/tower-stats | Live reader inaccessible; owner-provided article text received 2026-12-08 | Detailed structured summary captured below; not a direct live-page capture |
| Builds | https://mytower.app/help/builds | Direct page reader inaccessible; exact route known from user | NOT COPIED; content not available |
| Glossary | https://mytower.app/help/glossary | Live reader inaccessible; owner-provided glossary text supplied in conversation | Structured glossary captured in Help.md; not a direct live-page capture |

No content has been inferred for pages without supplied text. The Help index and Builds article remain without readable or owner-supplied content. Ultimate Weapons has indexed article text; Perks, Enemies and Waves, Tower Stats and Glossary have owner-provided text summarized in this file. The public reader's failure is an access limitation, not evidence that the pages are empty or absent. These URLs are source references; the owner-provided summaries are not direct live-page captures.

**Next action:** obtain readable rendered content for remaining gaps such as Builds and the Help index. Perks, Enemies and Waves, Tower Stats and Glossary owner-provided text has been summarized in the sections below; none of these summaries is a direct live-page capture. Preserve MyTower's attribution/linkback and keep all statements classified as third-party documentation unless independently verified.


## Internal-link inventory — Ultimate Weapons article — 2026-12-05

**Source inspected:** https://mytower.app/help/ultimate-weapons (full article text returned by the search index on 2026-12-05). The normal page-opening reader still cannot retrieve the article's rendered HTML. The indexed text preserves link labels and surrounding context, but does not expose anchor href attributes. Consequently, this is a link-label inventory, not a claim that every underlying href has been recovered.

### Link labels and target resolution

| Link label / reference in article | Link class | Destination identified | Access/test result | Status |
|---|---|---|---|---|
| Ultimate Weapons and Plus Unlocks | MyTower data/reference page | Exact href not exposed by indexed text | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Ultimate Weapons cost table | MyTower data/reference page | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Ultimate Weapons input page | MyTower data/input page | Related indexed route family: `/uws/{weapon}`; exact landing href not exposed | Indexed weapon input pages exist; direct open may return no readable lines | RELATED ROUTE FOUND; EXACT HREF UNRESOLVED |
| Battle Conditions | MyTower data page | https://mytower.app/data/battle-conditions?tab=tournament-heat | Search index returned the Tournament Heat table; direct page reader could not open this URL | INDEXED; DIRECT READER INACCESSIBLE |
| UW Timing | MyTower tool | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Damage (for every weapon) | In-page section/reference | Article section “Damage for every weapon” | Present in the indexed article text | IN-PAGE REFERENCE |
| Golden Combo | MyTower calculator/tool | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Spotlight Coverage Path | MyTower path/tool | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| SM Damage Calculator | MyTower calculator/tool | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Coverage | MyTower coverage tool/view | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Enemies and waves | Help article | User-supplied route https://mytower.app/help/enemies-and-waves | Owner-provided article text received 2026-12-08; detailed structured summary in Help.md; live page not independently retrieved | OWNER TEXT SUMMARIZED |
| Sync Visualizer | MyTower tool/view | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Perma view of UW Timing | MyTower tool/view | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| MVN Cooldown view of UW Timing | MyTower tool/view | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Advanced | Help article | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| Perks | Help article | User-supplied route https://mytower.app/help/perks | Owner-provided article text supplied; detailed structured summary in Help.md; live page not independently retrieved | OWNER TEXT SUMMARIZED |
| How to test an upgrade | Help article/how-to | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| UW Plus Path | MyTower path/tool | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |
| How a stat adds up | In-page section/reference | Article section “How a stat adds up” | Present in the indexed article text | IN-PAGE REFERENCE |
| Cooldowns and durations | In-page section/reference | Article section “Cooldowns and durations” | Present in the indexed article text | IN-PAGE REFERENCE |
| Switching weapons on and off | In-page section/reference | Article section “Switching weapons on and off” | Present in the indexed article text | IN-PAGE REFERENCE |
| Known bugs | Help/reference page | Exact href not exposed | No exact URL to test | LABEL FOUND; HREF UNRESOLVED |

### Additional URL probes from MyTower's indexed pages

These are verified MyTower URLs surfaced by search, but not all can be proven to be the exact href behind a label because the article's anchor metadata is absent.

| URL | Why it is relevant | Search-index result | Direct open result |
|---|---|---|---|
| https://mytower.app/data/battle-conditions?tab=tournament-heat | Battle Conditions reference named in the article | Tournament Heat data table indexed | Inaccessible to direct reader |
| https://mytower.app/uws/Chrono%20Field | Example of the Ultimate Weapon input route family | Chrono Field input/table indexed | Page shell found, zero readable lines |
| https://mytower.app/uws/Poison%20Swamp | Example of the Ultimate Weapon input route family | Poison Swamp input/table indexed | Inaccessible to direct reader |

Do **not** label the above direct-reader failures as HTTP 404 or as proof that MyTower links are broken. The tool reports an extraction/access limitation, not an authoritative HTTP status. Search indexing confirms that at least some of these destinations contain indexed content.

### Result of this pass

- Link/reference labels identified in the indexed Ultimate Weapons article: 22 (including in-page references).
- Exact destination URLs recovered and attributable with confidence to the article's anchor tags: 0, because indexed article text omits href attributes.
- Related MyTower destination URLs independently surfaced and tested: 3.
- Indexed content found for those 3 related URLs: 3.
- Direct reader: 1 route returned a page shell with zero readable lines; 2 routes inaccessible.
- Confirmed broken links: 0.
- Remaining work: obtain the rendered article DOM or another source that exposes anchor hrefs; then test every exact href and record HTTP/page response separately. Do not invent slugs from labels.

**Source attribution:** MyTower identifies itself as a fan-made tool not affiliated with The Tower or Tech Tree Games and requests credit/linkback when its data is reused. Preserve that attribution in any copied material.


## Builds Help — Cards anchor recheck — 2026-12-05

Requested URL: https://mytower.app/help/builds#cards

Recheck performed with public web search and direct page opening:
- Direct open of the base route `/help/builds` remained inaccessible to the available reader. The `#cards` fragment does not yield a separately retrievable document through that reader.
- Exact searches for `site:mytower.app/help/builds`, the full URL with `Cards`, and MyTower Builds/Cards wording did not return indexed text attributable to the Builds Help article or its Cards section.
- Search did return separate MyTower card-detail pages, including Critical Chance, Intro Sprint, Health Regen, and Wave Accelerator. These are independent `/cards/...` pages and are **not** evidence of the contents of `/help/builds#cards`.
- Existing Cards.md already documents the previously captured individual card pages. No new Builds Help text, section links, or exact anchor hrefs were recovered in this pass.

**Result:** Builds Help remains ROUTE IDENTIFIED / SECTION CONTENT NOT EXTRACTED. Do not infer the section from the separate card detail pages or from third-party guides. No claim that the route is broken is warranted; the observed limitation is reader/search extraction. Next useful source is rendered page HTML/DOM or a browser-saved copy with anchor hrefs preserved.


## UW damage and timer cross-check — SDK 0.14.1 and Tower Hub — 2026-12-07

This cross-check preserves the MyTower Help article as the primary source for what MyTower says. SDK and Tower Hub are separate references; they do not replace or silently rewrite the Help text.

### Activation timer behavior

| Point | MyTower Help | Tower Hub UW overview | SDK 0.14.1 | Reconciliation |
|---|---|---|---|---|
| Automatic activation | Timer counts in game time; when it passes zero, weapon fires and a full cooldown is added; overshoot carries over | Weapon activates at cooldown zero; timer resets immediately even if the weapon remains active | SDK has stat ladders and selected uptime/planner calculations; the reviewed source files do not implement a full live-run activation event simulator | The descriptions are compatible at the cycle level; Tower Hub explicitly states the timer reset while the active effect continues |
| Chain Lightning | No cooldown; projectile hits can trigger casts | Rolls on every projectile hit; no cooldown | SDK damage-rate model treats Chain Lightning as a per-bullet proc and makes its rate depend on firing stats/FPS | Broad agreement; per-frame grouping depends on Light Speed Shots and is described in MyTower Help / SDK model separately |
| Weapon toggling | Help documents in-run switching and the 40-switch limit in the Simulator workflow | Turning a UW off resets its cooldown when reactivated | No matching live toggle-event behavior was established from the inspected SDK files | Keep the reset-on-reactivation rule as a Tower Hub statement unless another SDK source directly confirms it |

### Critical / super-critical multiplier — wording ambiguity

MyTower Help states that average critical contribution is:

`1 + (crit factor × crit chance)`

It then says the same form applies to super crits. The Help excerpt does not explicitly state whether the super-critical chance is conditional on a critical hit or whether it already includes the critical chance term.

Tower Hub's current indexed UW overview gives the displayed damage formula as:

`UW Multiplier × Core Module Multiplier × Damage × (1 + Critical Factor × Critical Chance) × (1 + Super Crit Mult × Super Crit Chance × Critical Chance)`

The pinned SDK 0.14.1 Effective Paths implementation expresses the UW-specific critical multiplier as:

`(1 + criticalChance × criticalFactor) × (1 + criticalChance × superCritChance × superCritMultiplier)`

The SDK test `tests/mechanics/effective-paths-damage-stats.test.ts` checks this function against its Effective Paths sheet fixtures. That test supports consistency with the captured Effective Paths sheet model; it is not an independent in-game capture.

**Disposition:** Tower Hub and SDK agree on the explicit extra `criticalChance` factor in the super-critical term. MyTower Help's prose is shorter/ambiguous and could be shorthand for the same conditional model, so this is recorded as **AMBIGUOUS / POTENTIAL_CONFLICT**, not as a proven contradiction. Do not rewrite the MyTower Help wording or calculate a definitive MyTower result from it without a more explicit formula or worked example from that source.

### Scope of damage formula comparison

MyTower Help gives the shared UW damage chain as tower damage × UW damage × Core module factor × enemy damage-taken multipliers, with critical and super-critical averages applied. Tower Hub expands this into explicit critical terms. The SDK Effective Paths implementation separately exports `ultimateWeaponCriticalMultiplier`; its broader UW DPS helpers are scenario calculators, not a frame-by-frame game-engine simulator. Keep the layers separate:

- **MyTower Help:** explanatory model and numeric examples, source statement.
- **Tower Hub:** current indexed UW formula statement; page last verified 2026-11-01.
- **SDK 0.14.1:** pinned formula implementation and sheet-fixture tests, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

### Stone-table context

The Tower Hub UW overview lists 9,705 Stones to unlock all nine UWs and its individual weapon pages expose per-level upgrade ladders. The SDK pinned `stones.data.ts` exposes all per-level value/cost rows. The existing [UltimateWeapons.md](UltimateWeapons.md) comparison already contains the 36 SDK tracks and the Tower Hub aggregate cross-check; it retains the 10-Stone Inner Land Mines ordinary-total conflict (SDK 23,042 vs Tower Hub v29.0.5 23,032). The Help article's numeric stat ranges do not substitute for those per-level stone tables.

### Sources and provenance

- [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons)
- [Tower Hub — Ultimate Weapons overview](https://www.tower-hub.com/wiki/uw/ultimate-weapons) (last verified 2026-11-01)
- [SDK Effective Paths damage stats](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/effective-paths/damage-stats.ts)
- [SDK UW damage-rate model](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/effective-paths/uw-dps.ts)
- [SDK damage-stat tests](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/tests/mechanics/effective-paths-damage-stats.test.ts)
- [SDK UW stone ladders](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/ultimate-weapons/stones.data.ts)
 

## Enemy Types and Enemy Effects — owner-provided Help transcription

**Source URL supplied with this transcription:** https://mytower.app/help/enemies.md  
**Source note supplied:** the Data pages /data/enemy-types and /data/enemy-effects render only in a browser; this Help page is described as the readable equivalent.  
**Provenance:** full text supplied by the repository owner in the Samantha GKB Builder conversation. The live MyTower URL was not independently readable in this pass. Treat all statements below as **USER-PROVIDED / EXTERNAL-UNVERIFIED**, not as independently captured MyTower output or verified game behavior. Preserve the source wording and values; no missing values have been inferred.

The supplied text states that values are multipliers of the wave base, before the player's labs. Exact health and damage at any tier and wave are said to come from https://mytower.app/tools/enemy-stats.

### 1. Enemy Types: health and damage multipliers

| Enemy | Group | Health | Contact damage | Notes |
|---|---|---:|---:|---|
| Basic | Spawn table | 1x | 1x | Melee every 2 s, each attack 4% stronger than the last |
| Fast | Spawn table / Saboteur escort | 1x | 1x | About 2x Basic speed, extra speed from wave 100 |
| Tank | Spawn table / Commander escort | 5x | 1x | About half Basic speed, heavy (less knockback) |
| Ranged | Spawn table / Overcharge escort | 1x | 1x | Stops at firing distance, shoots every 2.5 s, no 4% ramp |
| Protector | Spawn table, from T2 | 0.6x | 1x | Max 1 per wave, max 10 alive; bubble: enemies inside take 60% damage |
| Boss | Every wave multiple of 10 | 20x | 1x | Slow and heavy; more often with More Bosses |
| Vampire | Elite | 2x | 1x | Drains 0.2% tower max health every 0.1 s when close, stops health regen |
| Ray | Elite | 1x | 1x | Stops at about 86% of range, charged shot every 30 s for 2x damage |
| Scatter | Elite | 2x | 0.5x | Splits into 2 Scatter Children on death |
| Scatter Child | From Scatter | 1x down to 0.125x | 0.5x | 4 generations, 30 children total, max 20 alive; each generation has half the health of the one before; drops no cells |
| Saboteur | Fleet leader | 20x | none | Attacks do no damage; each hit takes one level off a random Ultimate Weapon's main stat |
| Commander | Fleet leader | 20x | none | Pulses every 10 s (down to 2 s by wave 4001), making nearby enemies tougher and faster; never attacks |
| Overcharge | Fleet leader | 20x | none | Charges 3 s, fires a bolt; each bolt 1.4x the previous, no cap; parting blow on death |

Fleets arrive from T14 in farm runs and in Legend and Mythic tournaments. Elites follow a schedule rolled at the start of the run. Elites drop cells; fleet leaders drop module shards or reroll shards.

### 2. Enemy Effects: what does and does not affect each enemy

"Partly" means the effect applies with a reduction or a condition. "Ultimate" means the enemy's own ultimate battle condition (see https://mytower.app/help/battle-conditions.md).

Not in the table: Golden Tower, Golden Bot, Bot Bot, the Fetch, Summon and Scout chips (they work on rewards, bots or damage, not on an enemy), and module effects.

#### Basic

- Affected by: Tower shots, Knockback, Rend Armor, Thorns, Shockwave push, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Black Hole, Spotlight, Flame Bot, Thunder Bot stun, Thunder Bot slow, Amplify Bot, Guardian Attack, Guardian Ally.
- Orbs: destroyed on contact; under Orb Resistance it loses that share of max health instead. Safe inside a Protector's bubble.
- Death Ray: destroyed on contact; under Death Ray Resistance it loses that share of max health instead. Inside a Protector's bubble, only the card mastery’s damage.
- Not affected by: Plasma Cannon, Energy Net, Guardian Bounty.
- Ultimate: a spawning Basic can turn into a Fast, Tank, Ranged, Boss or Protector. Changes nothing in the effects list.

#### Fast

- Affected by: same list as Basic, plus Guardian Bounty.
- Orbs and Death Ray: same as Basic.
- Not affected by: Plasma Cannon, Energy Net.
- Ultimate: each Fast links nearby enemies, which then move at its speed. While it is on:
  - Thorns: half damage.
  - Orbs: counts as a Boss (loses the Orbs Boss Hit lab's share of max health, nothing without that lab).
  - Death Ray: ignored.
  - Black Hole: never captured.
  - Thunder Bot slow: the linger is 1% weaker per level of Fast's Ultimate; no lab cuts that level.

#### Tank

- Affected by: same list as Fast (including Guardian Bounty).
- Orbs and Death Ray: same as Basic.
- Not affected by: Plasma Cannon, Energy Net.
- Ultimate: in windows (effective level x 3 seconds of every 300), Tanks are treated like Bosses and stop at the distance ranged enemies fire from under the Ranged Distance / Ranged Damage trade-off perk, whether or not the player took it. The Ranged Enemy Range lab and vault node also change where they stop. While the window is open:
  - Knockback: no.
  - Thorns: half damage.
  - Shockwave push: not pushed.
  - Orbs: counts as a Boss.
  - Death Ray: ignored.
  - Land Mine Stun: no.
  - Black Hole: not captured (one already inside is captured again when the window closes).
  - Guardian Ally: no.
  - Guardian Bounty: no.

#### Ranged

- Affected by: same list as Fast (including Guardian Bounty).
- Orbs and Death Ray: same as Basic.
- Not affected by: Plasma Cannon, Energy Net.
- Ultimate: a Ranged hit on the tower silences it for a moment. While it is on:
  - Thorns: half damage.
  - Orbs: counts as a Boss.
  - Death Ray: ignored.
  - Black Hole: never captured.

#### Protector

- Affected by: Tower shots, Knockback, Rend Armor, Shockwave push, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Black Hole, Spotlight, Flame Bot, Thunder Bot stun, Thunder Bot slow, Amplify Bot, Guardian Attack, Guardian Ally, Guardian Bounty.
- Thorns (partly): 70% of the damage; the Protector Damage Reduction lab raises it. Same cut for enemies in its bubble.
- Death Ray (partly): only the Death Ray mastery's damage, a share of max health.
- Not affected by: Plasma Cannon, Energy Net, Orbs (orbs never hurt Protectors).
- Ultimate: in windows (effective level x 3 s of every 300), Protectors and the enemies in their bubbles, except Vampires and Rays, move at one fixed speed. While the window is open:
  - Knockback: no (also for enemies in the bubble, Vampires included).
  - Thorns: half of its 70%.
  - Shockwave push: no (also in the bubble).
  - Land Mine Stun, Inner Mine Stun, Swamp Stun, Thunder Bot stun: the stun lands but the fixed speed keeps it moving.
  - Slow Aura, Chrono Field, Thunder Bot slow: ignored by the fixed speed.
  - Poison Swamp: takes damage but not the slow.
  - Black Hole: held but takes no Black Hole damage (also in the bubble).
  - Guardian Ally and Guardian Bounty: no.

#### Boss

- Affected by: Tower shots, Rend Armor, Land Mines, Nuke, Plasma Cannon, Energy Net, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Poison Swamp, Spotlight, Flame Bot, Amplify Bot. Inner Mine Stun and Swamp Stun work on Bosses too.
- Partly: Thorns (half damage); Orbs (loses the Orbs Boss Hit lab's share of max health per contact, nothing without the lab); Thunder Bot slow (full slow inside the field, linger a quarter as strong); Guardian Attack (half damage).
- Not affected by: Death Ray, Land Mine Stun, Thunder Bot stun, Guardian Ally, Guardian Bounty. Never knocked back. Not pushed by Shockwave (the Anti-Cube Portal module's damage boost still applies). Never captured by Black Hole, so it takes no Black Hole damage.
- Drops: 15% chance of reroll shards (none within 5 waves of the last reroll shard drop), and a chance of a Common or Rare module.
- Ultimate: Bosses spawn with extra health. Changes nothing in the effects list.

#### Vampire (elite)

- Affected by: Tower shots, Rend Armor, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Spotlight, Flame Bot, Amplify Bot, Guardian Attack.
- Knockback: heavy, so the push is small.
- Thorns: on its melee hits, and with the Garlic Thorns lab on its drain too.
- Partly: Plasma Cannon (only with the card's mastery, scaled by the Plasma Cannon Mastery lab); Thunder Bot slow (linger a quarter as strong).
- Not affected by: Orbs, Death Ray, Energy Net, Thunder Bot stun, Guardian Ally, Guardian Bounty. Not pushed by Shockwave. Never captured by Black Hole.
- Ultimate: Vampires drain more. Thorns half damage while on.

#### Ray (elite)

- Affected by: Tower shots, Rend Armor, Thorns, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Spotlight, Flame Bot, Amplify Bot, Guardian Attack.
- Partly: Plasma Cannon (only with mastery); Thunder Bot slow (linger a quarter as strong).
- Not affected by: Orbs, Death Ray, Energy Net, Thunder Bot stun, Guardian Ally, Guardian Bounty. Never knocked back. Not pushed by Shockwave. Never captured by Black Hole.
- Ultimate: Rays charge their shot faster. Thorns half damage while on.

#### Scatter (elite)

- Affected by: Tower shots, Rend Armor, Thorns, Land Mines, Nuke, Land Mine Stun, Slow Aura, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Spotlight, Flame Bot, Amplify Bot, Guardian Attack.
- Knockback: heavy, so the push is small.
- Chain Lightning: the Lightning Amplifier - Scatter lab makes each later bolt on it hit harder.
- Partly: Plasma Cannon (only with mastery); Thunder Bot slow (linger a quarter as strong).
- Not affected by: Orbs, Death Ray, Energy Net, Thunder Bot stun, Guardian Ally, Guardian Bounty. Not pushed by Shockwave. Never captured by Black Hole.
- Ultimate: Scatter Children get more health. Thorns half damage while on.

#### Scatter Child

- Same as Scatter, except: Plasma Cannon does not affect it (only the parent Scatter is a target), and it drops no cells.
- Ultimate: Scatter Children get more health. Thorns half damage while on.

#### Saboteur (fleet leader)

- Affected by: Tower shots, Rend Armor, Land Mines, Nuke, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, Poison Swamp, Spotlight, Flame Bot, Amplify Bot.
- Partly: Knockback (pushed by normal shots, not by shots under the Light Speed Shots lab; heavy); Thorns (15% of the usual share, read from current health rather than max; Thorns Resistance does not apply); Land Mine Stun, Inner Mine Stun, Swamp Stun (half the stun time); Chrono Field (half the slow); Thunder Bot slow (linger a quarter as strong).
- Not affected by: Orbs, Death Ray, Plasma Cannon, Energy Net, Thunder Bot stun, Guardian Attack, Guardian Ally, Guardian Bounty. Not pushed by Shockwave. Never captured by Black Hole.
- Escorts: ordinary Fast enemies.
- Ultimate: a Saboteur can attack through the wall. Changes nothing in the effects list.

#### Commander (fleet leader)

- Affected by: same list as Saboteur, except Thorns.
- Partly: Knockback, Land Mine Stun, Inner Mine Stun, Swamp Stun, Chrono Field, Thunder Bot slow (same reductions as Saboteur).
- Not affected by: Orbs, Death Ray, Plasma Cannon, Energy Net, Thunder Bot stun, Guardian Attack, Guardian Ally, Guardian Bounty. Thorns never fire (it never attacks). Not pushed by Shockwave. Never captured by Black Hole.
- Escorts: ordinary Tank enemies.
- Ultimate: in windows, each Commander pulse takes a level off the player's workshop Damage and Health for the rest of the run. Changes nothing in the effects list.

#### Overcharge (fleet leader)

- Affected by / partly / not affected by: same as Saboteur (including Thorns at 15%).
- Escorts: ordinary Ranged enemies.
- Pulsar Harvester is the only effect that lowers the bolt itself (it can go below the wave 1 value; later bolts grow from the lowered value). Chain Thunder also cuts each bolt.
- Tools: https://mytower.app/tools/overcharge-survival (which bolt breaks defense or kills) and https://mytower.app/tools/enemy-stats.
- Ultimate: each Overcharge bolt grows faster than the last. Changes nothing in the effects list.

### 3. Quick matrix: who is immune to what

| Effect | Immune enemies |
|---|---|
| Plasma Cannon | Basic, Fast, Tank, Ranged, Protector, all fleet leaders, Scatter Child (elites only with mastery) |
| Energy Net | All except Boss |
| Orbs | Protector, all elites, all fleet leaders |
| Death Ray | Boss, all elites, all fleet leaders |
| Thunder Bot stun | Boss, all elites, all fleet leaders |
| Guardian Ally | Boss, all elites, all fleet leaders |
| Guardian Bounty | Basic, Boss, all elites, all fleet leaders |
| Guardian Attack | Saboteur, Commander, Overcharge |
| Black Hole capture | Boss, all elites, all fleet leaders |
| Shockwave push | Boss, all elites, all fleet leaders |

**Source and verification boundary:** this section records the owner-provided text attributed to MyTower Help. It has not been independently retrieved from the live page in this pass. The stated URL, page equivalence, numeric values, and behavior remain unverified here. Do not silently merge these statements with the separately inspected Ultimate Weapons Help, Tower Hub, or SDK records.
---

## Tower Stats — condensed owner-provided notes

**Source attribution:** condensed notes supplied by the repository owner, attributed to [MyTower Help — Tower Stats](https://mytower.app/help/tower-stats.md). This is a working summary of key rules, formulas and numbers, not a full copy.

**Verification status:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live source page was not independently retrieved during this update. The notes are not independent gameplay verification. Preserve the source's terminology, numbers, conditions and caveats; do not silently reconcile them with SDK, Tower Hub, other Help pages or game observations. For exact current values, the source note directs readers to the page and MyTower tools. Account-specific outputs depend on the player's save and game version.

**Short forms:** DW = Death Wave; UW = Ultimate Weapon; BH = Black Hole; SW = Second Wind.

### 1. Core idea

- Most stats are products of multiple sources. If every source multiplies, a +10% contribution from any one source is +10% overall; the cheapest +10% is the most efficient. Additive sources such as Defense % and critical chance behave differently.
- Per-shot attack order: damage × critical multiplier × distance bonus × effects on the enemy.
- Per-hit defense order: percentage reductions, then Defense Absolute, then wall or tower, then life savers.

### 2. Attack side

#### Tower Damage

Tower Damage is the product of the Damage workshop row, Damage lab, Damage card (plus Mastery and its lab), Cannon module plus Damage+ enhancement, Damage Vault node, relics, perks and Attack Dissonance bonus. Same-stat relics add into one multiplier (for example, two +10% relics produce ×1.2). Listed perk interactions include Damage up; Tower Damage/Boss Health up; and Enemy Damage/Tower Damage halves.

Temporary in-run multipliers:
- Berserker: up to ×8; up to ×500 after Death Defy with Viking Funeral.
- Amplifying Strike: ×5 during its window.
- Project Funding: scales with cash.
- Demon Revenge.
- Super Tower card and Demon Mode (×300) multiply each shot.

**Damage Cap Slider (Vault):** caps damage at a fraction of current-wave base enemy health. Dissonance multiplies on top, so the effective cap is higher. It is off during Intro Sprint.

**Infinity Threshold (Generator module):** free upgrades can push in-run Damage, Health and Health Regen past 6,000 levels by 1,000–4,000.

**Attack Dissonance run:** damage is fixed at 1; crits, Damage/Meter, Rend Armor, Multishot, Rapid Fire and Bounce Shot are off.

#### Attack Speed

Attack Speed = (workshop × card × lab × mastery + Cannon substat) × Attack Speed+ enhancement × Vault × (1 + relics).

- It is not shots per second: a hidden reducer lowers the real rate as the stat rises; Rapid Fire has its own reducer. Tools: [Attack Speed curve](https://mytower.app/tools/attack-speed/curve) and [Attack Speed frequency](https://mytower.app/tools/attack-speed/frequency).
- Without Light Speed Shots lab: at most one shot per rendered frame, so high Attack Speed is wasted at high game speed. With it: all shots due in a frame fire together (up to 1,000), hit instantly and share one crit roll per enemy.
- Shots fly faster with higher Attack Speed. A shot expected to kill marks its target for up to 2 seconds, so the tower stops aiming at it.
- Plasma Cannon shots and Energy Net nets travel at a speed set by Attack Speed even with Light Speed Shots.

#### Target priority

Default target is the closest enemy in range, skipping enemies a projectile in flight will kill. Target Priority lab ranks enemy kinds: Closest, Basic, Fast, Tank, Ranged, Boss, Spotlight, Protector, Elites and Fleets. Anything ranked below Closest is never selected. Only the main shot follows this priority; Multishot, bounces, Chain Lightning, UWs and bots choose targets independently. Multishot always skips the closest enemy.

#### Rapid Fire

Each tower firing rolls Rapid Fire (when off, after 0.75 seconds since the last window). Success opens a window lasting 0.9 × Rapid Fire Duration seconds with a boosted fire rate.

#### Multishot

One roll per firing. On success, fires at up to (Multishot Targets − 1) other enemies in range: first found, not nearest; never the closest and never one about to die. Normal projectiles skip Saboteurs. Each extra shot rolls its own crit and Rapid Fire. Targets = 2 at level 0, then +1 per level.

#### Critical hits

- Every shot rolls Critical Chance; 100% or more always crits. A crit = shot × Critical Factor. Only a crit rolls Super Crit Chance; super crit = shot × Critical Factor × Super Crit Mult.
- Average shot = 1 + c(F − 1) + c × s × F × (M − 1), where c = crit chance, s = super crit chance, F = Critical Factor and M = Super Crit Mult.
- Critical Chance adds: workshop (level + 1%), card, mastery, Cannon substat, Vault and relics.
- Critical Factor: (workshop 1.2 + 0.1/level) × lab + substat, then × enhancement × Vault × relics.
- Super Crit Chance: workshop 0.2/level + lab + mastery + substat + Vault + relics + Being Annihilator (requires the workshop line unlocked or Being Annihilator).
- Super Crit Mult is a similar product and also × (1 + Super Critical Chance mastery).
- Being Annihilator (Cannon): after a super crit, the next 5 shots are super crits.
- Land Mines, Flame Bot, Chain Lightning, Death Wave, Inner Land Mines, Poison Swamp and Smart Missiles do not roll crits; they use average multiplier (1 + c × F) × (1 + c × s × M). Land Mine crit chance in this expression is capped at 100%. Ultimate Crit card gives UWs their own crit roll.

#### Range

Range in meters shown = (1 + 0.02 × Range lab level) × workshop (30 m + 0.5 m/level) × Range card + Cannon substat, then softened: above 80 m a cut grows linearly to 16% at 220 m and remains 16% (220 m raw displays about 185 m).

- Only enemies inside the range circle are targeted.
- Orbs can be placed between min(range, 60 m) and 1.3 × range (with Workshop Orb Adjuster Vault node or Extra Orb Adjuster lab).
- Chrono Field Range lab also moves spawns outward and slightly enlarges tower/wall.
- Attack Dissonance run fixes range at 30 m.
- Tool: [Range Visualizer](https://mytower.app/tools/range-visualizer).

#### Damage / Meter

Each hit from the tower's own projectiles (bullets, bounces, Light Speed shots) is multiplied by [1 + distance² × Damage/Meter stat × Scout guardian chip bonus], with distance measured in field units at the moment of hit. The distance is squared, so far hits gain much more. Meters do not map to a fixed distance: edge of 30 m range is about 1.6 field units, 60 m about 2.3, 100 m about 3.0; doubling range roughly doubles (not quadruples) the edge bonus.

Damage/Meter stat = (workshop × lab + Cannon substat) × Range card mastery × enhancement × Vault × relics. Very large multipliers are trimmed (×0.98 at 50,000 down to ×0.84 from 100 billion). It does not apply to UWs, orbs, mines or thorns; Spotlight Plus uses the same distance rule.

#### Bounce Shot

After a direct hit, repeated Bounce Shot Chance rolls add hops until a failure or the Bounce Shot Targets limit (level + 1, plus the perk). P(at least k hops) = p^k. Hops target another enemy within Bounce Shot Range of the previous one, never the same enemy twice. Each hop carries full damage and the crit, with Damage/Meter from that enemy's distance, rend, Chain Lightning, knockback and lifesteal. Hops do not bounce again. Astral Deliverance (Cannon) multiplies hop k by (1 + value)^k.

#### Shot trigger sequence

- Main shot rolls crit, Multishot and Rapid Fire on firing; Chain Lightning, knockback and Bounce Shot on hit.
- A Multishot shot is a full shot but cannot roll Multishot.
- A bounce hop rolls only Chain Lightning and knockback and carries the source crit.
- Chain Lightning bolts only roll Smite and add shock.

#### Rend Armor

Each non-killing projectile hit rolls Rend Armor Chance (cap 100%). Success raises that enemy's rend multiplier (starts ×1) by Rend Armor Mult, up to a maximum; it jumps to max once within (Rend Armor Max enhancement value − 1) of it. Applies to bullets, bounces, Light Speed shots, Land Mines and Poison Swamp with Swamp Rend labs.

Max = (1 + Max Rend Armor Multiplier lab + Cannon substat %) × Rend Armor Max enhancement. Havoc Bringer (Cannon) can jump straight to max.

#### How a hit lands

Shot (with crit) × Damage/Meter × enemy damage-taken multipliers × rend. Damage-taken multipliers are raised by Amplify Bot, Spotlight, Energy Net, Chain Lightning shock and Anti-Cube Portal; lowered by a Protector shield. After damage: Chain Lightning, knockback, rend (if alive), then Bounce Shot.

Armored enemies: each hit uses one armor point and deals no damage (Death Wave, Orbital Augment, Plasma Cannon, Nuke and guardian attacks ignore armor). Overkill is wasted, including for lifesteal.

#### Orbs

- Touch kills Basic/Fast/Tank/Ranged outright. Bosses, Tanks in their Ultimate, Ultimate Fast and Ranged lose max health × Orbs Boss Hit lab (nothing without that lab).
- Protectors, enemies inside a Protector shield, elites and fleet leaders are immune.
- Under Orb Resistance, a touch removes a share of max health instead.
- Count = Orbs workshop row + Orbs Vault node + Armor substat + Orbs perk.
- Extra Orb card adds a second ring (own speed: card 0.3–0.9 + Orbs Speed lab). Extra Extra Orbs lab adds orbs to it but multiplies its speed by 0.94 / 0.88. More workshop orbs make each turn slower.
- Negative Mass Projector (Armor): touches lower enemy damage. Sentry Protocol (Armor): orbs remain stationary and fire mini-orbs.
- Defense Dissonance run: no workshop orbs.

#### Land Mines

On enemy death, one Land Mine Chance roll (0.6%/level + Armor substat) drops a mine, up to 50 at once. It detonates on touch or automatically after 25 seconds + Land Mine Decay lab. Blast radius = 0.9 × Land Mine Radius (× Blast Zone mastery).

Damage = tower damage × Land Mine Damage % × average crit × Area of Effect card × enemy damage-taken × rend.

Land Mine Damage % = (100 + 10/level + lab + Armor substat) × enhancement × perk.

Land Mine Stun card: 40% stun chance per victim (all except Bosses and Ultimate Tanks; fleet leaders receive half duration). Mastery Flashbang: stunned enemies may miss attacks.

#### Thorns

Every enemy attack on the tower (melee, ranged, Ray, Overcharge bolt) reflects Thorns % of the attacker's max health, even if blocked or missed. It ignores damage multipliers.

Thorns % = (workshop 1/level + Armor substat) × (1 + Vault %) × relics.

- Half damage versus Bosses, Ultimate Tanks/Protectors/Fast/Ranged, and Rays/Scatters/Vampires in their Ultimate.
- Fleet leaders take 15% of Thorns % applied to current health.
- Protectors and shielded enemies take 70% (Protector Damage Reduction lab raises it).
- Thorns Resistance lowers it.
- Wall hits reflect only with Wall Thorns lab.
- Sharp Fortitude (Armor): +1% per earlier thorn hit on that enemy.
- Vampire drain receives Thorns only with Garlic Thorns lab.
- Tool: [Thorns Calculator](https://mytower.app/tools/thorns).

#### Knockback

Each non-killing projectile hit rolls Knockback Chance = workshop 1%/level + Armor substat + Vault. Push = Knockback Force / enemy mass, then a 0.13-second lockout.

Immune: Bosses, Rays, Ultimate Tanks, Protectors/shielded enemies during Protector Ultimate, and enemies in a Black Hole. Saboteur/Commander/Overcharge are immune to Light Speed shots. Lifesteal/Knockback Force perk lowers force.

#### Shockwave

A ring every Shockwave Frequency seconds (20 s at level 0, −0.15 s/level, minus Armor substat and Vault, minimum 7 s) pushes enemies outward; Bosses and fleet leaders are not pushed. It deals no damage itself.

Anti-Cube Portal (Armor): touched enemies (Bosses too) take ×10/15/20/25 damage (by rarity) for 7 seconds.

#### Frame rate

Physics steps are fixed in game time, but many events happen once per rendered frame: shots without Light Speed, Vampire drain, orb/Death Ray/Spotlight turning, speed/stop updates and spawn rolls. Spawn roll is 8/s, at most once per frame, so below 8 × game speed FPS, spawns are lost. Frames longer than 1/3 second real time are counted as 1/3 second. Set Simulator Frame Rate to the device's real FPS.

### 3. Defense side

#### Health

Health = Health workshop × card × lab × mastery × relics × Armor module × Health+ enhancement × Vault × Defense Dissonance × Death Wave multiplier × perks (Max Health up; Coins/Max Health and Health Regen/Max Health down).

Death Wave: each kill of an enemy hit by DW adds 0.0005 to a multiplier starting at ×1 each run, up to the Death Wave Health lab cap. Defense Dissonance run fixes max health at 1. Current health retains its fraction when max health changes.

#### Health Regen

Health Regen = product of workshop, card, lab, mastery, (1 + Armor substat %), enhancement, Vault, relics and perks (Enemy Health/Regen + Lifesteal holds it at ×0.1). It heals every second up to max and stops while a Vampire drains. Angel Wings (Second Wind mastery) boosts tower and wall regen for some waves.

#### Damage taken — order for each hit

1. Enemy damage (melee grows ×1.04 per earlier attack; ranged does not).
2. × (1 − Negative Mass Projector debuff), × (1 − Chain Thunder reduction).
3. The Dome (new in 30.0): × (1 − current block); counted as Damage Blocked.
4. If Second Wind or Demon Mode is active, hit deals nothing (still triggers Thorns).
5. × (1 − Defense %), × cuts from Chrono Field, Flame Bot burn and Black Hole with Primordial Collapse.
6. Subtract Defense Absolute (floor 0).
7. Miss chance: Harmony Conductor dodge, then Flashbang.
8. On the tower, a hit smaller than current health can be absorbed by an Energy Shield charge.
9. Wall takes it if the enemy attacks the wall, otherwise tower. A hit ≥ current health goes to the life-saving order.
10. Thorns hit back.

#### Defense %

Defense % adds: workshop 0.5/level + lab + Extra Defense card + mastery + Armor substat + Vault + relics + perk; capped at 98%. Damage taken is (100 − Defense %)%. Going from 90% to 95% halves damage taken. Since 29.2, the perk stops being offered at 98%. Defense Dissonance run sets it to 0.

#### Defense Absolute

Defense Absolute = workshop × lab × enhancement × Fortress card × (1 + Armor substat %) × Vault × relics × perk.

It is subtracted last, so it is more valuable with more percentage reductions (at 90% Defense %, 1,000 Absolute equals 10,000 raw). Strong against many small hits; fades as enemy damage grows.

#### Other reductions

Other sources listed: The Dome (Block %, grows with each activation until a hit costs health), Chrono Field Damage Reduction lab, Flame Bot (boosted by Bot Bot), Primordial Collapse (Core module), Chain Thunder lab (5/3 of the share of max health taken, up to the lab cap), Negative Mass Projector, Harmony Conductor (half chance versus Bosses), Flashbang, and enemy-side labs/Vault nodes/Enemy Attack Level Skip/perks.

#### Wall

- Unlocked by the Wall Health workshop line.
- Max health share of tower max health = (Wall Health row + lab + Armor substat)% × enhancement × Vault × Sharp Fortitude; all tower health multipliers grow it.
- While standing, melee enemies attack it and ranged shots hit it. Energy Shield and life savers never act on wall hits.
- Wall regen = tower Health Regen × Wall Regen lab % × Sharp Fortitude. Wall Fortification lets it heal above max.
- When broken, enemies reach the tower. Rebuild takes 1,200 s − 2 s per Wall Rebuild level (reduced by lab, substat, relics, Vault and Fortress Walls mastery; minimum 150 s), then 1.25 s to regrow. Wall Invincibility protects during regrow. Second Wind rebuilds it instantly.
- In tournaments, a broken wall cannot refill past 99% until 2 waves after it broke.

#### Lifesteal

Heals a share of actual projectile damage dealt (no overkill), added once per frame, never above max, and not while a Vampire drains.

Lifesteal % = workshop (requires level 1) × perk × 0.1 if holding Enemy Health/Regen + Lifesteal, + Armor substat. Large heals are trimmed (×0.96 from 100,000 down to ×0.85 from 100 million).

#### Recovery packages

Each wave start rolls Package Chance (workshop + card + lab + Generator substat, cap 100%). Package After Boss lab guarantees one after a boss wave. A package drifts to the tower and heals max health × Recovery Amount, but only up to max health × Max Recovery (starts at ×1.5, above 1, so packages are the only heal above max). Utility Dissonance run sets chance and amount to 0.

#### Life-saving order

Default order: Death Defy, Energy Shield, Second Wind, Demon Mode, Nuke. The Life Saving Ordering Vault node lets the player set a custom order. It triggers when a hit ≥ current health; the first saver that works saves the tower and the hit deals no damage.

- Death Defy: chance = workshop 0.4%/level + Armor substat + Vault, minus Death Defy Down condition; each save multiplies chance against the same enemy by 0.9.
- Energy Shield: one charge absorbs a hit; charge costs the card's seconds and refills 1 s per game second. It also spends charges on ordinary hits unless Energy Shield Restriction Vault node is on; never absorbs Vampire drain. Mastery Repel pushes enemies back.
- Second Wind: health to 50%, all damage blocked for the card's seconds, wall rebuilt, optional Second Wind Blast kills a share of enemies; once per run (or recharged with Recharge Second Wind).
- Demon Mode: acts as saver only with Smart Demon Mode Automation; health to 1, all damage blocked, shots ×300.
- Nuke: acts as saver only with Smart Nuke Automation; health to 1, tower cannot lose health for 15 s, kills a share of enemies.
- Tournaments: Second Wind protection maximum 2 waves, Demon Mode 10 waves, spent Energy Shield charge cannot refill for 2 waves.

#### eHP and eRec

Used by the Paths:
- eHP = health pool × all damage reductions (pool can be tower health, package pool = health × Max Recovery, or wall). Raise it if dying to one hit that is too large.
- eRec = how fast a source heals (packages, tower regen, wall regen). Raise it if health drains because healing falls behind.
- The Dome counts toward both.
- Pages: [eHP resource path](https://mytower.app/paths/resource/lab/ehp) and [eRec resource path](https://mytower.app/paths/resource/lab/erec).

### Related pages

- [Enemies and Waves](https://mytower.app/help/enemies-and-waves.md)
- [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md)
- [Perks](https://mytower.app/help/perks.md)
- [Known Bugs](https://mytower.app/help/known-bugs.md)
- [Simulator](https://mytower.app/tools/simulator)

**Account-specific caution:** upgrade costs, next-buy rankings and build/run outcomes depend on the player's save and game version. Do not quote account-specific outputs from memory or from these notes. Use the player's own MyTower save and the site's available tools in the browser.


## Glossary — owner-provided transcription

**Source:** https://mytower.app/help/glossary  
**Source title:** Glossary  
**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The repository owner supplied the complete text in the conversation; the live URL was not independently retrieved in this update. This is not a direct page capture or independent verification of game behavior. The page's own caveat says save-dependent costs, rankings and run outcomes must be obtained from the player's live save and current game version, not quoted from static notes.

### Reading short forms

- A `+` after a weapon or bot short form (GT+, BH+, Bot+) means its Plus upgrade, bought with stones. A `+` after a workshop name (Damage +, Enemy Level Skip +) means a coin-bought Workshop Enhancement.
- Lowercase `r` before a weapon means a run-only copy granted by Unlock Random Ultimate Weapon (for example, rDW).
- Lowercase `p` before a weapon means it is permanently active (pBH).
- Lowercase letters after a weapon identify stats: `d` = duration (or damage), `c` = cooldown, `q` = quantity. Examples: GTd, BHc.
- `#` after a card means its mastery; a number after # is the mastery lab level (ST#3).
- `TO` means trade-off (CTO, RTO).
- A trailing number usually counts or sizes something (ES3, pPS2, CF90).

### Ultimate Weapons

- **Barrage** — Missile Barrage lab for Smart Missiles; manually fired when ready.
- **BH** — Black Hole; BH+ is Consume, dealing a share of wave enemy health to affected enemies when the hole ends.
- **CF** — Chrono Field; CF+ is Chrono Loop, making enemies in the field spiral toward the tower.
- **Chrono Jump** — Inner Land Mine - Chrono Jump lab.
- **CL** — Chain Lightning; CL+ is Smite, with each hit having a chance to deal extra damage based on a share of wave enemy health, up to 100 hits per enemy. CL Thunder = Chain Thunder lab.
- **DW** — Death Wave; DW+ = Kill Wall.
- **GT** — Golden Tower; GT+ = Golden Combo, adding eligible kills to a combo paid as extra cash and coins when the activation ends.
- **ILM** — Inner Land Mines; ILM+ = Charge Mines, increasing mine damage with time alive.
- **d / c / q** — weapon duration (or damage), cooldown and quantity; also used for module substats (GTd, BHc).
- **GTB** — Golden Tower Bonus upgrade or the perk of that name.
- **Perma** — an Ultimate Weapon that stays active without gaps; the Perma tool checks BH, GT and DW.
- **pBH / pGT / pPS / pCF** — the named weapon permanently active. pPS2 means two Poison Swamps active together; example: 100 s duration on 50 s cooldown. pCF90 / CF90 means permanent Chrono Field with 90% slow. 360 SL means Spotlight angle covers 360°.
- **PS** — Poison Swamp (called “Swamp” in lab names); PS+ = Death Creep, making poison ticks ramp faster.
- **rUW / rDW / rBH / rGT** — an unowned UW granted for one run by Unlock Random Ultimate Weapon. The perk copy has fixed upgrade levels above a newly unlocked weapon's level 0, but no labs or Plus. A perk-granted DW still gives its base coin and tower-health bonuses.
- **SL** — Spotlight; SL+ = Light Range, boosting Spotlight damage bonus by Damage / Meter.
- **SLM** — Spotlight Missiles lab, launching missiles at enemies in Spotlight; it has its own run switch.
- **SM** — Smart Missiles; SM+ = Cover Fire, adding one missile every few seconds.
- **Sync** — matching weapon (or bot) cooldowns so they activate together. Multiverse Nexus syncs DW, GT and BH. UW timing Sync is time-based; bot Synchronicity is spatial.
- **TD** — The Dome (introduced in game version 30.0); TD+ = Preservation, retaining some activations after a hit resets The Dome.
- **UW** — Ultimate Weapon. The ten listed are BH, CF, CL, DW, GT, ILM, PS, SL, SM and TD.
- **UW+** — a weapon's Plus upgrade; each successive Plus unlock costs more stones.

### Bots and Guardian

- **AB** — Amplify Bot; Bot+ = Echoing Shot.
- **BB** — Bot Bot; Bot+ = Maximum Power.
- **Bot+** — a bot's Plus ability, unlocked with stones and levelled with medals.
- **CD / Dur** — cooldown / duration (for example, Amp Bot CD or Gold Bot Dur).
- **FB** — Flame Bot; Bot+ = Wildfire.
- **GB** — Golden Bot; Bot+ = Bonus Cells.
- **Guardian** — companion that runs chips: Attack, Summon, Scout, Bounty, Ally and Fetch. Chips and slots cost bits.
- **Stun Bot** — condensed lab-name term for Thunder Bot.
- **Synchronicity** — stone-bought upgrade available after all five Bot+ abilities are owned; buys 2–5 slots that keep bots spatially stacked so their areas overlap.
- **TB** — Thunder Bot; Bot+ = Titan Shock.

### Workshop and stats

- **ASpd** — Attack Speed.
- **CPK** — Coins / Kill Bonus workshop upgrade and lab.
- **CPW** — Coins / Wave.
- **Def % / Def Abs** — Defense % (workshop label: Defense Percent) / Defense Absolute.
- **DPM** — Damage / Meter, distance-based bonus damage.
- **EALS** — Enemy Attack Level Skip, workshop upgrade and lab.
- **EHLS** — Enemy Health Level Skip; each wave adds its percentage to a running total and each full 100% skips one level of enemy-health growth.
- **ELS** — Enemy Level Skip, meaning EHLS and EALS together. Enemy Level Skip + is the enhancement for both; “ELS Only” in Simulator buys both.
- **Enhancements / WS+** — coin upgrades layered on workshop rows (Damage +, Health +, Coin Bonus +); Workshop Enhancements lab unlocks them. The source notes that an additional in-run stat level generally beats a 1% enhancement, with ELS as an exception requiring tier/run-length balancing.
- **Frup** — free upgrades: chance a wave grants a free level to an attack, defense or utility upgrade. “Free-up locked” upgrades cannot be selected by free upgrades.
- **Interest** — Interest / Wave, extra cash per wave as a percentage of held cash, up to a cap.
- **KB** — Knockback Chance and Knockback Force.
- **LM** — Land Mine, covering workshop Land Mine Chance, Damage and Radius; distinct from Inner Land Mines.
- **Max Rend** — Max Rend Armor Multiplier lab.
- **OBH** — Orbs Boss Hit lab; lets orbs damage Bosses and Tanks under Tank's Ultimate, removing a share of max health rather than killing outright.
- **Pkg** — Recovery Package (Package Chance, Recovery Amount, Max Recovery).
- **Regen** — Health Regen.
- **SCC / SCM** — Super Crit Chance / Super Crit Mult.
- **SW** — Shockwave in SW Size; Second Wind in SW Mastery and Recharge SW. Interpret by context.
- **Wall Fort / Wall Invinc** — Wall Fortification / Wall Invincibility labs.
- **Workshop / WS** — permanent coin upgrades in Attack, Defense and Utility; in-run levels are bought with cash.

### Cards

- **AoE** — Area of Effect card.
- **CC** — Critical Chance card (also Crowd Control in run/build context).
- **DDR** — Double Death Ray lab.
- **DM** — Demon Mode card.
- **DR** — Death Ray card.
- **EB** — Enemy Balance card.
- **EN** — Energy Net card.
- **ES** — Energy Shield card; Extra ES = Energy Shield Extra Hit lab; ES2 / ES3 = shield that takes 2 / 3 hits.
- **IS** — Intro Sprint card.
- **Life savers** — Death Defy, Energy Shield, Second Wind, Demon Mode and Nuke.
- **LMS** — Land Mine Stun card.
- **#** — card mastery marker; Damage# = Damage Mastery, ST#3 = Super Tower Mastery lab level 3. Some players use + (ST+3), but # is less ambiguous.
- **Mastery** — card mastery, unlocked with stones then researched as a lab; Berserker's mastery is Viking Funeral.
- **PC** — Plasma Cannon card; some pages also use PC for Primordial Collapse module.
- **SA** — Slow Aura card.
- **ST** — Super Tower card.
- **SW** — Second Wind card in card/mastery names.
- **WA** — Wave Accelerator card.
- **WS** — Wave Skip card or Workshop; use context.

### Modules

- **ACP** — Anti-Cube Portal (Armor): enemies touched by Shockwave take increased damage for 7 s.
- **Anc** — Ancestral rarity; “Anc 5★” = Ancestral with five stars.
- **AS** — Amplifying Strike (Cannon): tower damage ×5 briefly after Boss or Elite kill.
- **AD** — Astral Deliverance (Cannon): each Bounce Shot hop multiplies projectile damage again; at Ancestral the stated factor is 1.8 per hop.
- **Assist module** — second module of same type contributing a share of its effects; Assist Module labs increase that share.
- **BA** — Being Annihilator (Cannon): increases Super Crit Chance; each super crit makes the next five shots super crits.
- **BHD** — Black Hole Digestor (Generator): adds Coins / Kill Bonus for each free upgrade that wave, but free upgrades cannot raise Range.
- **DC** — Dimension Core (Core): changes Chain Lightning and stacks its Shock.
- **DP** — Death Penalty (Cannon): chance to mark each spawning enemy to die in one hit.
- **Fodder** — copies spent to raise module rarity.
- **GC** — usually Glass Cannon; sometimes Galaxy Compressor (Generator), where each Recovery Package reduces UW cooldowns except Poison Swamp.
- **GS** — Gilded Sniper (Cannon): chance on each kill to apply all coin bonuses even out of range. In Income Breakdown, GS perk means Increase Max Game Speed.
- **HB** — Havoc Bringer (Cannon): chance to max Rend Armor at once.
- **HC** — Harmony Conductor (Core): poisoned enemies can miss attacks.
- **IT** — Infinity Threshold (Generator): free upgrades can raise Damage, Health and Health Regen beyond the in-run level limit.
- **MH** — Magnetic Hook (Core): fires Inner Land Mines at Bosses entering range.
- **MVN** — Multiverse Nexus (Core): DW, GT and BH share a cooldown equal to their average plus rarity offset.
- **NMP** — Negative Mass Projector (Armor): Orb hits lower enemy damage and speed, stacking to 50%.
- **OA** — Orbital Augment (Armor): orbiting electrons deal a share of enemies' remaining health.
- **OM** — Om Chip (Core): Spotlight follows Bosses and the Boss boosts damage to nearby enemies; distinct from OC (Overcharge).
- **PC** — Primordial Collapse (Core): adds a Black Hole and reduces damage from enemies in BH range; PC can also mean Plasma Cannon card.
- **PF** — Project Funding (Generator): multiplies tower damage by log10 of cash; the source notes smooth growth, not discrete jumps at powers of ten.
- **PH** — Pulsar Harvester (Generator): projectile hits may lower enemy health and attack level by one.
- **RB** — Restorative Bonus (Generator): each Recovery Package grants +50% Attack Speed temporarily.
- **RR** — reroll, usually reroll shards or rerolling module substats.
- **SD** — Space Displacer (Armor): Land Mines can spawn as Inner Land Mines.
- **SF** — Sharp Fortitude (Armor): increases Wall health/regen and grants Wall Thorns that grow with hits.
- **SH** — Singularity Harness (Generator): increases bot range; enemies burned by Flame Bot take double damage for the rest of their life.
- **SP** — Sentry Protocol (Armor): Orbs stop moving and fire mini-orbs.
- **SR** — Shrink Ray (Cannon): hits can shrink enemy mass.
- **TB** — Tactical Barrage (Core), boosts Smart Missiles; TB can also mean Thunder Bot.
- **Pity** — forced module pulls: 10 consecutive pulls without a Rare forces one; 150 without an Epic forces one.
- **Pri Bonus / Ass Bonus / Ass Sub** — condensed names for Primary Module Bonus, Assist Module Bonus and Assist Module Substats labs; Gen = Generator.
- **Rarity** — Common, Rare, Rare+, Epic, Epic+, Legendary, Legendary+, Mythic, Mythic+, Ancestral, then Ancestral with one to five stars. Unique effect begins at Epic.
- **Shards** — module shards (Cannon, Armor, Generator, Core) level modules; reroll shards reroll substats.
- **Substat** — extra effect rolled on a module; Effect Bans labs exclude selected effects from rolls.
- **Unique effect** — named effect of an Epic-or-better module, such as MVN cooldown synchronization.
- **Unique module / natural epic** — named module starting at Epic, obtained from gem pulls on module banners, with a unique effect; commonly called by initials.
- **WR / WHR** — Wormhole Redirector (Armor): Health Regen can heal up to a share of Recovery Packages' Max Recovery.

### Perks

- **50/50 / 55/50** — Enemy Damage / Tower Damage trade-off: enemies deal 50% less damage (55% with max Improve Trade-off Perks), while tower damage is also reduced by 50%.
- **Ban** — a perk excluded by Ban Perks lab.
- **CTO** — Coins / Max Health trade-off: coins ×1.8 (×1.98 with max Improve Trade-off Perks), tower max health −70%.
- **FPC** — First Perk Choice lab and the selected perk placed in the first offer (levels 2 and 3, since 30.0, also affect the second and third offers).
- **Perk preset** — saved set of first perks, bans and priority list, added with Presets lab level 6 in 30.0.
- **PWR** — Perk Wave Requirement perk, lowering waves required for each next perk; Wave Req lab does likewise.
- **rUW** — Unlock Random Ultimate Weapon perk or the UW it grants.
- **RTO** — Health Regen / Max Health trade-off.
- **SPB** — Standard Perks Bonus lab.
- **TO** — trade-off, as in CTO and RTO.
- **Trade-off perk** — perk with upside and downside, e.g. Tower Damage / Boss Health; Improve Trade-off Perks lab strengthens them.
- **UW perk** — perk for one UW, e.g. Golden Tower Bonus or Black Hole Duration; tournaments have no perks.

### Enemies and battle conditions

- **BC** — Battle Conditions, enemy modifiers in tournaments and high farm tiers (e.g. More Fleets, Armored Enemies); BC Reduction = Battle Condition Reduction lab.
- **DD down / ES down** — Death Defy Down / Energy Shields Down battle conditions.
- **EAS** — Enemy Attack Speed battle condition.
- **Elite** — Ray, Vampire and Scatter enemies; they drop cells.
- **Fleet** — Saboteur, Commander and Overcharge ships; they drop module shards.
- **OC** — Overcharge fleet enemy.
- **Prot / Sab / Vamp** — Protector / Saboteur / Vampire in lab names. Saboteur drains a random UW main stat on hit.
- **Skip Decay** — battle condition that lowers level-skip rates every specified number of waves.
- **Ult** — Ultimate, in enemy-Ultimate conditions and labs (Fast Ult, Tank Ult, Boss Ult).
- **Enemy references** — Enemy Types lists enemies; Enemies and Waves explains scaling.

### Resources

- **Bits** — Guardian bits, spent on chips and chip slots.
- **Cash** — run currency spent on in-run upgrades; does not carry over.
- **Cells** — currency dropped by Elite enemies.
- **Coins** — main currency for Workshop, Enhancements, labs and module levels.
- **CPD** — coins per day; can be more useful than CPH for runs that fit a player's schedule.
- **CPH** — coins per hour, farm-run income measure.
- **Gems** — currency earned or bought, including for lab speedups.
- **Keys** — spent on Vault.
- **Medals** — spent on bots, bot upgrades and Bot+ levels.
- **Milestones** — free and premium rewards at set waves for each tier.
- **Reroll shards / RR** — spent to reroll module substats.
- **Relics** — permanent bonuses from milestones and other sources.
- **Stones** — spent on UWs/Plus, card masteries, assist modules and Bot+ unlocks.
- **Tokens** — guild tokens.

### Runs and build styles

- **ARR** — auto-restart run.
- **CC / Crowd control** — slowing or holding enemies (e.g. BH and CF); CC can also mean Critical Chance card.
- **Devo / hoarding** — keeping stats low and avoiding kills so enemies accumulate, then killing the group during BH with bonuses active. Variants: orb devo and reverse orb devo.
- **Dissonance / disco / disso / diss / DN** — run with one category disabled: Attack, Defense, Utility or Ultimate Weapons; Dissonant Echo labs are DN Echo.
- **Econ** — economy/coins per hour; an econ build/path prioritizes income over waves.
- **EHP** — effective HP, health with defenses included; how large a hit can be survived.
- **EREC / eRec** — effective recovery; healing rate with defenses included.
- **Farm** — normal-tier income run.
- **Glass cannon / GC** — build that survives beyond the point where one enemy hit kills it, relying on crowd control and life savers; damage determines progress.
- **Intro Sprint** — card skipping 10 waves at a time at run start; no coins earned during it; sprint end is the stopping wave.
- **League** — tournament bracket: Copper, Silver, Gold, Platinum, Champion, Legend and Mythic.
- **Orbless** — build without Orbs, aiming for more kills with Spotlight bonus.
- **Overheal** — health above maximum, e.g. from Recovery Packages.
- **Push** — run aimed at a higher wave/tier rather than income.
- **SLIME** — Spotlight and Inner Land Mines; older orbless coin strategy built around Spotlight and Charge Mines (ILM+), synced with BH/GT/DW and Golden Bot.
- **SMAX** — build syncing Smart Missiles with Black Hole so missiles kill when BH fires.
- **Smile** — older build using rotating ILM to stun Bosses near tower so Smart Missiles target them; described as rarely used now.
- **T14 / W5000** — Tier 14 / Wave 5000; tier relics may be written by tier (e.g. T:I).
- **Tournament / tourney** — ranked league run with battle conditions and no perks.
- **Wall build** — build relying on Wall health and regen to hold enemies at the Wall.

### Site terms

- **Compare** — runs two or more builds/presets in Simulator under the same luck.
- **Est. wave** — estimated wave after each step on a path with Use enemy stats enabled.
- **From save** — field follows loaded save until changed.
- **In-Run Upgrades** — Simulator setting that spends run cash on upgrades.
- **Live save / scratch build** — loaded game build / what-if copy editable without changing the live save.
- **One-hit wave** — highest wave whose hit the full health pool survives on an EHP path.
- **Path** — page ranking next purchases for Damage, EHP, EREC or Econ using one resource.
- **Pays Back In / Payback date** — time for an econ-path upgrade to earn back its cost, including lab time.
- **Preset** — saved game loadout; global preset sets every section at once.
- **ROI** — return on investment, gain relative to upgrade cost.
- **Scratch** — scratch build/preset for testing a change.
- **Sim** — Simulator or using it (“sim it”).
- **Starting CPH** — coins per hour before any path step.
- **Target** — level being worked toward on an Input page.
- **Use enemy stats** — path option ranking upgrades by additional waves gained.

### Commonly misnamed terms

- **Ancient** means **Ancestral** (module rarity).
- **Mystic** means **Mythic** (module rarity or league).
- **Enchantments** means **Enhancements** (coin upgrades layered on Workshop).
- **Submod / submodule** means **substat** (rolled module effect).

### Condensed lab-name words

- **Amp** — Amplify or Amplifier.
- **Atk** — Attack.
- **Disc** — Discount (e.g. Enh Atk Disc = Enhancement Attack - Coin Discount).
- **Dmg** — Damage.
- **Enh** — Enhancement.
- **HP** — Health.
- **Mult** — Multiplier.
- **Reduc** — Reduction.
- **Resist** — Resistance.
- **Spd** — Speed.
- **Unlock** — one-level lab that enables a feature (e.g. PS Stun Unlock).
- **Util** — Utility.

### Related pages

- https://mytower.app/help/ultimate-weapons.md
- https://mytower.app/help/perks.md
- https://mytower.app/help/enemies-and-waves.md
- https://mytower.app/help/tower-stats.md
- https://mytower.app/help/economy.md
- https://mytower.app/help/builds.md
- https://mytower.app/help/cards.md
- https://mytower.app/help/bots.md
- https://mytower.app/help/modules.md
- https://mytower.app/help/enemies.md
- https://mytower.app/help/battle-conditions.md
- https://mytower.app/tools/simulator

**Account-specific caution:** costs, recommendations and run outcomes depend on the player's save and game version. Use the live MyTower tools with that save; do not infer account outputs from this static glossary.


## The Dome and 30.0 Ultimate Weapons update — owner-provided Help transcription — 2026-12-08

The repository owner supplied a full updated transcription attributed to [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons). This supplement records the newly supplied The Dome mechanics and the updated ten-weapon unlock schedule. Existing sections above already capture the supplied article's nine earlier weapon families, their Plus effects, damage model, timer behavior, switching, synchronization, perk grants and Simulator workflow; retain those sections as the detailed reference rather than duplicating them wholesale.

### Ten-weapon unlock schedule

The supplied article states that unlock prices depend on the number of weapons already owned, not weapon identity. The full ordinary unlock sequence is **5, 50, 150, 300, 800, 1,250, 1,750, 2,400, 3,000, 3,650 stones** for weapons one through ten. Plus upgrades become available after owning nine weapons; the stated Plus unlock sequence is **500, 625, 750, 975, 1,250, 1,650, 2,200, 2,900, 3,800, 4,800 stones**. The tenth row is now included in the unlock table above. These are unlock prices, not per-level weapon upgrade costs.

### The Dome

The supplied article identifies The Dome as the tenth Ultimate Weapon, introduced in game version 30.0. It is always on and blocks part of each enemy hit on the Tower and Wall. Its **Block %** applies continuously. Every **Cooldown** seconds, an activation adds **Amplification %** reduction to the damage that remains after the existing block; activations accumulate until a hit costs health, at which point the accumulated activations reset to the base Block %.

The remaining share of a hit is:

`(1 - Block %) × (1 - Amplification) ^ activations`

Example from the supplied article: 50% Block %, 10% Amplification and five activations leave `0.5 × 0.9^5 ≈ 0.30`, or about 30% of the original hit (about 70% blocked). Activations have no count cap, but The Dome's total block is capped below 100% at 99.99%.

**Base upgrade ranges and progression stated by the source:**
- Block %: 25% at level 0 to 80% at level 35. It rises by 3 percentage points per level through 40% at level 5, by 2 points per level through 60% at level 15, then by 1 point per level.
- Amplification: 1% to 20%, increasing by 1 percentage point per level.
- Cooldown: 300 s to 50 s, decreasing by 10 s per level.
- The Block % stat is capped at 85% after Core substats.

**Core module substats** can modify all three stats from both the main and assist module:
- The Dome - Block %: +5% at Ancestral.
- The Dome - Amplification: +1% at Mythic and +1.5% at Ancestral.
- The Dome - Cooldown: −5 s at Mythic and −10 s at Ancestral.

The **The Dome Cooldown** perk multiplies cooldown by 0.8 after substats. The supplied article says no lab, Vault node or relic changes The Dome.

**Damage resolution and reset rules:**
- The Dome cuts the hit before Defense %, other percentage reductions and Defense Absolute.
- A hit on the Tower or Wall that costs health resets accumulated activations, including a hit that breaks the Wall.
- A hit that costs no health preserves activations if Defense Absolute covers the remaining damage, or if a separate effect prevents a hit that would otherwise have cost health after The Dome's cut. Named examples: Energy Shield, a life saver, Second Wind, Demon Mode, Wall Invincibility for Wall hits, the Nuke's 15 seconds of immortality, and Harmony Conductor or Flashbang misses.
- Attacks that deal no damage, including Saboteur and Commander attacks, preserve activations. Vampire drain is not reduced by The Dome and does not reset it.
- If The Dome's own reduction is what brings a hit to zero, that hit still resets activations.
- A Saboteur drains Block % levels. At level 0 it switches The Dome off; while disabled it provides no block and its timer adds no activations.

**Timer and run-state behavior:**
- The Dome's timer counts down like the other cooldown timers, is affected by Galaxy Compressor, and starts at its full cooldown at run start.
- When its timer expires, it adds one activation rather than firing a projectile or applying a separate attack.
- If The Dome activated during the wave that just ended, each wave skipped by the next wave skip adds one activation.
- Switching The Dome off clears its accumulated activations and restarts its cooldown. Switching it on does not clear activations. A fresh run starts with zero activations.
- The game's Damage Blocked statistic has a separate The Dome row.

### The Dome+

Also called **Preservation**. A hit that resets The Dome leaves it at up to the Plus level's retained activation count: one activation at level 0, rising to eleven at the top level. Preservation has levels 0–10, is purchased with stones after the Plus unlock, and only functions while The Dome+ is unlocked and its own switch is on.

### Global timer and stat-order additions from the supplied update

- The Dome's timer is included with cooldown timers; expiry adds an activation instead of a weapon firing.
- The supplied stat-order list adds The Dome Block %'s 85% cap after Core substats.
- The supplied article describes seven timed firing weapons (Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Golden Tower, Poison Swamp and Black Hole), Chain Lightning and Spotlight as always-on effects, and The Dome as always-on blocking with cooldown-driven amplification.
- The article's game-version references (including The Dome's introduction in 30.0 and the 29.1 ready-at-start rule for selected duration weapons) are preserved as MyTower Help statements, not independently verified game-version facts.

**Provenance:** the full text was supplied by the repository owner on 2026-12-08. The live URL was not independently retrieved in this update. Treat all newly transcribed details as **USER-PROVIDED / EXTERNAL-UNVERIFIED**, not as a direct page capture or independent gameplay verification. No SDK/Tower Hub values were substituted, no missing values were inferred, and no canonical GKB claim was created or published.



## Perks — owner-provided Help transcription — 2026-12-08

The repository owner supplied the article text attributed to [MyTower Help — Perks](https://mytower.app/help/perks). This section preserves the supplied rules for pick timing, offer generation, perk groups, lab effects, auto-pick, bans, first-perk slots, stacking, and selected special perks. The article's values and behavior are source-attributed; they are not independently verified game behavior.

### Pick schedule

Perks require the **Unlock Perks** lab. Without it, no perk button appears. Before perk-related reductions, the step between picks is:
- Picks 1–20: 200 waves per pick.
- Picks 21–30: 250 waves per pick.
- Picks 31–40: 300 waves per pick.
- Pick 41 onward: 350 waves per pick.

The source gives the corresponding checkpoints as pick 1 at wave 200, pick 20 at wave 4,000, pick 30 at wave 6,500, and pick 40 at wave 9,500.

**Waves Required** lab subtracts a flat number of waves from each pick step before **Perk Wave Requirement** is applied. **Perk Wave Requirement** can be held up to three times and reduces each step by 20% per copy, with **Standard Perks Bonus** raising that to 25% per copy when maxed. The supplied text notes that the game rounds steps down to whole waves and that the displayed 75% result can be slightly over the exact value: with all three perk copies and the lab maxed, picks 1–20 arrive every 24 waves rather than 25.

The full schedule is recalculated from pick 1 whenever a Perk Wave Requirement copy is taken, pulling forward every remaining pick. Example supplied: with Waves Required subtracting 15 and Standard Perks Bonus maxed, the first pick is at wave 185; taking Perk Wave Requirement there makes the second pick due at wave 276 (2 × 138), rather than 370.

A pick arrives on the first played wave at or beyond its due wave. Wave Skip cannot host a pick, so it waits until the next played wave. Intro Sprint lands only on multiples of 10; a pick due within a jump arrives at the next landing, and multiple picks may arrive together. Waves Required helps an Intro Sprint pick only if it moves the due point across a multiple-of-10 landing. Picks are never lost: with auto-pick off, due offers wait; taking one opens the next already-due offer immediately. Turning auto-pick on collects all waiting picks immediately.

The source counts 80 perk copies in total: 60 standard, 10 Ultimate Weapon and 10 trade-off. Bans and ineligible perks reduce the available pool; offers stop when nothing remains to offer.

### Offer generation

Each offer has two options, increased to as many as four by **Perk Option Quantity**. Options are drawn one at a time:
1. On the first offer, **First Perk Choice** can force the first option. With lab levels 2 and 3 (stated as new in 30.0), it can also set the first option of offers two and three.
2. Each other option first rolls a 20% chance for an Ultimate Weapon perk. If that fails, or none remain, it rolls a 15% chance for a trade-off perk. Otherwise, or if no trade-off perk remains, it draws a standard perk.
3. Within the selected group, each eligible perk has equal chance. A perk already displayed in the current offer cannot appear in another option of that offer.
4. If a standard draw finds no standard perk remaining, the game makes one more pass over empty options and fills them from remaining Ultimate Weapon or trade-off perks. An option can remain empty if none are available.

While all groups have eligible perks, the source gives the effective option distribution as 20% Ultimate Weapon, 12% trade-off and 68% standard. When a group empties, its share flows to the groups below it.

A perk is ineligible if it is banned, already at its copy limit, an Ultimate Weapon perk for a weapon not owned, Unlock Random Ultimate Weapon when all ten weapons are owned, Bounce Shot or Land Mine Damage before their corresponding Workshop upgrades are unlocked, or Defense % when total Defense % from all sources is already at least 98%. A weapon switched off for the run still counts as owned; a weapon granted by Unlock Random Ultimate Weapon counts as owned after it is granted. The 98% Defense % eligibility check includes Workshop, labs, cards, relics and existing perk copies.

Offers are determined by the run seed and number of picks already made. Waiting does not reroll an offer; taking a perk changes the pool available for later offers.

### Perk groups and copy limits

- **Standard perks (15):** most can be taken five times. Bounce Shot and Perk Wave Requirement have a three-copy limit; Orbs has a two-copy limit; Unlock Random Ultimate Weapon and Increase Max Game Speed are once-per-run.
- **Ultimate Weapon perks (10):** one per weapon and once each: Extra Smart Missiles, Poison Swamp Radius, Death Wave Bonus Wave, Extra Inner Mines, Golden Tower Bonus, Chain Lightning Damage, Chrono Field Duration, Black Hole Duration, Spotlight Damage Bonus and The Dome Cooldown. The source says no lab changes their values.
- **Trade-off perks (10):** once each, with an upside and downside. Examples include Coins / Max Health (more coins but −70% tower max health) and Cash / Wave (no kill cash), which multiplies cash per wave while kills give no cash.

### Perk labs and settings

The supplied article lists these lab functions:
- **Unlock Perks:** enables perks.
- **Waves Required:** reduces waves between picks.
- **Auto Pick Perks:** unlocks the auto-pick switch.
- **Auto Pick Ranking:** number of entries read from the top of the priority list, one per level.
- **Standard Perks Bonus:** raises standard perk values, up to +25%.
- **Perk Option Quantity:** increases options from two to four.
- **First Perk Choice:** sets the first option of offer one; levels 2 and 3 add first-option slots for offers two and three.
- **Ban Perks:** increases the number of ban slots, up to nine; the ninth level is stated as new in 30.0.
- **Presets:** level 6, stated as new in 30.0, saves first perks, bans and priority list.
- **Improve Trade-off Perks:** raises trade-off upsides up to +10%; Boss Health / Boss Speed receives half of that improvement. Downsides do not change.

The source says no relic, card, module or Vault node changes offer odds, pick frequency or bans. The Defense % eligibility threshold is the indirect exception because other sources can raise total Defense %. Perk Presets lab and Vault node save settings only; they do not change odds. Per-level values are linked from the Labs pages.

### Auto-pick, priority and bans

With auto-pick enabled, each due pick is taken immediately. Auto-pick considers only the top portion of the priority list, with the number of entries set by Auto Pick Ranking, and chooses the highest-ranked perk within that window that is offered. If none in the window is offered, or ranking is zero, it takes the first option. Perks below the window are not compared. Ranking a perk last does not exclude it: if it is the first option and no perk in the ranking window appears, it can still be taken. Use a ban to guarantee exclusion.

With auto-pick disabled, offers wait for a manual selection. The priority list, ranking window and auto-pick switch are configured on the Perks page.

A banned perk is never offered and cannot be placed by First Perk Choice. Ban Perks allows up to nine bans. Banning also shrinks that perk's group, making remaining perks in that group more likely. The article describes bans as the only guaranteed way to keep a perk out of a run.

### First Perk Choice slots

First Perk Choice sets a standard perk as the first option in the first offer. Since 30.0, its three lab levels provide slots for offer one, offer two and offer three respectively. The perk is offered, not automatically taken; auto-pick still follows the priority list. If nothing in the ranking window appears, auto-pick takes the first option, which may be the forced perk.

Slots are counted by picks made. An empty slot leaves the first option random. The same perk can occupy multiple slots up to its remaining copy limit (at most three copies). A slot is skipped and the option is drawn normally if the perk is banned, already at its copy limit, Unlock Random Ultimate Weapon while all ten weapons are owned, or Defense % when total Defense % is at least 98%.

### Perk value and stacking rules

The source's examples distinguish perks whose values start at ×1 from perks whose values start at zero:
- Standard Perks Bonus multiplies the whole value, including the starting ×1, for perks such as Damage, Max Health and Coin Bonuses. The first copy therefore contributes more than later copies. The offer display represents the first-copy value.
- Example: Damage is ×1.15 with one copy and ×1.75 with five before the lab. At +25% Standard Perks Bonus, five copies give ×2.19 (1.75 × 1.25). At +12%, one copy displays ×1.29 (1.15 × 1.12), while two copies give ×1.46 (1.30 × 1.12), not ×1.58.
- Perks starting from zero (Land Mine Damage, Defense %, Perk Wave Requirement, Increase Max Game Speed and Free Upgrade Chance) scale evenly.
- Bounce Shot and Orbs add a fixed amount per copy and ignore Standard Perks Bonus.
- Land Mine Damage starts at zero and adds 3.5 per copy: one copy is ×3.5 and five are ×17.5 before the lab.
- Defense % adds four percentage points per copy before the lab and stops being offered when total Defense % reaches 98%.
- Ultimate Weapon perks are fixed and are not changed by labs.
- Ranged Distance / Ranged Damage has no numeric display: ranged enemies attack from the inner ranged ring, closer to the Tower, and deal triple damage.
- Perks last until the run ends.

### Increase Max Game Speed

This perk raises max game speed by 1, or by 1.25 with Standard Perks Bonus maxed. Taking it immediately sets game speed to the new maximum, based on the Game Speed lab plus the perk, regardless of the speed previously used. With both labs maxed, the source gives ×6.25 (displayed as ×6.3).

The source distinguishes displayed speed from actual play speed: at a shown speed of 5 or higher, the game plays at 0.8 of the shown value, so ×6.25 plays at 5× real time. With Wave Accelerator maxed, the source gives a 30.14 game-second wave: 7.5 real seconds at ×4 and 6.0 at ×5, so taking the perk one wave earlier saves about 1.5 seconds per wave. During Intro Sprint, an earlier pick helps only if it moves the perk to an earlier landing. The article advises banning this perk to keep a lower speed for the whole run.

### Unlock Random Ultimate Weapon

This perk is offered only while fewer than ten Ultimate Weapons are owned. Taking it grants one unowned weapon at random. The draw depends on run seed, tier and number of picks already made, so passing and taking it later can produce a different weapon. The granted weapon receives fixed upgrade levels on top of level 0, but no labs; its Plus remains locked. Module effects still apply. The Dome is included as a possible grant since 30.0 and is stated to start at 40% Block. After the grant, that weapon's own Ultimate Weapon perk can be offered. A granted Spotlight does not count for target priority.

The source says the grant sets no new timer: the weapon's timer was set at run start to its level-0 cooldown and remained frozen, so its first activation occurs one level-0 cooldown after the grant, then follows its granted cooldown. Under Multiverse Nexus, a granted Death Wave, Golden Tower or Black Hole joins the shared timer.

### Tournaments and testing

Tournaments have no perks: the perk button does not appear and no picks are made. Tournament modifiers are battle conditions instead.

The source describes two testing tools:
- **Perk Monte-Carlo:** runs many seeded offer sequences from the configured perk settings and labs; reports pick timing, when copies tend to arrive, a sample run, and p90/p99 waves for the 90th/99th percentile among runs that receive a copy.
- **Simulator:** Random uses seeded game offers and priority/bans; Best Case takes the highest remaining priority perk each pick; Manual holds exactly configured copies; None uses no perks. Manual with/without a perk can compare its value. A scratch build can compare alternate priority lists, ranking windows and bans. During a run, the Perks tab shows held perks; Results > Run Report > Perks lists what was taken.

**Related pages and tools:** https://mytower.app/perks, https://mytower.app/labs, https://mytower.app/help/ultimate-weapons.md, https://mytower.app/help/economy.md, https://mytower.app/help/builds.md, https://mytower.app/help/simulator.md, https://mytower.app/tools/perk-monte-carlo, https://mytower.app/tools/simulator, https://mytower.app/tools/range-visualizer, and https://mytower.app/data/battle-conditions.

**Provenance:** the full text was supplied by the repository owner on 2026-12-08 and is attributed to https://mytower.app/help/perks. The live page was not independently retrieved in this update. Treat this section as **USER-PROVIDED / EXTERNAL-UNVERIFIED**, not a direct MyTower page capture or independent gameplay verification. No SDK/Tower Hub values were substituted, no missing values were inferred, and no canonical GKB claim was created or published.


## Enemies and Waves — detailed owner-provided Help summary — 2026-12-08

Source page: https://mytower.app/help/enemies-and-waves

A wave spawns for 26 seconds, then has a 9-second farm cooldown or 4.5-second tournament cooldown. Spawning is rolled 8 times per second (208 rolls/wave). Wave Accelerator reduces cooldown by 30–54%; Spawn Accelerator mastery changes the effective spawn-table wave, not cooldown. Tournament fleet waves in Legend/Mythic continue until fleets have spawned and all fleet leaders die. Displayed game speed differs from actual: shown 6.25 runs at 5, shown 5 at 4, shown 2 at 2, shown 1 at 1.07.

### Tier and tournament scaling
Tiers multiply enemy health and damage; from T10 both curves rise faster with wave. Speed rises with wave and from T9 with tier, capped at 12× Basic speed; T23–T24 reach cap from wave 1. Mass rises on T16+ from wave 1, T13–T15 after wave 3000, and all tiers after wave 4000; tournaments gain mass with wave in every league. Tournaments use separate health/damage curves and base tiers: Copper 1, Silver 3, Gold 5, Platinum 8, Champion 12, Legend 17, Mythic 23. Farm tiers T14+ carry Heat conditions and More Bosses; fleets begin at T14. Boss timing is fixed below T7 and random from T7.

### Enemy stats and attacks
Health/damage are fixed when spawned using wave base curves, tier, type multiplier, type Health/Attack labs and Vault reductions, trade-off perks, and Enemy Level Skip. Survivors retain spawned health/damage; mass can grow and Commander pulses can reset stats. Health grows much faster by tier than damage. Type speed differs: Fast/Saboteur about 2.1× Basic, Ranged slightly faster, Tank/Scatter about half, Boss/Protector/Vampire/Ray slower, Commander/Overcharge slowest. Enemy Speed condition adds 2% per effective level. Fast/Saboteur gain extra speed from wave 100; Fast Enemy Speed lab and Fast Speed Vault node affect Fast only.

Mass determines knockback displacement (force ÷ mass) and Titan Shock slow. Survivors gain 4% mass per wave lived; Mass Enforcement adds 2% per effective level each wave. Since 30.0, fleet leaders cap at 10× spawn mass; other enemies have no stated cap. Tank Mass Vault node makes Tanks lighter.

Melee Basic, Fast, Tank, Boss, Protector, Vampire and Scatter attack wall then tower every 2 seconds. Each attack—including blocked/missed—raises that enemy's next melee hit by 4%: hit n = base damage × 1.04^(n−1). Ranged winds up 0.5 seconds and fires every 2.5 seconds without this ramp. Vampire/Scatter intervals use their attack-speed Vault nodes. Enemy Attack Speed condition divides interval by 1 + 0.05 × effective level. Overcharge ignores several attack slows after its first bolt lands.

Enemy base multiples: Basic 1× health/1× damage; Fast 1×/1× and 2.1× speed; Tank 5×/1×; Ranged 1×/1× per shot; Boss 20×/1×; Protector 0.6× health; Vampire 2× health/1× contact damage; Scatter 2× health/0.5× damage; Ray 1× health and charged shot for 2× damage; Saboteur, Commander and Overcharge each 20× health and no contact damage. Basic/Fast/Tank/Ranged/Protector use the spawn table; Boss, elites and fleets use additional schedules. Simultaneous caps: 120 table enemies; 10 Bosses; 8 of each elite; 20 Scatter children; 30 fleet escorts; 10 of each fleet leader. Spawns beyond caps are dropped.

### Bosses, Protectors, Elites and Fleets
Bosses spawn every 10 real waves; More Bosses changes interval to 10 − effective level (minimum every wave). Farm More Bosses: T14 level 1/every 9 waves through T18+ level 5/every 5. Tournament levels: Silver 1, Gold 2, Platinum 3, Champion 4, Legend 5, Mythic 6 (Mythic every 4 waves). Intro Sprint spawns a Boss on every landed wave; skipped Boss waves spawn none. Below T7 Boss arrives at 25% of spawn interval; from T7 it appears randomly between 5% and 75%. Boss's Ultimate adds 1% health/effective level. Bosses resist knockback and Thunder Bot stun.

Protectors enter the table from T2 (T1 share goes to Tanks). Chance steps up at effective waves 80, 160, 320 and 750, grows with tier, and is absent below T12 before effective wave 80. At most one per wave, spacing is at least 10/9/8/7 waves for T1–3/T4–6/T7–9/T10+, 2 fewer in tournaments; max 10 alive. Blocked roll becomes Fast/Tank/Ranged equally; tournaments add one point to chance. Protector and shielded enemies take 60% damage plus 0.3 percentage point per Protector Damage Reduction lab level (66% at level 20); before 30.0 Boss Health lab was read instead. Bubble grows from wave 120 to 1.5× at wave 4100; Protector Radius lab/Vault shrink it.

Elites are Vampire, Ray and Scatter. Schedule is rolled at run start by real wave; each wave may receive one elite and, after success, a second, equally likely among the three. Past the final threshold every wave receives two. First elite appears halfway through spawn interval, second just after; Spawn Accelerator does not move the schedule and skipped waves lose elites. Enemy Balance mastery may copy scheduled elites. More Elites adds one random elite every 101 − level waves.

Vampire drains 0.2% max tower health every 0.1 seconds (2%/s per Vampire), bypasses defenses and suppresses Health Regen; stun stops drain. At wall/tower it also attacks in melee. Vampire's Ultimate adds 2% drain/effective level. Ray stops around 86% of range and fires every 30 seconds for 2× damage; Ray's Ultimate shortens charge by 1 + 0.02 × effective level. Scatter splits on death into four generations (2, 4, 8, 16 children; 30 total, max 20 alive); first generation has wave-base health, later generations half the previous, children deal 0.5× damage. Scatter's Ultimate adds 2% child health/effective level. Elite parents (not children) drop cells and may drop reroll shards with Cash Mastery.

A fleet is one leader plus 10–15 escorts: Saboteur/Fast, Commander/Tank, Overcharge/Ranged. Farm schedule: T14 wave 2495 then every 1000; T15 1495/750; T16 995/500; T17 495/250; T18 95/100; T19 45/50; T20 5/10. One event fleet through T20, two at T21, three at T22–24. Tournament: Legend from 895 every 30 (one); Mythic from 5 every 10 (three); other leagues none. Three fleets give one of each leader; fewer are random. A skipped fleet wave moves one event to landed wave. More Fleets adds one random fleet every 101 − level waves; source describes farm activation thresholds by tier, minimum wave 10000; Legend 1000, Mythic 500.

Saboteur attacks every 5 seconds at wave 1, reducing to 1 second by wave 4001. First landed hit selects a random UW and removes one level from its main stat per hit, then switches it off at zero; stats return on death. Wall blocks it unless Saboteur's Ultimate permits attacks through. Commander pulses every 10 seconds down to 2 seconds by wave 4001, stacks nearby eligible enemies and resets health to 1.15 × stacks × type health at current wave, speed/mass to 1.15 × stacks (up to 8 for speed/mass); Bosses/fleet leaders excluded. Commander's Ultimate can remove one Workshop Damage and Health level per pulse during its windows. Overcharge waits 15 seconds at wave 1 down to 1 second by wave 4001, charges 3 seconds, then fires a bolt based on tier wave-1 base damage, not current wave. Each bolt is 1.4× previous without cap; every shot counts even if missed/blocked. Exponent Reducer lab reduces 0.4, Vault scales remainder, Ultimate adds level/200. A leader dying after reaching firing position makes a parting bolt. Pulsar Harvester can lower starting bolt. Fleet leaders cannot be Thunder Bot stunned or buffed by Commander; kills drop module shards or reroll shards.

### Spawn table, skips and conditions
Spawn success chance per each of 208 rolls is rounded up to whole percent: 10% at wave 1, 22% from 100, 30% from 300, 37% from 1000, 44% from 3000, 50% from 5000, 56% from 6500. Tournament adds 1–12 points as wave rises. Fast/Tank/Ranged shares rise from 5/0/0% at wave 1 to 24/22/21% from wave 6500. Waves 1–6 cap per wave at 3 Fast, 2 Ranged, 2 Tanks; from wave 7 a Tank roll becomes Basic while 61 Tanks alive. Spawns use 21 fixed perimeter points with slight random offsets. Enemy Balance gives 80% chance for one additional table enemy after each successful roll. More Enemies adds level% chance after reductions and More Enemies lab; hidden double spawn adds another of same type. These extras roll separately. Basic's Ultimate may promote Basic to Fast/Tank/Ranged/Boss/Protector.

Wave Skip chance is 9–19%; each new wave from wave 2 rolls and successful skips chain. Double Wave Skip mastery adds an extra-skip roll. Source states maximum chains of 13 at 19% card and 21 with 55% mastery. No rolls during Intro Sprint. Skipped waves spawn nothing: Bosses/elites are lost; fleet event moves to landed wave; More Elites/More Fleets countdowns continue. Enemy Level Skip still counts all wave numbers passed. Intro Sprint lands 1, 10, 20, 30... while below card limit (20–100 by level, modified by Warp Speed mastery) and prior high wave; never passes prior best. During sprint: no coins or module/shard drops, elite cells are 20%, cash remains; Boss on each landed wave. Tournament sprint is automatic from Gold upward, up to wave 7000 or best farm wave on league base tier, whichever lower.

Enemy Health/Attack Level Skip read curves at earlier waves, never below wave 1. Each count accrues chance; every 100% banks one skip, so 25% gives one per four waves. Chance sources include Workshop, matching lab, module substats, relics, Vault and assist substats/enhancement, capped at 100%; recalculated every 20 waves. Skip Reduction Subtract then Multiply and Skip Decay reduce level-skip chance; Battle Condition Reduction and Enemy Level Skip Reduction labs modify them. Utility Dissonance has no level skip. Battle Conditions include Heat/Overheat, resistance, tougher-enemy, enemy-Ultimate, extra-spawn, level-skip and player-defense conditions.

### Knockback, stuns and Simulator
Projectile hits roll Knockback Chance; push distance is Knockback Force / enemy mass. Bosses, Rays, Tanks during Ultimate, Protectors/shielded enemies during Protector Ultimate, enemies in Black Hole and fleet leaders for Light Speed shots have stated immunities. A 0.13-second game-time lockout prevents repeat knockback; Knockback Resistance weakens push (50% resistance leaves 40%; around 83% eliminates it). Enemies pushed into void are removed without rewards. Thunder Bot cannot stun Bosses, elites/children or fleet leaders; they still take slow with quarter-strength linger. Stun duration weakens 0.5% per prior second of stun for that enemy's life; slows do not. Commander pulses exclude Bosses/fleet leaders. Enemies physically push one another.

Simulator workflow: choose tier/league and Start At a later wave; inspect Wave tab and enemy health/damage/speed/mass/status; set tournament Battle Conditions; compare builds on same luck; use Events/Run Report to inspect skips and dropped spawns. Related tools include Enemy Stats, Enemy Types, Spawns, Battle Conditions, Waves↔Hours, Range Visualizer, Enemy Attack Speed, Spawn Efficiency, Cell Efficiency, Fleet Efficiency and Overcharge Survival.

Provenance: full article text and numeric statements were supplied by the repository owner on 2026-12-08 and attributed to https://mytower.app/help/enemies-and-waves. The live page was not independently retrieved. USER-PROVIDED / EXTERNAL-UNVERIFIED; game-version applicability is unknown. No missing values were inferred.


## Tower Stats — detailed owner-provided Help summary — 2026-12-08

Source page: https://mytower.app/help/tower-stats

### Attack calculations
Tower Damage is a product of Workshop, Damage lab/card/mastery, Cannon module, Damage+ enhancement, Vault, relics (same-stat relics add together), perks and Attack Dissonance. Run multipliers include Berserker (×8, or temporary ×500 after Death Defy with Viking Funeral), Amplifying Strike (×5), Project Funding and Demon Revenge; Super Tower, active Demon Mode (×300) and crit apply per shot. Damage Cap Slider caps damage relative to current-wave Basic enemy health after Enemy Health Level Skip; Dissonance multiplies above the slider cap. Infinity Threshold lets free upgrades exceed 6000 by 1000–4000 levels by rarity, but grants no levels. Attack Dissonance fixes damage at 1 and disables crit, Damage/Meter, Rend, Multishot, Rapid Fire and Bounce Shot.

Attack Speed = (Workshop × card × lab × mastery + Cannon attack-speed substat) × enhancement × Vault × (1 + relics). It is not shots/second: hidden reducers affect real firing frequency and Rapid Fire has its own reducer. Without Light Speed Shots, at most one shot fires per rendered frame and due shots between frames are lost; with it, up to 1000 due shots fire instantly in one frame and hits on one enemy share one crit roll. Attack speed also affects projectile travel; Light Speed Shots makes tower bullets land instantly, but Plasma Cannon shots and Energy Net still travel. Restorative Bonus temporarily raises attack speed after a Recovery Package.

Target Priority selects the closest enemy of the highest-ranked eligible kind; default is closest in range. Only main shots follow priority. Rapid Fire rolls on main and Multishot shots after 0.75 seconds since the prior window, opening a window of 0.9 × Rapid Fire Duration; firing-rate gain is reduced at high attack speed. Multishot rolls once per firing event; on success it fires up to Targets−1 additional enemies, excluding closest, dying targets and Saboteurs (Light Speed can hit Saboteurs); extra shots have independent crit/Rapid Fire rolls. Multishot Targets starts at 2 and gains 1 per level.

Critical Chance adds Workshop (level +1%), card/mastery, Cannon substat, Vault and relics. Critical Factor = (Workshop 1.2 + 0.1/level × lab + Cannon substat) × enhancement × Vault × relics. Super Crit Chance adds Workshop (0.2/level), lab/mastery, Cannon substat, Vault, relics and Being Annihilator; it requires the Super Crit Chance workshop unlock or Being Annihilator. Super Crit Mult uses Workshop (1.2 + 0.1/level × lab + Cannon substat) × enhancement × Vault × relics × (1 + Super Critical Chance mastery). A crit rolls first; only a crit can super-crit. Average shot multiplier: 1 + c(F−1) + c·s·F·(M−1), where c=crit chance, s=super-crit chance, F=critical factor and M=super-crit multiplier. Being Annihilator makes the next five shots super-crits after a rolled super-crit. Land Mines, Flame Bot and specified UWs use average multipliers rather than crit rolls; Ultimate Crit gives UWs their own crit roll.

Range = (1 + 0.02 × Range lab level) × Workshop (30m + 0.5m/level) × Range card + Cannon range substat, then softened above 80m to a maximum 16% reduction at 220m. Attack Dissonance fixes range at 30m. Damage/Meter multiplies tower projectiles by 1 + distance² × stat × Scout guardian bonus, using field units rather than displayed meters; it does not affect UWs, orbs, mines or thorns. Very large multipliers are trimmed at stated thresholds (50k ×0.98; 100k ×0.97; 250k ×0.95; 500k ×0.935; 1m ×0.92; down to ×0.84 at 100b).

Bounce Shot repeatedly rolls its chance until failure or target cap; hop k occurs with probability p^k. Each hop carries shot damage/crit and applies Damage/Meter, Rend, Chain Lightning, knockback and lifesteal; it cannot bounce again. Astral Deliverance multiplies hop k by (1+value)^k. Main shot rolls crit, Multishot and Rapid Fire when fired; Chain Lightning, knockback and Bounce Shot on hit. Multishot is a full shot but cannot Multishot again. Bounce hop inherits crit and may trigger Chain Lightning/knockback, but not crit, Rapid Fire, Multishot or Bounce Shot again. Light Speed batches Multishot once and at most one bounce chain per enemy; Chain Lightning once per enemy.

Rend Armor rolls on nonlethal projectile hits; each proc raises enemy rend multiplier from ×1 by Rend Armor Mult up to maximum (1 + Max Rend Armor Multiplier lab + Cannon substat%) × Rend Armor Max enhancement; Havoc Bringer may jump to max. Hit damage = shot with crit × Damage/Meter × enemy damage-taken multipliers × rend. After damage: Chain Lightning, knockback, Rend if target lives, then Bounce. Armored Enemies consumes one armor point per hit and blocks that hit regardless of size; listed exceptions include Death Wave, Orbital Augment, Plasma Cannon, Nuke and guardian attacks. Overkill is wasted and lifesteal counts only damage dealt.

### Attack-side devices and secondary effects
Orbs kill Basic/Fast/Tank/Ranged on touch; Boss, Tank Ultimate and Ultimate Fast/Ranged instead lose max health × Orbs Boss Hit lab. Protector/shielded enemies, elites and fleet leaders are immune; Orb Resistance changes the touch effect. Orb count combines Workshop, Vault, Armor substat and perk; Extra Orb creates second ring and Extra Extra Orbs adds to it. Workshop orb speed combines Workshop/lab/substat then Vault/relics; more workshop orbs slow each orb. Extra Orb ring speed is card value (0.3–0.9) + lab; other listed speed multipliers do not apply, while Extra Extra Orbs lab multiplies speed by 0.94/0.88 at levels 1/2. Negative Mass Projector reduces enemy damage on orb touch; Sentry Protocol holds orbs and fires mini-orbs. Defense Dissonance has no workshop orbs.

Land Mine Chance = 0.6%/level + Armor substat; on enemy death one roll can create a mine, maximum 50. Untriggered mines explode after 25 seconds + Land Mine Decay lab. Blast radius is 0.9 × Land Mine Radius, modified by Area of Effect mastery. Damage combines tower damage, Land Mine Damage %, average crit (chance capped at 100%), Area of Effect card, enemy damage-taken multipliers and rend. Land Mine Damage % = (100 + 10/level + lab + Armor substat) × enhancement × perk. Land Mine Stun gives 40% stun chance; Flashbang mastery may make stunned enemies miss later attacks.

Thorns reflects a share of enemy max health on every enemy attack (melee, ranged, Ray, Overcharge), even if blocked or missed. Vampire drain only reflects with Garlic Thorns. Thorns ignore damage multipliers. Thorns % = (Workshop 1%/level, requires level 1 + Armor substat) × (1 + Vault%) × relics. Half damage applies to Bosses, Tanks and Protectors during their Ultimate, Ultimate Fast/Ranged, and Rays/Scatters/Vampires while their Ultimate condition is on; fleet leaders take 15% of current health × Thorns%. Protector/shielded enemies take 70% (increased with Protector Damage Reduction lab); Thorns Resistance lowers all thorns. Wall-hit thorns require Wall Thorns lab; Sharp Fortitude adds +1% per prior thorn hit on that enemy. Armored Enemies can block a thorn hit with an armor point. The article's Protector statement is a 30% reduction (70% damage retained), and is retained as a source-specific report against the existing open Thorns conflict; no winner is selected.

Knockback chance adds Workshop (1%/level), Armor substat and Vault. Force combines Workshop (raw 5 softened so raw 10+ counts at 85%), Armor substat, Vault and relics; Lifesteal/Knockback Force perk reduces it. Push is Force / enemy mass. Boss, Ray, Tank Ultimate, Protector/shielded target during Protector Ultimate and Black Hole-held enemy are immune; fleet leaders are immune to Light Speed shots. A 0.13-second game-time window prevents repeat knockback; Knockback Resistance reduces push. Shockwave grows to its size and pushes enemies; it deals no damage and Bosses/fleet leaders are not pushed. Frequency starts at 20 seconds and falls 0.15 seconds per level, plus Armor substat/Vault reductions, minimum 7 seconds. Anti-Cube Portal makes ring hits deal ×10/15/20/25 by rarity for 7 seconds.

Frame rate affects per-rendered-frame systems while physics steps remain fixed in game time. It changes shot limits/rolls, spawn rolls (8/s, max once/frame), Vampire drain (max once/frame), orb/Death Ray/Spotlight rotation and enemy movement/stop updates. A frame longer than 1/3 second real time is capped to 1/3 for game-time progression; stalls can lose per-frame events. Simulator frame rate should match the device.

### Defense and survival
Max Health is a product of Workshop, card, lab, mastery, relics, Armor module, enhancement, Vault, Defense Dissonance bonus, Death Wave multiplier and perks. Death Wave adds 0.0005 per eligible kill to a per-run multiplier starting ×1, up to the Death Wave Health lab cap. When max health changes, current health keeps its fraction. Defense Dissonance fixes max health at 1. Health Regen is a product of Workshop/card/lab/mastery, Armor substat, enhancement, Vault, relics and perks; it heals continuously per game-time second, stops during Vampire drain, and Wormhole Redirector can heal the package band. Angel Wings extends tower/wall regen after Second Wind.

Damage taken order in the supplied article:
1. Enemy damage; melee attack ramps ×1.04 per prior attack, ranged does not.
2. Per-enemy cuts: Negative Mass Projector and Chain Thunder.
3. The Dome current block.
4. Second Wind or Demon Mode blocks the hit (still triggers thorns).
5. Defense % and attacker-state reductions (Chrono Field, Flame Bot, Black Hole with Primordial Collapse).
6. Subtract Defense Absolute, minimum zero.
7. Miss rolls: Harmony Conductor dodge, then Flashbang; missed hits still trigger thorns.
8. Energy Shield absorbs an eligible tower hit smaller than current health.
9. Wall or tower receives hit; lethal tower hit enters life-saving order.
10. Thorns reflect.
All percentage cuts multiply before Defense Absolute is subtracted. This sequence overlaps an existing canonical mitigation-order conflict and remains source-specific.

Defense % adds Workshop (0.5/level), lab, Extra Defense card/mastery, Armor substat, Vault, relics and perk, capped at 98%; Defense Dissonance sets 0. Defense Absolute multiplies Workshop × lab × enhancement × Fortress card × (1 + Armor substat%) × Vault × relics × perk and is subtracted after percentage cuts. Other reductions include The Dome, Chrono Field, Flame Bot, Primordial Collapse, Chain Thunder, Negative Mass Projector, Harmony Conductor/Flashbang and enemy-side labs/Vault/level skip/perks.

Wall max health is a percentage of tower max health: (Wall Health row + lab + Armor substat)% × enhancement × Vault × Sharp Fortitude. Wall receives melee/ranged hits while standing; Energy Shield/life savers do not apply to wall hits. Wall regen is tower regen × Wall Regen lab% × Sharp Fortitude; Wall Fortification permits healing above max. Broken wall rebuilds from zero over 1200 seconds − 2 seconds per Wall Rebuild level, modified by lab/substat/relics/Vault/Fortress Walls mastery, minimum 150 seconds; rebuild regrowth is 1.25 seconds, with Wall Invincibility protection. Second Wind rebuilds immediately; tournament wall cannot refill above 99% until two waves after break.

Lifesteal heals a share of actual projectile damage dealt (bullets, bounces, Light Speed; crit included), not overkill. It applies once per frame, not above max health and not during Vampire drain. Its percentage combines Workshop × Lifesteal/Knockback Force perk × 0.1 while Enemy Health/Regen + Lifesteal trade-off is held, plus Armor substat. Large heals are trimmed at the stated 100k–100m thresholds.

Recovery Package chance combines Workshop, card, lab and Generator substat, capped at 100%. Package After Boss guarantees a package after a boss if normal roll failed. Recovery Amount heals max health × amount; Max Recovery caps package band (starts ×1.5 and is always above 1). Recovery Amount = ((Workshop + lab + substat) × enhancement + Vault) × (1 + relics); Max Recovery = (Workshop + lab + substat) × enhancement × Vault. Utility Dissonance sets chance/amount to 0, but Package After Boss pickup effects can still trigger.

Lethal-hit saving order defaults Death Defy, Energy Shield, Second Wind, Demon Mode, Nuke; Vault node permits custom order. Death Defy rolls chance per lethal hit; each save reduces same-enemy chance by 10%. Energy Shield absorbs a charge, recharging one second per game-time second; extra-hit lab adds charges, Energy Shield Restriction can reserve charge for lethal hits, Vampire drain bypasses it, Repel mastery pushes on absorb. Second Wind sets health to 50%, blocks damage for card duration, rebuilds wall and may blast enemies; it can recharge after waves. Demon Mode (as saver only with Smart Automation) sets health to 1, blocks damage and gives ×300 damage. Nuke (as saver only with Smart Nuke Automation) sets health to 1, blocks damage for 15 seconds and kills a share of enemies. Tournament protection limits: Second Wind at most 2 waves, Demon Mode 10 waves, and spent Energy Shield charge cannot refill for 2 waves.

eHP measures health pool after damage reductions; eRec measures healing rate from packages, tower regen or wall regen. The article describes path calculations with enemy stats, Dome stacks/cooldowns, Galaxy Compressor package timer reduction and Stone/Lab EHP/eRec ranking pages.

Provenance: full article text and numeric statements were supplied by the repository owner on 2026-12-08 and attributed to https://mytower.app/help/tower-stats. The live page was not independently retrieved. USER-PROVIDED / EXTERNAL-UNVERIFIED; game-version applicability is unknown. Protector Thorns and damage-reduction ordering remain source-specific against existing conflicts. No SDK values were substituted and no missing data was inferred.
