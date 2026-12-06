# Report Validation Checklist

## A. SDK execution
- [ ] Correct uploaded save identified.
- [ ] Pinned SDK bundle/package and version identified.
- [ ] SDK public reader actually invoked on this file in the current session.
- [ ] Reader completed without exception and UAP is available to analysis.
- [ ] No Python/manual/prior-save parser substituted as SDK output.
- [ ] Automatic upload hook is not claimed unless separately demonstrated.
- [ ] Player UAP remains private unless separately authorized.

## B. UAP and mapping
- [ ] Preserve SDK names, types, nesting, null, false, zero, empty arrays.
- [ ] Inspect sdkRoot and all relevant extracts.
- [ ] Verify exact paths against current UAP.
- [ ] Verify catalog/index mapping against matching SDK version.
- [ ] No missing values filled from memory or another account.

## C. Ten sections
- [ ] 1 Lifetime Resources correct; LTM display mapping verified.
- [ ] 2 Active Configuration supported by actual selected/active state.
- [ ] 3 UW only permanently unlocked; no Status column; random run UW distinguished.
- [ ] 4 UW+ shown only as “UW+ : Locked” when none unlocked.
- [ ] 5 Cards, levels, mastery correct.
- [ ] 6 Workshop/Workshop+ values from correct preset/category.
- [ ] 7 All four modules, Primary/Assist, every substat, rarity, lock, empty slot.
- [ ] 8 Core → UW base, Primary, effective Assist, formula, rounding, adjusted result.
- [ ] 9 Cannon/Armor/Generator mappings and scaled contributions; not mislabelled final stats.
- [ ] 10 Five latest eligible non-tournament records, newest first.

## D. Calculations and presentation
- [ ] Assist efficiency inputs from this account and SDK source.
- [ ] Primary and Assist semantics not conflated.
- [ ] Parameter-specific floors, rounding, caps, units match SDK.
- [ ] Included/excluded modifiers disclosed.
- [ ] Every derived row traceable to input and formula.
- [ ] Exact section order and compact display rules used.
- [ ] No invented or silently zero-filled values.

## Status labels
- SDK_EXECUTED: SDK processed the current uploaded file and result is available.
- BLOCKED_SDK_RUNTIME_UNAVAILABLE: no supported runtime available.
- SDK_EXECUTION_FAILED: SDK invoked but failed.
- REPORT_PARTIAL: extraction succeeded, but some interpretation/calculations remain unverified.
- REPORT_VALIDATED: all applicable report checks passed.

SDK_EXECUTED does not mean REPORT_VALIDATED.
