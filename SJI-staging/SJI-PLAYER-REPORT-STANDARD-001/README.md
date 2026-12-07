# SJI-PLAYER-REPORT-STANDARD-001

**Status:** Owner-confirmed report presentation standard; validation work remains open  
**Version:** 1.1.0  
**Branch:** TestAccount · **Owner:** SJI

## Relationship to Unified Account Profile

This ten-section player report is a **separate, specialized analysis deliverable**. It is not the 16-section Unified Account Profile (UAP), does not replace it, and is not the default format for UAP generation. The primary UAP is displayed directly in chat with all 16 mandatory sections. Use this ten-section report only when the player explicitly asks for the detailed player report. Keep the two deliverables distinct; do not silently merge their section orders or acceptance criteria.

## Purpose
Standardize the agreed ten-section Samantha player report so a short request such as “Buat laporan Samantha” is sufficient. Do not ask the player to repeat the section order, table structure, or display rules. Produce the complete report; do not stop after one section to describe planned work.

## Required creation workflow
1. Identify the current uploaded save and its export metadata.
2. Invoke the pinned TowerSDK public reader on that upload in the current supported runtime. Do not claim execution unless the reader was actually invoked and its result is available.
3. Preserve the complete SDK UAP unchanged. Inspect both `sdkRoot` and relevant `extracts`; keep SDK property names and values intact internally.
4. Resolve field names, indexes, stat order, display labels, bot values, UW values, module substats, and effects through the matching pinned TowerSDK source/catalog. Verify array ordering and slot offsets.
5. Build the report in the exact ten-section order in REPORT-SPECIFICATION.md. Fill every section. When a field is unavailable or ambiguous, show that limitation in place; do not omit the section or invent a value.
6. Separate SDK-returned values from catalog lookups, Samantha interpretation, and derived calculations. Sections 8 and 9 are calculation/interpretation layers unless the SDK itself returns those exact results.
7. For module effects, trace each row to UAP inputs, catalog mapping, efficiency inputs, SDK formula, units, and rounding/floor/cap behavior.
8. Validate all ten sections with REPORT-VALIDATION-CHECKLIST.md before calling the report validated.
9. Return the completed report directly. Do not insert progress narration, a plan, or a request to say “continue” between report sections.
10. Keep player data private. Repository publication requires separate artifact-specific authorization.

## Canonical documents
- REPORT-SPECIFICATION.md — exact ten-section content, structure, and display rules
- REPORT-TEMPLATE.md — full report skeleton
- FIELD-MAPPING.md — exact SDK path verification procedure
- CALCULATION-RULES.md — module effects and derived values
- REPORT-VALIDATION-CHECKLIST.md — completion gate
- project-changelog.md, project-checkpoint.md, project-progress.md — work records

## Report order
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

## Mandatory presentation rules
- Lifetime Resources uses **Resource | Current | Total Earned**.
- Bots-Tourney uses one combined table containing bot, upgrade levels, Bot+ level, stat, and SDK value. Never split upgrade levels and stat values into separate tables.
- UW values use the correct SDK slot order and per-stat level offsets.
- If no UW+ is unlocked, display only **“UW+ : Locked”**.
- Cards show the Min Range preset and compact mastery markers.
- Workshop remains grouped into Attack, Defense, Utility, with Workshop+ shown separately.
- Modules show Cannon, Armor, Generator, and Core; Primary and Assist are distinct, and all substats/lock states are accounted for.
- Core → UW and Modules → Workshop effects distinguish base, Primary, effective Assist, and adjusted/contributed values.
- Section 10 separates Tournament Results from non-tournament Farm Run History.
- Do not add a “Raw JSON fields” table or unsolicited raw-field explanatory footnotes.

## SDK/runtime truth
If SDK execution is blocked or fails, state that accurately. Never substitute Python/manual/native JSON parsing and call it SDK output. A successful SDK read does not automatically mean all ten report sections or derived calculations are validated.

## Non-goals
No new runtime, parser, SDK fork, automatic upload hook, persistent cross-session storage, schema, CI, or game-mechanics implementation is included in this documentation update.
