# MyTower.app — Tools

**Inspection date:** 2026-12-05  
**Coverage:** Publicly indexed tools and Help-referenced utilities. Interactive outputs were not all executable in the text reader; exact algorithm details are only recorded where the source exposes them.

## Purpose and categories

MyTower describes Tools as calculators and planners for game systems, plus visualizers for range, synchronization, and spawns.

Source: https://mytower.app/

## Directly indexed tools

### Gem Calculator

Route: https://mytower.app/tools/gem-calculator

Inputs:
- Days, Hours, Minutes, Seconds
- Gold Boxes
- Maxed labs
- Reset and Refresh from save actions

Outputs:
- Gem cost to skip the entered duration
- Gem Rush efficiency
- Cost multiplier
- Raw cost before Gold Box reduction

The page labels the Gold Box effect as +1.5% per Gold Box. It displays Cost multiplier as 1 / efficiency. The exact rounding and detailed cost conversion logic were not exposed by the indexed output.

### Enemy Stats — Advanced

Route: https://mytower.app/tools/enemy-stats/advanced

The page provides Refresh from save and Reset to empty. Autofill pulls:
- Labs
- Workshop Enhancement and wave-1 upgrade levels
- Relics
- Vault
- Generator module substats (main and assist)
- Substat efficiency

It has Wave Thresholds and Stats views. Wave Thresholds records EHLS/EALS upgrade counts at the start of specific waves to simulate per-wave skip rates. The interface provides bulk ±1 / ±10 controls for EHLS and EALS and a Fill action to estimate intermediate rows.

Source: https://mytower.app/tools/enemy-stats/advanced?from=lab-ehp-path

### Perk Monte Carlo

Route: https://mytower.app/tools/perk-monte-carlo

Visible inputs:
- Trials
- Seed
- Target wave
- Intro Sprint end wave (0 = off)
- Standard Perks Bonus (0–25)
- Auto Pick Ranking (0–32)
- Waves Required (0–100)
- Perk Option Quantity (0–2)
- Expandable Priority list, bans, first perk, and graph picks configuration

The priority/bans interface reports 34 perks and shows a banned-perk count. The user sets inputs and priority configuration, then selects Generate to run the Monte Carlo simulation.

The indexed page does not expose the sampling algorithm, random-number generator, confidence interval, stopping criteria, reproducibility guarantees for a given Seed, or output schema. Do not infer them. The presence of a Seed input alone does not establish the exact RNG or statistical properties.

Source: https://mytower.app/tools/perk-monte-carlo

### Ultimate Weapon Timing and Simulator

The Ultimate Weapons Help article documents:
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

## Additional calculators and utilities named in Help

The Ultimate Weapons Help article names:
- SM Damage Calculator: works out a Smart Missile hit.
- Coverage: shows how much of the field the weapons cover.
- Golden Combo: works out the Golden Tower Plus coin/cash lump for a build.
- Spotlight Coverage Path: orders Spotlight Angle and Quantity for coverage.
- UW Plus Path: used to order Plus levels.

These are Help-confirmed names. Their standalone routes and full interfaces were not individually inspected in this pass.

## Community-discovered features — not directly verified

A community announcement about MyTower additions reports:
- Range Visualizer: inspect shockwave size, Black Hole coverage, Inner Land Mine placement, and enemy movement with multiple slows.
- Lab Planner: plan and chart upcoming labs.
- Profile comparison.
- Run sharing from Farm Tracker.
- Upgrade level visualizations/graphs.
- Fleet spawn/drop-rate tables and Elite spawn/drop tables.

These are discovery leads, not current implementation specifications. Exact route names, inputs, formulas, and edge cases remain unverified.

Source: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new_features_and_changes_to_mytowerapp/

## Interpretation rules

- Record every input that affects a result.
- Distinguish a calculator output from a game-measured result.
- A simulator is a model; its outputs are not automatically proof that the game engine behaves identically.
- Preserve the tool's own assumptions, exclusions, and known limitations with any extracted result.
- A community announcement establishes that a feature was announced, not that its current implementation or formula has been verified.

## Ultimate Weapons Simulator — operational detail from Help

Source: https://mytower.app/help/ultimate-weapons (inspected 2026-12-05).

The Help article provides a more precise division between live-run inspection and post-run results:

| View | What the Help article says it exposes |
|---|---|
| Ultimate Weapons | Which weapons are active during the run |
| Timers | UW cooldown/timer state |
| Layers | Show/hide the visible effect layer for each weapon |
| Inspect | Selected enemy's Death Wave amplifier and Spotlight bonus |
| Events | Weapon activations and switch events, including Turned On |
| Results → Ultimate Weapons | When each weapon was active |
| Results → Damage Dealt | Damage contribution by weapon |

### Reproducible test workflow described by Help

1. Create a scratch build rather than changing the baseline build.
2. Change the target UW upgrade level in the scratch build.
3. Run the Simulator and compare the baseline and changed build.
4. For stagger testing, configure Turn On At on a weapon that is otherwise on; the simulator starts it switched off and turns it on at the selected time or wave.
5. To test without a weapon, switch it off in In-Run Settings.
6. Inspect the Events log to confirm the activation/switch timing, and use Results → Damage Dealt for the weapon contribution.

The In-Run Settings expose the UW and UW+ switches. The article says the run's switch behavior follows the same rules as tapping the switch during a live run. It also states a limit of 40 switches per run; after the limit is reached, switches can still turn something on but cannot turn something off.

## Help-linked UW calculators and planners — clarified scope

The following are named by the Help article. This section records only the described purpose, not uninspected algorithms or standalone route details:

| Name | Purpose stated by Help | Evidence status |
|---|---|---|
| Sync Visualizer | Draws UW cycles and synchronization over a run | Help mention |
| Perma view | Checks continuous uptime, including Galaxy Compressor and MVN effects | Help mention |
| MVN Cooldown view | Calculates the shared Death Wave / Golden Tower / Black Hole cooldown | Help mention |
| SM Damage Calculator | Works out a Smart Missile hit for a build | Help mention |
| Coverage | Estimates how much of the field the weapons cover | Help mention |
| Golden Combo | Calculates Golden Tower Plus coin/cash lump | Help mention |
| Spotlight Coverage Path | Orders Spotlight Angle and Quantity for coverage | Help mention |
| UW Plus Path | Orders UW Plus levels | Help mention |

Do not infer route slugs or detailed formulas for these utilities from their names. Their standalone pages and full input/output contracts remain to be inspected.

## Direct tool recheck — 2026-12-05

### Gem Calculator — visible input/output contract

Rechecked route: https://mytower.app/tools/gem-calculator

The indexed page exposes:
- Duration inputs: Days, Hours, Minutes, Seconds
- Gold Boxes input
- A maxed-labs control
- Reset and Refresh from save actions
- Output: gem cost to skip the entered duration, Gem Rush efficiency, cost multiplier, and raw cost before Gold Box reduction

The displayed efficiency annotation is +1.5% per Gold Box and the cost multiplier is shown as 1 / efficiency. The indexed page does not expose the complete conversion table, rounding rules, treatment of partially completed labs, or internal formula. The displayed zero-duration/zero-cost state is only the page's initial snapshot.

### Enemy Stats — Advanced: Wave Thresholds

Rechecked route: https://mytower.app/tools/enemy-stats/advanced?from=lab-ehp-path

The visible page confirms:
- Refresh from save and Reset to empty actions
- Autofill from labs, Workshop Enhancement plus wave-1 upgrade levels, relics, Vault, Generator module main/assist substats, and substat efficiency
- Separate Wave Thresholds and Stats views
- Wave Thresholds rows record EHLS and EALS upgrade counts at the start of specific waves
- Bulk controls adjust all EHLS/EALS thresholds by −10, −1, +1, or +10
- A Fill action estimates intermediate rows between recorded thresholds

The page says thresholds simulate per-wave skip rates accurately and recommends keeping them aligned after coin upgrades. The indexed excerpt shows a first row at wave 1 with EHLS/EALS values of 0.05%; this is a displayed starting state, not a universal value.

No exact enemy-stat formulas, interpolation method for Fill, or output schema for the Stats tab was visible in the indexed excerpt. Do not infer them.

### Perk Monte Carlo — additional direct observation

Rechecked route: https://mytower.app/tools/perk-monte-carlo

The page presents Trials, Seed, Target wave, Intro Sprint end wave, four Perk Labs values, an expandable 34-perk priority/bans/first-perk/graph-picks section, and Generate. The page instructs the user to set inputs and priority list before generating the Monte Carlo simulation.

The visible controls establish the exposed configuration surface only. No result rows or graph output were readable in this capture, and no simulation internals, RNG behavior, statistical confidence, or output data contract were exposed. Treat the Seed as a user-facing input label, not proof of a specific reproducibility guarantee.

Sources: direct MyTower routes linked above. These are interface observations, not independent validation of the underlying game formulas.


## TheTowerSDK calculator registry cross-reference — 0.14.1 — 2026-12-06

The pinned SDK calculator layer was inspected in:
- `src/calculators/registry.ts`
- `src/calculators/run.ts`
- `src/calculators/specs.generated.ts`

The SDK separates calculator metadata/specifications from the execution table:
- `registry.ts` declares the calculators and the inputs/outputs/rationale that make them relevant.
- `run.ts` maps calculator handles to explicit imported functions in a hand-written dispatch table.
- The source comments state that the runner does not use dynamic dispatch or `eval`, and that it is not a sandbox; it calls shipped SDK functions with supplied arguments.
- The registry is intentionally selective: it documents functions whose outputs are shown to a player or decide something, rather than mirroring every pure helper.

This is an SDK software architecture observation only. It does not establish that MyTower's UI tools share the same registry, execution model, safety guarantees or formula implementations.

### MyTower UI contract vs SDK calculator implementation

| MyTower tool | Direct MyTower evidence captured | What remains unknown |
|---|---|---|
| Gem Calculator | Input/output surface and visible cost calculations | Full underlying formulas and all special-case behavior |
| Enemy Stats — Advanced | Wave Thresholds view, EHLS/EALS controls, autofill inputs and table surface | Fill interpolation, enemy-stat formulas, full Stats output schema |
| Perk Monte Carlo | Trials, Seed, target wave, Intro Sprint end wave, four Perk Labs, 34-perk priority/ban controls | RNG implementation, statistical method, reproducibility guarantees, result schema |
| Ultimate Weapon Timing / Simulator | Help-linked workflow and some displayed controls | Full route coverage, all calculation assumptions and internal formula validation |

Do not treat a MyTower control label such as Seed, Fill or Generate as evidence of the exact algorithm behind it. The page must expose the result contract or the implementation must be available before those claims can be audited.

### Audit disposition

- MyTower's visible controls and page behavior are recorded separately from its internal formulas.
- SDK's explicit registry/runner is a useful comparison for a deterministic calculator API, but is not a MyTower implementation reference.
- No SDK calculator output has been copied into a MyTower tool observation.
- Formula validation remains incomplete for the MyTower Gem Calculator, Enemy Stats — Advanced, Perk Monte Carlo and UW tools.

**Disposition:** the MyTower Tools inventory is expanded at the interface-contract level; internal implementation and result-level verification remain open.


## Tower Hub tool-directory cross-check — 2026-12-07

The current Tower Hub Tools directory lists the following tool families relevant to the MyTower tools inventory:

| Tower Hub tool | Stated function | Closest MyTower item already inventoried | Comparison limit |
|---|---|---|---|
| Enemy Stats | Enemy health/damage by tier, league and wave | Enemy Stats — Advanced | Similar subject, but MyTower's exact output schema and Tower Hub's formulas are not proven equivalent |
| Lab Calculator | Coins and research time between levels, with Lab Speed, Labs Coin Discount and relics; 217 labs listed | Lab tables / Lab Planner community lead | Tower Hub exposes a 217-lab calculator; MyTower Lab Planner remains only a community-announcement lead |
| Run Tracker | Paste battle reports; separate Farming, Tournament and Dissonant runs; compare upgrade changes | Farm Tracker | See [Farm.md](Farm.md) for the three-source schema comparison |
| Vault Planner | Import game export and plan Keys across three trees | Vault page and Path references | A planner is not the same as MyTower's Vault node catalogue or four directly inspected examples |
| Pulsar Harvester Calculator | Estimate enemy level reductions and resulting hit-count changes | Advanced Enemy Stats / module references | Formula and inputs are not demonstrated to match MyTower |
| Thunder Bot / Titan Shock | Bot strike timing, Titan Shock slow, masteries and medal costs | Bots and Help | Related mechanics, not evidence of a MyTower tool with the same interface |
| Golden Bot / Bot Bot Calculator | Estimate kills, coin gain and medal allocation from a battle report | Bots and Farm | Related analysis; no equivalence to MyTower's Bot pages or run tracker is claimed |
| Tier List Maker | Rank cards, UWs, modules, perks, labs, relics and enemies | Cards, UWs, Modules, Labs, Relics | User-generated rankings/opinions, not objective game-data tables |

Tower Hub's Tools page also links MyTower as a community calculator/toolkit and describes its offering as save import, public build profiles, automatic farm tracking and calculators. This is directory-level discovery, not a direct inspection of every MyTower route.

### SDK calculator registry scope

The pinned SDK 0.14.1 calculator registry is a selective list of shipped calculations whose outputs are shown to a player or affect a decision. It is not a catalogue of MyTower's UI tools. Its explicit execution table maps known handles to imported functions; this does not establish that MyTower uses the same code or algorithms.

The current comparison therefore remains interface-level:
- MyTower's Gem Calculator, Enemy Stats — Advanced, Perk Monte Carlo and UW Simulator are documented from MyTower pages/Help.
- SDK calculator specifications provide relevant game-data and formula functions, but not a one-to-one implementation match.
- Tower Hub offers overlapping calculators and planners, but its own account/data provenance and input assumptions must be retained.

No calculator output or Tower Hub account statistic is copied into a MyTower-observed value. Exact formulas remain open wherever the relevant MyTower output/algorithm is not visible.

Sources: [Tower Hub Tools](https://www.tower-hub.com/tools) · [Tower Hub Resources](https://www.tower-hub.com/resources) · [SDK calculator registry](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/calculators/registry.ts) · [SDK calculator runner](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/calculators/run.ts).
