# MyTower.app — Paths

**Source theme:** Ranked upgrade paths  
**Inspection date:** 2026-12-05  
**Coverage:** Selected Lab and Stone paths inspected; catalogue incomplete.

## What Paths are for

MyTower describes Paths as ranked upgrade paths for Labs, Stones, Bots, Modules, and Workshop, tailored to the player's stats.

Source: https://mytower.app/

## Lab Damage Path

The inspected Lab Damage Path evaluates the damage of a selected weapon against a selected target using the current build plus each candidate upgrade step.

Visible configuration dimensions include:

- Run mode: Farm or Tournament
- Tier
- Damage source: Chain Lightning, Smart Missiles, Inner Land Mines, or Poison Swamp
- Target: All Enemies (AoE) or Single Target
- Enemy distance
- Game FPS and final game speed
- Optimize by Time or Gems
- Lab speedup
- Starting point: current save or start from zero
- Workshop: current or maxed
- Stop at Max or Target
- Use enemy stats
- Re-split module shards
- Keep substat slots
- Respect lab unlocks
- Cap lab coin cost
- Run limit / budget controls

The page explains that each candidate is evaluated by gain divided by cost. The path repeatedly chooses the best next step until no upgrade gains anything or the run limit stops it. Some upgrades are offered as multi-level jumps or bundles where a few levels or combined upgrades are needed for a payoff.

The page explicitly warns that each step is the best next purchase for its cost, which is not necessarily the best plan for the whole budget. It calls the result a suggestion/starting point, not a rule.

### Lab Damage Path assumptions and limitations

The inspected page states:

- Research times are added one lab after another; running labs in parallel is not modelled.
- Every perk not banned is counted at its maximum copies.
- Workshop is treated as maxed unless Current workshop is selected.
- Enemy level skip and battle condition labs are evaluated only with Use enemy stats enabled.
- Perk labs are evaluated only in Farm mode.
- Labs not unlocked by the player's tier progress are excluded when Respect lab unlocks is enabled.
- Attack Speed and Enemy Health Level Skip can be proposed as the smallest jump that has a positive impact, because one level may produce no gain in some scenarios.

Source: https://mytower.app/paths/lab-damage

## Lab EHP Path

The inspected Lab EHP Path displays build-derived defensive context such as:

- Maximum Tower HP
- Damage reduction
- Enemy modifier
- Total EHP
- Workshop Enhancements
- Dissonance defense bonus
- Relics and Vault levels
- Analyzed labs and their current levels
- Lock/not-owned states for dependencies

It also warns that the result is heuristic and a starting point, not the answer. It asks for an imported save or accurately completed input sections for useful recommendations.

Source: https://mytower.app/paths/lab-ehp

## Stone EHP Path

The inspected Stone EHP Path shows defensive build context and stone levers, including module assist substats, mastery unlock states, UW unlocks, and UW+ dependencies. The page similarly frames its result as a heuristic starting point.

Source: https://mytower.app/paths/stone-ehp

## Other advertised path families

The MyTower home page advertises paths for:

- Labs
- Stones
- Bots
- Modules
- Workshop

The full list of individual paths and their assumptions has not yet been inspected. Do not infer uninspected path behavior from the examples above.
