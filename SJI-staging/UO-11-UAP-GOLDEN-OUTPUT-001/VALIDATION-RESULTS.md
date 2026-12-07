# UO-11 Validation Results

**Date:** 2026-12-07  
**Scope:** synthetic presentation-contract golden-output validation  
**Method:** deterministic fixture inspection and static assertions over the synthetic case manifest and expected-output document  
**Runtime/SDK:** no TowerSDK invoked; no account parser or report generator invoked; no CI run  
**Fixture:** `SYNTHETIC-CASES.json`

## Results

| Case | Result | Evidence summary |
|---|---|---|
| UO11-01 | PASS | Verified label includes field path and synthetic source reference |
| UO11-02 | PASS | Candidate label retains candidate qualifier and raw ID |
| UO11-03 | PASS | Unmapped raw identifier shown without guessed label |
| UO11-04 | PASS | Indonesian display formatting is separate from raw numeric value |
| UO11-05 | PASS | Source suffix string is preserved unchanged |
| UO11-06 | PASS | Six field states have six distinct expected displays |
| UO11-07 | PASS | Both conflicting values and source names are retained |
| UO11-08 | PASS | Unknown unit remains unknown; no conversion is inferred |
| UO11-09 | PASS | Derived result includes formula, inputs, unit, assumptions, and DERIVED status |
| UO11-10 | PASS | Coverage counts are explicitly synthetic; unmeasured coverage is disclosed |
| UO11-11 | PASS | Fixture reader method cannot be represented as SDK_EXECUTED |
| UO11-12 | PASS | Boolean false and its type are preserved |

<badge>12/12 synthetic cases PASS</badge>

## Acceptance interpretation

**UO-11 synthetic presentation-contract gate: PASS (bounded).**

This pass means the authored synthetic test vectors and golden expected outputs consistently exercise the selected contract requirements. It does not mean that a live UAP producer, parser, adapter, or player-facing report generator was executed or proven conformant.

## Not tested / not established

- Live TowerSDK execution against a synthetic or player save.
- Exact SDK field paths, catalog mappings, SDK version compatibility, or game semantics.
- GRE declaration correctness for any real game identifier.
- Automatic upload handoff or cross-session runtime availability.
- Actual rendering by Samantha's report-generation flow.
- All possible input types, locales, malformed inputs, or edge cases.
- Full ten-section report generation or SJI report acceptance.

## Reproducibility note

The fixture JSON is a data-only presentation-test envelope, not an application schema. The expected output is manually authored against the approved contract. No executable code, CI workflow, parser, runtime, schema, or SDK source was changed.
