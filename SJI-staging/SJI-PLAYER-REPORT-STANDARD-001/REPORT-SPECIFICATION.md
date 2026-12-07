# Samantha Player Report Specification

**Task:** SJI-PLAYER-REPORT-STANDARD-001 · **Version:** 1.1.0  
**Status:** Owner-confirmed presentation format; source/formula validation remains a separate gate.

## Global production rules

- Use the exact ten-section order below. Do not stop after a section or replace the report with a progress explanation.
- Use only the current uploaded account's TowerSDK UAP and the matching SDK catalogs/source.
- First establish whether the pinned TowerSDK reader actually executed on the current upload. Record `SDK_EXECUTED`, `BLOCKED_SDK_RUNTIME_UNAVAILABLE`, or `SDK_EXECUTION_FAILED` truthfully.
- Preserve the SDK return value and exact SDK property names/types/null/false/zero/empty arrays internally. Player-facing labels may be concise, but every displayed value must map to a verified field/catalog/formula.
- Keep raw SDK extraction, catalog lookup, Samantha interpretation, and derived calculations distinct. Do not imply that a Samantha calculation was directly returned by the SDK.
- Never fill gaps from memory, another account, prior reports, or plausible game knowledge.
- Distinguish selected preset, saved preset, unlocked/usable state, current-run activation, and permanent unlock.
- Complete all ten sections in one report. If data is unavailable, retain the section and mark only the affected value/row unavailable or unverified; do not silently omit the section.
- No extra “Raw JSON fields” table. Do not add explanatory footnotes about the meaning of an individual raw field unless the player explicitly requests them.
- Do not publish player-specific values, UAP, screenshots, or identifiers to GitHub.

## 1. Lifetime Resources

Use one table with columns **Resource | Current | Total Earned**. Include the agreed account resources: Coins, Gems, Stones, Medals, Cells, and Cash. Read current balances and lifetime counters from their exact account fields. Use compact numeric notation consistently (K/M/B/T/q etc.) without changing the underlying precision used for calculations. Do not substitute a current balance for a lifetime total.

## 2. Tourney Preset

Show the Tournament configuration from the actual saved preset records, not from a guessed category index or the currently selected configuration alone. Identify the preset name and distinguish saved/unlocked/active state where relevant.

### Bots — single combined table

All Bots-Tourney rows belong in **one table**, not separate upgrade and stat tables. Use columns:

| Bot | Upgrade Levels | Bot+ Level | Stat | SDK Value |

List each bot's stat rows in that same table. Repeat the bot's upgrade levels and Bot+ level on its rows so each row remains independently readable. Resolve stat order and values through the pinned SDK catalog/calculation function. Preserve the saved level separately from a clamped/effective level when the SDK applies a cap; disclose the cap in a concise table note only when it affects a displayed result. Do not invent bot names for numeric positions.

Also report Guardian Tourney preset data in a compact table when present. A saved Guardian preset with `Unlocked=false` must not be described as usable merely because the top-level Guardian feature is unlocked.

## 3. Ultimate Weapons (UW)

List permanently unlocked base Ultimate Weapons only. Use SDK catalog ordering and exact account unlock fields. Display the relevant stat rows with **UW | Stat | Level | SDK Value** (or the agreed compact equivalent). Resolve each stat's slot offset and catalog value using the pinned SDK. Do not use array position as a UW identity without verifying the SDK slot ordering. Keep permanent unlock separate from temporary run activation.

## 4. Ultimate Weapon Plus (UW+)

When no UW+ is unlocked, display only **“UW+ : Locked”**. Do not list all locked entries. Otherwise show only supported unlocked UW+ information.

## 5. Cards — Min Range

Show the agreed Min Range card preset. Use a compact table with **Card | Mastery** (include Level only if the agreed source format requires it). Use compact markers such as **❌** for not unlocked and **✅ level** for unlocked mastery. Resolve card names and mastery through matching SDK catalogs. Do not infer a preset from its label alone; inspect its saved contents.

## 6. Workshop / Workshop+

Show Workshop and Workshop+ values for the Tourney configuration. Preserve the agreed category grouping (Attack, Defense, Utility) and display actual level/value pairs. Keep Workshop purchased levels distinct from Workshop+ levels and from module contributions. Do not mix values from different saved presets.

## 7. Modules — Tourney

Show Cannon, Armor, Generator, and Core separately. For each module type, identify Primary and Assist slots, equipped module name, rarity, level/stars where available, and every substat with **name, rarity, value, and reroll-lock state**. Show empty slots explicitly. A reroll lock protects a substat from rerolling; it does not disable its equipped effect. Do not omit Generator/Core when data is incomplete; mark the affected slot or substat unavailable.

## 8. UW Effects Influenced by Core

For each supported Core effect show **UW | Parameter | Base | Core Primary | Core Assist (effective) | Adjusted**. Resolve the effect path and calculation from the pinned SDK. Apply parameter-specific scaling, rounding, floor, cap, and units. Separate raw Assist value from effective Assist contribution. Disclose material excluded modifiers; do not claim a final in-game stat if the calculation covers only Core contributions.

## 9. Workshop Effects Influenced by Modules

Use the agreed three mappings:
- **Cannon → Attack**
- **Armor → Defense**
- **Generator → Utility**

For each supported property show base Workshop value, Primary contribution, effective Assist contribution, and combined module contribution. Keep module contributions distinct from Workshop purchased/current level and from the final in-game stat. Do not add incompatible units. If a mapping or formula is not verified, mark it unverified rather than estimating.

## 10. Tournament Results dan Farm Run History

Keep Tournament Results and Farm Run History as separate subsections within Section 10.

- **Tournament Results:** show the latest available tournament result and a compact recent-results table when available. Include date, tournament identifier/number, league, wave, and rank only where the source supports them.
- **Farm Run History:** filter `isTournament=false`, sort newest first, and show the five latest eligible runs (or all available if fewer than five). Use **Date | Tier | Wave | Killed By | Coins Earned | Cells Earned** when those fields exist. State the number of eligible records when useful.
- Never mix tournament entries into farm history or infer missing result fields.

## Completion and truth labels

A report is complete only when all ten sections have been rendered and each displayed value is supported. Use `REPORT_PARTIAL` if extraction succeeded but one or more mappings/calculations/sections remain unverified. Use `REPORT_VALIDATED` only after the complete validation checklist passes. SDK execution success alone does not establish report validation.
