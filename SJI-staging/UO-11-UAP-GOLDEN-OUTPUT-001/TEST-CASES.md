# UO-11 Test Cases and Acceptance Mapping

All cases are synthetic and map to the approved UAP Output & Presentation Contract v1.0 acceptance criteria.

| Case | Test | Contract criteria | Expected result |
|---|---|---|---|
| UO11-01 | Verified mapping + source reference | 1, 2 | Label shown as verified; field path and source reference retained |
| UO11-02 | Candidate mapping | 3 | Candidate qualifier and raw ID remain visible |
| UO11-03 | Unmapped identifier | 4 | Raw identifier displayed; no guessed label |
| UO11-04 | Indonesian numeric formatting | 5, 6 | Display localized; raw numeric value/type unchanged |
| UO11-05 | Existing suffix notation | 6, 7 | Source string preserved; no magnitude conversion |
| UO11-06 | ZERO/MISSING/EMPTY/UNKNOWN/UNSUPPORTED/NOT_INSPECTED | 8 | Six states remain distinct |
| UO11-07 | Conflicting source observations | 8 | Both values and source identities retained |
| UO11-08 | Unknown unit | 7 | No inferred unit or conversion |
| UO11-09 | Derived calculation | 11 | Formula, input paths, unit, assumptions, and DERIVED label retained |
| UO11-10 | Coverage honesty | 9, 10 | Synthetic counts are scoped; unmeasured coverage remains explicitly unmeasured |
| UO11-11 | Reader-method truthfulness | 10 | Synthetic fixture never claims SDK_EXECUTED |
| UO11-12 | Boolean false preservation | 5, 8 | Boolean false is not treated as missing/empty |

## Execution procedure

1. Load and parse `SYNTHETIC-CASES.json` as a test-data document only.
2. Compare each case's observed fields with the corresponding expected result in `GOLDEN-OUTPUT.md`.
3. Verify raw value/type and display value remain separate.
4. Verify the mapping/field/validation statuses and provenance fields are not collapsed.
5. Verify every case is explicitly scoped as synthetic and no player data is present.
6. Record per-case outcome and execution limitation in `VALIDATION-RESULTS.md`.

## Pass rule

A case passes only if all of its listed expected distinctions are preserved. A missing source reference, invented mapping/unit, collapsed field state, changed raw value/type, unsupported SDK execution claim, or omitted derived formula is a failure.

## Non-goals

This suite does not validate SDK field paths, actual GRE game mappings, parser behavior, the ten-section report generator, or live ChatGPT upload execution. Those require separate source-bound or end-to-end evidence.
