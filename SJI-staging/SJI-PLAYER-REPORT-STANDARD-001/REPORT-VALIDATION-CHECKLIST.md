# Report Validation Checklist

## A. SDK execution and provenance
- [ ] Correct current uploaded save identified.
- [ ] Pinned SDK bundle/package, version, and source commit identified.
- [ ] SDK public reader actually invoked on this file in the current session.
- [ ] Reader completed without exception and UAP is available to analysis.
- [ ] No Python/manual/native JSON parser substituted as SDK output.
- [ ] SDK output is distinguished from catalog lookups and Samantha-derived values.
- [ ] Automatic upload hook is not claimed unless separately demonstrated.
- [ ] Player UAP remains private unless separately authorized.

## B. UAP and mapping
- [ ] Preserve SDK names, types, nesting, null, false, zero, and empty arrays.
- [ ] Inspect sdkRoot and all relevant extracts.
- [ ] Verify exact case-sensitive paths against current UAP.
- [ ] Verify catalog/index mapping against matching SDK version.
- [ ] Verify array order, slot order, and per-stat offsets.
- [ ] No missing values filled from memory or another account.

## C. Ten sections
- [ ] 1 Lifetime Resources has Resource / Current / Total Earned and correct counters.
- [ ] 2 Tourney Preset comes from actual saved preset data; state distinctions are respected.
- [ ] 2 Bots-Tourney is one combined table with upgrade levels, Bot+ level, stat, and SDK value.
- [ ] 3 UW includes only permanently unlocked base UW and correct SDK stat levels/values.
- [ ] 4 UW+ shows only “UW+ : Locked” when none are unlocked.
- [ ] 5 Cards uses Min Range preset and correct mastery markers.
- [ ] 6 Workshop / Workshop+ values come from the correct Tourney configuration and category.
- [ ] 7 All four modules, Primary/Assist, every substat, rarity, lock, and empty slot are accounted for.
- [ ] 8 Core → UW base, Primary, effective Assist, formula, rounding, and adjusted result are verified.
- [ ] 9 Cannon/Armor/Generator mappings and contributions are verified; not mislabeled as final stats.
- [ ] 10 Tournament Results and Farm Run History are separate.
- [ ] 10 Farm Run History filters non-tournament records and shows five latest, newest first.

## D. Calculations and presentation
- [ ] Assist efficiency inputs are from this account and SDK source.
- [ ] Primary and Assist semantics are not conflated.
- [ ] Bot saved levels and effective clamped levels are distinguished when needed.
- [ ] Parameter-specific floors, rounding, caps, and units match SDK.
- [ ] Included/excluded modifiers are disclosed when material.
- [ ] Every derived row is traceable to input and formula.
- [ ] Exact section order and compact display rules are used.
- [ ] No invented or silently zero-filled values.
- [ ] No unsolicited Raw JSON fields table or explanatory footnote is added.
- [ ] All ten sections are rendered in the same completed report; no artificial stop/continue prompt.

## Status labels
- SDK_EXECUTED: SDK processed the current uploaded file and result is available.
- BLOCKED_SDK_RUNTIME_UNAVAILABLE: no supported runtime available.
- SDK_EXECUTION_FAILED: SDK invoked but failed.
- REPORT_PARTIAL: extraction succeeded, but some interpretation/calculations remain unverified.
- REPORT_VALIDATED: all applicable report checks passed.

SDK_EXECUTED does not mean REPORT_VALIDATED.
