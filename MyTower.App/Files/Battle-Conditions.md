# Battle Conditions

Every battle condition: what it does, where it appears and which labs weaken it.

Page: https://mytower.app/help/battle-conditions

Battle conditions are extra rules on the enemies or on you, from T14 in farm runs and in most tournaments. [Battle Conditions](https://mytower.app/data/battle-conditions) has every tier’s and league’s list with your labs applied; this page explains each one.

## Levels and labs

Each condition has a level, and most of what it does scales with its effective level: the level after your labs. The **Battle Condition Reduction** lab takes 2 % a level off, a condition’s own lab 1 % a level where it has one, and the **Enemy Level Skip Reduction** lab 1 % a level off the two Skip Reductions. Together they take off at most 99.9 %. Each entry below says which labs apply; a few conditions use the raw level.

## Where they appear

- Farm runs: T1 to T13 have no Heat. T14 and up carry a fixed Heat set that grows with the tier (resistances, Armored Enemies, enemy ultimates, Mass Enforcement, Skip Reduction − Subtract). Every tier also gets More Bosses from T14 and two Overheat conditions late in the run: Skip Decay (one step every wave) and More Fleets from wave 15000 − 250 × (tier − 1), but not before wave 10000.
- Tournaments draw their Heat conditions at random from the league’s pool, the same draw for everyone in that tournament: Legend draws 5 and Mythic 6 from a pool of 17, plus one of Energy Shields Down or Death Defy Down. Champion draws 5, Platinum 4, Gold and Silver 3, and Copper none. The drawn conditions’ levels rise at waves 20, 40, 60, 80, 100, then every 50 to wave 500 and every 100 to wave 1000.
- A wave runs at the levels of the wave it lands on, also after an Intro Sprint jump or a wave skip. Two things read the previous landing’s levels: **Mass Enforcement**’s growth each wave (so in normal play its step lands one wave after the others) and the **More Elites** and **More Fleets** countdown for the waves a jump passes over.
- Tournament Overheat, always on: More Bosses in every league from Silver; Skip Reduction − Multiply and Skip Decay from Gold. Legend adds More Fleets from wave 1000 and More Elites (every 5 waves) from wave 2000; Mythic has them from waves 500 and 1000.

## Resistances

Each resistance cuts one of your damage sources (or your knockback) by its effective level, in percent.

### Orb Resistance

Orbs deal (100 − effective level) % of their damage.

- Appears in: farm runs on T14 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Orb Resistance** lab (1 % a level).

### Death Ray Resistance

The Death Ray deals (100 − effective level) % of its damage.

- Appears in: farm runs on T14 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Death Ray Resistance** lab (1 % a level).

### Thorns Resistance

Thorns deal (100 − effective level) % of their damage.

- Appears in: farm runs on T14 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Thorns Resistance** lab (1 % a level).

### Plasma Cannon Resistance

The Plasma Cannon deals (100 − effective level) % of its damage.

- Appears in: farm runs on T14 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Plasma Cannon Resistance** lab (1 % a level).

### Knockback Resistance

Weakens the knockback push: at 50 % resistance 40 % of the push is left, and from about 83 % there is no push at all. It never turns into a pull. It also shortens the short window after a knockback in which an enemy cannot be knocked back again. See [Knockback](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T15 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Knockback Resistance** lab (1 % a level).

## Tougher enemies

Conditions that make every enemy harder to stop.

### Armored Enemies

Every enemy spawns with that many armour points, and each point blocks one hit completely. Death Wave, Orbital Augment, the Guardian, Plasma Cannon and Nuke go through armour.

- Appears in: farm runs on T15 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Armored Enemies** lab (1 % a level).

### Enemy Speed

Enemies move 2 % faster per effective level.

- Appears in: drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Enemy Speed** lab (1 % a level).

### Enemy Attack Speed

Divides every enemy’s attack interval by 1 + 0.05 × effective level. It does not touch the Commander pulse, the Overcharge shot or the ranged wind-up, and among fleet leaders it reaches only the Saboteur. See [Enemy attacks](https://mytower.app/help/enemies-and-waves.md).

- Appears in: drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Enemy Attack Speed** lab (1 % a level).

### Mass Enforcement

Each wave an enemy stays alive adds 2 % × level to its mass, so long-lived enemies get heavier and your knockback moves them less. See [Mass](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T21 to T24; drawn at random in Champion to Mythic tournaments.
- Reduced by: no lab; it uses the raw level.

## Enemy ultimates

Each enemy type has an ultimate condition that changes how that enemy behaves.

### Basic's Ultimate

With x = the effective level, a spawning Basic becomes a Fast or a Tank at x ÷ 10 % each, a Ranged at x ÷ 20 %, and a Boss or a Protector at x ÷ 100 % each (each rounded up).

- Appears in: drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), then its own **Basic’s Ultimate** lab (1 % a level) as a separate factor.

### Fast's Ultimate

Each Fast enemy links up to level ÷ 10 (rounded up) nearby enemies, which move at its speed.

While the condition is on, every Fast enemy (not ones summoned by other enemies) is treated like a boss: orbs cannot kill it outright (it loses max health × the **Orbs Boss Hit** lab instead), the Death Ray does nothing to it, the Black Hole cannot capture it, and thorns deal it half damage. See [Enemies](https://mytower.app/help/enemies.md). It also weakens the Thunder Bot’s linger on them.

- Appears in: farm runs on T19 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: no lab; it uses the raw level. Its own **Fast's Ultimate** lab is never read in the live game (see [Known bugs](https://mytower.app/help/known-bugs.md)).

### Tank's Ultimate

It runs in windows: effective level × 3 seconds of every 300 seconds, the same moment for every such enemy on the field.

While the window is open, Tanks are treated like bosses. Each stops once it is inside the tower’s range, on the line where ranged enemies stop to fire when you take the **Ranged Distance / Ranged Damage** trade-off perk. The **Ranged Enemy Range** lab and vault node pull that line in; the perk itself does not move it. Parked there, Tanks never reach the wall or tower to attack.

Orbs cannot kill them outright (they lose max health × the **Orbs Boss Hit** lab instead), the Death Ray does nothing to them, the Black Hole cannot capture them, shots do not knock them back, Land Mines do not stun them and Shockwave does not push them (Anti-Cube Portal’s damage boost still lands). Thorns deal them half damage. Their health, speed, damage and coins are unchanged: they last because what normally kills Tanks stops working on them.

- Appears in: farm runs on T17 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Tank's Ultimate** lab (1 % a level).

### Ranged Ultimate

A ranged hit silences the tower for the effective level ÷ 100 seconds, rounded up to the next 0.1 s: the tower stops shooting, while weapons and bots carry on.

While the condition is on, every Ranged enemy (not ones summoned by other enemies) is treated like a boss: orbs cannot kill it outright (it loses max health × the **Orbs Boss Hit** lab instead), the Death Ray does nothing to it, the Black Hole cannot capture it, and thorns deal it half damage. See [Enemies](https://mytower.app/help/enemies.md).

- Appears in: drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level). Its own **Ranged Ultimate** lab is never read in the live game (see [Known bugs](https://mytower.app/help/known-bugs.md)).

### Boss's Ultimate

Bosses spawn with 1 % extra health per effective level. See [Bosses](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T20 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Boss's Ultimate** lab (1 % a level).

### Protector's Ultimate

It runs in windows: effective level × 3 seconds of every 300 seconds, the same moment for every such enemy on the field.

While the window is open, Protectors and the enemies inside a Protector’s shield (except Vampires and Rays) move at one fixed speed, a Basic’s speed at wave 1, whatever their own speed or the wave. Nothing slows them: not Chrono Field, Poison Swamp or Chrono Loop’s spiral. They cannot be knocked back or pushed by Shockwave, and take no Black Hole damage, though a Black Hole still holds them. Protectors themselves take half damage from thorns.

Orbs never hurt shielded enemies, window or not. If the Protectors are not killed quickly, shielded enemies arrive at the tower in bursts, most of all when a Black Hole holding them ends. See [Protectors](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T16 to T24; drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Protector's Ultimate** lab (1 % a level).

### Vampire's Ultimate

Vampires drain 2 % more per effective level. See [Elites](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T18 to T24.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level).

### Ray's Ultimate

A Ray charges its shot 1 + 0.02 × effective level times faster. See [Elites](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T18 to T24.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level).

### Scatter's Ultimate

A Scatter’s children get 2 % more health per effective level. See [Elites](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T18 to T24.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level).

### Saboteur's Ultimate

While your wall stands, a Saboteur’s attack goes through it to the tower at a chance of effective level ÷ 2 %. See [Fleets](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T22 to T24.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level).

### Commander's Ultimate

It runs in windows: effective level × 3 seconds of every 300 seconds, the same moment for every such enemy on the field.

In a window, each pulse from a Commander at its firing spot takes one level off your workshop Damage and Health for the rest of the run. See [Fleets](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T23 to T24.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level).

### Overcharge's Ultimate

Adds effective level ÷ 200 to the factor each Overcharge shot grows by (1.4 at wave 1, before the **Overcharge Exponent Reducer** lab). See [Fleets](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T24.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level).

## Extra spawns

Conditions that add enemies on top of the wave’s own.

### More Enemies

After each successful spawn roll, a chance of effective level % for one more enemy from the wave’s table. It rolls apart from the **Enemy Balance** card’s extra and the hidden double spawn. See [Spawns per wave](https://mytower.app/help/enemies-and-waves.md).

- Appears in: drawn at random in Silver to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **More Enemies** lab (1 % a level).

### More Bosses

A Boss every 10 − level waves instead of every 10 (at least every wave). Farm tiers carry level 1 at T14 up to level 5 from T18; tournaments carry level 1 in Silver up to 6 in Mythic. See [Bosses](https://mytower.app/help/enemies-and-waves.md).

- Appears in: farm runs on T14 to T24; always on in Silver to Mythic tournaments.
- Reduced by: no lab; it uses the raw level.

### More Elites

One more random elite every 101 − level waves once it is active, a little after the scheduled ones. Legend has it from wave 2000 and Mythic from wave 1000, an extra elite every 5 waves. See [Elites](https://mytower.app/help/enemies-and-waves.md).

- Appears in: always on in Legend to Mythic tournaments.
- Reduced by: no lab; it uses the raw level.

### More Fleets

One more random fleet every 101 − level waves once it is active. Every farm tier gets level 1 (a fleet every 100 waves) from wave 15000 − 250 × (tier − 1), but not before wave 10000; Legend has it from wave 1000 and Mythic from wave 500. See [Fleets](https://mytower.app/help/enemies-and-waves.md).

- Appears in: every farm tier, late in the run; always on in Legend to Mythic tournaments.
- Reduced by: no lab; it uses the raw level.

## Enemy level skip conditions

These three cut your enemy level skip, the chance that makes enemies weaker by reading their health or damage at an earlier wave. They do not touch wave skip. See [Enemy level skip](https://mytower.app/help/enemies-and-waves.md).

### Skip Reduction − Subtract

Takes effective level ÷ 2 points off your enemy level skip chances.

- Appears in: farm runs on T14 to T24.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Enemy Level Skip Reduction** lab (1 % a level).

### Skip Reduction − Multiply

Then multiplies the chances by 1 − effective level ÷ 100.

- Appears in: always on in Gold to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Enemy Level Skip Reduction** lab (1 % a level).

### Skip Decay

Every 100 − level waves (at least every wave) it takes another step off the chances, so the cut grows as the run goes on. Farm runs reach it late (one step every wave from wave 15000 − 250 × (tier − 1), not before 10000). Tournaments have it from wave 1, from Gold.

The steps count from the first wave the run lands on at or past the start wave: the first step comes one interval after that wave, and on any later wave the steps so far are (wave − that first wave) ÷ the interval, rounded down. A wave skip counts every wave it jumps over, so one skip can add several steps. A wave skip that jumps past the start wave delays every step by the waves it lands past the start: on a farm run that starts it at wave 10000, a skip from wave 9999 to 10002 means no step yet on 10002, one in all by 10003 and three by 10005.

- Appears in: every farm tier, late in the run; always on in Gold to Mythic tournaments.
- Reduced by: the **Battle Condition Reduction** lab, which makes each step smaller (1 point less 2 % a level) rather than cutting the level. **Enemy Level Skip Reduction** does not weaken it.

## Your defenses

Conditions that weaken you rather than the enemies.

### Ultimate Weapon Durations

Your Ultimate Weapon durations are that many seconds shorter.

- Appears in: drawn at random in Champion to Mythic tournaments.
- Reduced by: the **Ultimate Weapon Durations** lab (1 % a level).

### Energy Shields Down

Each Energy Shield charge takes effective level % longer to recharge: at 70 %, a 485 second charge takes 824.5 seconds.

- Appears in: one of it or its pair in every Platinum to Mythic tournament.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Energy Shields Down** lab (1 % a level).

### Death Defy Down

Takes effective level points off your Death Defy chance.

- Appears in: one of it or its pair in every Platinum to Mythic tournament.
- Reduced by: the **Battle Condition Reduction** lab (2 % a level), the **Death Defy Down** lab (1 % a level).

## Lab bugs

> Some per-condition labs do nothing in the live game. **Ranged Ultimate** is cut by Battle Condition Reduction only, and its own lab is never read. **Fast’s Ultimate** ignores every lab, its own and Battle Condition Reduction. See [Known bugs](https://mytower.app/help/known-bugs.md).
