# Samantha Player Report Specification

**Task:** SJI-PLAYER-REPORT-STANDARD-001 · **Version:** 1.0.0

## Global rules
- Always use this exact 10-section order.
- Use only the current uploaded account's UAP.
- Preserve SDK property names/types/nulls/false/zero/empty arrays internally.
- Never infer missing values or reuse another account's values.
- Display labels may be player-friendly but must map to verified SDK fields/catalogs.
- Distinguish permanent unlock, current-run activation, saved preset, selected preset, and unlocked/usable state.
- If a mapping or formula is uncertain, show the raw supported value and mark the derived interpretation unverified.

## 1. Lifetime Resources
Show the agreed lifetime resource values. Display LTM as the report label for SDK field LTMedal where applicable. Do not substitute current balances for lifetime totals.

## 2. Active Configuration
Show Global Presets, Cards, Workshop, Bots, Modules, and Guardian active settings. A saved preset is not automatically active; unknown selection must remain unknown.

## 3. UW
List only permanently unlocked base Ultimate Weapons. Omit locked UW rows and omit the Status column. Retain the agreed compact Damage/Bonus, Quantity/Duration/Angle, and Cooldown columns. A random-UW perk may activate a locked UW temporarily without permanently unlocking it.

## 4. UW+
If none is unlocked, show only “UW+ : Locked”. Do not list all nine locked UW+ entries. Otherwise show only supported unlocked details.

## 5. Cards
Show card name, level, and mastery. Use compact mastery markers such as “✅ 4”; do not add a redundant mastery-name column.

## 6. Workshop / Workshop+
Keep the agreed category grouping and show actual values for the relevant active configuration. Do not combine values across saved presets.

## 7. Modules
Show Cannon, Armor, Generator, and Core separately. For each, identify Primary and Assist modules, module name, rarity/level/stars where available, and every substat with name, rarity, value, and reroll-lock state. Show empty slots as empty. A reroll lock protects a substat from rerolling; it does not by itself disable its equipped effect.

## 8. UW effects influenced by Core
For each supported Core effect show UW, parameter, base value, Primary contribution, effective Assist contribution, and adjusted value. Apply SDK-specific scaling, rounding, floor, and cap rules. Disclose excluded labs, stones, perks, vaults, relics, and temporary effects.

## 9. Workshop effects influenced by modules
Show Cannon → Attack, Armor → Defense, and Generator → Utility contributions. Separate Primary from effective Assist contributions. Do not confuse module contribution with Workshop purchased/current level or claim a final in-game stat when other modifiers are excluded.

## 10. Battle History
Show the five latest eligible non-tournament runs, newest first, with date, tier, waves, coins, and cells. If fewer than five exist, show those available and disclose the count.

## Completion gate
A report is complete only when extraction, field mapping, module interpretation, derived calculations, and all ten section checks pass. SDK extraction success alone does not establish report acceptance.
