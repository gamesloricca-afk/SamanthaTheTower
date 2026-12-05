# MyTower.app — Help

**Source theme:** Help articles and mechanics explanations  
**Inspection date:** 2026-12-05  
**Coverage:** Ultimate Weapons article reviewed in depth. The full Help article catalogue is not yet enumerated.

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



## Weapon damage formula — Help article statement

For Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, and Poison Swamp, the article describes damage as:

current tower damage × weapon Damage × Core module factor × enemy damage-taken modifiers

The current tower damage includes relevant effects such as Berserker, Amplifying Strike, and Project Funding. Enemy damage-taken modifiers include Shock, Spotlight, and related effects.

The article says crit chance and crit factor count as their average effect, expressed as 1 + crit factor × crit chance; super-crit effects are handled similarly. Thus critical upgrades can affect these UW damage calculations.

Source: https://mytower.app/help/ultimate-weapons

This is a MyTower Help explanation. Keep it attributed to the article; it is not independent game-code verification.
