# Builds, presets and settings

Which parts of your account make up a build, how presets and battle buttons choose what a run uses, the settings you change in battle, and how to test a change with a scratch build.

Page: https://mytower.app/help/builds

A build is everything about your account that changes how a run plays: permanent upgrades, equipped items, presets and the settings you set in battle. Some parts have in-game presets, so the same account can run different loadouts, and the battle button you press decides which one a run uses.

This page lists each part, what its presets hold, and where it lives on this site, then how to test a change with a scratch build and the [Simulator](https://mytower.app/tools/simulator).

## Workshop

The workshop holds the permanent upgrades you buy with coins, in three categories: Attack, Defense and Utility. Each category opens its upgrades in fixed tiers, each tier bought once with coins. Enhancements are a second row of coin upgrades on top.

- Workshop levels live in workshop presets. Each preset holds its own level of every upgrade and enhancement, and a run starts every upgrade at the level of the workshop preset it plays. Tier unlocks are per preset too.
- The workshop discounts (from labs and the vault) and the **Free Upgrades Mastery** locks belong to the account, not to a preset.
- An upgrade in a tier you have not unlocked cannot be bought in a run, and a run’s free upgrades and recovery packages only draw from unlocked tiers.

Switching workshop preset refunds the coins the current preset’s levels cost and charges what the new one’s cost. If you do not have enough coins to cover the difference, the game refuses the switch. So spending coins, for example by starting a lab, can lock you out of a preset that costs more than the one you are on. Cancelling a lab you have not finished with gems refunds its whole coin cost, which can get you back.

Levels and costs: [Workshop](https://mytower.app/workshop) and its cost table ([Workshop](https://mytower.app/workshop/upgrade/attack/Damage) under Data). [Workshop ROI](https://mytower.app/paths/workshop-roi) ranks which workshop upgrade saves the most in-run cash per coin.

## In-run upgrades

During a run you buy more levels of the same workshop upgrades with cash, on top of the level the run started at. Those levels last only for that run. Free upgrades from the **Free Upgrades** card add levels the same way. The next run starts again from the workshop preset’s levels.

So a test of a workshop level changes where every run starts, while a test of how you spend cash belongs in the Simulator’s **In-Run Upgrades** panel ([In-Run Upgrades](https://mytower.app/help/simulator.md)). How cash is earned is on [Economy](https://mytower.app/help/economy.md).

## Labs

Labs are timed research bought with coins. A researched level is permanent and belongs to the whole account: labs have no presets.

- Research runs in lab slots, up to five at once. Each slot can run at a speedup (×1.5 up to ×8) that costs cells for every hour it runs: [Lab Speedup Costs](https://mytower.app/data/lab-speedup-costs).
- Many labs only open once you reach a milestone wave on a given tier (see Tier progress below): [Milestones](https://mytower.app/data/milestones).
- A few labs come with a battle slider (Range, Shockwave Size, Swamp Radius, the bot cooldown labs). The slider runs the lab at any level up to the researched one; see In-run settings below.
- The **Presets** and **Global Presets** labs open the in-game presets (see Presets below).

Levels: [Labs](https://mytower.app/labs). Costs and times: [Labs](https://mytower.app/labs/Damage) under Data. [Discount ROI](https://mytower.app/paths/discount-roi) ranks the discount labs by what they save per day of research, and the [Gem Rush Calculator](https://mytower.app/tools/gem-calculator) prices finishing a lab now.

## Cards

- Each card has a star level from 1 to 7, raised by collecting copies. Each card also has a mastery, researched as its own lab (for example **Damage Mastery**).
- Card slots: 1 free, slots 2 to 22 bought with gems, and up to 6 more from the vault’s **Additional Card Slot** node, 28 in all.
- A card preset is only the set of cards equipped. Star levels, copies and masteries belong to the account, so every card preset uses the same levels.

During a run you can change cards freely, one at a time or by switching card preset, except while a boss or a fleet enemy is on the field: then no card can change. Ten cards are locked for the whole run: Enemy Balance, Plasma Cannon, Intro Sprint, Energy Net, Super Tower, Second Wind, Demon Mode, Energy Shield, Wave Accelerator and Nuke. A locked card cannot be equipped or removed mid-run, so a card preset can only be switched to if it holds exactly the same locked cards as the one in play. The Simulator plays preset switches with **Card Swaps** under **Advanced**.

Levels, masteries and card presets: [Cards](https://mytower.app/cards).

## Modules

There are four module types: **Cannon**, **Armor**, **Generator** and **Core**. Each type has one primary slot and one assist slot. A module has a rarity, a main stat, a unique effect if it is a named module, and substats.

- Rarities, lowest to highest: Common, Rare, Rare+, Epic, Epic+, Legendary, Legendary+, Mythic, Mythic+, Ancestral, then Ancestral with 1 to 5 stars.
- Levels belong to the slot, not the module, and are bought with shards and coins: [Module Costs](https://mytower.app/modules/costs/main). Swapping modules is free, but only outside a run. A module plays at the slot’s level capped by its rarity: Common 20, Rare 30, Rare+ 40, Epic 60, Epic+ 80, Legendary 100, Legendary+ 120, Mythic 140, Mythic+ 160, Ancestral 200, then 20 more per star up to 300.
- Substat slots open with the module’s level (the capped one): 2 from the start, then one more at levels 41, 101, 141, 161, 201 and 241, 8 in all. A Common module uses only its first substat.
- Substats are rolled at random. The **Cannon Effect Bans**, **Armor Effect Bans**, **Generator Effect Bans** and **Core Effect Bans** labs give ban slots: a banned substat is left out of every roll for that module type.
- The **Primary Module Bonus** labs (one per type, 30 levels, +1 % a level) multiply the main stat of the module in the primary slot only. Unique effects and substats are not touched.

A module preset holds which module sits in each primary and assist slot. Slot levels are shared by every preset, so a preset change only moves modules around. A module can sit in only one slot at a time, and its unique effect starts at Epic. Modules and presets: [Modules](https://mytower.app/modules). Which substats help most: [Damage Substat Priority](https://mytower.app/paths/substat-priority) and [Module Reference](https://mytower.app/data/modules). Where your shards go: [Module Shard Optimizer](https://mytower.app/paths/module-optimizer).

## Assist modules

The assist slot holds a second module of the same type. It must be a different module: a module cannot assist another copy of itself (no two Dimension Cores, for example). Its main stat multiplies the primary’s, and its substats add to the primary’s. Each assist slot is unlocked with 1,000 stones, then raised in three ways:

- Unique effect rarity cap: Epic, then Legendary, Mythic and Ancestral, bought with stones. The assist module’s unique effect runs at the lower of this cap and its own rarity. Its substats keep their own rarity.
- Main stat efficiency: the share of its main stat that counts. It starts at 1 % and rises with stones and the **Assist Module Bonus** lab of its type.
- Substat efficiency: the share of its substats that counts, raised with stones and the **Assist Module Substats** lab of its type.

The type’s main stat multiplier is then (1 + primary main stat × (1 + Primary Module Bonus)) × (1 + assist main stat × assist efficiency). Assist slots have their own levels: [Assist Modules](https://mytower.app/modules/assist), costs: [Assist Module Costs](https://mytower.app/modules/costs/assist). The [Module Shard Optimizer](https://mytower.app/paths/module-optimizer) splits your shards between main and assist slot levels.

## Bots

There are five bots: Flame Bot, Thunder Bot, Golden Bot, Amplify Bot and Bot Bot. Each is unlocked with medals and has four upgrades bought with medals, plus a Plus ability. Synchronicity has one level for the account.

A bot preset holds each bot’s unlock, upgrade levels and Plus level, which bots Synchronicity applies to, and the battle settings of each bot (its on/off button and the Cooldown slider position). Levels, presets and Plus: [Bots](https://mytower.app/bots).

- Plus: unlocking a bot’s Plus unlocks it in every bot preset, but each preset levels it separately. Plus effects only work in a preset that has all five bots unlocked. With one bot missing, every Plus effect is off, even the ones you own.
- Synchronicity needs the Plus of all five bots. It places the bots it covers (2 at its first level, one more per level up to all five) on the same spot, so their circles share a center. With Bot Bot among them, it covers every linked bot whose circle is no bigger than its own. This is sync in space, not time: each bot keeps its own cooldown, so lining up cooldowns (what players usually mean by syncing) is still up to you.

All bot presets draw on one pool of medals. Switching bot preset refunds the medals the current preset’s bots cost and charges what the new one’s cost, and the game refuses the switch if you are short. A **Respec** resets the bots of the current preset only and refunds their medals. It costs gems (less with the vault’s **Bot Respec Discount**), and you get one paid respec per event until you own the vault’s **Bot Presets** node.

> Medals spent on anything other than bots never come back, and they come out of the pool every bot preset draws on. A common mistake: a player opens a new bot preset, sees a pile of unspent medals, buys other things with them, and can then no longer afford to switch back to their main preset. The game warns before an event shop purchase that would do this, but lets you buy anyway. Unlike a workshop preset, there is no lab to cancel for a refund.

## Guardians

The Guardian carries chips: 1 free chip slot plus up to 2 bought, 3 in all. Each chip has three upgrades, bought with bits. A guardian preset holds the skin, the chip slots, which chips sit in them and the chips’ levels; which chips you have unlocked belongs to the account. Chips and presets: [Guardians](https://mytower.app/guardians), costs: [Guardians](https://mytower.app/guardians/Attack) under Data. The [Guardian Path](https://mytower.app/paths/guardian) orders the Fetch and Scout chip upgrades. What each chip does: the [Guardians](https://mytower.app/help/guardians.md) reference.

## Ultimate Weapons

- Ten weapons, each unlocked with stones. To buy one you pick from 3 weapons you do not own yet. The 3 choices stay the same until you buy one and are never rerolled, so you can back out, spend the stones elsewhere, and come back to the same choices. The unlock price rises with each weapon you already own, whichever one you pick.
- Chrono Field and Poison Swamp are not offered for your first two weapons. From your third weapon on, Golden Tower is in the choices (the last of the 3) until it has been offered once. If you pick another weapon from that set, Golden Tower goes back to being an ordinary random choice.
- Each weapon has three upgrades bought with stones (for Death Wave: Damage, Quantity and Cooldown).
- Each weapon also has a Plus upgrade. Plus upgrades open once you own nine weapons. Each is unlocked with stones (the price rises with each Plus you own) and then levelled with stones.
- Weapons have no presets: every loadout uses the same levels. In battle each weapon and each Plus has an on/off button (see In-run settings).

A weapon granted by the **Unlock Random Ultimate Weapon** perk lasts for that run only and never brings its Plus. Levels: [Ultimate Weapons](https://mytower.app/uws). How each weapon works: [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md). Which Plus upgrade next: [UW Plus Path](https://mytower.app/paths/uw-plus).

## Relics and the vault

- Relics: every relic you have claimed gives its bonus all the time. The five relics shown on your Player Card are for display only and change nothing. [Relics](https://mytower.app/relics).
- Vault: bought with tournament keys. It has three tabs: **Harmony** (automation, toggles, sliders, presets, card slots and discounts), **Power** (stat bonuses) and **Enemy** (weaker enemies). Each section is unlocked with keys, then its nodes are bought level by level. Many in-run settings only exist once their vault node is owned. [Vault](https://mytower.app/vault), costs: [Vault](https://mytower.app/vault/Damage) under Data.

## Perks, Dissonance and cosmetics

- Perks: your priority list, bans and first perks decide which perk a run takes at each choice. They are part of the build and are set on [Perks](https://mytower.app/perks). They can be saved in perk presets (see Presets). How picks work: [Perks](https://mytower.app/help/perks.md).
- Dissonance: the highest wave of a Dissonant run on each tier, per category (Attack, Defense, Utility, Ultimate Weapons), gives a lasting bonus. [Dissonance](https://mytower.app/dissonance).
- Cosmetics: owned skins and the selected tower. [Cosmetics](https://mytower.app/cosmetics).

## Tier progress

Your highest wave on each tier is progress, not an upgrade, but two things in it change a build:

- Intro Sprint stays active only while the wave is below both the card’s maximum and your highest wave on that tier. A better record on a tier makes the sprint reach further there. A tournament plays on its league’s base tier (see [Enemies and waves](https://mytower.app/help/enemies-and-waves.md)), so the sprint there runs to your best farm wave on that tier, up to wave 7000 whatever the card’s level; tournament waves never raise that record. From Gold league up, the sprint runs in tournaments even without the card.
- Every tier has 23 milestone waves (10 up to 4,500). Reaching them gives rewards and opens labs for research: [Milestones](https://mytower.app/data/milestones).

Your records are on [Tier Progress](https://mytower.app/input/tier-progress). They always come from your save, even in a scratch build.

## Presets

Six parts have in-game presets: Workshop, Modules, Cards, Bots, Guardians and Perks. What each one holds is listed above. In short:

- Workshop: every upgrade and enhancement level, and the tier unlocks.
- Modules: which module is in each primary and assist slot (not the slot levels).
- Cards: which cards are equipped (not their levels).
- Bots: bot unlocks, levels, Plus levels, Synchronicity bots, and each bot’s on/off button and Cooldown slider.
- Guardians: skin, chip slots, chips and chip levels.
- Perks: the **First Perk Choice** perks, the bans and the auto-pick priority list.

Everything else (labs, Ultimate Weapons, the vault, relics, card levels, Dissonance and the other battle settings) is one per account and the same whichever preset plays. Switching card or module presets is free. Switching workshop, bot or guardian presets refunds what the current preset’s levels cost (coins, medals or bits) and charges what the new one’s cost, so you need enough on hand to cover the difference (see Workshop and Bots above).

The **Presets** lab has 6 levels and each level opens the presets of one more part: cards at level 1, workshop 2, bots 3, modules 4, guardians 5 and perks 6 (350T coins). Perk presets also need **First Perk Choice**, **Ban Perks**, or **Auto Pick Perks** with **Auto Pick Ranking** researched. The vault’s Harmony tab adds 3 more presets each for global presets, modules, bots, workshop, guardians and perks (**Global Presets**, **Module Presets**, **Bot Presets**, **Workshop Presets**, **Guardian Presets**, **Perk Presets**). Perks start with 2 presets, 5 with the node.

Each part’s Input page edits the preset it shows ([Workshop](https://mytower.app/workshop), [Modules](https://mytower.app/modules), [Cards](https://mytower.app/cards), [Bots](https://mytower.app/bots), [Guardians](https://mytower.app/guardians)), and its preset selector chooses which one that is.

> If you do not restart the app between runs, a run can start with some state left over from the run before, such as weapon stats built from the previous loadout’s modules and cards. Restarting the app now and then is common advice for other reasons too: a game left open for a very long time once lost timing accuracy, which degraded some mechanics until a patch. Auto restart means players restart the app less often than they used to. When in doubt, restart the app.

## Global presets

Global presets open with the **Global Presets** lab (1 level). You get 2, and 5 with the vault’s **Global Presets** node. A global preset holds no levels of its own: it names one Workshop, Modules, Cards, Bots, Guardians and Perks preset. Change workshop preset 2, and every global preset pointing at it changes too.

The game has three battle buttons: **Tier** for a normal run, **Tournament** and **Dissonant**. Each one is set to a global preset or to **None**. When you start a run from a button that has a global preset, and the lab is researched, the game switches all five parts to that global preset first. With **None**, the run plays the **Home screen** loadout (below).

> The global preset highlighted in the in-game editor does not decide what a run plays. Only the battle button does.

You can pause a farm or Dissonant run to play a tournament: the game saves the paused run, including its weapon switches left, and you can go back to it after the tournament. If it cannot keep the run, it says so and ends the run instead.

Your global presets and battle buttons: [Presets](https://mytower.app/presets).

## Home screen

Without the **Global Presets** lab, or with the battle button on **None**, a run plays the **Home screen** loadout: each part on the preset its own selector shows. That is whatever you last selected in each menu, which is often not the loadout you farm with.

The site uses the same rule everywhere you pick a preset (the Simulator, paths, Totals, Spend, Tier Recommender): the default is the global preset on the battle button for the mode (Tier for a farm run, Tournament for a tournament, Dissonant for a Dissonance run), else the **Home screen**. [Pick the preset the run plays](https://mytower.app/help/simulator.md) shows how to choose another.

## In-run settings

The settings you change in battle are part of the build too. Most need a vault node or lab before they appear in the game.

- **Sliders**: Range, Shockwave Size and Swamp Radius (lab sliders), Black Hole Size, Workshop Orbs Distance, Extra Orbs Distance and the **Damage Slider**. A level slider runs the lab or upgrade at any level up to the one you own.
- **Bot Cooldown**: each bot’s Cooldown upgrade slider and its cooldown lab slider (vault **Bot Cooldown Sliders**). Per bot preset.
- **Bots**, **Ultimate Weapons** and **Ultimate Weapons+**: the on/off button of each bot, weapon and Plus. The bot buttons are per bot preset.
- **Toggles**: Spotlight Missiles, Poison Swamp stun, the Demon Mode, Nuke and Missile Barrage automation switches, Energy Shield on fatal hits only, Death Ray kills, Spawn Accelerator, Elite Balance, and auto shatter of new Common and Rare modules.
- **Life Saving Order** (vault **Life Saving Ordering**): which of Death Defy, Energy Shield, Second Wind, Demon Mode and Nuke answers a lethal hit first. Demon Mode and Nuke only take part with their Smart automation nodes.
- **Target Priority** (the **Target Priority** lab): level 1 picks one enemy kind the tower prefers, level 2 sets a full search order.

Apart from the bot buttons and Cooldown sliders, these settings are not in any preset. Edit the build’s values on [In-Run Settings](https://mytower.app/input/in-run-settings). The Simulator starts each side from them and can change them for one test under **Advanced** › **In-Run Settings**, which also adds **Turn On At** (switch a weapon or bot on later) and **Card Swaps**: [Advanced](https://mytower.app/help/simulator.md). The [Pre-run Checklist](https://mytower.app/tools/pre-run-checklist) lists what to check before and after a run.

## Scratch builds

A scratch build is a what-if copy of your build kept in this browser. With one selected in the top bar, every Input page shows and edits the scratch build instead of your save. [How to test an upgrade](https://mytower.app/help/test-an-upgrade.md) walks through making one.

- A scratch build can change: Workshop (and tier unlocks), Ultimate Weapons, Bots, Guardians, Labs, Relics, Cosmetics, Cards, Modules and Assist Modules, Vault, Dissonance, Perks, Presets and battle buttons, and In-Run Settings.
- Always from your live save: Resources, Tier Progress, the Player Card, Resource Costs, which labs are running in your lab slots, module shards, coins and pull history, and the planners.
- **From save** keeps following your save except for what you change. **From 0** starts every part at 0. **Freeze** stops a scratch from following later saves. **Compare to save** lists every difference.

> Change the preset the run will play. Editing Workshop, Modules, Cards, Bots or Guardians changes the preset that page shows. If the run plays another one (for example the one on your Tier button), switch the page to that preset first, or the change never reaches the run.

## Test an upgrade level

For a question like "is +5 Death Wave cooldown worth it":

1. Click **+ New scratch**, name it (for example "DW cooldown +5") and pick **From save**.
2. On [Ultimate Weapons](https://mytower.app/uws), raise Death Wave’s Cooldown level by 5. Weapons have no presets, so no preset choice is needed for this one. A workshop or bot level is different: edit it in the preset the run plays.
3. In the [Simulator](https://mytower.app/tools/simulator), tick **Compare**, set **Side A** to **Live Save** and **Side B** to the scratch build, with the same preset on both.
4. Set **Runs To Average** to 3 or more per side and press **⏩ Fast Forward**. Read whether the difference is **Beyond run-to-run variation**.

The same steps work for a lab level, a vault node, a card star or mastery, or a guardian chip. For the cost, see [How to calculate the cost of something](https://mytower.app/help/calculate-costs.md).

## Swap a module

For "should I swap this module", either:

- Quick, no scratch: in the Simulator tick **Compare**, keep both sides on the same build and preset, and on side B change the module under **Advanced** › **Modules**. That change is for this test only.
- Lasting: make a scratch build and equip the other module on [Modules](https://mytower.app/modules), in the module preset the run plays.

Remember the new module plays at the slot’s level capped by its own rarity, so a lower rarity module may play at a lower level and with fewer substats. Moving a module to the assist slot instead brings in the assist efficiencies and rarity cap.

## Compare loadouts

- Two card presets you already have: tick **Compare**, keep the same build on both sides, and on side B open **Preset** and set the **Cards** row to the other preset. The same works for any part with presets, or for two global presets.
- A loadout you have not built: make a scratch build, set up the cards (or modules, workshop, bots, guardians) in one of its presets, and pick that preset for side B.
- Adding a card partway into the run: use **Card Swaps** under **Advanced** instead. It only offers presets the game would allow at that point (see Cards above).
- A battle setting such as the Damage Slider or a bot cooldown: no scratch needed. Change it on side B under **Advanced** › **In-Run Settings**.

## What a scratch build cannot test

- Tier progress always comes from your save, so a scratch cannot make Intro Sprint reach further. To test a shorter sprint, set **End Intro Sprint At Wave** under **Advanced**.
- Game speed, frame rate, how perks are chosen and how cash is spent are Simulator settings, not part of a build: set them per run on **Configuration**. See [Using the Simulator](https://mytower.app/help/simulator.md).
- Resources and costs are never part of a build, so a scratch shows what an upgrade does, not whether you can afford it.
