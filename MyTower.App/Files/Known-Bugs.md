# Known bugs

Places where the live game does something other than what its text says, and how this site handles each one.

Page: https://mytower.app/help/known-bugs

These are places where the live game behaves differently from its own descriptions, as far as players and this site can tell. They are believed to be bugs, but until a patch changes them they are how the game plays, so the [Simulator](https://mytower.app/tools/simulator) and the paths play them the way the game does, except where an entry says otherwise. The other Mechanics pages describe the same behaviour where it comes up.

## Super Tower hits Chain Lightning three times

With its mastery, **Super Tower** raises the Ultimate Weapons’ Damage stats and Spotlight’s Bonus while it is active. A Chain Lightning bolt multiplies by it once more on its own, so Chain Lightning gets it twice anywhere, and three times when the enemy that was shot is in the Spotlight. See [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md).

## Ultimate Crit Mastery only helps Chain Lightning

The **Ultimate Crit** card’s chance (up to 3%) applies to every Ultimate Weapon that deals damage, but the extra chance from **Ultimate Crit Mastery** (up to 3.33%) only reaches Chain Lightning.

## Swamp Rend - Additional Enemies picks the wrong types

**Swamp Rend - Additional Enemies** adds one enemy type per level. Its text says level 7 adds Scatter and level 8 adds Ray, but in the game level 7 covers only Scatter children and level 8 covers the Scatter itself. Rays never take Swamp Rend at any level. See [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md).

## Ranged Enemy Range moves Tanks under Tank’s Ultimate

While **Tank’s Ultimate** is on, Tanks stop on the line where ranged enemies would stop to fire if you had taken the **Ranged Distance / Ranged Damage** trade-off perk. They use that line whether or not you take the perk, and taking it does not move them. The **Ranged Enemy Range** lab and vault node pull that line in, so they also make the Tanks stop closer to the tower, though they are meant only for ranged enemies. See [Battle conditions](https://mytower.app/help/enemies-and-waves.md).

## A Thunder Bot linger over 100% does nothing

Inside Bot Bot’s range the Thunder Bot’s **Linger** % is multiplied by Bot Bot’s bonus. When that comes to more than 100%, the linger does not slow the enemy at all, as if it were 0%. Bosses, elites and fleet leaders take a quarter of the linger before this check, so they still get a real slow.

This makes a trade-off. Linger 50% doubled by Bot Bot is exactly 100%: normal enemies stand still for the whole linger (up to 13 seconds with the **Thunder Bot - Linger Time** lab), and since slows do not wear off the way stuns do, that works as a long extra stun. Bosses and fleet leaders get 25%. Linger 80% doubled is 160%: it does nothing to normal enemies, but Bosses and fleet leaders get 40%. See [Stuns and immunities](https://mytower.app/help/enemies-and-waves.md).

## The Damage Cap Slider leaves out the Dissonance bonus

The **Damage Cap Slider** vault node caps the tower’s damage at a fraction of the wave’s base enemy health, but the game applies the cap before your Dissonance bonus and multiplies the bonus on top. So your damage ends up above the fraction you chose, by your Dissonance bonus. See [Tower damage](https://mytower.app/help/tower-stats.md).

## Two battle condition labs do nothing

Most battle conditions have a lab of their own that weakens them on top of **Battle Condition Reduction**. Two of these labs are never read during a run:

- The **Fast’s Ultimate** lab. **Fast’s Ultimate** ignores **Battle Condition Reduction** too, so nothing weakens it.
- The **Ranged Ultimate** lab. Only **Battle Condition Reduction** shortens the silence.

[Battle Conditions](https://mytower.app/data/battle-conditions) shows every condition with only the labs that really apply.

## Runs can start with state from the last run

If you do not restart the app between runs, a run can start with some state left over from the run before, such as weapon stats built from the previous loadout’s modules and cards, until something makes the game recalculate them. The Simulator always starts a run fresh. When in doubt, restart the app.
