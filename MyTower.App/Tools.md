# MyTower.app — Tools

**Source theme:** Calculators, planners, simulators, and visualizers  
**Inspection date:** 2026-12-05  
**Coverage:** Expanded tool/feature inventory; not every interactive tool has been inspected directly.

## What the Tools section is for

MyTower describes Tools as calculators and planners for game systems, plus visualizers that show how range, synchronization, and spawns work.

Source: https://mytower.app/

## Directly inspected tools

### Gem Calculator

Inputs:
- Duration: days, hours, minutes, seconds
- Gold Boxes

Outputs:
- Gem cost to skip the entered duration
- Gem Rush efficiency
- Cost multiplier
- Raw cost before Gold Box reduction

The page labels the Gold Box effect as +1.5% per Gold Box. Its displayed relationship is:

- Gem Rush efficiency: 1.0000× at the displayed zero-box state, increasing by 1.5% per Gold Box.
- Cost multiplier: reciprocal of efficiency, shown as `1 / efficiency`.
- Raw cost: the cost before Gold Box reduction.

Do not infer an undocumented rounding rule or the full cost formula from this interface label alone.

Source: https://mytower.app/tools/gem-calculator

### Enemy Stats — Advanced

The tool has Wave Thresholds and Stats views. Save autofill pulls:
- Labs
- Workshop Enhancement and wave-1 upgrade levels
- Relics
- Vault
- Generator module substats (main and assist)
- Substat efficiency

Wave Thresholds records EHLS/EALS upgrade counts at the start of specific waves. The interface has bulk ±1 / ±10 controls and a Fill action to estimate intermediate values between rows. The page explicitly frames this as a way to simulate per-wave skip rates.

Source: https://mytower.app/tools/enemy-stats/advanced?from=lab-ehp-path

### Ultimate Weapon Timing and Simulator

The Ultimate Weapons Help article documents these timing views:
- Sync Visualizer: draws weapon cycles over a run.
- Perma view: checks continuous uptime in conjunction with Galaxy Compressor and Multiverse Nexus.
- MVN Cooldown view: calculates the shared cooldown for the build.

Simulator tabs/views:
- Ultimate Weapons
- Timers
- Layers
- Inspect
- Events
- Results

During a run, the interface can display weapon activity/timers, toggle effect layers, inspect an enemy's Death Wave amplifier and Spotlight bonus, and log activations. Results include weapon activity and Damage Dealt.

Source: https://mytower.app/help/ultimate-weapons

## Additional tool features reported by MyTower community

A community announcement describing recent MyTower additions reports:
- Range Visualizer: inspect shockwave size, Black Hole coverage, Inner Land Mine placement, and enemy movement with multiple slows.
- Lab Planner: plan and chart upcoming labs.
- Profile comparison: compare a shared public profile with one's own tower.
- Run sharing from Farm Tracker.
- Upgrade level visualizations/graphs, with Spotlight graph given as an example.
- Fleet spawn/drop-rate tables and Elite spawn/drop tables.

These are useful inventory leads but the announcement is not a substitute for inspecting each live tool page. Exact route names, inputs, formulas, and edge cases remain to be captured.

Community discovery source: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new-features-and-changes-to-mytowerapp/

## Additional calculator/visualizer names referenced in Help

The Ultimate Weapons Help article names:
- SM Damage Calculator: works out a Smart Missile hit.
- Coverage: shows how much of the field the weapons cover.
- Golden Combo: works out the Golden Tower Plus coin/cash lump for a build.
- Spotlight Coverage Path: orders Spotlight Angle and Quantity for coverage.
- UW Plus Path: used to order Plus levels.

These names are source-confirmed mentions in Help. Their standalone routes and full interfaces were not individually inspected in this pass.

## Tool interpretation rules

- Record every input that affects a result.
- Distinguish a calculator's output from a game-measured result.
- A simulator is a model. Its outputs are not automatically proof that the game engine behaves identically.
- Preserve the tool's own assumptions, exclusions, and known limitations with any extracted result.
- A community announcement establishes that a feature was announced, not that its current implementation or formula has been verified.


## Perk Monte Carlo

The Perk Monte Carlo tool exposes these inputs:
- Trials
- Seed
- Target wave
- Intro Sprint end wave (0 = off)
- Standard Perks Bonus (0–25)
- Auto Pick Ranking (0–32)
- Waves Required (0–100)
- Perk Option Quantity (0–2)
- Priority list, bans, first perk, and graph picks

The page reports 34 perks in its priority/bans interface and runs a Monte Carlo simulation after Generate is selected.

Source: https://mytower.app/tools/perk-monte-carlo

The inspected page identifies the inputs and simulation purpose, but the exact sampling algorithm, random-number generator, confidence interval, stopping criteria, and output schema were not exposed in the indexed page text. Do not infer them.


## Gem Calculator

Route: https://mytower.app/tools/gem-calculator

Inputs:
- Days, Hours, Minutes, Seconds
- Gold Boxes
- Maxed labs (with reset and refresh-from-save actions)

Outputs:
- Gem cost to skip the entered duration
- Gem Rush efficiency
- Cost multiplier
- Raw cost before Gold Box reduction

The page states +1.5% efficiency per Gold Box. It presents efficiency and cost multiplier separately; do not replace the displayed output with a simplified formula unless validating the calculator's exact rounding and interaction rules.

## Advanced Enemy Stats

Route: https://mytower.app/tools/enemy-stats/advanced

The page provides Refresh from save and Reset to empty. Its Autofill pulls:
- Labs
- Workshop Enhancement + wave-1 upgrade levels
- Relics
- Vault
- Generator module substats (main + assist) and substat efficiency

It has Wave Thresholds and Stats views. Wave Thresholds records EHLS and EALS upgrade counts at the start of specific waves to simulate per-wave skip rates. The page provides bulk ±1 / ±10 adjustments for all EHLS and EALS values, plus Fill to interpolate intermediate rows.

Source: https://mytower.app/tools/enemy-stats/advanced?from=lab-ehp-path

## Perk Monte Carlo

The page's 34-perk priority/bans interface and Generate action are documented above. It exposes Trials, Seed, Target wave, Intro Sprint end wave, Standard Perks Bonus (0–25), Auto Pick Ranking (0–32), Waves Required (0–100), and Perk Option Quantity (0–2). The exact Monte Carlo sampling algorithm and output confidence/statistical treatment were not exposed in the page text.

Source: https://mytower.app/tools/perk-monte-carlo
