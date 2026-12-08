# Enemies and waves

How a wave runs, how enemy health, damage, speed and mass scale by tier and wave, what each enemy type does, when elites, bosses and fleets arrive, and how wave skip, level skip and battle conditions change a run.

Page: https://mytower.app/help/enemies-and-waves

A run is a chain of waves. Each wave spawns enemies for a fixed time, and every enemy takes its health, damage, speed and mass from the tier, the wave number it spawned on and its type. This page gives the rules the game uses, so you can tell which upgrades matter at a given tier and wave and set up a [Simulator](https://mytower.app/tools/simulator) test that answers the question.

> Most numbers here have a tool or table: [Enemy Stats](https://mytower.app/tools/enemy-stats) for health and damage, [Enemy Types](https://mytower.app/data/enemy-types) for the per-type multiples, [Spawns](https://mytower.app/data/spawns) for elites, fleets and the spawn tables, [Battle Conditions](https://mytower.app/data/battle-conditions) for the conditions by tier and league.

## Tiers

A higher tier changes almost everything about the enemies, not only their health:

- Health and damage: each tier multiplies them, and from T10 they also climb faster with the wave (see [Enemy health and damage](https://mytower.app/help/enemies-and-waves.md)).
- Speed: every enemy moves faster from T9, up to the 12× speed cap (see [Enemy speed](https://mytower.app/help/enemies-and-waves.md)).
- Mass: from T13 enemies get heavier as the wave rises (on T13 to T15 only past wave 3000), which weakens knockback (see [Mass](https://mytower.app/help/enemies-and-waves.md)).
- Spawns: the Protector chance and how often Protectors may come, the hidden double-spawn chance (see [Spawns per wave](https://mytower.app/help/enemies-and-waves.md)).
- Elites start earlier: around wave 500 on T1, wave 24 on T21, from wave 1 on T22 to T24 (see [Elites](https://mytower.app/help/enemies-and-waves.md)).
- Fleets arrive on their own from T14 (see [Fleets](https://mytower.app/help/enemies-and-waves.md)).
- Battle conditions: T14 and up carry a fixed set of Heat conditions, and More Bosses from T14 (see [Battle conditions](https://mytower.app/help/enemies-and-waves.md)).
- Bosses spawn at a fixed point of the wave below T7 and at a random point from T7 (see [Bosses](https://mytower.app/help/enemies-and-waves.md)).

Tournaments use their own health and damage curves on top of a base tier per league. The base tiers: Copper 1, Silver 3, Gold 5, Platinum 8, Champion 12, Legend 17, Mythic 23.

## Wave timing

- A wave is 26 seconds of spawning followed by a cooldown, measured in game time (game speed makes it pass faster in real time). The next wave starts when the cooldown ends, whether or not the last wave’s enemies are dead.
- The cooldown is 9 seconds in a farm run and 4.5 seconds in a tournament. The **Wave Accelerator** card cuts it by its percentage (30 % to 54 % by card level). Its mastery, **Spawn Accelerator**, does not touch the cooldown (see [Spawns per wave](https://mytower.app/help/enemies-and-waves.md)).
- During the 26 seconds the game rolls for a spawn 8 times a second: 208 spawn rolls per wave.
- In a tournament, a wave that carries fleets does not end on the timer: spawning goes on until the fleets have spawned and every fleet leader is dead, then the cooldown runs. This only matters in Legend and Mythic, the leagues with fleet waves.

> The game speed the game shows is not the speed it runs at: shown 6.25 runs at 5, shown 5 at 4, shown 2 at 2, and shown 1 at 1.07. [Waves ↔ Hours](https://mytower.app/tools/waves-hours) turns wave counts into real play time at any speed.

## Enemy health and damage

Every enemy starts from the wave’s base health and base damage, then its type multiple and your reductions apply. The stats are fixed when the enemy spawns: an enemy that lives on into later waves keeps them (only its mass grows, and a Commander pulse can reset them).

The wave base health and damage rise with the wave number, faster and faster as the run goes on, and each tier multiplies them. From T10 they also climb faster with the wave. Health grows far more from tier to tier than damage does, so on high tiers enemies are mostly much harder to kill rather than much harder hitting. Tournaments use steeper curves of their own.

Then each enemy’s own numbers apply: its type multiple (Tank 5× health, Boss 20×, and so on, see [Enemy types](https://mytower.app/help/enemies-and-waves.md)), its type’s Health and Attack labs and vault nodes (the lab and the vault cut multiply, they do not add), and any trade-off perks that change enemy stats ([Perks](https://mytower.app/help/perks.md)). Enemy level skip lowers the wave number the two curves are read at (see [Enemy level skip](https://mytower.app/help/enemies-and-waves.md)).

> [Enemy Stats](https://mytower.app/tools/enemy-stats) computes all of this for any tier, league and wave with your labs. In the Simulator, **Inspect** an enemy to see its spawned health, damage, speed and mass.

## Enemy speed

Each enemy type has its own base speed: Fast enemies and Saboteurs about twice a Basic’s, Ranged a little faster than a Basic, Tanks and Scatters about half, Bosses, Protectors, Vampires and Rays slower still, and Commanders and Overcharges the slowest.

- All enemies speed up as the wave rises, and from T9 each tier makes them faster again. Tournaments speed them up faster than farm runs.
- The **Enemy Speed** battle condition adds 2 % per effective level.
- Speed is capped at 12× a Basic’s. On T23 and T24 enemies move at the cap from wave 1.
- Fast enemies and Saboteurs also get extra speed of their own from wave 100. The **Fast Enemy Speed** lab and the Fast Speed vault node slow Fast enemies only.

Slows from your side (Chrono Field, Poison Swamp, bots and the like) apply on top of this; see [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md). The [Range Visualizer](https://mytower.app/tools/range-visualizer) shows how fast enemies cross your range.

## Mass

Mass decides how far knockback pushes an enemy (the push is divided by its mass) and how strongly Titan Shock slows its attacks. Basic, Fast and Ranged enemies are the lightest, Protectors, Tanks and Bosses heavier, elites far heavier, and fleet leaders the heaviest.

- Enemies get heavier as the wave rises on high tiers: from wave 1 on T16 and up, past wave 3000 on T13 to T15, and past wave 4000 on every tier. In tournaments they get heavier with the wave in every league.
- An enemy that survives a wave gets 4 % heavier for every wave it lives through, and **Mass Enforcement** adds 2 % per effective level on top each wave.
- Fleet leaders (Saboteur, Commander, Overcharge) stop getting heavier at 10 times their mass at spawn. Other enemies have no cap.
- The Tank Mass vault node makes Tanks lighter.

## Enemy attacks

- Melee enemies (Basic, Fast, Tank, Boss, Protector, Vampire, Scatter) hit the wall while it stands, then the tower, once every 2 seconds. Each attack an enemy makes, landed, blocked or missed, makes its next one 4 % stronger: attack n deals damage × 1.04^(n − 1). The count belongs to the enemy and resets when it dies.
- Ranged enemies stop at their firing distance and shoot every 2.5 seconds, the first shot after a 0.5 second wind-up. A shot carries the enemy’s damage with no 4 % ramp. The **Ranged Enemy Range** lab, a vault node and a trade-off perk shorten the firing distance.
- The Vampire and the Scatter family divide their melee interval by their own vault attack-speed node.
- Attack intervals stretch under your slows: the **Slow Aura** card mastery, the Nuke mastery for 300 waves after a Nuke, and Titan Shock (stronger on heavier enemies). An Overcharge feels these three only until its first shot hits the wall or the tower: from then on it ignores them and fires at its normal pace. A new Overcharge is slowed again.
- The **Enemy Attack Speed** battle condition divides the interval by 1 + 0.05 × its effective level. It does not touch the Commander pulse, the Overcharge shot or the ranged wind-up.

How a hit is reduced once it reaches you (Defense %, Defense Absolute, wall, shields) is on [Tower stats](https://mytower.app/help/tower-stats.md). [Enemy Attack Speed](https://mytower.app/tools/enemy-attack-speed) shows the intervals for your build.

## Enemy types

Health and contact damage as multiples of the wave base (the [Enemy Types](https://mytower.app/data/enemy-types) table shows them with your labs):

- **Basic**: 1× health, 1× damage. Labs: **Basic Enemy Health**, **Basic Enemy Attack**.
- **Fast**: 1× health, 1× damage, 2.1× speed. Labs: **Fast Enemy Health**, **Fast Enemy Attack**, **Fast Enemy Speed**.
- **Tank**: 5× health, 1× damage, slow and heavy. Labs: **Tank Enemy Health**, **Tank Enemy Attack**.
- **Ranged**: 1× health, 1× damage per shot, fires from a distance. Labs: **Ranged Enemy Health**, **Ranged Enemy Attack**, **Ranged Enemy Range**.
- **Boss**: 20× health, 1× damage. Labs: **Boss Health**, **Boss Attack** (see [Bosses](https://mytower.app/help/enemies-and-waves.md)).
- **Protector**: 0.6× health, shields enemies near it. Labs: **Protector Health**, **Protector Radius** (see [Protectors](https://mytower.app/help/enemies-and-waves.md)).
- **Vampire**: 2× health, 1× contact damage, drains the tower. Labs: **Vampire Enemy Health**, **Vampire Enemy Attack**.
- **Scatter**: 2× health, 0.5× damage, splits when killed. Labs: **Scatter Enemy Health**, **Scatter Enemy Attack**.
- **Ray**: 1× health, fires a charged shot for 2× its damage. Labs: **Ray Enemy Health**, **Ray Enemy Attack**.
- **Saboteur**, **Commander**, **Overcharge** (fleet leaders): 20× health, no contact damage. Labs: **Saboteur Enemy Health**, **Commander Enemy Health**, **Overcharge Enemy Health**, **Overcharge Enemy Attack**, plus **Saboteur Attack Speed**, **Commander Radius** and **Overcharge Exponent Reducer**.

Basic, Fast, Tank, Ranged and Protector come from the wave’s spawn table. The elites (Vampire, Ray, Scatter), the Boss and the fleets are added on top on their own schedules. The game keeps at most 120 table enemies alive at once (a spawn past that is dropped), plus separate limits for each other kind: 10 bosses, 8 of each elite, 20 Scatter children, 30 fleet escorts and 10 of each fleet leader. The Simulator’s **Run Report** counts the spawns dropped this way, under **Damage Dealt** › **Details** › **Enemy Spawns**.

## Bosses

- A Boss spawns on every wave whose number is a multiple of 10, counted in real waves. **More Bosses** shortens that to every 10 − level waves (at least every wave). Farm tiers carry More Bosses from T14: level 1 at T14 (every 9 waves) up to level 5 from T18 (every 5 waves). Tournaments: Silver 1, Gold 2, Platinum 3, Champion 4, Legend 5, Mythic 6 (every 4 waves).
- During Intro Sprint a Boss spawns on every landed wave.
- A boss wave that wave skip jumps over spawns no Boss: only landed waves are checked.
- Below T7 the Boss appears a quarter of the way into the 26 seconds. From T7 it appears at a random moment between 5 % and 75 % of them.
- **Boss’s Ultimate** gives bosses extra health at spawn, 1 % per effective level.
- Bosses cannot be knocked back and are immune to the Thunder Bot stun.

## Protectors

- Protectors come from the spawn table, from T2 (on T1 their share goes to Tanks). The chance per spawn steps up at effective waves 80, 160, 320 and 750, and is larger on higher tiers; below T12 there are none before effective wave 80.
- At most one Protector spawns per wave, Protectors come at least 10 waves apart on T1 to T3, 9 on T4 to T6, 8 on T7 to T9 and 7 from T10 (2 fewer in a tournament), and at most 10 can be alive. A blocked Protector roll becomes a Fast, Tank or Ranged enemy instead, one third each. Tournaments add 1 point to the chance.
- Enemies inside a Protector’s bubble, and the Protector itself, take 60 % of the damage, plus 0.3 % a level of the **Protector Damage Reduction** lab (66 % at level 20).
- The bubble grows with the wave from wave 120, up to 1.5× its size by wave 4100. The **Protector Radius** lab and its vault node shrink it.

## Elites

Elites are the Vampire, the Ray and the Scatter. At the start of a run the game rolls an elite schedule for every wave up to a last threshold: each wave has a chance of one elite and, if that succeeds, a chance of a second, each elite equally likely to be any of the three. Past the last threshold every wave gets two random elites.

- The chances rise with the wave, and elites start much earlier on higher tiers. The [elite spawn table](https://mytower.app/data/spawns/elite) shows when they start and when every wave gets one or two, for every tier and league.
- The first elite spawns halfway through the 26 seconds and the second just after, each on the next successful spawn roll. Elites are scheduled by real wave; Spawn Accelerator does not move them, and a wave skipped over loses its elites.
- **Elite Balance** (the **Enemy Balance** card mastery) gives each scheduled elite a chance to come with a copy.
- **More Elites** adds one more random elite every 101 − level waves once it is active, a little after the scheduled ones.

- **Vampire**: once it is close to the tower (the distance grows with your range), it drains 0.2 % of the tower’s max health every 0.1 seconds, 2 % a second per Vampire, past your defenses, and stops your health regen while any Vampire drains. A stunned Vampire does not drain. If it gets all the way to the wall or tower it also attacks in melee like other enemies, on top of the drain. **Vampire’s Ultimate** adds 2 % drain per effective level.
- **Ray**: stops at about 86 % of your range and fires a charged shot every 30 seconds for 2× its damage. **Ray’s Ultimate** shortens the charge by 1 + 0.02 × effective level.
- **Scatter**: when killed it splits into 2 children next to where it died, which split again, four generations deep (2, 4, 8, 16 children, 30 in all, though only 20 children can be alive at once). The first generation has the wave base health and each generation after has half the one before. Children deal 0.5× damage. **Scatter’s Ultimate** adds 2 % child health per effective level.

Vampires, Rays and Scatters (the parent, not its children) drop cells, and with **Cash Mastery** they can drop reroll shards: see [Cells](https://mytower.app/help/economy.md) and [Reroll shards and modules](https://mytower.app/help/economy.md). [Spawns](https://mytower.app/data/spawns/elite) has every tier’s and league’s elite table and each tier’s cell range, and [Cell Efficiency](https://mytower.app/tools/spawn-efficiency/cells) compares cells per wave across tiers.

## Fleets

A fleet is one leader with 10 to 15 escorts: a Saboteur with Fast escorts, a Commander with Tank escorts, or an Overcharge with Ranged escorts. The escorts spawn around the leader’s spawn point. A fleet event spawns at a random moment between 5 % and 75 % of the wave (at the start of the wave in a tournament).

- Farm fleet waves: T14 from wave 2495 every 1000 waves, T15 from 1495 every 750, T16 from 995 every 500, T17 from 495 every 250, T18 from 95 every 100, T19 from 45 every 50, T20 from 5 every 10. One fleet per event up to T20, two on T21, three on T22 to T24.
- Tournament fleet waves: Legend from wave 895 every 30 waves, one fleet; Mythic from wave 5 every 10 waves, three fleets. Other leagues have none.
- With three fleets you get one of each kind; with fewer, each is a random kind.
- If wave skip jumps over a fleet wave, the fleets spawn on the wave it lands on instead (one event, not one per skipped fleet wave).
- **More Fleets** adds one random fleet every 101 − level waves once it is active. Every farm tier gets More Fleets at level 1 (a fleet every 100 waves) from wave 15000 − 250 × (tier − 1), but not before wave 10000 (T21 and up all start at 10000). Legend gets it from wave 1000, Mythic from wave 500.

- **Saboteur**: walks to the wall or tower and attacks every 5 seconds at wave 1, shrinking evenly to 1 second by wave 4001. On its first landed attack it picks one of your Ultimate Weapons at random and keeps it for life. Each attack takes one upgrade level off that weapon’s main stat (damage for most, slow for Chrono Field, bonus for Golden Tower and Spotlight, size for Black Hole, Block % for The Dome). Once the stat is at 0 the next attack switches the weapon off. Everything comes back when the Saboteur dies. While the wall stands it only hits the wall, unless **Saboteur’s Ultimate** lets it attack through (level ÷ 2 % chance). A vault node gives it a chance to miss, and the **Saboteur Attack Speed** lab slows it.
- **Commander**: stops at about 86 % of your range and pulses every 10 seconds, down to 2 seconds by wave 4001. Each pulse adds a stack to every nearby enemy except bosses and fleet leaders, and resets that enemy’s health to 1.15 × stacks × its type’s health at the current wave (no cap), its speed and mass to 1.15 × stacks (stacks count up to 8 for these). A vault node lowers the 0.15; **Commander Radius** shrinks the pulse. **Commander’s Ultimate** runs in windows (see [Commander’s Ultimate](https://mytower.app/help/battle-conditions.md)) in which each pulse from a Commander at its spot takes one level off your workshop Damage and Health for the rest of the run.
- **Overcharge**: stops at about 86 % of your range, waits its interval (15 seconds at wave 1, down to 1 second by wave 4001), holds still and charges for 3 seconds, then fires a bolt. The bolt’s damage is the tier’s wave 1 base damage (with its Attack lab and vault node and the trade-off perks), never the current wave’s. Instead each shot is 1.4× the one before, with no cap, until the Overcharge dies; every shot counts, even one that misses or is blocked. The **Overcharge Exponent Reducer** lab takes its value off the 0.4 and a vault node scales what is left. **Overcharge’s Ultimate** adds level ÷ 200 to the factor. If it dies after reaching its firing spot, it fires a parting blow: one last bolt as big as its next one would have been. **Pulsar Harvester** (module) can take its bolt below the wave 1 value: each level it takes off cuts the bolt by the same share that one wave less cuts the base damage at the wave the Overcharge spawned on, and later bolts grow from the lowered value. It is the only effect that lowers the bolt itself (see [Pulsar Harvester](https://mytower.app/help/modules.md)). [Overcharge Survival](https://mytower.app/tools/overcharge-survival) and [Enemy Stats](https://mytower.app/tools/enemy-stats) with the Overcharge selected work out the final value.

Fleet leaders cannot be stunned by the Thunder Bot and are not buffed by Commanders. Their slows, attack speed and the Enemy Attack Speed condition work as under [Enemy attacks](https://mytower.app/help/enemies-and-waves.md), except that the condition reaches only the Saboteur and an Overcharge feels the attack slows only until its first bolt hits the wall or the tower. They stop getting heavier at 10 times their mass at spawn (see [Mass](https://mytower.app/help/enemies-and-waves.md)). Every fleet leader kill drops module shards of a random type or reroll shards: see [Reroll shards and modules](https://mytower.app/help/economy.md). [Spawns](https://mytower.app/data/spawns/fleet) lists the fleet waves and the [fleet drop table](https://mytower.app/data/spawns/fleet?tab=drops) the chances and amounts. [Fleet Efficiency](https://mytower.app/tools/spawn-efficiency/shards) counts the shards they drop, and [Overcharge Survival](https://mytower.app/tools/overcharge-survival) shows how long you last against the bolt.

## Spawns per wave

Each of the 208 spawn rolls in a wave succeeds with the row’s spawn rate, rounded up to a whole percent: 10 % at wave 1, 22 % from wave 100, 30 % from 300, 37 % from 1000, 44 % from 3000, 50 % from 5000 and 56 % from 6500. So a T1 wave 1 spawns about 21 table enemies and a wave past 6500 about 116, before the extras below. Tournaments add 1 to 12 points to the rate as the wave rises (+1 from wave 1, +12 from wave 1053).

- The type of each spawn is rolled from the same row: Basic, Fast, Tank, Ranged and Protector chances. Fast, Tank and Ranged rise from 5 / 0 / 0 % at wave 1 to 24 / 22 / 21 % from wave 6500; the rest are Basic. The full table is on [Spawns](https://mytower.app/data/spawns/tables).
- Waves 1 to 6 allow at most 3 Fast, 2 Ranged and 2 Tanks per wave; from wave 7 a Tank roll becomes a Basic while 61 Tanks are alive.
- Each enemy appears at one of 21 fixed spawn points spread around the edge of the field, shifted a little at random.
- **Enemy Balance** card: after each successful roll, an 80 % chance of one more enemy rolled from the same table.
- **More Enemies**: after each successful roll, level % (after Battle Condition Reduction and the **More Enemies** lab) chance of one more table enemy.
- Hidden double spawn: after each successful roll, a hidden chance of one more enemy of the same type. The chance grows with the wave and the tier.
- These three extras roll separately, so one successful roll can bring up to three extra enemies.
- **Basic’s Ultimate**: a Basic can be promoted to a Fast, Tank, Ranged, Boss or Protector when it spawns.
- Spawn Accelerator (the **Wave Accelerator** mastery) makes the game read the spawn table and the hidden double-spawn chance at an effective wave, your wave × 1.1 up to × 2.0. Your spawn rate and type mix then climb as if you were further in. Bosses, elites and fleets still go by the real wave. The Spawn Accelerator toggle in the vault turns it off.

[Spawn Efficiency](https://mytower.app/tools/spawn-efficiency/counts) estimates enemies per wave and per hour for your build.

## Wave skip

With the **Wave Skip** card equipped (9 % to 19 % by card level), each time a new wave starts from wave 2 the game rolls the card’s chance. A success skips one wave and rolls again, so skips can chain. With the mastery, **Double Wave Skip**, each success also rolls the mastery chance for one extra skipped wave. A fresh set of rolls is made for every wave.

- Chains have a ceiling. The code sets no limit, but each wave’s rolls come from a fixed set of possible seeds, and checking every one shows the longest chain the game can produce: 13 waves at once with the card at 19 % and no mastery, 21 with **Double Wave Skip** at 55 %. Long chains are rare: without the mastery, 4 or more skips at once happen about once in 770 waves.
- No wave skip rolls are made while Intro Sprint is active.
- Enemy health and damage jump with the wave number, since they are read at the wave you land on.
- Skipped waves spawn nothing: their boss and their elites are lost. A skipped fleet wave moves its fleets to the landed wave, and More Elites and More Fleets keep counting down through skipped waves, firing on the landed wave if one came due.
- Enemy level skip still counts every wave number you pass, skipped or not.
- The **Skip Reduction** and **Skip Decay** battle conditions do not touch wave skip; they cut enemy level skip.
- What a skipped wave pays is on [Economy](https://mytower.app/help/economy.md).

> The Simulator plays wave skip the way the game does, with a fresh round seed per run, so run several runs to average it. The **Events** watch tab lists each skip.

## Intro Sprint

- With the **Intro Sprint** card the run jumps ahead 10 waves at a time from wave 1: it lands on 1, 10, 20, 30 and so on.
- It runs while the current wave is below both the card’s wave count (20 to 100 by card level, times the **Warp Speed** mastery) and your highest wave on the tier. The last jump never passes your highest wave; it lands on it. After that the run goes on one wave at a time.
- A Boss spawns on every landed wave of the sprint. Wave skip does not roll during it.
- You can end it early with the cancel button: the wave in progress plays out, then waves go one at a time.
- During the sprint no coins are earned, no modules or shards drop, and elites drop 20 % of their cells; cash is earned as usual.
- In tournaments from Gold league up, the sprint runs without the card. In any tournament the card’s level does not matter: the sprint runs up to wave 7000 or your best farm wave on the league’s base tier, whichever is lower.

## Enemy level skip

Enemy level skip makes enemies weaker by reading their health or damage at an earlier wave: health at wave − health skips, damage at wave − attack skips (never below wave 1). The two counts grow separately.

- Each count has a chance per wave, built from the **Enemy Health Level Skip** or **Enemy Attack Level Skip** workshop upgrade (0.05 % a level, plus 0.05 %), the lab of the same name (0.1 % a level), module substats, relics, vault and assist module substats, times its enhancement, capped at 100 %.
- It is not a random roll: every wave adds the chance to a counter, and each time the counter passes 100 % one skip is banked. So a 25 % chance gives exactly one skip every 4 waves. Every wave number passed counts, including waves jumped by wave skip or Intro Sprint.
- The game recalculates the chance every 20 waves.
- **Skip Reduction − Subtract** takes points off the chance, **Skip Reduction − Multiply** then multiplies it, and **Skip Decay** takes off a growing amount after its start wave, one step every 100 − level waves counted from the first wave the run lands on at or past it. The **Enemy Level Skip Reduction** lab weakens the two Skip Reductions. **Battle Condition Reduction** weakens all three (for Skip Decay it makes each step smaller). See [Enemy level skip conditions](https://mytower.app/help/battle-conditions.md).
- A Utility Dissonance run has no level skip.

## Battle conditions

Battle conditions are extra rules on the enemies or on you: Heat from T14 in farm runs and in most tournaments, and Overheat conditions that switch on later in a run. Each has a level, cut by **Battle Condition Reduction** and, for most, by a lab of its own. [Battle Conditions](https://mytower.app/help/battle-conditions.md) has an entry for every condition (what it does, where it appears and which labs weaken it), and the [Battle Conditions](https://mytower.app/data/battle-conditions) table lists every tier’s and league’s set with your labs applied.

- [Resistances](https://mytower.app/help/battle-conditions.md): Orb, Death Ray, Thorns, Plasma Cannon and Knockback Resistance.
- [Tougher enemies](https://mytower.app/help/battle-conditions.md): Armored Enemies, Enemy Speed, Enemy Attack Speed, Mass Enforcement.
- [Enemy ultimates](https://mytower.app/help/battle-conditions.md): one per enemy type, from Basic’s to Overcharge’s.
- [Extra spawns](https://mytower.app/help/battle-conditions.md): More Enemies, More Bosses, More Elites, More Fleets.
- [Enemy level skip conditions](https://mytower.app/help/battle-conditions.md): Skip Reduction − Subtract, Skip Reduction − Multiply, Skip Decay.
- [Your defenses](https://mytower.app/help/battle-conditions.md): Ultimate Weapon Durations, Energy Shields Down, Death Defy Down.

## Knockback

- Each projectile that lands has your knockback chance (**Knockback Chance** in the workshop and what adds to it) to push the enemy back. The push is your **Knockback Force** divided by the enemy’s mass, so heavy enemies barely move.
- Never knocked back: Bosses, Rays, enemies inside a Black Hole, Tanks while Tank’s Ultimate is on, Protectors and the enemies in their bubble while Protector’s Ultimate is on. Fleet leaders are not pushed by Light Speed shots.
- After a knockback an enemy cannot be knocked back again for a short window, 0.13 seconds of game time (shorter under Knockback Resistance). Hits that land in the window still roll the chance, but a success does nothing.
- **Knockback Resistance** weakens the push: 50 % resistance leaves 40 % of it, and from about 83 % there is no push at all. It never turns into a pull.
- An enemy pushed off the edge of the field enters the void and is removed without dying: it gives no coins, cash, cells or other rewards.

## Stuns and immunities

- The Thunder Bot cannot stun Bosses, elites (Vampire, Ray, Scatter and its children) or fleet leaders. They still take its slow, and its linger affects them at a quarter.
- Thunder Bot linger: after an enemy leaves the Thunder Bot’s field it stays slowed by the bot’s **Linger** % for the **Thunder Bot - Linger Time** lab’s seconds (3 to 13). Inside Bot Bot’s range the Linger % is multiplied by Bot Bot’s bonus. If the result is over 100 % the linger does nothing at all, and exactly 100 % holds the enemy still for the whole linger (see [Known bugs](https://mytower.app/help/known-bugs.md)).
- Stuns wear off with use: every second of stun an enemy takes makes its later stuns 0.5 % shorter, for the rest of its life. Slows never weaken this way.
- Commander pulses never buff Bosses or fleet leaders.
- Enemies are physical bodies that push each other, so a crowd at the wall packs up and heavy enemies shove light ones.

How each Ultimate Weapon treats bosses and elites is on [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md).

## Testing it in the Simulator

1. Pick the tier or league and **Start At** a later wave to land on the part of the run that matters (the first elite wave, the first fleet wave, the wave where you die).
2. Watch the **Wave** tab for what spawns, and **Inspect** any enemy for its health, damage, speed, mass and status.
3. In a tournament, set the **Battle Conditions** panel to the conditions you want to test.
4. Compare two builds on the same luck to see what an Enemy Health lab, a level skip upgrade or a Wave Skip card is worth; [How to test an upgrade](https://mytower.app/help/test-an-upgrade.md) walks through it.
