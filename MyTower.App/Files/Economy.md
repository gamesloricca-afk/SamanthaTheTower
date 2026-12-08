# Economy

How a run earns coins, cash, cells and shards, every multiplier on them and how they stack, what coins per hour depends on, and where gems, medals, stones, keys and bits come from.

Page: https://mytower.app/help/economy

A run pays three currencies of its own: coins (kept after the run, spent in the Workshop, Labs and elsewhere), cash (spent inside the run on in-run upgrades, lost when it ends) and cells (from elite enemies, spent on lab speedups). Bosses, elites and fleets also drop reroll shards, module shards and modules. Nearly every coin multiplier in the game multiplies every other one, so a coin upgrade is worth the same percentage whatever else you own.

> To see the money move, play a run in the [Simulator](https://mytower.app/tools/simulator) and open the **Income** tab while it plays, then the **Economy** tab of the **Run Report** on **Results** for coins by source, Golden Combo, wave skip and the other resources.

## Coins per kill

When an enemy dies, the game multiplies these together, in this order:

1. The enemy type’s coin value (see Enemy coin values below).
2. The coin upgrade factor: (**Coins / Kill Bonus** workshop row × **Coins / Kill Bonus** lab + the Generator modules’ **Coins / Kill** substats, main plus assist) × the **Coin Bonuses** perk × the **Coins / Max Health** trade-off perk × **Black Hole Digestor**’s bonus for the wave × the **Coin Bonus +** enhancement × the Vault’s Coins / Kill node.
3. The All Coins Bonuses panel (next section).
4. The windows the kill falls in, each only if it applies to this kill: Golden Tower, Golden Bot (with Bot Bot’s boost inside Bot Bot’s range), Black Hole, Spotlight, Death Wave.
5. Intro Sprint (zero while it runs) and the lived-waves half (an enemy that survived more than two waves).
6. The Coin Orb factor (**Extra Orb** mastery) and the Guardian’s **Bounty** factor.

Every step multiplies, so the order changes nothing about the total. One consequence: **Coin Bonus +** appears twice, once in the upgrade factor and once in the panel, so on kill coins it counts squared. On **Coins / Wave** it counts once.

The workshop row’s value is 1 plus 0.01 a level. Per-level values for every row, lab and node are on the [Workshop](https://mytower.app/workshop), [Labs](https://mytower.app/labs) and [Vault](https://mytower.app/vault) pages, card values on [Cards](https://mytower.app/cards).

## All Coins Bonuses panel

The game’s **All Coins Bonuses** panel is one number that multiplies both kill coins and **Coins / Wave**. It is the product of:

- Premium packs: **Disable Ads** ×1.5, **Starter Pack** ×2, **Epic Pack** ×3, each while owned.
- The **Coins** card × its mastery (**Coins Mastery** lab), only while the card is equipped.
- The equipped Generator module’s main coin bonus (with its assist module).
- Themes: 1 plus each owned cosmetic’s coin boost, counted per category. Set yours on [Cosmetics](https://mytower.app/cosmetics).
- The **Coin Bonus** relics. Set yours on [Relics](https://mytower.app/relics).
- The **Coin Bonus +** workshop enhancement.
- The difficulty tier: a multiplier that grows with every tier, from ×1 at T1 to ×103 at T24.
- Dissonance: 1 plus your utility Dissonance bonus for the run’s tier plus an echo of your other tiers’ bonuses, scaled by the **Dissonant Echo - Utility** lab. In a tournament the tier’s own bonus is not paid. See [Dissonance](https://mytower.app/dissonance).

> A quirk worth knowing: when a run starts on a different loadout from the one you were on (a global preset applied by the battle button), the panel is built before the new loadout’s **Coin Bonus +** is read, so the run pays the previous loadout’s **Coin Bonus +** until something rebuilds the panel: opening the battle panel, a card change, a module recalculation or a workshop purchase. The kill product’s own **Coin Bonus +** is right from wave 1.

## Enemy coin values

Each enemy type has a fixed coin value that does not grow with wave or tier: Fast 2, Ranged 2, Protector 3, Tank 4, Boss 5, and 4 for every elite and fleet enemy (Vampire, Scatter and its children, Ray, Saboteur, Commander, Overcharge). A Basic enemy is worth 0 coins unless you have the Vault’s **Enemy Basic Coin Bonus** node or the **Critical Coin** card.

- **Critical Coin** card: each Basic enemy rolls its card chance when it spawns; a hit adds 1 to its value. With the card’s mastery, a hit also rolls the mastery chance, and a second hit doubles the value.
- Lived waves: an enemy that survives more than two waves (waves skipped count) is worth half its coins. Enemies that pile up and survive cost coins. The Simulator’s **Run Report** › **Economy** counts these **Late Kills** and the **Coins Lost** to them.
- Intro Sprint: no kill coins at all while it runs.

How many enemies of each type spawn is on [Enemies and waves](https://mytower.app/help/enemies-and-waves.md) and the [Spawns](https://mytower.app/data/spawns) table.

## Coin windows

These multiply a kill only when the kill qualifies. Their value is the full multiplier for a kill inside and nothing outside, so what they are worth over a run depends on how many kills they cover. The [Coverage](https://mytower.app/tools/coverage) tool and the Simulator measure that.

- **Golden Tower**: every kill while it is active. Its bonus is (the weapon’s bonus, upgraded with stones, + the **Golden Tower Bonus** lab) × the **Golden Tower Bonus** perk + the Core modules’ Golden Tower bonus substats (assist scaled by its efficiency), all × (1 + the Vault’s Golden Tower Bonus node). It also multiplies kill cash.
- **Golden Bot**: kills of enemies inside its range while it is attacking. Inside **Bot Bot**’s range too, Bot Bot’s bonus multiplies it.
- **Black Hole**: kills by a Black Hole and kills of enemies inside one, at the **Black Hole Coin Bonus** lab (nothing at lab level 0).
- **Spotlight**: kills of enemies in the beam, at the **Spotlight Coin Bonus** lab (nothing at lab level 0).
- **Death Wave**: kills of any enemy Death Wave has tagged. Each wave it sends out tags every enemy alive at that moment (and its wall tags what it hits), and the tag lasts until the enemy dies, so it pays long after the wave has passed. Value: the **Death Wave Coin Bonus** lab.
- **Extra Orb** mastery: kills by orbs pay the mastery’s multiplier, only with the card equipped.
- **Bounty** (guardian chip): a marked enemy pays the chip’s coin factor times its number of marks.
- **Gilded Sniper** (Cannon module): each kill rolls its chance as the enemy dies. A hit counts the kill as inside Golden Bot (if the bot is attacking), Black Hole (if one is active), Death Wave (if a wave is still to go out) and the orbs, wherever it died, so it fills windows the kill would otherwise miss. It does not reach Spotlight, and it does not bring Bot Bot’s boost with it: the Golden Bot bonus gets Bot Bot’s boost only if the enemy really is inside Bot Bot’s range.

*Figure: While the Golden Bot is active. Inside its range every kill gets its coin bonus, with Bot Bot’s boost on top where Bot Bot’s range overlaps it. Outside the Golden Bot’s range only a kill that rolls **Gilded Sniper** gets the Golden Bot bonus, and Bot Bot still boosts it only inside Bot Bot’s range: a kill there gets both, and anywhere else the Golden Bot bonus alone.*

Windows that are active together multiply each other, so a kill inside three of them pays far more than three kills inside one each. This is why players sync Golden Tower, Black Hole, Death Wave and the Golden Bot to go off together. It also means lowering one weapon’s cooldown on its own can cost coins: it drifts out of step with the others, and they overlap less often. Upgrade the cooldowns of a synced set together. How the weapons time out is on [Ultimate Weapons](https://mytower.app/help/ultimate-weapons.md); the [Golden Bot Cooldown](https://mytower.app/data/golden-bot-cooldown) table has the bot’s timing.

> Reading coins by source: the game books a kill’s coins under every bonus the kill passed through, so the sources overlap and add up to more than the run earned. Read each source as the coins you would have lost without that bonus. The Simulator’s **Run Report** › **Economy** › **Coins By Source** uses the same rule for its coins, and adds a **Boost** column: how far that bonus raised the run’s coins over what it would have earned without it. Boost is usually the easier number to compare between bonuses.

## Golden Combo

With **Golden Tower+** unlocked, Golden Tower also runs a combo. While it is active it counts the kills of enemies that spawned during this activation, and adds up the Golden Tower share of every kill’s coins and cash (the part Golden Tower added). When the window ends, it pays a lump: that share × ((1 + rate) to the power of the kill count − 1), where the rate per kill comes from the Golden Tower+ level. The lump is final: no coin bonus multiplies it. The coin lump is zero during Intro Sprint; the cash lump is not.

The growth is exponential in the kill count, so one long, dense window pays far more than two half-size ones. The [Golden Combo](https://mytower.app/tools/golden-combo) tool works it out for your build.

## Coins per wave

Each new wave after the first pays (**Coins / Wave** workshop row × **Coins / Wave** lab + the Generator modules’ Coins / Wave substats) × the Vault’s Coins / Wave node × the **Coin Bonuses** perk × the **Coins / Max Health** trade-off perk × the All Coins Bonuses panel. None of the windows touch it, and it is zero during Intro Sprint. Every wave skipped pays it again.

## Wave skip payouts

A skipped wave (from the **Wave Skip** card) costs no time but still pays, for each wave skipped:

- Coins: **Coins / Wave** × the panel, plus 1.1 × the coins the last finished wave earned from kills, Golden Combo lumps and Fetch (Coins / Wave itself is not in that copy).
- Cash: interest on the cash you hold, **Cash / Wave**, and 1.1 × the last finished wave’s kill cash (Golden Combo cash included). The interest is worked out skip by skip on the growing balance, so it compounds.
- Cells: 1.1 × the cells the last finished wave earned.
- Free upgrades: one extra set of rolls (see Free upgrades below).
- Boss drops: a skipped boss wave still rolls the boss’s module and reroll shard drops.

So a skip pays more than a played wave, and a skip after a strong wave (a Golden Tower window, a big Golden Combo) pays the most. Skip chances are on [Enemies and waves](https://mytower.app/help/enemies-and-waves.md).

## Intro Sprint

While **Intro Sprint** runs, the run earns no coins of any kind (kills, **Coins / Wave**, wave skips, Golden Combo, Fetch), elite cells are cut to 20 %, and bosses, elites and fleets drop no modules or reroll shards. Cash is paid as usual. The sprint saves real time getting to the waves that pay, so it still raises income on a long run; [Waves ↔ Hours](https://mytower.app/tools/waves-hours) shows how far it takes you and how long the run lasts.

## Guardian income

- **Fetch**: each find rolls one reward, in this order of chances: Common module 0.4 %, Rare module 0.1 %, gems 4 %, medals 2 %, reroll shards 3 %, module shards 4 % (3 of one type), otherwise coins (86.5 %). Daily caps: 20 gem finds, 10 medal finds, 5 Common modules, 2 Rare modules; a capped reward pays coins instead. Reroll shards are half the tier’s shard amount (see Reroll shards and modules), rounded up.
- A Fetch coin find pays the smaller of your run’s coins so far per real second, and 0.2 % of your coins per minute over the last five real minutes (Fetch’s own coins left out), at least 1. No bonus multiplies it, and it pays nothing during Intro Sprint.
- **Bounty**: see Coin windows above.
- **Summon**: enemies spawned while it is active pay its cash bonus on top of their kill cash.

Chip levels are set on [Guardians](https://mytower.app/guardians); the [Guardian Path](https://mytower.app/paths/guardian) ranks their upgrades. Every chip’s rules and numbers are in the [Guardians](https://mytower.app/help/guardians.md) reference.

## Coins per hour

Coins per hour (CPH) is coins per kill × kills per real hour, plus Coins / Wave and the wave-skip, Golden Combo and Fetch lumps. What moves it:

- Tier: the panel’s tier multiplier scales almost everything.
- Wave: the wave raises the cash an enemy pays, not its coins. Later waves still pay far more coins: more enemies spawn, more of them are elites and fleets, and you hold more coin perks by then. So it is generally worth taking a run as deep as it can go.
- Coverage: how many kills land inside Golden Tower, Golden Bot, Black Hole, Spotlight and Death Wave. Range, bot placement, weapon cooldowns and their sync all matter here.
- Real game speed: a wave is 26 seconds of spawning plus a 9 second gap in game time (**Wave Accelerator** shortens the gap). The real speed is not the number shown: shown 6.25 runs at 5.0 real, 5 at 4.0, 4 at 3.36, 3 at 2.76, 2 at 2.0, and below 2 at 1.07 × the shown speed.
- Wave skips, which pay without costing time.
- Kill speed: enemies that survive more than two waves pay half.

Why two runs of the same build differ: which perks are offered and when (the coin perks, the Golden Tower bonus perk, Black Hole duration, Death Wave quantity, the Coins / Max Health trade-off), wave skip luck, free upgrade luck (which also drives **Black Hole Digestor**), Critical Coin and Gilded Sniper rolls, where enemies die relative to the bots, the frame rate your device holds, and the coin panel quirk above. Use **Runs To Average** in the [Simulator](https://mytower.app/tools/simulator) to see the spread.

## Farming tier and wave

A higher tier multiplies coins by its tier multiplier and raises elite cell drops and boss, elite and fleet reroll shard drops, but its enemies are stronger, so the tower dies at an earlier wave. A lower tier lets the run go deeper, where the spawn rate (more kills a wave) and kill cash are higher. The best farm is the tier where tier multiplier × kills per real hour over the whole run, sprint included, is highest, and that depends on your build. Things that do not depend on the tier you farm:

- Kill cash grows with the wave the enemy spawned on, not the tier.
- Daily mission rewards follow the highest tier you have reached, not the one you play.
- Fleet module shards grow with wave; fleet reroll shards with tier.

The [Tier Recommender](https://mytower.app/tools/tier-recommender) compares your tiers, [Spawn Efficiency](https://mytower.app/tools/spawn-efficiency) compares cells and shards by tier, and the [Simulator](https://mytower.app/tools/simulator) plays a run at each tier you want to test. Your past runs are on [Farm](https://mytower.app/farm).

## Cash

A run starts with 80 cash plus the **Starting Cash** lab. A kill pays:

1. The base for the wave the enemy spawned on: 1 + one per 10 waves up to wave 199, then 10 + one per 20 waves (so 20 at wave 199, 335 at wave 6500).
2. × the type: Basic 1, Fast, Ranged and Protector 1.5, Boss 5, Tank and every elite and fleet enemy 3.
3. × **Cash Bonus**, × Golden Tower while it is active, × the **Enemy Balance** card, × the Summon chip for a summoned enemy.

**Cash Bonus** is (the **Cash Bonus** workshop row + the Generator modules’ Cash Bonus substats) × the **Cash Bonus** relics × the **Cash Bonus** lab × the **Cash** card × the **Cash Bonus +** enhancement × the Vault’s Cash node × the **Cash Bonus** perk.

Each new wave after the first also pays **Cash / Wave** × **Cash Bonus**, where Cash / Wave is (the workshop row × the **Cash / Wave** lab + the Generator substats) × the Vault’s node × the **Cash / Wave (no kill cash)** trade-off perk. That perk multiplies Cash / Wave by 12 and stops all kill cash. Intro Sprint does not stop cash.

In a Dissonance run with Utility disabled, the run keeps its starting cash but earns no more cash, and no kill or wave coins.

## Interest

Each new wave after the first pays interest: the cash you hold × the interest percentage, but never more than the cap.

- Interest percentage: (the **Interest / Wave** workshop row × the **Interest** lab + the Generator substats) × the Vault’s node × the **Interest** perk × the **Cash Bonus +** enhancement.
- Cap: the **Max Interest** lab × the **Cash Bonus +** enhancement.
- Holding cash past cap ÷ interest percentage earns nothing more. That level is what the Simulator’s **Keep Max Interest** keeps in hand.
- Skipped waves pay interest too, compounding (see Wave skip payouts).

Cash held also matters to **Project Funding**, whose damage grows with the log10 of your cash. The game calls it the number of digits, but it grows smoothly: there is no jump at 10, 100 or 1,000 (see [Tower stats](https://mytower.app/help/tower-stats.md)).

## In-run upgrades

Inside a run, cash buys levels on the workshop rows, starting from your workshop levels. The price of a purchase depends on how many levels the row has already gained this run, and levels from free upgrades count. So a row free upgrades have raised costs more to buy. Prices restart each run.

- The in-run caps are the workshop’s max levels. **Damage**, **Health** and **Health Regen** stop at 6000 for purchases; **Infinity Threshold** raises their cap for free upgrades only.
- A **Free Upgrades** mastery lock only marks the row; you can still buy it.
- In a Dissonance run, the disabled category’s rows cannot be bought.
- The buy multiplier (×1, ×5, ×10, ×100 or Max) buys that many levels at their summed price.

Two utility rows matter most for pushing: **Enemy Health Level Skip** (EHLS) and **Enemy Attack Level Skip** (EALS), together ELS. They slow the growth of enemy health and attack (see [Enemies and waves](https://mytower.app/help/enemies-and-waves.md)), and they climb only as fast as your cash and free upgrades let them.

- The Simulator buys with cash only when **Spend Cash On Affordable Upgrades** is ticked: before each new wave, cheapest level first. **ELS Only** buys whichever of EHLS and EALS is cheaper. See [In-Run Upgrades](https://mytower.app/help/simulator.md).
- Otherwise EHLS and EALS rise in the Simulator only with the run’s free upgrades. It never reads the wave thresholds you record.
- The paths and enemy tools read those recorded thresholds: [Advanced Enemy Stats](https://mytower.app/tools/enemy-stats/advanced) can fill them from a Simulator run with **Fill From Simulator**.

## Free upgrades

Each category (attack, defense, utility) has a free upgrade chance: (its **Free Attack Upgrade**, **Free Defense Upgrade** or **Free Utility Upgrade** workshop row + the Generator main substat + the assist substat × its efficiency + the **Free Upgrades** card) × (1 + the Vault node) × the relic × the **Free Upgrades +** enhancement, plus each copy of the **Free Upgrade Chance** perk, scaled the same way.

- From wave 2, each new wave rolls once per category, plus once more for every wave skipped on the way.
- A chance over 100 % gives the whole hundreds as sure hits, then one roll on the rest (250 % is 2 sure hits and a 50 % roll).
- A hit picks a random upgrade of that category and raises it one level, re-picking until it finds one that is unlocked, not locked by the **Free Upgrades** mastery (card equipped and mastered), below its cap and, with **Black Hole Digestor** equipped, not **Range**. If none qualifies, the hit is lost.
- **Free Upgrades Mastery** sets how many rows you may lock, shared by all three categories. Locking rows you do not need steers hits to the ones you do.
- **Black Hole Digestor** multiplies kill coins for the wave by 1 + its value for every hit that wave, including hits that found nothing to raise. It resets each new wave.

Watch them land in the Simulator’s **Workshop** tab. The [BHD Enhancement Path](https://mytower.app/paths/blackhole-digestor) ranks the upgrades that feed the Digestor.

## Cells

Only the elites Vampire, Scatter (the parent, not its children) and Ray drop cells. Each one rolls a whole number in the tier’s range, which rises with the tier; the [elite spawn table](https://mytower.app/data/spawns/elite) lists each tier’s range. Then:

1. × the **Cells / Kill Bonus** enhancement.
2. × the **Death Wave Cells Bonus** lab (+10 % a level) if Death Wave has tagged the elite.
3. × 0.2 during Intro Sprint.
4. × **Golden Bot+**’s bonus cells if the elite dies inside the Golden Bot’s range (or a Gilded Sniper hit while the bot is attacking), with Golden Bot+ unlocked and every bot unlocked; × **Bot Bot+**’s **Maximum Power** as well if it is inside Bot Bot’s range too.
5. + the **Cells** card’s flat amount, then × its mastery (**Cells Mastery**).

Skipped waves copy the last wave’s cells × 1.1. Cells per hour by tier is on [Spawn Efficiency](https://mytower.app/tools/spawn-efficiency); what cells buy is on [Lab Speedup Costs](https://mytower.app/data/lab-speedup-costs).

## Reroll shards and modules

The tier’s shard amount grows with the tier, from 1 at T1 to 105 at T24.

- Boss: 15 % chance of reroll shards (the tier’s amount + the **Reroll Shards** lab), only when no reroll drop has happened in the last 5 waves. Separately it rolls a module: Rare at 0.5 % + the **Rare Drop Chance** lab, else Common at 2 % + the **Common Drop Chance** lab + the Vault node. A Common boss module stops boss module drops for the next 4 waves; a Rare one does not. Bosses that Basic’s Ultimate spawns drop modules the same way.
- Elites (Vampire, Scatter, Ray): with the **Cash** card equipped and mastered, the **Cash Mastery** lab’s chance of the same reroll shard drop as a boss.
- Fleets (Saboteur, Commander, Overcharge): every kill drops something, module shards of a random type (more the later the wave it spawned on) or reroll shards (more the higher the tier). The [fleet drop table](https://mytower.app/data/spawns/fleet?tab=drops) has the chances and module shards by wave, and the [fleet spawn table](https://mytower.app/data/spawns/fleet) the reroll shards by tier.
- Recovery packages: with the **Recovery Package Chance** card equipped and mastered, the **Recovery Package Chance Mastery** lab’s chance of a Common module per package.
- A reroll shard drop from a boss, elite or fleet starts the 5-wave wait on boss reroll drops.
- Bosses and recovery packages drop no modules while you hold 350. With auto-shatter on, a dropped Common pays 5 module shards and a Rare 10, plus the **Shatter Shards** lab’s percentage.
- No module or reroll shard drops during Intro Sprint. A skipped boss wave still rolls its boss’s drops.

Shards by tier are on [Spawn Efficiency](https://mytower.app/tools/spawn-efficiency); the [Module Shard Optimizer](https://mytower.app/paths/module-optimizer) ranks where shards go.

## Gems

- Ads: 6 gems a claim, at most 60 claims a day, plus a once-a-day 20 gem ad. **Disable Ads** makes them instant. The Vault’s **Ad Gem Stacking** banks claims between check-ins; it does not raise their value.
- Daily missions: 3 gems each.
- The floating gem block in a run: if 11 minutes have passed since you last claimed one, a 10 % chance every 10 real seconds from wave 10; otherwise a 10 % chance every real minute once 30 minutes and 400 waves have passed since your last claim. At most 10 a run.
- Fetch finds, tournaments, weekly and guild boxes, event passes and the guild season’s leftover tokens (5 tokens for 1 gem).

The [Gem Rush Calculator](https://mytower.app/tools/gem-calculator) prices lab speedups in gems; [Deals](https://mytower.app/data/deals) compares the shop’s offers.

## Medals, stones, keys and bits

- Medals: event missions, weekly mission boxes and Fetch finds (at most 10 finds a day). Spent on bots and in the event shop, where each conversion track (gems, stones, module shards) costs 40, 65, 90, 130, 175 and 230 medals for its first six purchases in an event, then 380 each.
- Stones: tournaments, weekly mission boxes, the event shop, milestones and packs. Spent on ultimate weapons, card masteries, assist modules and the bots’ plus upgrades.
- Keys: Legend and Mythic tournaments only. Spent on the Vault.
- Bits: guild boxes and the guild store. Spent on guardian chips.

The [Resource Planner](https://mytower.app/tools/resource-planner) shows when you can afford what you want with each of these, and [Resource Paths](https://mytower.app/paths/resource) ranks the best coin, medal, stone and key upgrades.

## Daily missions and guilds

- Daily missions: 2 new every 8 real hours, up to 8 waiting (a new pair is lost if the queue is full). Each pays coins, module shards and 3 gems.
- Mission coins follow the highest tier you have reached, with no multiplier of any kind: 10 billion at T22, 50 billion at T23, 100 billion at T24.
- Mission shards: the tier’s shard amount (see Reroll shards and modules) + 1 a level of the **Daily Mission Shards** lab (50 levels), so 155 at T24 with the lab maxed.
- The **Reroll Daily Mission** lab lets you reroll a mission for 5 gems; a Vault node makes rerolls free.
- Weekly boxes: every 5 missions in a week opens one, 7 in all. Each adds to your guild’s weekly pool, which opens guild boxes at 100, 250, 500 and 750.
- Guild seasons last 8 weeks. The guild store sells gems, module shards, cells and bits for tokens; leftover tokens turn into gems at 5 to 1 when the season ends.

## Tools for income

- [Income Breakdown](https://mytower.app/tools/income): your daily income of every currency from every source, runs, missions, ads, tournaments, events and guild.
- [Resource Planner](https://mytower.app/tools/resource-planner): when you will afford your targets.
- [Resource Paths](https://mytower.app/paths/resource): which upgrade raises income most for its cost, with a payback view.
- [Spawn Efficiency](https://mytower.app/tools/spawn-efficiency): cells and shards by tier.
- [Tier Recommender](https://mytower.app/tools/tier-recommender): which tier to farm.
- [Cost Breakdown](https://mytower.app/dashboards/costs): what your targets cost in total.
- [Simulator](https://mytower.app/tools/simulator): a full run of your build, with coins and cells per hour.
