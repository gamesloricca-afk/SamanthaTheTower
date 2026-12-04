# SJI validation plan

## 1. Player-save integration checks
For each existing fixture (`loricca`, `tom`, `tr3`, `vxibes`):
- Read the fixture in place; never copy its contents into this package.
- Require parser status `VALID_WITH_WARNINGS` or `VALID`.
- Require zero structural errors.
- Require the registered schema tuple to be recognized.
- Require all 437 root fields to be counted, with zero unknown and zero missing root fields.
- Require the 38 declared array contracts to be checked.
- Require a nonzero nested-contract count.
- Record only aggregate counts and status; never log raw data or field values.

## 2. API regression checks
- Manual observation is retained as user-reported, not JSON-validated.
- Hybrid disagreement retains the JSON projection and records a conflict; no winner is silently selected.
- Unsafe UAP paths (including prototype-related segments) are rejected.
- Oversized input is rejected before parsing.

## 3. Known limitations asserted, not concealed
- `crossReferences` is expected to remain zero until relationship rules are designed and implemented.
- `nestedContracts` currently covers selected structures, not every nested object.
- Registry support is `STRUCTURAL_ONLY`; no live-game semantic validation is implied.
- Current field-state constants do not yet represent the full protocol vocabulary.

## 4. Acceptance criteria
The package passes when all automated assertions pass in Node.js 20+. Passing means this staging parser is repeatably structurally compatible with the currently checked-in fixtures; it does not mean SJI is production-ready.
