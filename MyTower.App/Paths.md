# MyTower.app — Paths

**Source theme:** Ranked upgrade paths  
**Inspection date:** 2026-12-05  
**Coverage:** Four individual path pages directly identified; the broader route catalogue remains incomplete.

## What Paths are for

MyTower describes Paths as ranked upgrade paths for Labs, Stones, Bots, Modules, and Workshop, tailored to the player's stats.

Source: https://mytower.app/

## Lab Damage Path

The inspected Lab Damage Path evaluates a selected damage source against a selected target using the current build plus candidate upgrade steps.

### Configuration dimensions

- Run mode: Farm or Tournament
- Tier
- Damage source: Chain Lightning, Smart Missiles, Inner Land Mines, or Poison Swamp
- Target: All Enemies (AoE) or Single Target
- Dimension Core assumed (needed to hit the initial target)
- Enemy distance (m)
- Game FPS: 60 or 120
- Final game speed
- Optimize by: Time or Gems
- Lab speedup
- Starting point: Current save or Start from zero
- Workshop: Current workshop or Maxed workshop
- Stop at: Max or Target
- Use enemy stats
- Re-split module shards
- Keep substat slots
- Respect lab unlocks
- Cap lab coin cost
- Show $
- Run limit: Batch or Budget; number of steps/runs

### Ranking method

For each step, the page tries every enabled upgrade under Evaluated upgrades using the current simulated build. It scores each candidate by:

`score = gain / cost`

It selects the best-scoring next step, applies it to the simulated build, and repeats until no candidate produces gain or the run limit is reached. Skipped upgrades are listed with reasons. Some upgrades are evaluated as multi-level jumps or bundles when several levels or combined upgrades are needed to produce an effect.

The algorithm is one-step greedy: the best next purchase at each step is not necessarily the best total plan for a fixed whole-budget.

### Enemy-stat evaluation

With Use enemy stats enabled, the path compares the build's damage to enemy health at the scenario's end wave. A damage increase is translated into an estimated enemy-health wave, with EHLS taken into account. The path scores progress by the additional waves reached as a percentage; partial progress toward the next wave's health is counted. EHLS upgrades can score by moving the wave even without directly adding damage.

With Pulsar Harvester, configured enemy level-downs are applied to enemy health levels. When Use enemy stats is off, level-downs do not affect damage evaluation because the damage step is not being compared against enemy health.

### Assumptions and limitations

- Research times are added one lab after another; running labs in parallel is not modelled.
- Every perk not banned is counted at its maximum copies.
- Workshop is treated as maxed unless Current workshop is selected.
- EHLS and Battle Condition labs are evaluated only when Use enemy stats is enabled.
- Perk labs are evaluated only in Farm mode.
- Labs locked by tier progress are excluded when Respect lab unlocks is enabled.
- Attack Speed and EHLS can be proposed as the smallest positive-impact jump where one level alone has no modeled gain.
- The page explicitly calls the output a suggestion/starting point, not a rule.

Source: https://mytower.app/paths/lab-damage

## Lab EHP Path

The page displays defensive build context including:
- Maximum Tower HP
- Damage reduction
- Enemy modifier
- Total EHP
- Workshop Enhancements
- Dissonance defense bonus
- Relics and Vault levels
- Analyzed labs and current levels
- Locked/not-owned dependency states
- Other labs marked as not ranked when the path has no modeled EHP effect

It warns that the path is a heuristic starting point, not advice or the final answer. Imported save data or accurately completed input sections are needed for useful recommendations.

Source: https://mytower.app/paths/lab-ehp

## Stone EHP Path

The page shows defensive context and stone levers, including:
- Armor, Generator, and Core assist module main/substat effects
- Health Mastery and Extra Defense Mastery unlock states
- Ultimate Weapon unlocks and UW+ dependencies
- Defense/health relics and Vault levels
- Max Tower HP, damage reduction, enemy modifier, total EHP

It labels itself a heuristic, not advice. Some candidate levers are marked locked because the corresponding module/card/UW is not owned.

Source: https://mytower.app/paths/stone-ehp

## ILM+ Path

The ILM+ page exposes a specific burst-damage planning table.

### Inputs and configuration

- Start Damage level
- Start Plus level
- ILM+ unlock cost
- Reset overrides / Refresh from save
- Core substats: Damage and Quantity, primary and assist slots
- Substat efficiency
- Burst scenario: Precharge (s), Total mine hits, Precharged mines, Mine spacing (s), Chrono Jump lab

### Output columns

- Step number
- Upgrade
- Levels (Damage/Plus)
- Stones for step
- Total stones
- Mine damage
- Plus per second
- Burst multiplier
- Total damage
- Delta (%)
- ROI per stone

The page's displayed example reports 500 stones for the Unlock step and shows subsequent Damage-level costs of 5, 11, 17, and 23 stones in the first four upgrades. Those are one displayed scenario, not a general price schedule.

Source: https://mytower.app/paths/ilm-plus

## Other path families and named planners

The homepage advertises paths for Labs, Stones, Bots, Modules, and Workshop. The Ultimate Weapons Help article also names:
- UW Plus Path
- Spotlight Coverage Path

A full route list for Bot, Module, Workshop, and other Stone/Lab paths was not established in this inspection. Do not infer that the four identified pages are the entire catalogue.

## Interpretation

- Preserve the path's scenario, save state, equipped items, selected target, time/gem optimization, and budget.
- Treat rankings as model output under stated assumptions, not universal upgrade advice.
- A gain/cost greedy order is not equivalent to a globally optimal whole-budget plan.
- Keep locked/not-owned and unmodeled upgrades separate from upgrades with zero value.


## Other path families and Help-referenced paths

MyTower's home page describes ranked paths for Labs, Stones, Bots, Modules, and Workshop, tailored to player stats. The home page establishes these categories, but not their individual route names.

The Ultimate Weapons Help article explicitly names:
- UW Plus Path: orders Plus levels.
- Spotlight Coverage Path: orders Spotlight Angle and Quantity for field coverage.

These are confirmed Help references; the individual path interfaces were not directly inspected in this pass.

The prior inventory also records Bot Paths and Module Paths as named discovery leads, but their exact routes and configurations remain unverified. Do not invent a slug or imply a direct inspection.

## Lab Damage Path — algorithm details

The page says each step tries the upgrades enabled under Evaluated upgrades from the current running build, evaluates gain divided by cost, then picks the best next step. It repeats until no upgrade gains anything or the configured Run for limit stops it.

Some upgrades only become useful after multiple levels or in combination. For those, the path may offer a multi-level jump or bundle as a single step, showing its parts. The page explicitly warns that the best next purchase at each step is not necessarily the best plan for a whole budget.

A step is evaluated by percent damage gain, or by waves gained when Use enemy stats is enabled.

### Damage-path assumptions explicitly stated by the page

- Research times are summed one lab after another; parallel lab slots are not modelled.
- Every perk not banned counts at its maximum copies.
- Workshop is treated as maxed unless Current workshop is selected.
- Berserker and Demon Mode Masteries are considered always active when owned and equipped; Energy Net Mastery is always active for Bosses when owned and equipped.
- Amplifying Strike is treated as always active at high waves.
- Other upgrades with regular cadence are scaled by uptime and/or coverage.
- Amp Bot contribution is based on uptime and field coverage, with additional value when Bot Bot overlaps; Amp Bot+ and Flame Bot+ are treated similarly.
- This is a peak end-of-run damage model and is labelled as a heuristic, not advice.

Source: https://mytower.app/paths/lab-damage

## Lab EHP Path — visible model inputs

The page displays Max Tower HP, Damage reduction, Enemy modifier, and Total EHP, and says it pulls values from the save. It lists current Workshop Enhancements, Dissonance, Relics + Vault, and analyzed labs. It can mark inputs as locked because an UW is not owned, not analyzed, or requiring enemy stats.

The page explicitly warns that this is a heuristic starting point, not the answer.

Source: https://mytower.app/paths/lab-ehp

## Remaining path coverage

- No complete route list was recovered for Bot, Module, Workshop, or other Lab/Stone path variants.
- UW Plus Path and Spotlight Coverage Path are Help-confirmed names only; their own configuration and outputs need direct inspection.
- No general formula for every path family should be inferred from the Lab Damage Path algorithm.


## Stone EHP Path

Route: https://mytower.app/paths/stone-ehp

The page computes a defensive build snapshot from current upgrade levels and equipped items. It displays:
- Max Tower HP
- Damage reduction
- Enemy modifier
- Total EHP
- Workshop Enhancements
- Dissonance defense bonus by tier
- Relics and Vault levels
- Analyzed stone levers and locked prerequisites

The visible analyzed levers include Armor assist main/substat efficiency, Generator/Core assist substat efficiency, Health Mastery, Extra Defense Mastery, UW unlocks, UW+ levels, and assist-module rarity caps. Some entries are locked when a required module/card/UW is not owned.

The page labels its result as a heuristic starting point, not advice. It requires an imported save or accurately completed input sections.

Source: https://mytower.app/paths/stone-ehp

This is a different path objective from Lab EHP: it evaluates stone levers rather than ranking lab research.


## Inner Land Mines Plus Path

Route: https://mytower.app/paths/ilm-plus

This path models Inner Land Mines damage and ILM+ burst output. Its visible inputs include:
- Start Damage level (0–35)
- Start Plus level and ILM+ unlock cost
- Damage and Quantity Core substats (primary and assist)
- Substat efficiency
- Burst scenario: precharge seconds, total mine hits, precharged mines, mine spacing, Chrono Jump lab

Its ranked output includes upgrade type, Damage/Plus levels, per-step and cumulative stones, mine damage, Plus per second, burst multiplier, total damage, percent delta, and ROI per stone.

The inspected default snapshot reports start damage 90 at D0 with Plus locked, a 500-stone unlock, and a 50-step path totaling 39.89K stones. It reports a modeled burst multiplier of ×10,087.2 across 9 mines and final damage 92.99M. These are outputs for the page's default/example configuration, not universal game constants.

Source: https://mytower.app/paths/ilm-plus

The page demonstrates that at least one UW Plus path is a scenario model with explicit burst assumptions and ROI output. It must not be conflated with the general Lab Damage greedy research path.

## Path page recheck — additional visible state and controls

Rechecked on 2026-12-05:
- https://mytower.app/paths/lab-damage
- https://mytower.app/paths/lab-ehp
- https://mytower.app/paths/stone-ehp
- https://mytower.app/paths/ilm-plus

### Lab Damage Path — visible build snapshot

The indexed result shows a scenario of Farm, T17, target Overcharge, with enemy stats off, 120 FPS, and final game speed ×2.5. It displays a starting Damage/proc DPS value, a build snapshot, Workshop state, counted perks, Relics + Vault, Dissonance bonuses, Lab Speed, Lab Coin Discount, lab-speed relics, and gold boxes.

The visible damage multiplier breakdown includes Base hit, Shock, Spotlight, Bots, Super Tower, Target bonuses, and Smite. The page separates upgrades the path may buy under Evaluated upgrades from parts of the build it reads but never buys. The displayed values are one indexed build snapshot, not default constants for every player.

The control surface includes Batch/Budget run modes and a configurable number of steps/runs. The path only produces its ranked result after Run; an uncomputed page snapshot must not be represented as a completed recommendation.

### EHP path interpretation

The indexed Lab EHP and Stone EHP pages both label their output as a heuristic starting point, not advice or the answer. Their displayed defensive summaries include Max Tower HP, damage reduction, enemy modifier, and Total EHP. Locked/not-owned and unanalyzed inputs are surfaced explicitly, including missing modules/cards/UWs and labs requiring enemy stats.

For Stone EHP, visible stone-lever dependencies include Armor, Generator, and Core assist module effects; Health and Extra Defense Masteries; UW unlocks and UW+; relics; and Vault. Do not treat a locked lever as a zero-value evaluated purchase.

### ILM+ path snapshot boundary

The visible ILM+ page snapshot reports a 500-stone unlock, a 50-step plan totaling 39.89K stones, a modeled burst multiplier ×10,087.2 across 9 mines, and final damage 92.99M. These values belong to the page's displayed scenario and must not be copied as general upgrade prices or universal damage values.

Sources: the four route URLs above. These are page snapshots and declared UI behavior; they do not independently validate game mechanics.

## Lab Damage Path — expanded evaluation contract from current indexed page

A further indexed extraction of https://mytower.app/paths/lab-damage makes the selected-weapon evaluation windows more explicit:

- Chain Lightning is evaluated as damage per second: cast frequency at the selected final game speed and frame rate multiplied by damage per hit.
- Smart Missiles are evaluated as damage over the enemy window configured by the user.
- Inner Land Mines are evaluated as one burst using the configured mine count/charge scenario.
- Poison Swamp is evaluated using the configured poison tick count.
- The page evaluates the selected damage source against the selected target; source-specific labs, overall damage labs, applicable bot labs, and module labs for the equipped module/substats can enter the candidate set.
- Enemy-specific labs are evaluated only when that enemy is selected as the single target.
- Enemy Level Skip and Battle Condition labs are evaluated only when Use enemy stats is enabled; perk labs are evaluated only in Farm mode.
- Cost is research time at the configured lab speed or gems to rush it. Coins are not included in the cost score, although Cap lab coin cost can exclude steps above the selected coin cap.
- The page explicitly describes the path as greedy/local optimization, not a global whole-budget optimum.

With Use enemy stats enabled, the page maps a damage gain to the enemy-health wave that the build can keep up with at the selected end wave, using the enemy health table and EHLS. It counts partial progress toward the next wave. Pulsar Harvester leveldowns are applied to every enemy in the selected scenario. With Use enemy stats disabled, those leveldowns do not affect the damage evaluation.

The page also describes its end-of-run/peak model assumptions: Berserker and Demon Mode Masteries are considered active when owned and equipped; Energy Net Mastery is considered active for Bosses when owned and equipped; Amplifying Strike is treated as active at high waves; other regularly recurring effects are scaled by uptime and/or coverage. These are model assumptions declared by MyTower, not statements that the effects are permanently active in every actual run.

Source: https://mytower.app/paths/lab-damage (indexed page rechecked 2026-12-05). Preserve these assumptions with any ranking or exported result.

## Lab EHP Path — interpretation of not-ranked entries

The indexed Lab EHP page distinguishes analyzed inputs, locked dependencies, and upgrades labelled not ranked because they have no modeled EHP effect. Examples of the latter include damage-only UW/lab entries, coin bonuses, Bot cooldown/duration upgrades, many card Masteries, and several Battle Conditions. This is a model-scope label, not evidence that an upgrade has no value in all gameplay objectives.

The page displays numerous current-level inputs as not analyzed and separately marks some as locked (for example, a UW not owned or a module/card not equipped). Keep these states distinct:
- **not analyzed** = the page has not evaluated that input in the shown state;
- **locked** = a prerequisite is missing;
- **not ranked / no modeled EHP effect** = excluded from this path's EHP objective, not globally useless.

Source: https://mytower.app/paths/lab-ehp (indexed page rechecked 2026-12-05).
## Bot model evidence cross-reference — 2026-12-05

The current Lab Damage Path page explicitly includes Bot uptime and field coverage in its damage evaluation:
- Amp Bot is weighted by the fraction of time it is active and the fraction of the field its Range covers.
- Additional value is counted where Bot Bot overlaps with Amp Bot.
- Amp Bot+ and Flame Bot+ are evaluated using the same uptime/coverage approach.
- The path treats recurring effects by uptime and/or coverage rather than assuming every timed effect is permanently active.

The Lab EHP Path separately lists Flame Bot, Thunder Bot, Golden Bot, Amplify Bot, and Bot Bot cooldown/duration research as not ranked because it has no modeled EHP effect in that path. This is an objective-specific exclusion, not a global judgement of usefulness.

Sources:
- https://mytower.app/paths/lab-damage
- https://mytower.app/paths/lab-ehp

## Clarification: not-ranked is not zero-value

The Lab EHP page's "not ranked (no modeled EHP effect)" label means the candidate is outside the defensive objective as modelled by that page. It must not be translated into "useless", "no effect in game", or "zero value" for damage/economy objectives. Likewise, "not analyzed" and "locked" are separate page states.


## TheTowerSDK Effective Paths implementation cross-check — 0.14.1 — 2026-12-06

The pinned SDK implementation was inspected in:
- `src/mechanics/effective-paths/planner.ts`
- `src/mechanics/effective-paths/edamage-plan.ts`
- `src/mechanics/effective-paths/edamage-model.ts`
- `src/mechanics/effective-paths/ehp-plan.ts`
- `src/mechanics/effective-paths/path-display.ts`

These files implement a port of the community Effective Paths workbook. They are useful for understanding a related optimization model, but they are **not MyTower's source code** and do not prove that MyTower uses identical internals.

### Planner algorithm comparison

| Dimension | MyTower Lab Damage Path (indexed page evidence) | TheTowerSDK Effective Paths planner |
|---|---|---|
| Candidate evaluation | Tries enabled upgrade candidates from the current simulated build | Evaluates each eligible next level against current levels |
| Gain | Damage gain or estimated waves gained when enemy stats enabled | Difference between candidate evaluation and current whole-model value; some candidates can use a relative-gain override |
| Cost | Research time or gems; coins can act as an eligibility cap | Variant-specific cost function: time, coins, stones or other supported currency |
| Ranking | Page states gain / cost | Default score gain / denominator; optional relative-gain ranking and ranking-cost override |
| Iteration | Applies best next step and repeats | Applies best score, then re-evaluates the settled state |
| Stopping | No positive gain or configured run limit | No valid candidate, requested step limit, or all upgrades capped |
| Optimality | Explicitly described as greedy/local, not a whole-budget optimum | Explicitly described as greedy and not globally optimal |

The two descriptions share a greedy next-step structure. That does not prove equivalence of their candidate lists, input state, evaluation formula, costs, tie-breaking, or final recommendation.

SDK planner details worth preserving:
- It uses an explicit `evaluate` and `cost` function; the generic planner does not itself define what eHP/eDamage/eEcon means.
- It can reject candidates as capped, unavailable/withdrawn, unpriced or unevaluable, and can report skip reasons.
- Its default tie behavior keeps the earliest candidate unless a later score is strictly greater (with optional soft tie margin).
- It recomputes the settled whole-model value after purchase instead of carrying forward a candidate's priced estimate. This matters when a candidate evaluation uses a special shadow/override.
- A missing or non-finite score is treated as unevaluable; it should not silently become a free/zero-cost candidate.

### SDK eDamage model is a separate workbook model

The SDK's documented eDamage composition is:

`eDamage = Base × (Crit × BulletDmgMulti × Spotlight + UWs × UWCrit) × Slow`

The source explicitly explains:
- Bullet damage and Ultimate Weapon damage are added as separate damage sources, not multiplied together.
- Spotlight coverage multiplies the bullet component, not the UW component.
- Slow scales the combined result.
- The effective-damage model includes module main/assist stats, substats, unique effects, cards, perks, Dissonance, Workshop Enhancements, Vault key levels, and weapon-specific calculations.

MyTower's Lab Damage Path page describes its own selected-source evaluation windows (Chain Lightning DPS, Smart Missiles over a configured enemy window, ILM burst, Poison Swamp ticks) and can optionally compare damage to enemy health at an end wave. Do not substitute the SDK's full workbook eDamage composition for MyTower's selected-UW Lab Damage objective. They answer related but different questions.

### SDK eHP path scope

The SDK's `ehp-plan.ts` uses a shared planner and a separate `computeEffectiveHealth` model. Its variants determine eligible upgrades and whether cost means lab time, lab coins or stones. This supports the general separation between:
- the objective function (what state is valued),
- candidate eligibility and unlock requirements,
- the cost/currency model,
- the greedy planner that chooses the next step.

It does not validate every MyTower EHP value, ranking or not-ranked state. MyTower's direct EHP page observations remain the evidence for MyTower's UI and stated model scope.

### Reconciliation rules

1. Compare MyTower and SDK only after aligning save/build state, selected objective, tier, run mode, target, enemy stats, perks, module/substats, Vault, Workshop, unlocks and currency.
2. Compare a single candidate's before/after value and its exact cost before comparing a multi-step path. Greedy paths can diverge after the first differing pick.
3. Preserve MyTower's own warnings: peak/end-of-run heuristic, assumptions about always-active Masteries/Amplifying Strike, and uptime/coverage estimates for recurring effects.
4. Do not describe a greedy output as globally optimal or as guaranteed in-run performance.
5. Keep MyTower's not-ranked/locked/not-analyzed states distinct from zero gain.

**Disposition:** the SDK cross-check confirms a similar greedy planner architecture but not identical implementation. MyTower's Path page snapshots remain the primary evidence for MyTower behavior; SDK formula code is a separate, version-pinned comparison source.


## Tower Hub planner comparison — 2026-12-07

Tower Hub's current Resources page describes **Tower Advisor** as a personalized tool that uses a player's stats to provide Ultimate Weapon and lab advice with ROI-ranked upgrade paths, alongside a Run Tracker. Its Tools directory separately lists community tools including **Effective Paths**, described as evaluating the current build and suggesting next upgrades. These are two distinct entries: Tower Hub's own Advisor and a community Effective Paths tool linked by Tower Hub. Do not treat them as one implementation.

### Planner comparison

| Dimension | MyTower Paths | TheTowerSDK 0.14.1 Effective Paths | Tower Hub Tower Advisor / community Effective Paths listing |
|---|---|---|---|
| Inputs | MyTower pages expose build state, scenario controls and selected upgrades; exact options vary by path | Typed inputs and source data for damage, lab, UW and economy calculations | Tower Advisor uses player stats; the directory does not expose its full input schema |
| Ranking | MyTower Lab Damage Path documents one-step greedy gain/cost selection and repeat | SDK ports named Effective Paths formulas and path calculations; source comments preserve sheet grouping/assumptions | Tower Advisor says ROI-ranked; community Effective Paths says it evaluates current build and suggests next upgrades |
| Scope | Labs, Stones, Bots, Modules, Workshop and other paths identified across MyTower route inventory | Formula/planner support across multiple domains, but not proof of MyTower's implementation | Public summary confirms UW/lab advice for Advisor; full scope of the community tool is not exposed in the directory text |
| Output detail | MyTower pages show ranked steps, skipped candidates and reasons where inspected | SDK functions expose numeric calculation contracts; not a UI page capture | No complete result schema, ranking formula or stopping rule exposed in current Tower Hub directory/Resources text |
| Equivalence | MyTower-specific behavior | Similar planner/formula family, not identical implementation evidence | Related product/function only; no formula equivalence established |

### Reconciliation

- The SDK cross-check already documented in this file supports a similar greedy planner architecture for the inspected MyTower Lab Damage Path, but it does not establish identical ranking behavior for every MyTower path.
- Tower Hub's Tower Advisor confirms another account-personalized ROI path adviser exists. Its public directory summary is not enough to reproduce its formula or ranking details.
- Tower Hub's community Effective Paths link is a separate third-party tool listing; it should not be merged with Tower Advisor or the pinned SDK package.
- The exact MyTower route catalogue remains incomplete. Bot Paths and Module Paths are still discovery leads with no verified route slugs/configurations in the current capture.

Sources: [Tower Hub Resources](https://www.tower-hub.com/resources) · [Tower Hub Tools](https://www.tower-hub.com/tools) · [SDK Effective Paths source directory](https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/effective-paths).
