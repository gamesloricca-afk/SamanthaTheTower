# Perks

When perk offers come during a run, how each offer is drawn and picked, what priority, bans and the perk labs change, and the rules behind the perks that need more than a number.

Page: https://mytower.app/help/perks

Perks are run-only bonuses. At set wave counts in a farm run the game offers a few perks and you take one. Copies stack up to each perk’s limit and are gone when the run ends. This page covers when offers come, how they are drawn and picked, and the rules behind the perks that need more than a number. [Perks](https://mytower.app/perks) lists every perk’s values and holds your priority list, bans and first perks.

## Pick schedule

Perks need the **Unlock Perks** lab; without it there is no perk button. After that, picks come at fixed wave counts. With no perk lab or perk helping, each pick needs 200 more waves for picks 1 to 20, 250 for picks 21 to 30, 300 for picks 31 to 40 and 350 from pick 41 on. So the first pick is at wave 200, the 20th at wave 4,000, the 30th at 6,500 and the 40th at 9,500.

- **Waves Required** (a lab) takes a flat number of waves off every pick’s step, before **Perk Wave Requirement** cuts it. So with all three **Perk Wave Requirement** copies and **Standard Perks Bonus** maxed, a level is worth a quarter of a wave per step: 4 levels move the gap between picks by one wave, and pick n by n waves.
- **Perk Wave Requirement** (a perk, up to 3 copies) then cuts every step by 20% per copy, raised by **Standard Perks Bonus**: 25% per copy with that lab maxed, 75% with all three copies. Each step is rounded down to whole waves. The game’s 75% comes out a hair over, so a step that should be exactly whole drops one more: with every lab maxed, picks 1 to 20 come every 24 waves, not 25.
- The whole schedule is worked out again from pick 1 each time you take a **Perk Wave Requirement** copy, so it also pulls forward every pick still to come. Example: with **Waves Required** taking 15 waves off and **Standard Perks Bonus** maxed, the first pick is at wave 185. Take **Perk Wave Requirement** there and the second pick is due at wave 276 (2 × 138) instead of 370.
- A pick lands on the first wave you reach at or past its wave. A wave skipped by **Wave Skip** cannot hold it, so it comes on the next wave played. During **Intro Sprint** the run only lands on multiples of 10, so a pick due inside a jump comes on the next landing, and several can come at once. A **Waves Required** level only helps such a pick when it pulls it across a multiple of 10: about every 4 to 12 levels, 10 for the first pick.
- A due pick is never lost. With auto-pick off the offer waits for you, and the picks that fall due meanwhile wait behind it: each pick you take opens the next offer at once if it is already due. Switching auto-pick on partway through a run takes every waiting pick on the spot.
- There are 80 copies in all (60 standard, 10 Ultimate Weapon, 10 trade-off). Bans and perks you cannot be offered lower that. Once nothing is left to offer, the offers stop.

## Offers

Each offer shows 2 options, up to 4 with **Perk Option Quantity**. The options are drawn one at a time:

1. On the run’s first offer, the first option is the perk you set for it with **First Perk Choice**, if you have set one. With the lab at level 2 or 3 the second and third offers get theirs the same way (see below).
2. Each other option rolls a group. A 20% chance gives an Ultimate Weapon perk. If that misses, or no Ultimate Weapon perk is left to offer, a 15% chance gives a trade-off perk. Otherwise, or if no trade-off perk is left, it is a standard perk.
3. Inside the group, every perk that can still be offered is equally likely. A perk already showing in this offer cannot fill a second option.
4. If an option finds no standard perk left, the game makes one more pass over the empty options and fills them from the Ultimate Weapon and trade-off perks still available. An option that still finds nothing stays empty.

So while every group has perks left, an option is an Ultimate Weapon perk 20% of the time, a trade-off perk 12% and a standard perk 68%. As a group empties, its share moves to the groups below it. A perk can be offered unless:

- you already hold its max copies, or it is banned;
- it is an Ultimate Weapon perk for a weapon you do not own (a weapon you own but switched off for the run still counts as owned, and a weapon given by **Unlock Random Ultimate Weapon** counts from then on);
- it is **Unlock Random Ultimate Weapon** and you own all ten weapons;
- it is **Bounce Shot** and the workshop’s Bounce Shot upgrades are not unlocked, or **Land Mine Damage** and the Land Mine upgrades are not;
- it is **Defense %** and your total Defense % is already 98% or more, from every source together: workshop, labs, cards, relics and the copies you hold.

Offers come from the run’s seed and the number of picks made so far, so waiting does not reroll an offer. What you took still shapes later offers, because it changes what is left to draw from.

## Perk kinds

- Standard perks (15): most can be taken 5 times. **Bounce Shot** and **Perk Wave Requirement** can be taken 3 times, **Orbs** twice, and **Unlock Random Ultimate Weapon** and **Increase Max Game Speed** once.
- Ultimate Weapon perks (10): one per weapon, once each: **Extra Smart Missiles**, **Poison Swamp Radius**, **Death Wave Bonus Wave**, **Extra Inner Mines**, **Golden Tower Bonus**, **Chain Lightning Damage**, **Chrono Field Duration**, **Black Hole Duration**, **Spotlight Damage Bonus** and **The Dome Cooldown**. No lab changes their values.
- Trade-off perks (10): once each, each with an upside and a downside. For example **Coins / Max Health** multiplies coins but cuts tower max health by 70%, and **Cash / Wave (no kill cash)** multiplies cash per wave but kills give no cash.

[Perks](https://mytower.app/perks) shows each perk’s effect per copy and its max. How the Ultimate Weapons themselves work is in [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md).

## Perk labs

- **Unlock Perks**: turns perks on.
- **Waves Required**: fewer waves between picks (see Pick schedule).
- **Auto Pick Perks**: unlocks the auto-pick switch.
- **Auto Pick Ranking**: how many entries at the top of your priority list auto-pick reads, one per level.
- **Standard Perks Bonus**: raises standard perk values, up to +25%.
- **Perk Option Quantity**: options per offer, from 2 up to 4.
- **First Perk Choice**: lets you set a perk for the run’s first offer, and with levels 2 and 3 for the second and third.
- **Ban Perks**: how many perks you can ban, up to 9.
- **Presets** (level 6): perk presets, which save your first perks, bans and priority list (see [Builds, presets and settings](https://mytower.app/help/builds.md)).
- **Improve Trade-off Perks**: raises trade-off upsides, up to +10%. **Boss Health / Boss Speed** gets half of it. Downsides never change.

Only these labs change how perks are offered: no relic, card, module or vault node changes the options, how often picks come or the bans. The one indirect effect is the Defense % rule above. Perk presets (the **Presets** lab and the vault’s **Perk Presets** node) only save your settings and change no odds.

Values per level are on [Labs](https://mytower.app/labs): click a lab’s name.

## Auto-pick

With auto-pick on, the game takes each pick as soon as it is due. It reads only the top of your priority list, as many entries as your **Auto Pick Ranking** levels, and takes the highest of those on offer. If none of them is on offer, or you have no **Auto Pick Ranking** levels, it takes the first option, which is in effect a random perk from the offer.

- Below the window, rank does nothing: auto-pick never compares two perks outside it.
- Ranking a perk last does not keep it out. If it is the first option and nothing in your window is offered, it gets taken. Ban it instead.
- With auto-pick off, offers wait for you to pick by hand (see Pick schedule).
- Set the list, the window and the switch on [Perks](https://mytower.app/perks).

## Bans

A banned perk is never offered, and is not placed by **First Perk Choice** either. **Ban Perks** sets how many you can ban, up to 9. A ban also shrinks its group, so the perks left in that group come up more often.

Bans are the only sure way to keep a perk out of a run: for example **Increase Max Game Speed** if you want to hold a lower game speed, or a trade-off whose downside your build cannot take.

## First Perk Choice

With the **First Perk Choice** lab you name one standard perk to fill the first option of the run’s first offer. The lab has 3 levels: level 2 adds a slot for the second offer and level 3 one for the third. The other options of those offers are drawn as usual. The perk is only offered, not taken: auto-pick still goes by your priority list, so rank it above any perk that could show next to it. When nothing in your window is offered, auto-pick takes the first option, which is this perk.

- Slot 1 fills the first offer, slot 2 the second and slot 3 the third, counted by picks made. An empty slot leaves that offer’s first option random.
- One perk can fill several slots, up to as many copies of it as can be taken (at most 3), so a perk you want twice early can come up at both of the first two offers.

A slot is skipped, and the option drawn like the others, when the perk is banned, when you already hold its max copies, when it is **Unlock Random Ultimate Weapon** and you own all ten weapons, or when it is **Defense %** and your Defense % is already 98% or more.

## Perk effects

Values are on [Perks](https://mytower.app/perks). The rules that matter when reading them:

- Copies of a standard perk add the same step each time: **Damage** is ×1.15 with one copy and ×1.75 with five.
- **Standard Perks Bonus** multiplies the whole value, the ×1 it starts from included: five **Damage** copies at +25% give ×2.19 (1.75 × 1.25). So for perks that start from ×1 (**Damage**, **Max Health**, **Coin Bonuses** and the like) the first copy is worth more than the others, and the value an offer shows is that first copy. At +12% one **Damage** copy shows ×1.29 (1.15 × 1.12), but two copies give ×1.46 (1.30 × 1.12), not ×1.58. Perks that start from 0 (**Land Mine Damage**, **Defense %**, **Perk Wave Requirement**, **Increase Max Game Speed** and **Free Upgrade Chance**) scale evenly: two copies are exactly twice one. **Bounce Shot** and **Orbs** add a fixed amount per copy and ignore the lab.
- **Land Mine Damage** does not start from ×1: each copy adds 3.5, so one copy is ×3.5 and five are ×17.5, before **Standard Perks Bonus**.
- **Defense %** adds 4 points of Defense % per copy, before the lab, and stops being offered once your total Defense % reaches 98%, whatever raised it (relics and cards included).
- Ultimate Weapon perks are fixed: no lab changes them.
- **Ranged Distance / Ranged Damage** has no number: it makes ranged enemies attack from the inner ranged ring, closer to the tower, and triples their damage. [Range Visualizer](https://mytower.app/tools/range-visualizer) shows both rings.
- Every perk lasts until the run ends.

## Increase Max Game Speed

Raises your max game speed by 1, or by 1.25 with **Standard Perks Bonus** maxed. When you take it, the game sets your game speed to the new max at once: the max from the **Game Speed** lab plus the perk, whatever speed you were running. With both labs maxed that is ×6.25, which the game shows as ×6.3.

The speed shown is not the speed played: at a shown speed of 5 or more the game plays at 0.8 of it, so ×6.25 plays at 5 times real time. More on game speed is in [Economy](https://mytower.app/help/economy.md).

Every wave earlier you take it saves real time. On a maxed account, with **Wave Accelerator** maxed, a wave lasts 30.14 game seconds: 7.5 real seconds at ×4 and 6.0 at ×5, so each wave earlier takes about 1.5 seconds off the run. During **Intro Sprint** an earlier pick only helps when it moves the perk to an earlier landing.

> To keep a lower game speed for the whole run, ban this perk.

## Unlock Random Ultimate Weapon

- Offered only while you do not own all ten Ultimate Weapons.
- Taking it gives you one weapon you do not own, at random. Ownership is what counts: a weapon you own but switched off for the run is never the one given.
- The draw depends on the run’s seed, your tier and how many picks you had made, so passing on the perk and taking it at a later pick can give a different weapon.
- The weapon comes with a small fixed set of upgrade levels (The Dome comes at 40% Block). It gets no labs (you cannot research them for a weapon you do not own) and its Ultimate Weapon+ stays locked. Module effects do apply.
- From then on, that weapon’s own Ultimate Weapon perk can be offered.

> To test one particular weapon, see the tip in [Using the Simulator](https://mytower.app/help/simulator.md).

## Tournaments

Tournaments have no perks: the perk button does not show and nothing is picked. A tournament’s rules come from its battle conditions instead, listed on [Battle Conditions](https://mytower.app/data/battle-conditions).

## Testing perks

- [Perk Monte-Carlo](https://mytower.app/tools/perk-monte-carlo) is the quickest way to tune your priority list and bans so your coin perks arrive as early as possible on average. It draws many runs of offers from your perk settings and labs, and shows the waves by which each perk copy tends to arrive, the pick schedule, and one sample run with every offer and pick. Its **Statistic** menu also has **p90** and **p99**: the wave by which 9 in 10 or 99 in 100 of the runs that get that copy have it, so you can see a 1-in-10 or 1-in-100 unlucky run and tune against bad luck.
- The [Simulator](https://mytower.app/tools/simulator) has four perk modes: **Random** plays the game’s own seeded offers and picks by your priority list and bans, **Best Case** takes your top remaining perk at every pick, **Manual** holds exactly the copies you set, and **None** holds no perks. [Using the Simulator](https://mytower.app/help/simulator.md) explains each.
- To see what one perk is worth, run **Manual** with and without it.
- To try another priority list, window or ban set, change it on [Perks](https://mytower.app/perks) in a scratch build ([Builds, presets and settings](https://mytower.app/help/builds.md)) and run **Random** on that build.
- While a run plays, the **Perks** tab shows the perks held. On **Results**, the **Perks** tab of the **Run Report** lists what the run took.
