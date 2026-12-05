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
