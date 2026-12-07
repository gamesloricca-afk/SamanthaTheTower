# Calculation Rules — Module and Preset Effects

Derived values must be traceable to raw UAP fields and pinned SDK formulas. If the exact mapping/formula is not verified, mark the downstream effect unverified rather than estimating.

## Required calculation record
Record SDK version/source commit, exact UAP paths and values, module type/slot, substat ID/catalog entry, rarity, raw value, lock state, stone/lab/assist efficiency inputs, formula, rounding/floor/cap behavior, units, and excluded modifiers.

## Bot stat values
- Resolve each bot's identity and stat ordering from the pinned SDK catalog.
- Preserve the saved four upgrade levels and Bot+ level.
- Calculate each stat with the matching SDK function/catalog, including any per-stat maximum-level clamp.
- If the saved level exceeds the SDK stat cap, retain the saved level in the report and calculate/display the SDK value at the effective capped level. Explain the clamp briefly once.
- Keep all Bot-Tourney rows in one combined table.

## Assist substat efficiency
The inspected TowerSDK source function `assistSubstatCap(hasAssist, stoneCap, labCap)` is:

    hasAssist ? (1 + stoneCap + labCap) / 100 : 0

Use the current account's relevant stone/lab inputs and the pinned SDK's expected units. Do not confuse Assist substat efficiency with Primary module bonus or Main Effect efficiency. Re-check source when SDK version changes.

Effective Assist contribution is the raw Assist contribution multiplied by the applicable Assist substat efficiency, then processed using the SDK's parameter-specific rounding, floor, and cap behavior.

## Core → UW
For each Core substat:
1. Resolve its ID in the pinned SDK catalog.
2. Resolve target UW/parameter in SDK effective-path definitions.
3. Read the base parameter from this account's UAP.
4. Apply Primary contribution using the SDK rule.
5. Scale Assist contribution using effective Assist substat efficiency.
6. Apply SDK rounding/floor/cap.
7. Report Base, Primary, effective Assist, and Adjusted separately.

Do not include labs, stones, perks, vaults, relics, or temporary run effects unless explicitly included.

## Cannon / Armor / Generator → Workshop
- Cannon effects map to supported Attack properties.
- Armor effects map to supported Defense properties.
- Generator effects map to supported Utility properties.
- Report base Workshop value, Primary contribution, scaled Assist contribution, and combined module contribution separately.
- Keep module contribution distinct from Workshop purchased/current values.
- Never add incompatible units or claim a final effective stat if modifiers are excluded.

## Precision and interpretation
A reroll-lock flag does not disable an equipped effect. Preserve raw precision; apply rounding at the SDK-defined stage. Include units. Mark unsupported values “Not calculated”. Do not convert a calculation from an individual example into a universal mapping without source verification.
