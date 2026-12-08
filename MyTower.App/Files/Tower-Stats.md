# Tower stats

How each tower stat works: damage, attack speed, crits, range, bounce, orbs, land mines, thorns, knockback and the rest of the attack side, how a hit lands on an enemy, and how health, regen, defense, the wall and the life savers keep the tower alive.

Page: https://mytower.app/help/tower-stats

The tower’s damage is one number built by multiplying many sources together. Each shot can then crit, and each hit is multiplied again by the enemy’s distance and by effects on that enemy. On the defense side, every enemy hit passes through your percentage reductions, then Defense Absolute, then lands on the wall or the tower, with the life savers as the last line. This page gives the exact order of each step, so you can tell what an upgrade actually moves.

> Most of the stats below are products. When every source multiplies, a +10% gain from any one source is +10% overall, so the cheapest +10% wins. Sources that add (Defense %, crit chance) behave differently, as each section says.

## Tower damage

The tower’s **Damage** stat is a product of these sources, each one a multiplier (1 when you do not have it):

- The **Damage** workshop row at your level ([Workshop](https://mytower.app/workshop/upgrade/attack/Damage) has the value per level).
- The **Damage** lab, the **Damage** card, and the card’s mastery (**Damage Mastery** lab, only while the card is equipped with its mastery unlocked).
- The Cannon module, the **Damage +** enhancement and the **Damage** Vault node.
- Your relics for tower damage. All relics of one stat add together into a single multiplier (two +10% relics give ×1.2), which then multiplies everything else.
- Perks: **Damage** raises it, **Tower Damage / Boss Health** raises it, and **Enemy Damage / Tower Damage** halves it. See [Perks](https://mytower.app/help/perks.md).
- Your Dissonance bonus for the Attack category, from your Dissonance progress (see [Dissonance](https://mytower.app/dissonance)).

During a run, temporary multipliers join the same product: **Berserker** (grows with the damage the tower absorbs this run, up to ×8, or up to ×500 for a while after a Death Defy with its **Viking Funeral** mastery), **Amplifying Strike** (×5 while its window is open), **Project Funding** (grows with your cash) and the **Demon Mode** mastery **Demon Revenge**. Each shot is then multiplied by the **Super Tower** card while it is active, by ×300 while **Demon Mode** is active, and by its crit.

- With the **Damage Cap Slider** Vault node you can cap the tower’s damage at a fraction of the current wave’s base enemy health (a Basic’s, after **Enemy Health Level Skip**). The cap follows the wave, so your damage manages itself and climbs as the run goes on. Your Dissonance bonus multiplies on top of the cap, so the real cap is higher than the slider says (see [Known bugs](https://mytower.app/help/known-bugs.md)). The cap is off during Intro Sprint, so the sprint is not cut short. Until you move the slider down it does nothing.
- The **Infinity Threshold** Generator module lets free upgrades take the in-run **Damage**, **Health** and **Health Regen** levels past the usual 6,000 (by 1,000 to 4,000 levels, by rarity). It grants no levels by itself.
- In an Attack Dissonance run the tower’s damage is fixed at 1, and crits, Damage / Meter, Rend Armor, Multishot, Rapid Fire and Bounce Shot are off.

> In the [Simulator](https://mytower.app/tools/simulator), the **Stats** tab lists each of these factors with its value, so you can see which one a change moves. The [Damage Enhancement Path](https://mytower.app/paths/damage-enhancement), [Damage Substat Priority](https://mytower.app/paths/substat-priority) and the damage [Resource Paths](https://mytower.app/paths/resource/lab/damage) rank what to buy next.

## Attack speed

**Attack Speed** is built as (workshop row × **Attack Speed** card × **Attack Speed** lab × **Attack Speed Mastery** + the Cannon module’s attack speed substat) × **Attack Speed +** enhancement × the Vault node × (1 + your attack speed relics). The substat is added before the last three multipliers.

The stat is not shots per second. A hidden reducer lowers the real firing rate more and more as attack speed rises, and Rapid Fire has a hidden reducer of its own. The [Attack-Speed Curve](https://mytower.app/tools/attack-speed/curve) draws the reducer, and [Bullet Frequency](https://mytower.app/tools/attack-speed/frequency) gives your real bullets per second with every effect applied.

- Without the **Light Speed Shots** lab, the tower fires at most one shot per rendered frame; shots that come due between frames are lost. The most it can fire per second of game time is the frame rate divided by the game speed, so very high attack speed is worth less at high game speed. This is one reason the Simulator’s **Frame Rate** setting changes results (see [Frame rate](https://mytower.app/help/tower-stats.md)).
- With **Light Speed Shots**, every shot due in a frame fires at once (up to 1,000) and hits instantly. All the shots that land on one enemy in the same frame are applied together and share one crit roll.
- Attack speed also sets how fast the tower’s shots fly: the higher it is, the faster they travel. A shot that will kill its target marks it, and the tower stops aiming at it for up to 2 seconds while the shot flies, so a very fast enemy can outrun a slow shot and reach the tower in that time.
- **Light Speed Shots** makes each shot land the moment it is fired, which avoids that. It does not change how often the tower fires, so attack speed matters just as much with the lab as without it.
- The **Plasma Cannon** card’s shots and the **Energy Net** card’s nets still fly at a speed set by attack speed, with or without Light Speed Shots. A faster net lands sooner, so it pins a boss further from the tower.
- **Restorative Bonus** (Generator module) raises attack speed for a while after each recovery package you pick up.

## Target priority

The tower picks its target each time a shot is due. By default it shoots the closest enemy inside its range, skipping any enemy that a shot already in flight will kill (for up to 2 seconds).

- With the **Target Priority** lab you choose a kind of enemy: the tower shoots the closest enemy of that kind in range, and the closest enemy of any kind when none is in range.
- At higher lab levels you rank several (Closest, Basic, Fast, Tank, Ranged, Boss, Spotlight, Protector, Elites, Fleets). The tower shoots the closest enemy of the highest-ranked kind that has one in range. Closest always finds one, so anything ranked below it is never picked.
- Only the main shot follows priority, including a Light Speed batch. Multishot, bounces, Chain Lightning, Ultimate Weapons and bots pick their own targets.
- Multishot always leaves out the closest enemy, not the priority target, so with a priority set the priority target can take a second bullet from Multishot.

## Rapid Fire

Each time the tower fires (the main shot and each Multishot shot; a Light Speed batch counts once), it rolls **Rapid Fire Chance** if Rapid Fire is off and at least 0.75 seconds have passed since the last window ended. A success opens a window of 0.9 × **Rapid Fire Duration** seconds in which the firing rate is multiplied, a little less the higher your attack speed (a hidden reducer of its own; [Bullet Frequency](https://mytower.app/tools/attack-speed/frequency) shows the result). The one-shot-per-frame limit still applies without Light Speed Shots.

## Multishot

Each time the tower fires, one roll at **Multishot Chance**. On a success it also fires at up to **Multishot Targets** − 1 other enemies within the tower’s range (the first ones found, not the nearest), never the closest enemy (the main target unless you set a target priority) and never an enemy already about to die. Saboteurs are skipped by normal projectiles (Light Speed Shots can hit them). Each extra shot rolls its own crit and its own Rapid Fire chance. **Multishot Targets** is 2 at level 0 and +1 a level.

## Critical hits

Every shot rolls once against **Critical Chance** (at 100% or more it always crits). A crit deals the shot × **Critical Factor**. Only a crit then rolls **Super Crit Chance**, and a super crit deals the shot × Critical Factor × **Super Crit Mult**. So the share of super crits is crit chance × super crit chance, and the average damage of a shot is 1 + crit chance × (factor − 1) + crit chance × super crit chance × factor × (mult − 1), in units of the shot.

- **Critical Chance** adds: workshop (level + 1 %) + **Critical Chance** card + its mastery **Super Critical Chance** (**Critical Chance Mastery** lab) + Cannon substat + Vault + relics.
- **Critical Factor**: (workshop (1.2 + 0.1 a level) × **Critical Factor** lab + Cannon substat) × **Critical Factor +** enhancement × Vault × relics.
- **Super Crit Chance** adds: workshop (0.2 a level) + **Super Crit Chance** lab + the same mastery + Cannon substat + Vault + relics + **Being Annihilator**. Super crits need the Super Crit Chance workshop line unlocked, or Being Annihilator.
- **Super Crit Mult**: (workshop (1.2 + 0.1 a level) × **Super Crit Mult** lab + Cannon substat) × **Super Crit Mult +** enhancement × Vault × relics × (1 + the **Super Critical Chance** mastery value).
- **Being Annihilator** (Cannon module): after a rolled super crit, the next 5 shots are super crits.

Land Mines, Flame Bot and several Ultimate Weapons (Chain Lightning, Death Wave, Inner Land Mines, Poison Swamp, Smart Missiles) do not roll crits. They multiply by an average instead: (1 + crit chance × Critical Factor) × (1 + crit chance × Super Crit Chance × Super Crit Mult). For Land Mines the crit chance in this term is capped at 100%. The **Ultimate Crit** card gives Ultimate Weapons their own crit roll; see [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md).

## Range

**Range** in meters, as the game shows it, is (1 + 0.02 × **Range** lab level) × workshop (30 m + 0.5 m a level) × **Range** card + the Cannon module’s range substat, then softened: above 80 m the value is cut by a share that grows in a straight line to 16% at 220 m and stays 16% beyond. So 220 m before the cut shows as about 185 m.

- The tower only targets enemies inside its range circle, so range decides how early it starts shooting.
- Damage / Meter grows with the distance at which an enemy is hit, so more range is also more damage per hit (see the next section).
- Orbs can be placed between the smaller of your range and 60 m, and 1.3 × your range (with the **Workshop Orb Adjuster** Vault node or the **Extra Orb Adjuster** lab).
- The game scales the battlefield with range: the range circle’s real size grows more slowly than the meters shown. The [Range Visualizer](https://mytower.app/tools/range-visualizer) shows your circle against enemies and weapons.
- The **Chrono Field Range** lab also changes the field without changing your range: enemies spawn further out, the tower and its wall get slightly bigger (so melee enemies stop a little further out), and Poison Swamp and the Inner Land Mine ring sit further out. See [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md).
- In an Attack Dissonance run the range is fixed at 30 m.

## Damage / Meter

Every hit from the tower’s own projectiles (bullets, bounces and Light Speed shots) is multiplied by 1 + (distance)² × the Damage / Meter stat × the **Scout** guardian chip’s bonus, where the distance is the enemy’s distance from the tower at the moment of the hit, in the game’s field units, not the meters it shows. Because the distance is squared, an enemy hit at twice the distance gets four times the bonus, so enemies hit near the edge of a long range take far more than enemies at the tower.

The meters do not map to a fixed distance: the more range you have, the more meters each field unit counts as. The edge of a 30 m range is about 1.6 field units from the tower, of 60 m about 2.3, and of 100 m about 3.0. So an enemy shown 60 m away is about 3.3 field units out with 30 m of range but 2.3 with 60 m, and doubling your range moves the edge only about 1.4× further out, which roughly doubles Damage / Meter there rather than quadrupling it. The [Range Visualizer](https://mytower.app/tools/range-visualizer) draws your range circle on the field to scale.

- The stat is (workshop × **Damage / Meter** lab + Cannon substat) × the **Range** card’s **Damage / Meter** mastery × **Damage / Meter +** enhancement × Vault × relics.
- Very large bonuses are trimmed: once the multiplier reaches 50,000 it is ×0.98, then ×0.97 from 100,000, ×0.95 from 250,000, ×0.935 from 500,000, ×0.92 from 1 million, and so on down to ×0.84 from 100 billion.
- It does not apply to Ultimate Weapons, orbs, mines or thorns. Spotlight’s Plus uses the same distance rule (see [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md)).

## Bounce Shot

After a direct hit (not a bounce), the game rolls **Bounce Shot Chance** again and again: each success adds one hop, until a roll fails or the hops reach **Bounce Shot Targets**. With chance p, at least k hops happen with chance p to the power k. Each hop goes to another enemy within **Bounce Shot Range** of the previous one, never the same enemy twice and never one already about to die.

- Each hop carries the shot’s full damage and its crit, and is a full hit: Damage / Meter (from that enemy’s own distance), rend, Chain Lightning, knockback and lifesteal all apply. Hops do not bounce again.
- **Astral Deliverance** (Cannon module) multiplies hop k by (1 + its value) to the power k, so later hops hit harder.
- **Bounce Shot Targets** is level + 1, plus the **Bounce Shot** perk.

## What each shot can trigger

- The main shot rolls crit, Multishot and Rapid Fire when it fires, and Chain Lightning, knockback and Bounce Shot when it hits.
- A Multishot shot is a full shot of its own: its own crit, Rapid Fire, Chain Lightning, knockback and bounce chain. It cannot roll Multishot again.
- A bounce hop rolls Chain Lightning and knockback, and carries the crit of the shot it came from. It never rolls Bounce Shot, Multishot, Rapid Fire or a crit of its own.
- With **Light Speed Shots** the shots of one frame roll Multishot once, start at most one bounce chain per enemy hit, and roll Chain Lightning once per enemy (see [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md)).
- Chain Lightning’s bolts trigger nothing from this list. They can only roll Smite and add shock.

## Rend Armor

Rend Armor makes one enemy take more damage the more you hit it. Each projectile hit that does not kill (bullet, bounce or Light Speed shot) rolls **Rend Armor Chance**. A success raises that enemy’s rend multiplier, which starts at ×1, by **Rend Armor Mult**. The multiplier stops at the rend maximum, and jumps straight to it once it is within (the **Rend Armor Max** enhancement’s value − 1) of it.

- The multiplier applies to bullets, bounces, Light Speed shots and Land Mines on that enemy, and to Poison Swamp with the **Swamp Rend** labs. A hit uses the rend from earlier hits; its own roll comes after it lands.
- The maximum is (1 + **Max Rend Armor Multiplier** lab + Cannon substat %) × **Rend Armor Max** enhancement. The chance is capped at 100%.
- **Havoc Bringer** (Cannon module) gives each rend proc a chance to jump straight to the maximum.

## How a hit lands on an enemy

One projectile hit on one enemy deals: the shot (with its crit) × Damage / Meter × that enemy’s damage-taken multipliers × its rend multiplier. The damage-taken multipliers are effects on the enemy: Amplify Bot, Spotlight, Energy Net, Chain Lightning’s shock and Anti-Cube Portal raise them; a Protector’s shield lowers them. After the damage, the hit rolls Chain Lightning, then knockback, then rend (if the enemy lived), then Bounce Shot.

- Armored enemies (a battle condition) carry armor points. Each hit of any size uses one point and deals nothing, so many small hits strip armor faster than a few big ones. Death Wave, Orbital Augment, Plasma Cannon, the Nuke and guardian attacks ignore armor. See [Enemies and waves](https://mytower.app/help/enemies-and-waves.md).
- Overkill is wasted: an enemy with 10 health hit for 1,000 loses 10, and lifesteal counts 10.
- In the Simulator, click on an enemy to pin it and open **Inspect** › **Tower Damage** to see what your next hit on it would do by source, crits included.

## Orbs

Orbs circle the tower. A touch kills a Basic, Fast, Tank or Ranged enemy outright. Bosses, Tanks during their Ultimate, and Ultimate Fast and Ranged enemies instead lose max health × the **Orbs Boss Hit** lab (nothing without it). Protectors, enemies inside a Protector’s shield, the elites (Vampire, Ray, Scatter) and the fleet leaders (Saboteur, Commander, Overcharge) are immune. Under the Orb Resistance battle condition, a touch takes a share of max health instead of killing.

- Count: the **Orbs** workshop row + the **Orbs** Vault node + the Armor module’s orbs substat, plus the **Orbs** perk. The **Extra Orb** card adds a second ring, and the **Extra Extra Orbs** lab adds orbs to it.
- Speed: (workshop + **Orbs Speed** lab + Armor substat) × Vault × relics. The more workshop orbs you have, the slower each one turns, though together they still pass a given spot more often. The **Orb Size** enhancement makes them bigger.
- The **Extra Orb** card’s ring has a speed of its own: the card’s value (0.3 to 0.9 by card level) + the **Orbs Speed** lab. The workshop’s orb speed, the Armor substat, the Vault node and relics do not reach it, and adding orbs to it does not slow each one, except that the **Extra Extra Orbs** lab multiplies its speed by 0.94 at level 1 and 0.88 at level 2.
- **Negative Mass Projector** (Armor module): each orb touch also lowers that enemy’s damage, up to a cap. **Sentry Protocol** (Armor module) holds the orbs still: they no longer hit by touch, and instead each orb fires mini-orbs at the closest enemies near it (a short distance around the orb), more often the higher your orb speed. A mini-orb hits like an orb touch, with the same kills, Boss Hit and immunities.
- A Defense Dissonance run has no workshop orbs.

## Land Mines

When an enemy dies, one roll at **Land Mine Chance** (0.6% a level + Armor substat) drops a mine where it died, up to 50 mines at once. An enemy touching a mine sets it off; an untouched mine explodes by itself after 25 seconds + the **Land Mine Decay** lab. The blast hits every enemy within 0.9 × **Land Mine Radius** (× 1 + the **Area of Effect** card’s **Blast Zone** mastery).

- Damage per victim: tower damage × Land Mine Damage % × the average crit (crit chance capped at 100%) × the **Area of Effect** card, then × that enemy’s damage-taken multipliers and its rend.
- Land Mine Damage % = (100 + 10 a level + **Land Mine Damage** lab + Armor substat) × **Land Mine Damage +** enhancement × the **Land Mine Damage** perk.
- **Land Mine Stun** card: each victim has a 40% chance to be stunned. Every enemy can be stunned except Bosses and Tanks during their Ultimate; elites can, and fleet leaders for half as long. Its mastery **Flashbang** gives an enemy that a mine stunned a chance to miss its attacks for the rest of its life, each miss making the next a little less likely. Stuns from anything else, such as the Thunder Bot, do not count.

## Thorns

Every enemy attack on the tower (melee, a ranged shot, a Ray, an Overcharge bolt) hits the attacker back for Thorns % of its max health, even when your defenses blocked it completely or it missed. A Vampire’s melee hits count like any other, but its drain deals thorns only with the **Garlic Thorns** lab. Thorns ignore all damage multipliers, so they cut the same share of an enemy at wave 10 and at wave 10,000.

- Thorns % = (workshop (1 a level, needs level 1) + Armor substat) × (1 + Vault %) × relics.
- Half damage against Bosses, Tanks and Protectors during their Ultimate, Ultimate Fast and Ranged enemies, and Rays, Scatters and Vampires while their own Ultimate battle condition is on. Fleet leaders take Thorns % of their current health × 0.15 instead.
- Protectors and enemies inside a Protector’s shield take 70% (more with the **Protector Damage Reduction** lab). The Thorns Resistance battle condition lowers all thorns.
- Hits on the wall reflect thorns only with the **Wall Thorns** lab, × its value. **Sharp Fortitude** (Armor module) adds +1% for every earlier thorn hit on the same enemy. Without the **Garlic Thorns** lab a Vampire’s drain deals no thorns; with it, the drain deals the lab’s share.
- Armored enemies block a thorn hit with an armor point. The [Thorns Calculator](https://mytower.app/tools/thorns) works out hits to kill.

## Knockback

Each projectile hit that leaves the enemy alive rolls **Knockback Chance**. On a success the enemy is pushed away from the tower by **Knockback Force** divided by its mass, and cannot be knocked back again for a short window, 0.13 seconds of game time (shorter under Knockback Resistance); a success in that window does nothing. Bosses, Rays, Tanks during their Ultimate, Protectors and shielded enemies while the Protector Ultimate is on, and enemies held by a Black Hole are immune; Saboteurs, Commanders and Overcharge enemies are immune to Light Speed shots. The Knockback Resistance battle condition weakens the push.

- Chance = workshop (1% a level) + Armor substat + Vault.
- Force = (workshop, softened from a raw 5 so that a raw 10 or more counts at 85%, + Armor substat) × Vault × relics. The **Lifesteal / Knockback Force** perk lowers it.

## Shockwave

Every **Shockwave Frequency** seconds after the last ring ended, a ring grows out from the tower to **Shockwave Size** and pushes the enemies it reaches outward. Bosses and fleet leaders are not pushed, and the ring deals no damage itself. Frequency is 20 seconds at level 0, 0.15 seconds less a level, less the Armor substat and the Vault node, never under 7 seconds. Size grows with the workshop row, the Vault node, the **Shockwave Size** lab and the Armor substat.

**Anti-Cube Portal** (Armor module) makes the ring count for damage: every enemy it touches, Bosses included, takes ×10, 15, 20 or 25 damage (by rarity) for 7 seconds.

## Frame rate

Enemies, bullets and missiles move in fixed physics steps of game time, so neither the frame rate nor the game speed changes the size of a step. Many other things happen once per rendered frame, and a frame covers more game time the lower the frame rate and the higher the game speed:

- Without **Light Speed Shots** the tower fires at most one shot a frame (see [Attack speed](https://mytower.app/help/tower-stats.md)), and fewer shots also mean fewer crit, Multishot, Rapid Fire, bounce and Chain Lightning rolls.
- With **Light Speed Shots**, a frame’s shots are batched, so a lower frame rate makes fewer Multishot, Bounce Shot and Chain Lightning rolls.
- The spawn roll comes 8 times a second, at most once a frame. Once the frame rate falls below 8 × the game speed, rolls owed at the end of a wave are lost, so fewer enemies spawn.
- A Vampire drains at most once a frame, so it drains less when frames are longer than 0.1 seconds of game time.
- Orbs, the Death Ray and Spotlight turn once a frame, so bigger jumps between frames may skip over small enemies.
- An enemy’s speed (slows and stuns) and whether it should stop (at the wall, the tower or its firing line) are updated once a frame, so with long frames an enemy can move a little past where it should stop, or keep its old speed for a moment.
- Unity counts any frame longer than 1/3 of a second of real time as only 1/3 of a second (times the game speed). If the device stalls longer than that, the game simply runs slower than real time, but everything limited to once a frame above, such as spawn rolls, still loses what came due in the stall.

The Simulator runs at the **Frame Rate** you set, so set it to the frame rate your device really runs at.

## Other damage sources

Ultimate Weapons, bots, guardians, cards such as **Plasma Cannon** and **Death Ray**, and module effects deal their own damage, most of it scaled from the tower’s **Damage**. [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md) covers them. In the Simulator, **Results** › **Run Report** › **Damage Dealt** splits a run’s damage by source.

## Health

Max health is a product: the **Health** workshop row × **Health** card × **Health** lab × **Health Mastery** (with the card’s mastery) × tower health relics × the Armor module × **Health +** enhancement × the **Health** Vault node × your Defense Dissonance bonus × the Death Wave multiplier × the perks (**Max Health** raises it; the trade-offs **Coins / Max Health** and **Health Regen / Max Health** lower it).

- Death Wave: with Death Wave owned, each kill of an enemy Death Wave has hit adds 0.0005 to a health multiplier that starts at ×1 every run, up to the **Death Wave Health** lab’s cap.
- When max health changes during a run, current health keeps the same fraction of it.
- A Defense Dissonance run fixes max health at 1.

## Health Regen

**Health Regen** is a product: workshop row × **Health Regen** card × lab × **Health Regen Mastery** × (1 + Armor substat %) × **Health Regen +** enhancement × Vault × relics × the perks (**Health Regen** and **Health Regen / Max Health** raise it; holding **Enemy Health / Regen + Lifesteal** multiplies it by 0.1).

- It heals continuously, every second of game time, but never above max health (with **Wormhole Redirector** it can also fill part of the package band above max).
- It stops while a Vampire is draining the tower.
- **Angel Wings** (the Second Wind mastery) raises tower and wall regen for a number of waves after Second Wind triggers.

## Damage taken

Every enemy hit on the tower or the wall goes through these steps, in this order:

1. The enemy’s damage. A melee enemy’s hits grow ×1.04 for every earlier attack it made (on the tower or the wall, blocked and missed ones included); ranged shots do not grow.
2. Per-enemy cuts: × (1 − its Negative Mass Projector debuff) and × (1 − its Chain Thunder reduction).
3. The Dome: × (1 − its current block). The game counts what it blocks here, under **Damage Blocked**, even when a later step stops the hit (see [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md)).
4. If Second Wind or Demon Mode is active, the hit deals nothing and stops here (it still triggers thorns).
5. Your percentage reductions: × (1 − Defense %), and × the cuts from the attacker’s state: inside a Chrono Field, burned by Flame Bot, or inside a Black Hole with Primordial Collapse.
6. Minus Defense Absolute, never below 0.
7. A chance to miss: Harmony Conductor’s dodge, then Flashbang for enemies a land mine has stunned. A missed hit still triggers thorns.
8. On the tower, a hit smaller than your current health is absorbed by an Energy Shield charge if one is ready (see Life saving order).
9. The wall takes it if the enemy is attacking the wall, otherwise the tower. A hit of at least your current health goes to the life saving order instead.
10. Thorns hit the attacker back.

All the percentage cuts multiply together before Defense Absolute is subtracted. In the Simulator, **Inspect** › **Enemy Damage** shows what an enemy’s next hit would do to you, and **Run Report** › **Damage Taken** shows what hit you and how much each reduction blocked.

## Defense %

Defense % adds: workshop (0.5 a level) + **Defense %** lab + **Extra Defense** card and its mastery + Armor substat + Vault + relics + the **Defense %** perk, capped at 98%. It cuts every hit on the tower and the wall by that share.

- Each point is worth more than the last: damage taken is (100 − Defense %)%, so going from 90% to 95% halves the damage you take, while 10% to 15% cuts it by about 6%.
- The **Defense %** perk is not offered once Defense % reaches 98%.
- A Defense Dissonance run sets it to 0.

## Defense Absolute

Defense Absolute is a product: workshop row × **Defense Absolute** lab × **Defense Absolute +** enhancement × **Fortress** card × (1 + Armor substat %) × Vault × relics × the **Defense Absolute** perk. It is subtracted from every hit after all the percentage cuts, and a hit it fully covers deals 0.

- Because it comes last, it is worth more the more your percentages already cut. With 90% Defense %, 1,000 Defense Absolute removes the same as 10,000 of the enemy’s raw hit.
- It is flat per hit, so it is strong against many small hits and fades as enemy damage grows with the waves. The [Enemy Stats](https://mytower.app/tools/enemy-stats) tool shows enemy damage by wave.
- Per-level values are on the [Workshop](https://mytower.app/workshop/upgrade/defense/Defense%2520Absolute) data table.

## Other damage reductions

- The Dome (Ultimate Weapon): blocks its Block % of every hit on the tower and the wall, more with each activation, until a hit costs health. See [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md).
- Chrono Field: enemies inside it hit for less (the **Chrono Field Damage Reduction** lab). See [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md).
- Flame Bot: enemies it has burned hit for less, and more so with Bot Bot’s boost. See [Bots](https://mytower.app/bots).
- **Primordial Collapse** (Core module): enemies inside a Black Hole hit for less.
- **Chain Thunder** lab: Chain Lightning and Smite damage an enemy survives lowers its hits by 5/3 of the share of its max health that damage took, up to the lab’s cap (6% of its health taken is a 10% cut). **Pulsar Harvester** cuts make the damage already taken count for more: see [Pulsar Harvester](https://mytower.app/help/modules.md).
- **Negative Mass Projector** (Armor module): orb touches lower that enemy’s damage, up to a cap.
- **Harmony Conductor** (Core module): poisoned enemies may miss (half the chance against Bosses). **Flashbang** (Land Mine Stun mastery): enemies a land mine has stunned may miss.
- Enemy-side: the enemy attack labs, the enemy Vault nodes, **Enemy Attack Level Skip** and trade-off perks lower the enemy’s damage before it reaches you. See [Enemies and waves](https://mytower.app/help/enemies-and-waves.md).

## Wall

The wall unlocks with the **Wall Health** workshop line. Its max health is a share of the tower’s max health: (Wall Health row + **Wall Health** lab + Armor substat) % × **Wall Health +** enhancement × Vault × **Sharp Fortitude** (Armor module). Because it is a share of tower health, every health multiplier (Death Wave included) grows the wall too.

- While it stands, melee enemies stop at the wall and attack it, and ranged shots hit it instead of the tower. Its hits go through the same reductions as the tower’s, but Energy Shield and the life savers never act on wall hits.
- Regen: the wall heals at your tower’s Health Regen × the **Wall Regen** lab % × Sharp Fortitude. With **Wall Fortification** (and Wall Regen) it can keep healing past max, up to max × (1 + the Fortification %).
- When it breaks, enemies walk on to the tower. Its health refills from 0 over the rebuild time, then it regrows over 1.25 seconds. With the **Wall Invincibility** lab it takes no damage while it regrows and for the lab’s seconds after.
- Rebuild time: 1,200 seconds − 2 a **Wall Rebuild** level, shortened by the **Wall Rebuild** lab, Armor substat, relics, the Vault node and the **Fortress Walls** mastery, never under 150 seconds.
- Second Wind rebuilds the wall at once. In tournaments, a broken wall cannot refill past 99% until 2 waves after it broke.
- Thorns from wall hits need the **Wall Thorns** lab.

## Lifesteal

Lifesteal heals a share of the damage your projectiles deal (bullets, bounces and Light Speed shots, crits included), counting only damage actually dealt, not overkill. The heal is added once a frame, never above max health, and not while a Vampire is draining the tower.

- Lifesteal % = the workshop row (needs level 1) × the **Lifesteal / Knockback Force** perk (raises it) × 0.1 while you hold **Enemy Health / Regen + Lifesteal**, + the Armor substat.
- Large heals are trimmed: a frame’s heal is ×0.96 from 100,000, ×0.93 from 1 million, ×0.91 from 5 million, ×0.89 from 10 million, ×0.87 from 50 million and ×0.85 from 100 million. In practice a build healing that much no longer relies on lifesteal, which never heals past max health.

## Recovery packages

At the start of each wave the game rolls once at **Package Chance** (workshop + **Recovery Package Chance** card + **Recovery Package Chance** lab + Generator substat, capped at 100%). With the **Package After Boss** lab, a failed roll on the wave after a boss gives a package anyway. The package appears at the edge and drifts to the tower; when it arrives it heals max health × **Recovery Amount**, but only up to max health × **Max Recovery**.

- Max Recovery starts at ×1.5 and is always above 1, so packages are the one heal that takes health above max. A package arriving above that ceiling heals nothing.
- Recovery Amount = ((workshop + **Recovery Package Amount** lab + substat) × the enhancement + Vault) × (1 + relics). Max Recovery = (workshop + **Recovery Package Max** lab + substat) × the enhancement × Vault.
- In a Utility Dissonance run the package chance and amount are 0. **Package After Boss** still brings a package after a boss wave; it heals nothing, but pickup effects such as **Galaxy Compressor**, **Restorative Bonus** and the **Care Package** mastery still work.
- **Restorative Bonus** (Generator module) and **Galaxy Compressor** add effects to each pickup.

## Life saving order

When a hit on the tower is at least its current health, the game walks your life saving order, and the first saver that works saves you: the hit then deals nothing. The default order is Death Defy, Energy Shield, Second Wind, Demon Mode, Nuke. With the **Life Saving Ordering** Vault node you can set your own order in the run. In the Simulator it is under **Advanced** › **In-Run Settings** › **Life Saving Order**.

- **Death Defy**: one roll at your chance per lethal hit. The chance adds the workshop row (0.4% a level), the Armor substat and the Vault node, minus the Death Defy Down battle condition (which the **Battle Condition Reduction** and **Death Defy Down** labs shrink). Each save multiplies the chance against that same enemy by 0.9.
- **Energy Shield** (card): one charge absorbs the hit. A charge costs the card’s seconds (more under the Energy Shields Down battle condition) and the meter refills one second per second of game time; it holds one charge, more with the **Energy Shield Extra Hit** lab. It also spends charges on ordinary tower hits as they come, unless you own the **Energy Shield Restriction** Vault node and switch it on, which keeps it for lethal hits only. It never absorbs a Vampire’s drain. Its mastery **Repel** pushes enemies back on each absorb.
- **Second Wind** (card): health is set to 50% of max, all damage is blocked for the card’s seconds, the wall is rebuilt, and with the **Second Wind Blast** lab a share of the enemies on the field die. Once a run, or again after some waves with **Recharge Second Wind**.
- **Demon Mode** (card): as a saver only with the **Smart Demon Mode Automation** Vault node. Health is set to 1, all damage is blocked and the tower’s shots deal ×300 for the card’s seconds. **Demon Mode Automation** fires it on its own when it is ready, and **Recharge Demon Mode** recharges it after some waves.
- **Nuke** (card): as a saver only with the **Smart Nuke Automation** Vault node. Health is set to 1, the tower cannot lose health for 15 seconds, and the card’s share of the enemies on the field die. **Nuke Automation** fires it when ready, and **Recharge Nuke** recharges it.
- In tournaments, Second Wind’s protection ends after 2 waves at most and Demon Mode’s after 10, and a spent Energy Shield charge cannot refill for 2 waves.

> In the Simulator, **Run Report** › **Damage Taken** › **Life Savers** counts each saver’s saves, and **Events** logs each one with the hit it stopped.

## eHP and eRec

The Paths use two summary numbers for survival. Which one limits you decides which to raise: eHP if you die to one hit too big to take, eRec if your health drains away because healing falls behind the hits.

- eHP (effective health) is a health pool × every damage reduction: 1 ÷ (1 − Defense %), Chrono Field, Flame Bot with Bot Bot, and Chain Thunder, divided further by what lowers the chosen enemy’s hit. The pool is the tower’s health, the package pool (health × Max Recovery) or the wall. With **Use enemy stats** on, the path finds the one-hit wave: the wave where one hit from that enemy no longer fits in the pool after reductions and Defense Absolute.
- eRec (effective recovery) is how fast one source heals: packages (health × Recovery Amount, capped by Max Recovery, × packages per wave), tower regen, or wall regen. With **Use enemy stats** on, the path finds the wave where that healing stops covering the hits you take.
- The Dome counts toward both at the stacks a hit keeps (Preservation with Dome+, none without) plus the whole Dome cooldowns that fit in your **Seconds between hits** (305 by default, 10 tournament waves). With Galaxy Compressor each recovery package takes its seconds off the timer too, so that time grows by its seconds per package × your packages a wave × the waves it spans. [Overcharge Survival](https://mytower.app/tools/overcharge-survival) starts The Dome at the same stacks and runs its timer on through the Overcharge’s hits, Galaxy Compressor’s packages at their average rate per second, and can leave them out. The cooldown includes its Core substat and the Dome Cooldown perk, and the block stops at the game’s 99.99% cap. Stone EHP and Stone eRec rank its unlock, upgrades, Dome+ and Preservation. With fewer than nine weapons owned, Dome+ comes as a bundle that unlocks The Dome and the weapons a UW+ needs first. With Galaxy Compressor equipped and The Dome owned, Lab EHP and Lab eRec (with **Apply damage reductions** on) rank Recovery Package Chance, Package After Boss and the Generator assist’s substat lab by the fewest levels that fit one more activation.
- Ranking pages: the [EHP paths](https://mytower.app/paths/resource/lab/ehp) and the [eRec paths](https://mytower.app/paths/resource/lab/erec) in Resource Paths, each for labs, stones, coins, medals or keys.

> To test a survival change for real, make a scratch build with it and run the [Simulator](https://mytower.app/tools/simulator) with **Compare** on. [How to test an upgrade](https://mytower.app/help/test-an-upgrade.md) walks through it, and [Overcharge Survival](https://mytower.app/tools/overcharge-survival) and [Enemy Attack Speed](https://mytower.app/tools/enemy-attack-speed) help read the enemy side.

## Enemy interaction cross-reference — Tower mechanics

Use this section when answering how the Tower's direct attack and control mechanics interact with a particular enemy. The complete per-enemy status matrix and Ultimate-condition exceptions are maintained in [Enemies and Mechanics](./Enemies-Mechanics.md#tower); this section is an index, not a replacement for that matrix.

**Mechanics indexed here:** Tower shots; Knockback; Rend Armor; Thorns; Shockwave push; Land Mines.

**Enemy lookup terms:** Basic, Fast, Tank, Ranged, Protector, Boss, Vampire, Ray, Scatter, Scatter Child, Saboteur, Commander, Overcharge.

**Important interpretation:** a mechanic marked affected may still have reduced or conditional effectiveness. In particular, enemy mass, Boss immunity to push effects, Protector damage reduction, and enemy Ultimate Battle Conditions can change the practical result. Check the exact enemy entry and its Ultimate subsection before concluding that an effect works at full strength.

**Canonical interaction source:** [Enemies-Mechanics.md](./Enemies-Mechanics.md). The status symbols are ✓ affected, ◐ partly affected, ✕ not affected; • is a retained source-matrix detail marker, not a status.
