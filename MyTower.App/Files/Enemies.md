# Enemies

Every enemy, and what does and does not affect it, with and without its ultimate battle condition.

Page: https://mytower.app/help/enemies

One entry per enemy: what it does, what affects it and what does not, and how its own ultimate battle condition changes that. The [Enemy Effects](https://mytower.app/data/enemy-effects) table shows the same thing for every enemy at once, and [Enemy Types](https://mytower.app/data/enemy-types) has the health and damage multiples. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives each enemy’s health and damage at any tier and wave, [Enemy Attack Speed](https://mytower.app/tools/enemy-attack-speed) the time between its attacks, and the [Thorns Calculator](https://mytower.app/tools/thorns) how many reflected hits kill it. How waves, speed, mass and spawns work is on [Enemies and waves](https://mytower.app/help/enemies-and-waves.md).

> Not in the table: Golden Tower, the Golden Bot, Bot Bot and the Fetch, Summon and Scout chips, which work on your rewards, your bots or your damage rather than on an enemy, and module effects.

## Spawn table enemies

Every wave rolls these from its spawn table; see [Spawns per wave](https://mytower.app/help/enemies-and-waves.md).

### Basic

The most common enemy, from every wave’s spawn table. It walks to your wall, then your tower, and attacks in melee every 2 seconds, each attack 4 % stronger than its last. See [Enemy types](https://mytower.app/help/enemies-and-waves.md).

Health 1× and contact damage 1× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

- Affected by: Tower shots, Knockback, Rend Armor, Thorns, Shockwave push, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Black Hole, Spotlight, Flame Bot, Thunder Bot stun, Thunder Bot slow, Amplify Bot, Guardian Attack, Guardian Ally.
- Orbs: Destroyed on contact; under Orb Resistance it loses that share of its max health instead. Safe inside a Protector’s bubble.
- Death Ray: Destroyed on contact; under Death Ray Resistance it loses that share of its max health instead. Inside a Protector’s bubble, only the card mastery’s damage.
- The Dome: Its hits on the tower and the wall are blocked.
- Not affected by: Plasma Cannon, Energy Net, Guardian Bounty.

With [Basic's Ultimate](https://mytower.app/help/battle-conditions.md): a spawning Basic can turn into a Fast, Tank, Ranged, Boss or Protector.

- It changes nothing in the list above: the same things affect it.

### Fast

From the spawn table, and the escorts of a Saboteur fleet. It moves about twice as fast as a Basic and gets extra speed of its own from wave 100; the **Fast Enemy Speed** lab slows it. It attacks in melee like a Basic. See [Enemy speed](https://mytower.app/help/enemies-and-waves.md).

Health 1× and contact damage 1× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

- Affected by: Tower shots, Knockback, Rend Armor, Thorns, Shockwave push, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Black Hole, Spotlight, Flame Bot, Thunder Bot stun, Thunder Bot slow, Amplify Bot, Guardian Attack, Guardian Ally, Guardian Bounty.
- Orbs: Destroyed on contact; under Orb Resistance it loses that share of its max health instead. Safe inside a Protector’s bubble.
- Death Ray: Destroyed on contact; under Death Ray Resistance it loses that share of its max health instead. Inside a Protector’s bubble, only the card mastery’s damage.
- The Dome: Its hits on the tower and the wall are blocked.
- Not affected by: Plasma Cannon, Energy Net.

With [Fast's Ultimate](https://mytower.app/help/battle-conditions.md): each Fast links nearby enemies, which then move at its speed.

- Thorns: Half damage while its Ultimate is on.
- Orbs: While its Ultimate is on it counts as a Boss for orbs: it loses the Orbs Boss Hit lab’s share of its max health, and nothing without that lab.
- Death Ray: Ignored while Fast’s Ultimate is on.
- Black Hole: Never captured while Fast’s Ultimate is on.
- Thunder Bot slow: The linger is 1 % weaker per level of Fast’s Ultimate, and no lab cuts that level.

### Tank

From the spawn table, and the escorts of a Commander fleet. It moves at about half a Basic’s speed and is heavier, so knockback moves it less. It attacks in melee. See [Mass](https://mytower.app/help/enemies-and-waves.md).

Health 5× and contact damage 1× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

- Affected by: Tower shots, Knockback, Rend Armor, Thorns, Shockwave push, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Black Hole, Spotlight, Flame Bot, Thunder Bot stun, Thunder Bot slow, Amplify Bot, Guardian Attack, Guardian Ally, Guardian Bounty.
- Orbs: Destroyed on contact; under Orb Resistance it loses that share of its max health instead. Safe inside a Protector’s bubble.
- Death Ray: Destroyed on contact; under Death Ray Resistance it loses that share of its max health instead. Inside a Protector’s bubble, only the card mastery’s damage.
- The Dome: Its hits on the tower and the wall are blocked.
- Not affected by: Plasma Cannon, Energy Net.

With [Tank's Ultimate](https://mytower.app/help/battle-conditions.md): in windows (effective level × 3 seconds of every 300), Tanks are treated like Bosses and stop at the distance ranged enemies fire from when you take the **Ranged Distance / Ranged Damage** trade-off perk, whether or not you have taken it. The **Ranged Enemy Range** lab and vault node also change where they stop. See [Known bugs](https://mytower.app/help/known-bugs.md).

- Knockback: Not while a Tank’s Ultimate window is open.
- Thorns: Half damage while its Ultimate is on.
- Shockwave push: Not pushed while the window is open.
- Orbs: While its Ultimate is on it counts as a Boss for orbs: it loses the Orbs Boss Hit lab’s share of its max health, and nothing without that lab.
- Death Ray: Ignored while the window is open.
- Land Mine Stun: Not while the window is open.
- Black Hole: Not captured while the window is open (one already inside is captured again when the window closes).
- Guardian Ally: Not while the window is open.
- Guardian Bounty: Not while the window is open.

### Ranged

From the spawn table, and the escorts of an Overcharge fleet. It stops at its firing distance and shoots every 2.5 seconds, the first shot after a 0.5 second wind-up; its shots carry no 4 % ramp. The **Ranged Enemy Range** lab shortens the distance. See [Enemy attacks](https://mytower.app/help/enemies-and-waves.md).

Health 1× and contact damage 1× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

- Affected by: Tower shots, Knockback, Rend Armor, Thorns, Shockwave push, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Black Hole, Spotlight, Flame Bot, Thunder Bot stun, Thunder Bot slow, Amplify Bot, Guardian Attack, Guardian Ally, Guardian Bounty.
- Orbs: Destroyed on contact; under Orb Resistance it loses that share of its max health instead. Safe inside a Protector’s bubble.
- Death Ray: Destroyed on contact; under Death Ray Resistance it loses that share of its max health instead. Inside a Protector’s bubble, only the card mastery’s damage.
- The Dome: Its shots are blocked.
- Not affected by: Plasma Cannon, Energy Net.

With [Ranged Ultimate](https://mytower.app/help/battle-conditions.md): a Ranged hit on the tower silences it for a moment.

- Thorns: Half damage while its Ultimate is on.
- Orbs: While its Ultimate is on it counts as a Boss for orbs: it loses the Orbs Boss Hit lab’s share of its max health, and nothing without that lab.
- Death Ray: Ignored while Ranged Ultimate is on.
- Black Hole: Never captured while Ranged Ultimate is on.

### Protector

From the spawn table, from T2: at most one a wave and at most 10 alive. It shields the enemies near it: they take 60 % of the damage inside its bubble (more with the **Protector Damage Reduction** lab), and so does the Protector itself, and orbs never hurt them. It attacks in melee. See [Protectors](https://mytower.app/help/enemies-and-waves.md).

Health 0.6× and contact damage 1× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

- Affected by: Tower shots, Knockback, Rend Armor, Shockwave push, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Black Hole, Spotlight, Flame Bot, Thunder Bot stun, Thunder Bot slow, Amplify Bot, Guardian Attack, Guardian Ally, Guardian Bounty.
- The Dome: Its hits on the tower and the wall are blocked.
- Thorns (partly): 70 % of the damage; the Protector Damage Reduction lab raises it. The same cut applies to enemies in its bubble.
- Death Ray (partly): Only the Death Ray mastery’s damage, a share of its max health.
- Not affected by: Plasma Cannon, Energy Net.
- Orbs (not affected): Orbs never hurt Protectors.

With [Protector's Ultimate](https://mytower.app/help/battle-conditions.md): in windows (effective level × 3 seconds of every 300), Protectors and the enemies in their bubbles, except Vampires and Rays, move at one fixed speed.

- Knockback: Not while a Protector’s Ultimate window is open, and neither are the enemies in its bubble.
- Thorns: Half of its 70 % while the window is open.
- Shockwave push: Not pushed while the window is open, and neither are the enemies in its bubble.
- Land Mine Stun: The stun lands, but the window’s fixed speed keeps it moving.
- Slow Aura: The window’s fixed speed ignores slows.
- Chrono Field: The window’s fixed speed ignores slows.
- Inner Mine Stun: The stun lands, but the window’s fixed speed keeps it moving.
- Poison Swamp: Takes the damage but not the slow while the window is open.
- Swamp Stun: The stun lands, but the window’s fixed speed keeps it moving.
- Black Hole: Held, but takes no Black Hole damage while the window is open. The same goes for the enemies in its bubble.
- Thunder Bot stun: The stun lands, but the window’s fixed speed keeps it moving.
- Thunder Bot slow: The window’s fixed speed ignores slows.
- Guardian Ally: Not while the window is open.
- Guardian Bounty: Not while the window is open.

Protector’s Ultimate also reaches the enemies inside a Protector’s bubble while a window is open: all but Vampires and Rays move at the fixed speed, so slows and stuns do not hold them back; none of them can be knocked back (a Vampire included) or pushed by Shockwave; and they take no Black Hole damage.

## Bosses

Bosses come on their own schedule, on top of the spawn table.

### Boss

Arrives on every wave whose number is a multiple of 10, more often with **More Bosses**. It is slow and heavy, and attacks in melee. See [Bosses](https://mytower.app/help/enemies-and-waves.md).

Health 20× and contact damage 1× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

It has a 15 % chance of reroll shards (none within 5 waves of the last reroll shard drop), and a chance of a Common or Rare module: see [Reroll shards and modules](https://mytower.app/help/economy.md).

- Affected by: Tower shots, Rend Armor, Land Mines, Nuke, Plasma Cannon, Energy Net, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Poison Swamp, Spotlight, Flame Bot, Amplify Bot.
- Inner Mine Stun: Bosses too.
- Swamp Stun: Bosses too.
- The Dome: Its hits on the tower and the wall are blocked.
- Thorns (partly): Half damage.
- Orbs (partly): Loses the Orbs Boss Hit lab’s share of its max health per contact; nothing without that lab.
- Thunder Bot slow (partly): Full slow inside the field; the linger after it leaves is a quarter as strong.
- Guardian Attack (partly): Half damage.
- Not affected by: Death Ray, Land Mine Stun, Thunder Bot stun, Guardian Ally, Guardian Bounty.
- Knockback (not affected): Never knocked back.
- Shockwave push (not affected): Not pushed. The Anti-Cube Portal module’s damage boost still applies.
- Black Hole (not affected): Never captured, so it takes no Black Hole damage either.

With [Boss's Ultimate](https://mytower.app/help/battle-conditions.md): Bosses spawn with extra health.

- It changes nothing in the list above: the same things affect it.

## Elites

Elites come on a schedule rolled at the start of the run; see [Elites](https://mytower.app/help/enemies-and-waves.md).

### Vampire

An elite. Once it is close to the tower it drains 0.2 % of the tower’s max health every 0.1 seconds, past your defenses, and stops your health regen; a stunned Vampire does not drain. If it reaches the wall or tower it also attacks in melee. See [Elites](https://mytower.app/help/enemies-and-waves.md).

Health 2× and contact damage 1× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

It drops cells: a whole number in the tier’s range, times your cell bonuses (see [Cells](https://mytower.app/help/economy.md)). With **Cash Mastery** it can also drop reroll shards. The [elite spawn table](https://mytower.app/data/spawns/elite) has when elites start and each tier’s cell range; [Cell Efficiency](https://mytower.app/tools/spawn-efficiency/cells) compares cells per wave across tiers.

- Affected by: Tower shots, Rend Armor, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Spotlight, Flame Bot, Amplify Bot, Guardian Attack.
- Knockback: Heavy, so the push is small.
- Thorns: On its melee hits, and with the Garlic Thorns lab on its drain too.
- Plasma Cannon (partly): Only with the card’s mastery, scaled by the Plasma Cannon Mastery lab.
- The Dome (partly): Its melee hits are blocked. Its drain is not, and the drain never resets The Dome.
- Thunder Bot slow (partly): Full slow inside the field; the linger after it leaves is a quarter as strong.
- Not affected by: Orbs, Death Ray, Energy Net, Thunder Bot stun, Guardian Ally, Guardian Bounty.
- Shockwave push (not affected): Not pushed. The Anti-Cube Portal module’s damage boost still applies.
- Black Hole (not affected): Never captured, so it takes no Black Hole damage either.

With [Vampire's Ultimate](https://mytower.app/help/battle-conditions.md): Vampires drain more.

- Thorns: Half damage while its Ultimate is on.

### Ray

An elite. It stops at about 86 % of your range and fires a charged shot every 30 seconds for 2× its damage. See [Elites](https://mytower.app/help/enemies-and-waves.md).

Health 1× and contact damage 1× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

It drops cells: a whole number in the tier’s range, times your cell bonuses (see [Cells](https://mytower.app/help/economy.md)). With **Cash Mastery** it can also drop reroll shards. The [elite spawn table](https://mytower.app/data/spawns/elite) has when elites start and each tier’s cell range; [Cell Efficiency](https://mytower.app/tools/spawn-efficiency/cells) compares cells per wave across tiers.

- Affected by: Tower shots, Rend Armor, Thorns, Land Mines, Nuke, Land Mine Stun, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Spotlight, Flame Bot, Amplify Bot, Guardian Attack.
- The Dome: Its charged shots are blocked.
- Plasma Cannon (partly): Only with the card’s mastery, scaled by the Plasma Cannon Mastery lab.
- Thunder Bot slow (partly): Full slow inside the field; the linger after it leaves is a quarter as strong.
- Not affected by: Orbs, Death Ray, Energy Net, Thunder Bot stun, Guardian Ally, Guardian Bounty.
- Knockback (not affected): Never knocked back.
- Shockwave push (not affected): Not pushed. The Anti-Cube Portal module’s damage boost still applies.
- Black Hole (not affected): Never captured, so it takes no Black Hole damage either.

With [Ray's Ultimate](https://mytower.app/help/battle-conditions.md): Rays charge their shot faster.

- Thorns: Half damage while its Ultimate is on.

### Scatter

An elite. When it dies it splits into 2 Scatter Children next to where it died. See [Elites](https://mytower.app/help/enemies-and-waves.md).

Health 2× and contact damage 0.5× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

It drops cells: a whole number in the tier’s range, times your cell bonuses (see [Cells](https://mytower.app/help/economy.md)). With **Cash Mastery** it can also drop reroll shards. The [elite spawn table](https://mytower.app/data/spawns/elite) has when elites start and each tier’s cell range; [Cell Efficiency](https://mytower.app/tools/spawn-efficiency/cells) compares cells per wave across tiers.

- Affected by: Tower shots, Rend Armor, Thorns, Land Mines, Nuke, Land Mine Stun, Slow Aura, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Spotlight, Flame Bot, Amplify Bot, Guardian Attack.
- Knockback: Heavy, so the push is small.
- Chain Lightning: The Lightning Amplifier - Scatter lab makes each later bolt on it hit harder.
- The Dome: Its hits on the tower and the wall are blocked.
- Plasma Cannon (partly): Only with the card’s mastery, scaled by the Plasma Cannon Mastery lab.
- Thunder Bot slow (partly): Full slow inside the field; the linger after it leaves is a quarter as strong.
- Not affected by: Orbs, Death Ray, Energy Net, Thunder Bot stun, Guardian Ally, Guardian Bounty.
- Shockwave push (not affected): Not pushed. The Anti-Cube Portal module’s damage boost still applies.
- Black Hole (not affected): Never captured, so it takes no Black Hole damage either.

With [Scatter's Ultimate](https://mytower.app/help/battle-conditions.md): Scatter Children get more health.

- Thorns: Half damage while its Ultimate is on.

### Scatter Child

Also called: Scatter Children

What a Scatter splits into. Each child splits into 2 more, four generations deep: 30 children in all, at most 20 alive at once. The first generation has the wave base health and each one after has half the one before. See [Elites](https://mytower.app/help/enemies-and-waves.md).

Health 1× to 0.125× and contact damage 0.5× the wave base, before your labs. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

Scatter Children drop no cells; only the Scatter that split does.

- Affected by: Tower shots, Rend Armor, Thorns, Land Mines, Nuke, Land Mine Stun, Slow Aura, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Spotlight, Flame Bot, Amplify Bot, Guardian Attack.
- Knockback: Heavy, so the push is small.
- Chain Lightning: The Lightning Amplifier - Scatter lab makes each later bolt on it hit harder.
- The Dome: Its hits on the tower and the wall are blocked.
- Thunder Bot slow (partly): Full slow inside the field; the linger after it leaves is a quarter as strong.
- Not affected by: Orbs, Death Ray, Energy Net, Thunder Bot stun, Guardian Ally, Guardian Bounty.
- Shockwave push (not affected): Not pushed. The Anti-Cube Portal module’s damage boost still applies.
- Plasma Cannon (not affected): Only the parent Scatter is a target.
- Black Hole (not affected): Never captured, so it takes no Black Hole damage either.

With [Scatter's Ultimate](https://mytower.app/help/battle-conditions.md): Scatter Children get more health.

- Thorns: Half damage while its Ultimate is on.

## Fleet leaders

Fleets arrive from T14 in farm runs and in Legend and Mythic tournaments. See [Fleets](https://mytower.app/help/enemies-and-waves.md). Fleet leaders are the heaviest enemies, and each stops getting heavier at 10 times its mass at spawn (see [Mass](https://mytower.app/help/enemies-and-waves.md)).

### Saboteur

A fleet leader with Fast escorts. It walks in and attacks every 5 seconds at wave 1, down to 1 second by wave 4001. Its blows deal no damage: at the tower, its first one picks one of your Ultimate Weapons at random, and each takes one level off that weapon’s main stat (Block % for The Dome, and the weapon switches off at 0) until the Saboteur dies. While your wall stands it only hits the wall. See [Fleets](https://mytower.app/help/enemies-and-waves.md).

Health 20× the wave base, before your labs. No contact damage: it acts only through its own ability above. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

Every kill drops module shards of a random type (more the later the wave it spawned on) or reroll shards (more the higher the tier): see [Reroll shards and modules](https://mytower.app/help/economy.md). The [fleet drop table](https://mytower.app/data/spawns/fleet?tab=drops) has the chances and amounts; [Fleet Efficiency](https://mytower.app/tools/spawn-efficiency/shards) compares module shards per wave or per hour across tiers.

Its escorts are ordinary [Fast](https://mytower.app/help/enemies.md) enemies: everything in that entry applies to them.

- Affected by: Tower shots, Rend Armor, Land Mines, Nuke, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, Poison Swamp, Spotlight, Flame Bot, Amplify Bot.
- Knockback (partly): Pushed by normal shots, but not by shots under the Light Speed Shots lab. Heavy, so the push is small.
- Thorns (partly): Takes 15 % of the usual share, read from its current health rather than its max; Thorns Resistance does not apply.
- Land Mine Stun (partly): Half the stun time.
- Chrono Field (partly): Half the slow.
- Inner Mine Stun (partly): Half the stun time.
- Swamp Stun (partly): Half the stun time.
- Thunder Bot slow (partly): Full slow inside the field; the linger after it leaves is a quarter as strong.
- Not affected by: Orbs, Death Ray, Plasma Cannon, Energy Net, Thunder Bot stun, Guardian Attack, Guardian Ally, Guardian Bounty.
- Shockwave push (not affected): Not pushed. The Anti-Cube Portal module’s damage boost still applies.
- Black Hole (not affected): Never captured, so it takes no Black Hole damage either.
- The Dome (not affected): Its blows deal no damage, so there is nothing to block, and they do not reset The Dome. It can drain The Dome’s Block % levels.

With [Saboteur's Ultimate](https://mytower.app/help/battle-conditions.md): a Saboteur can attack through your wall.

- It changes nothing in the list above: the same things affect it.

### Commander

A fleet leader with Tank escorts. It stops at about 86 % of your range and pulses every 10 seconds, down to 2 seconds by wave 4001; each pulse makes the enemies near it, other than Bosses and fleet leaders, tougher and faster. It never attacks you. See [Fleets](https://mytower.app/help/enemies-and-waves.md).

Health 20× the wave base, before your labs. No contact damage: it acts only through its own ability above. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

Every kill drops module shards of a random type (more the later the wave it spawned on) or reroll shards (more the higher the tier): see [Reroll shards and modules](https://mytower.app/help/economy.md). The [fleet drop table](https://mytower.app/data/spawns/fleet?tab=drops) has the chances and amounts; [Fleet Efficiency](https://mytower.app/tools/spawn-efficiency/shards) compares module shards per wave or per hour across tiers.

Its escorts are ordinary [Tank](https://mytower.app/help/enemies.md) enemies: everything in that entry applies to them.

- Affected by: Tower shots, Rend Armor, Land Mines, Nuke, Slow Aura, Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, Poison Swamp, Spotlight, Flame Bot, Amplify Bot.
- Knockback (partly): Pushed by normal shots, but not by shots under the Light Speed Shots lab. Heavy, so the push is small.
- Land Mine Stun (partly): Half the stun time.
- Chrono Field (partly): Half the slow.
- Inner Mine Stun (partly): Half the stun time.
- Swamp Stun (partly): Half the stun time.
- Thunder Bot slow (partly): Full slow inside the field; the linger after it leaves is a quarter as strong.
- Not affected by: Orbs, Death Ray, Plasma Cannon, Energy Net, Thunder Bot stun, Guardian Attack, Guardian Ally, Guardian Bounty.
- Thorns (not affected): It never attacks you, so thorns never fire.
- Shockwave push (not affected): Not pushed. The Anti-Cube Portal module’s damage boost still applies.
- Black Hole (not affected): Never captured, so it takes no Black Hole damage either.
- The Dome (not affected): It never attacks you.

With [Commander's Ultimate](https://mytower.app/help/battle-conditions.md): in windows, each Commander pulse takes a level off your workshop Damage and Health for the rest of the run.

- It changes nothing in the list above: the same things affect it.

### Overcharge

A fleet leader with Ranged escorts. It stops at about 86 % of your range, charges for 3 seconds and fires a bolt at the tier’s wave 1 damage; each bolt is 1.4× the one before, with no cap, until it dies. See [Fleets](https://mytower.app/help/enemies-and-waves.md).

If it dies after reaching its firing spot, it fires a parting blow: one last bolt as big as its next one would have been, at the wall while it stands, otherwise at the tower.

The **Slow Aura** card mastery, the Nuke mastery and Titan Shock stretch its wait and its charge only until its first bolt hits the wall or the tower. From then on it ignores them and fires at its normal pace. A new Overcharge is slowed again. See [Enemy attacks](https://mytower.app/help/enemies-and-waves.md).

**Pulsar Harvester** is the only effect that lowers the bolt itself, and it can take it below the wave 1 value; every later bolt grows from the lowered value. **Chain Thunder** cuts each bolt too, and Pulsar Harvester makes the Chain Lightning and Smite damage already taken count for more toward it.

Health 20× the wave base, before your labs. No contact damage: it acts only through its own ability above. [Enemy Stats](https://mytower.app/tools/enemy-stats) gives the values at any tier and wave.

Every kill drops module shards of a random type (more the later the wave it spawned on) or reroll shards (more the higher the tier): see [Reroll shards and modules](https://mytower.app/help/economy.md). The [fleet drop table](https://mytower.app/data/spawns/fleet?tab=drops) has the chances and amounts; [Fleet Efficiency](https://mytower.app/tools/spawn-efficiency/shards) compares module shards per wave or per hour across tiers.

[Overcharge Survival](https://mytower.app/tools/overcharge-survival) shows which bolt breaks your defense and which one kills you, and [Enemy Stats](https://mytower.app/tools/enemy-stats) with the Overcharge selected gives each bolt’s damage; both take your Pulsar Harvester cuts into account.

Its escorts are ordinary [Ranged](https://mytower.app/help/enemies.md) enemies: everything in that entry applies to them.

- Affected by: Tower shots, Rend Armor, Land Mines, Nuke, Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, Poison Swamp, Spotlight, Flame Bot, Amplify Bot.
- The Dome: Its bolts and its parting blow are blocked.
- Knockback (partly): Pushed by normal shots, but not by shots under the Light Speed Shots lab. Heavy, so the push is small.
- Thorns (partly): Takes 15 % of the usual share, read from its current health rather than its max; Thorns Resistance does not apply.
- Land Mine Stun (partly): Half the stun time.
- Slow Aura (partly): Slowed as it walks in. The mastery’s attack slow holds only until its first bolt hits the wall or the tower.
- Chrono Field (partly): Half the slow.
- Inner Mine Stun (partly): Half the stun time.
- Swamp Stun (partly): Half the stun time.
- Thunder Bot slow (partly): Full slow inside the field; the linger after it leaves is a quarter as strong.
- Not affected by: Orbs, Death Ray, Plasma Cannon, Energy Net, Thunder Bot stun, Guardian Attack, Guardian Ally, Guardian Bounty.
- Shockwave push (not affected): Not pushed. The Anti-Cube Portal module’s damage boost still applies.
- Black Hole (not affected): Never captured, so it takes no Black Hole damage either.

With [Overcharge's Ultimate](https://mytower.app/help/battle-conditions.md): each Overcharge bolt grows faster than the last.

- It changes nothing in the list above: the same things affect it.

## Unified enemy-mechanics index

For cross-category questions, use [Enemies and Mechanics](./Enemies-Mechanics.md) as the unified reference for all 13 enemy types and all 30 named mechanics across Tower, Cards, Ultimate Weapons, Bots, and Guardian.

**Guardian interaction category:** Guardian Attack, Guardian Ally, and Guardian Bounty are recorded as their own mechanic group in the unified matrix. They are not Tower, Card, Ultimate Weapon, or Bot effects. Use the Guardian subsection of each enemy profile and the Guardian matrix columns; do not infer Guardian behavior from another category.

**Lookup rule:** first identify the enemy, then read its baseline mechanic statuses, then apply only that enemy's own Ultimate Battle Condition. A dot marker (•) in the supplied matrix is not an effectiveness status.
