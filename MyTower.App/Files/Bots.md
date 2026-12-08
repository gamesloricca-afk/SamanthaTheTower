# Bots

Every bot and its Plus, and Synchronicity: what each does, what its upgrades change, and where its tables are.

Page: https://mytower.app/help/bots

There are 5 bots: Flame Bot, Thunder Bot, Golden Bot, Amplify Bot, Bot Bot. Each one moves around your tower and, on its own cooldown, switches on an effect for every enemy inside its circle. [Bots](https://mytower.app/bots) holds your levels; [Builds](https://mytower.app/help/builds.md) explains bot presets, respecs and the shared medal pool.

## Unlocking and upgrading

- Bots are bought with medals, in any order. The price goes by how many you own: 150, 300, 600, 900 and 1,200 medals for your first to your last, 3,150 in all. [Unlock table](https://mytower.app/bots/unlocks).
- Each bot has four upgrades, also bought with medals. A level costs 100 medals plus 40 for each level that upgrade already has.
- Once you own all five, each bot’s Plus unlocks for 1,250 stones and then levels with medals. [Plus unlock table](https://mytower.app/bots/plus-unlocks).
- Synchronicity unlocks for stones once you own all five Plus abilities.

## How a bot works in a run

- Every bot you own and have switched on moves around the tower by itself, heading for one random spot after another inside a circle around the tower that grows with your tower’s range. It never aims at enemies, and it keeps moving while it is active.
- Its cooldown timer counts down in game time. When it runs out the bot activates for its duration, and a full cooldown goes back on the timer. The timer keeps running while the bot is active, so it activates once per cooldown, whether or not enemies are near. At the start of a run each bot waits one full cooldown.
- While active it acts on every enemy inside its circle: an enemy is caught when it is inside as the bot activates or when it comes in, and released when it leaves or the activation ends. Range sets the size of the circle.
- With the vault’s **Bot Cooldown Sliders** node you can set each bot’s Cooldown upgrade and cooldown lab, in battle, to any level up to the one you own. See [In-run settings](https://mytower.app/help/builds.md).
- A bot switched off with its battle button does nothing, and its timer waits. The [Simulator](https://mytower.app/tools/simulator) can switch one on later with **Turn On At**.

## Range

A bot’s range is its Range upgrade plus:

- The vault’s **Bot Range** node: +2 m to +8 m.
- The **Singularity Harness** module: +5 m at Epic to +15 m at Ancestral.
- **Bot Range** relics.

These add to every bot. The [Range Visualizer](https://mytower.app/tools/range-visualizer) draws each bot’s circle and the area it wanders, and [Bot Coverage](https://mytower.app/tools/coverage/bots) estimates the share of kills a bot’s circle catches at a given range.

## Bots

Each bot’s effect, its four upgrades from level 0 to max, and what else changes it.

### Flame Bot

Burns enemies and makes them hit you for less. It has no Duration upgrade: each activation lasts 2 seconds. Every enemy inside its circle as it activates, or that comes in while it is active, is touched.

- Burn: a touched enemy burns for the rest of its life. Each tick deals your tower’s Damage × the bot’s Damage × the burn stack, with crits counted as an average (see [Critical hits](https://mytower.app/help/tower-stats.md)), and × the **Area of Effect** card’s bonus when you have it equipped. The stack is 1 unless you have the **Flame Bot - Burn Stack** lab: then each touch adds the lab’s level (1 to 5) to the stack, up to 10. The burn ticks stack times a second.
- Armor: against the **Armored Enemies** battle condition, each burn tick takes one armor point off instead of dealing damage.
- Weaker hits: a touched enemy deals Damage Reduction % less damage to your tower and wall for the rest of its life: melee hits, ranged shots, Ray beams, Saboteur and Overcharge attacks. The Vampire’s drain is not reduced. See [Other damage reductions](https://mytower.app/help/tower-stats.md).

- Damage Reduction: how much less damage a touched enemy deals you. 20 % at level 0, +3 % a level, 95 % at level 25.
- Cooldown: the time from one activation to the next. 75 s at level 0, −3 s a level, 30 s at level 15. The **Flame Bot - Cooldown** lab takes another 1 s off a level (25 s at level 25). Both maxed: 5 s.
- Damage: each burn tick, as a multiple of your tower’s Damage. ×50 at level 0, +8 a level, ×290 at level 30.
- Range: the size of its circle. 30 m at level 0, +4 m a level, 90 m at level 15.

- Bot Bot: if the enemy is inside Bot Bot’s range when it is touched, its reduction becomes 1 − (1 − reduction) to the power of Bot Bot’s Bonus, for life. 50 % with Bot Bot at ×1.5 comes to about 65 %. Bot Bot does not boost the burn damage.
- **Singularity Harness** module: the first burn tick on an enemy marks it, and from then on it takes double damage for the rest of its life, from the same sources the Amplify Bot boosts. The module also adds range to every bot (see Range above).
- The **Area of Effect** card’s mastery, **Blast Zone**, also makes the Flame Bot’s circle bigger.
- Plus: **Wildfire** (Flame Bot+ below).

Every level and its medal cost: [Flame Bot table](https://mytower.app/bots/Flame%2520Bot).

### Thunder Bot

Stuns and slows. Every enemy inside its circle as it activates, or that comes in while it is active, is struck: stunned for the Duration in seconds (a new stun only replaces a shorter one). While inside the active circle, an enemy moves at half speed.

- After the circle: when a struck enemy leaves it, or the bot’s activation ends, it stays slowed by the Linger % for the **Thunder Bot - Linger Time** lab’s seconds (3 s with no research, 13 s at level 20).
- Not stunned: Bosses, elites (Vampire, Ray, Scatter and its children) and fleet leaders. They are still slowed inside the circle and take a quarter of the linger, and Titan Shock still reaches them. See [Stuns and immunities](https://mytower.app/help/enemies-and-waves.md).
- Stuns wear off with use: every second of stun an enemy takes makes its later stuns a little shorter.

- Duration: how long it stays active, and how long its stun lasts. 5 s at level 0, +0.5 s a level, 15 s at level 20.
- Cooldown: the time from one activation to the next. 120 s at level 0, −3 s a level, 75 s at level 15. The **Thunder Bot - Cooldown** lab takes another 1 s off a level (25 s at level 25). Both maxed: 50 s.
- Linger: how much a released enemy stays slowed. 20 % at level 0, +3 % a level, 80 % at level 20.
- Range: the size of its circle. 25 m at level 0, +3 m a level, 70 m at level 15.

- Bot Bot: inside Bot Bot’s range the Linger % is multiplied by Bot Bot’s Bonus. Past 100 % the linger does nothing at all (see [Known bugs](https://mytower.app/help/known-bugs.md)). Bot Bot does not lengthen the stun.
- Its stuns do not count for the **Land Mine Stun** card’s mastery, which needs a mine’s stun.
- Plus: **Titan Shock** (Thunder Bot+ below).

Every level and its medal cost: [Thunder Bot table](https://mytower.app/bots/Thunder%2520Bot).

### Golden Bot

More coins. A kill of an enemy inside its circle while it is active pays Bonus × the coins, whatever made the kill. Coin windows multiply each other, which is why players line it up with Golden Tower, Black Hole and Death Wave. See [Coin windows](https://mytower.app/help/economy.md) and the [Golden Bot Cooldown](https://mytower.app/data/golden-bot-cooldown) table.

*Figure: While the Golden Bot is active. Inside its range every kill gets its coin bonus, with Bot Bot’s boost on top where Bot Bot’s range overlaps it. Outside the Golden Bot’s range only a kill that rolls **Gilded Sniper** gets the Golden Bot bonus, and Bot Bot still boosts it only inside Bot Bot’s range: a kill there gets both, and anywhere else the Golden Bot bonus alone.*

- Duration: how long it stays active. 20 s at level 0, +0.5 s a level, 35 s at level 30. The **Golden Bot - Duration** lab adds 0.5 s a level (10 s at level 20).
- Cooldown: the time from one activation to the next. 120 s at level 0, −3 s a level, 75 s at level 15. The **Golden Bot - Cooldown** lab takes another 1 s off a level (25 s at level 25). Both maxed: 50 s.
- Bonus: the coin multiplier. ×2 at level 0, +0.2 a level, ×8 at level 30.
- Range: the size of its circle. 20 m at level 0, +2 m a level, 60 m at level 20.

- Bot Bot: inside Bot Bot’s range too, the bonus is multiplied by Bot Bot’s Bonus.
- **Gilded Sniper** module: a kill that rolls it counts as inside the Golden Bot wherever it died, while the bot is active. It brings no Bot Bot boost unless the enemy really is inside Bot Bot’s range.
- Plus: **Bonus Cells** (Golden Bot+ below).

Every level and its medal cost: [Golden Bot table](https://mytower.app/bots/Golden%2520Bot).

### Amplify Bot

More damage. An enemy inside its circle while it is active takes Bonus × damage from almost everything you hit it with. Orbs, thorns, Orbital Augment, Black Hole, the Plasma Cannon card and the Guardian’s attack are not boosted. See [How a hit lands on an enemy](https://mytower.app/help/tower-stats.md).

- Duration: how long it stays active. 20 s at level 0, +0.5 s a level, 35 s at level 30. The **Amplify Bot - Duration** lab adds 0.5 s a level (10 s at level 20).
- Cooldown: the time from one activation to the next. 120 s at level 0, −3 s a level, 75 s at level 15. The **Amplify Bot - Cooldown** lab takes another 1 s off a level (25 s at level 25). Both maxed: 50 s.
- Bonus: the damage multiplier. ×3.5 at level 0, +0.4 a level, ×15.5 at level 30.
- Range: the size of its circle. 25 m at level 0, +2 m a level, 61 m at level 18.

- Bot Bot: inside Bot Bot’s range too, the bonus is multiplied by Bot Bot’s Bonus.
- Plus: **Echoing Shot** (Amplify Bot+ below).

Every level and its medal cost: [Amplify Bot table](https://mytower.app/bots/Amplify%2520Bot).

### Bot Bot

Boosts the other bots. On its own it does nothing: its Bonus works on an enemy inside its active circle and another bot’s at the same time. Synchronicity keeps the circles on one spot, which makes that far easier.

- It multiplies the Amplify Bot’s and the Golden Bot’s bonus and the Thunder Bot’s Linger %.
- The Flame Bot’s Damage Reduction becomes 1 − (1 − reduction) to the power of its Bonus, if the enemy is inside Bot Bot’s range when the Flame Bot touches it.
- It does not boost the Flame Bot’s burn, the Thunder Bot’s stun or the Plus abilities. Its own Plus, Maximum Power, boosts those.

- Duration: how long it stays active. 20 s at level 0, +0.5 s a level, 35 s at level 30. The **Bot Bot - Duration** lab adds 0.5 s a level (10 s at level 20).
- Cooldown: the time from one activation to the next. 120 s at level 0, −3 s a level, 75 s at level 15. The **Bot Bot - Cooldown** lab takes another 1 s off a level (25 s at level 25). Both maxed: 50 s.
- Bonus: how much it boosts the other bots. ×1.05 at level 0, +0.05 a level, ×2 at level 19.
- Range: the size of its circle. 20 m at level 0, +2 m a level, 60 m at level 20.

- Plus: **Maximum Power** (Bot Bot+ below).

Every level and its medal cost: [Bot Bot table](https://mytower.app/bots/Bot%2520Bot).

## Plus

Each bot has one Plus ability, unlocked for 1,250 stones once you own all five bots, then levelled with medals. A Plus ability works only while all five bots are unlocked in the bot preset you play. The battle buttons do not matter for this: a bot switched off still counts.

### Flame Bot+

Also called: Wildfire

**Wildfire**: each enemy the Flame Bot touches catches fire for 1 s plus 0.25 s for each level of the Flame Bot’s Damage upgrade (1 s at level 0, 8.5 s at level 30). While it burns this way it takes Wildfire × damage from your tower’s projectile hits (shots, bounces and Light Speed shots), Land Mines, Death Wave, Inner Land Mines, Smart Missiles, Poison Swamp and the Flame Bot’s burn. A new touch starts the countdown again.

Inside Bot Bot’s range, Maximum Power multiplies Wildfire, checked at each hit.

- Wildfire: ×1.5 at level 0, +0.1 a level, ×3.5 at level 20. Each level costs 100 medals plus 50 for each level already bought.

Every level and its medal cost: [Flame Bot+ table](https://mytower.app/bots/Flame%2520Bot/plus).

### Thunder Bot+

Also called: Titan Shock

**Titan Shock**: every enemy the Thunder Bot strikes attacks more slowly for the rest of its life, any type (Bosses, elites and fleet leaders too). Its attack interval is multiplied by 1 + Titan Shock × (1 + log10 of its mass), so heavier enemies are slowed more: at 25 %, an enemy of mass 1,000 has its interval × 2. See [Mass](https://mytower.app/help/enemies-and-waves.md) and [Enemy Attack Speed](https://mytower.app/tools/enemy-attack-speed).

- It slows melee hits, ranged shots, the Ray’s beam and the Saboteur’s and Overcharge’s attacks (the Overcharge’s charge too). It does not slow a Vampire’s drain, a Scatter’s split or a Commander’s pulse.
- If the enemy is inside Bot Bot’s range when struck, Maximum Power multiplies its Titan Shock, for life.

- Titan Shock: 5 % at level 0, +1 % a level, 25 % at level 20. Each level costs 100 medals plus 50 for each level already bought.

Every level and its medal cost: [Thunder Bot+ table](https://mytower.app/bots/Thunder%2520Bot/plus).

### Golden Bot+

Also called: Bonus Cells

**Bonus Cells**: cells from an elite that dies inside the Golden Bot’s circle while it is active (or a **Gilded Sniper** kill while it is active) are multiplied by Bonus Cells. Inside Bot Bot’s range too, Maximum Power multiplies them as well. See [Cells](https://mytower.app/help/economy.md).

- Bonus Cells: ×1.25 at level 0, +0.05 a level, ×2.5 at level 25. Each level costs 100 medals plus 50 for each level already bought.

Every level and its medal cost: [Golden Bot+ table](https://mytower.app/bots/Golden%2520Bot/plus).

### Amplify Bot+

Also called: Echoing Shot

**Echoing Shot**: while an enemy is inside the Amplify Bot’s active circle, each of your tower’s projectile hits on it lands Echoing Shot times (rounded up). Each Smart Missile hit, Inner Land Mine hit and Death Wave tag on it repeats Echoing Shot ÷ 3 times (rounded down, at least once). At 12 that is 12 projectile hits and 4 weapon hits.

Inside Bot Bot’s range, Maximum Power multiplies the Echoing Shot value first: 12 × 2.25 = 27 projectile hits and 9 weapon hits. Each repeat is a full hit, so it also rolls Chain Lightning (see [Chain Lightning](https://mytower.app/help/ultimate-weapons.md)).

- Echoing Shot: ×3 at level 0, +1 a level, ×12 at level 9. Each level costs 100 medals plus 200 for each level already bought.

Every level and its medal cost: [Amplify Bot+ table](https://mytower.app/bots/Amplify%2520Bot/plus).

### Bot Bot+

Also called: Maximum Power

**Maximum Power**: on an enemy inside Bot Bot’s active circle, it multiplies the other bots’ Plus abilities: Wildfire, Echoing Shot and Bonus Cells while the enemy is inside, and Titan Shock if the enemy was inside when the Thunder Bot struck it.

It does not multiply the standard bot effects; Bot Bot’s own Bonus does that.

- Maximum Power: ×1.25 at level 0, +0.05 a level, ×2.25 at level 20. Each level costs 100 medals plus 50 for each level already bought.

Every level and its medal cost: [Bot Bot+ table](https://mytower.app/bots/Bot%2520Bot/plus).

## Linking bots

Synchronicity puts bots on one spot so their circles overlap.

### Synchronicity

Links bots in space. In a bot preset you choose which bots it covers. The first of them that is switched on, in the order Flame Bot, Thunder Bot, Golden Bot, Amplify Bot, Bot Bot, leads: it wanders as usual, and every other linked bot sits on the same spot. Their circles share a center, so with Bot Bot linked, a linked bot whose circle is no bigger than Bot Bot’s is inside Bot Bot’s range everywhere.

- Bought with stones once all five Plus abilities are unlocked, one level for the whole account: 2, 3, 4 and 5 linked bots at 1,500 stones a level; 6,000 stones in all. Which bots it links is set in each bot preset.
- It does not line up timing: each bot keeps its own cooldown and fires on its own schedule. Lining up cooldowns, what players usually call syncing, is still up to you.
- A bot switched off with its battle button leaves the group until you switch it on again.

Every step and its stone cost: [Synchronicity table](https://mytower.app/bots/synchronicity).

## Enemy interaction cross-reference — Bots

Use this cross-reference when evaluating bot effects against a specific enemy. The full enemy-by-enemy interaction statuses and Ultimate-condition changes are in [Enemies and Mechanics](./Enemies-Mechanics.md#bots).

**Mechanics indexed here:** Flame Bot; Thunder Bot stun; Thunder Bot slow; Amplify Bot.

**Enemy lookup terms:** Basic, Fast, Tank, Ranged, Protector, Boss, Vampire, Ray, Scatter, Scatter Child, Saboteur, Commander, Overcharge.

**Important interpretation:** Thunder Bot stun and Thunder Bot slow are separate mechanics. An enemy may be immune to the stun while still receiving the slow; lingering slow after leaving the field can also differ from the in-field effect. Enemy Ultimate conditions may further alter the linger or fixed-speed behavior. Do not collapse these into a single “Thunder Bot affects enemy” boolean.

**Canonical interaction source:** [Enemies-Mechanics.md](./Enemies-Mechanics.md#bots). Use the per-enemy notes for conditional behavior.
