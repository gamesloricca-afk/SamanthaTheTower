# Source and Report Reconciliation

## 1. Operational source of truth

The SJI staging entry point defines the intended path as:

`Player uploads Tool Export JSON → TowerSDK public API reads and extracts it → unmodified SDK output is the account UAP → Samantha analyzes the UAP → Samantha returns findings and recommendations.`

The UAP is the actual TowerSDK return value, not a second schema. Preserve SDK property names, values, native types, nulls, arrays, nesting, and extractor boundaries. The seven documented extractor domains are Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History. Root account domains must also be inspected when present.

## 2. Pinned execution evidence

The historical runtime record identifies:
- TowerSDK 0.14.1 browser bundle;
- source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`;
- public API `readSjiBrowserExport(Blob)`;
- Node.js 22.16.0, invoked from the active Data Analyst Python runtime;
- input `Loricca-3dec2026.JSON`, 552,610 bytes;
- 456 normalized root fields;
- seven extractors completed without exception;
- SDK metadata `UNVERIFIED_GAME_VERSION`, retained as provenance rather than a blocking gate.

The npm package `thetowersdk/save` was not installed in that recorded session; the prebuilt browser bundle was used. The evidence is session-specific and does not establish persistence of temporary files or variables.

## 3. Report contract reconciliation

The report standard defines this exact order:

1. Lifetime Resources
2. Tourney Preset
3. Ultimate Weapons (UW)
4. Ultimate Weapon Plus (UW+)
5. Cards — Min Range
6. Workshop / Workshop+
7. Modules — Tourney
8. UW Effects Influenced by Core
9. Workshop Effects Influenced by Modules
10. Tournament Results dan Farm Run History

Mandatory constraints carried forward:
- Lifetime Resources columns: Resource | Current | Total Earned.
- Bots-Tourney is one combined table with Bot, Upgrade Levels, Bot+ Level, Stat, SDK Value.
- UW permanent unlock is separate from current-run activation; UW+ is independent.
- If no UW+ is unlocked, show only “UW+ : Locked”.
- Cards must use the actual Min Range saved preset contents.
- Workshop and Workshop+ remain distinct and grouped by Attack, Defense, Utility.
- Modules include Cannon, Armor, Generator, Core; Primary and Assist separate; include every supported substat, lock state, and empty slot.
- Core and module effects require exact SDK path/catalog/formula/units/rounding/cap evidence.
- Tournament Results and non-tournament Farm Run History remain separate.
- No unsolicited Raw JSON fields table or raw-field footnotes.
- Deliver all ten sections in one report; mark unavailable rows rather than silently omit sections.

## 4. Preset and run interpretation

All saved presets must be inspected independently for Cards, Workshop/Workshop+, Bots, Modules, and Guardian. Distinguish saved, unlocked/usable, and selected/active states. Resolve Global Preset indexes against each category's own preset collection. Do not infer historical run configuration from current selection. Random UW perk outcomes are account- and run-specific; permanent unlock, temporary run activation, and UW+ unlock are separate dimensions.

## 5. Formula and mapping limitations

The report standard's FIELD-MAPPING document is a verification procedure, not a verified universal crosswalk. CALCULATION-RULES requires each derived value to be traced to exact UAP paths and pinned SDK formulas, including module identity/slot, substat catalog entry, rarity, raw value, lock state, efficiency inputs, rounding/floor/cap behavior, units, and excluded modifiers.

The Assist efficiency function documented in the rules is:

`hasAssist ? (1 + stoneCap + labCap) / 100 : 0`

It must be applied with the current account's relevant inputs and SDK-defined units. This written rule alone does not prove every parameter-specific calculation or mapping.

## 6. Reconciliation outcome

The operational design, historical runtime record, UAP preservation rules, ten-section report contract, and calculation procedure are mutually consistent at the documentation level. They do not constitute fresh end-to-end acceptance evidence. Exact row-level mapping and formula verification remain open where source/path evidence has not been attached to a completed validation record.
