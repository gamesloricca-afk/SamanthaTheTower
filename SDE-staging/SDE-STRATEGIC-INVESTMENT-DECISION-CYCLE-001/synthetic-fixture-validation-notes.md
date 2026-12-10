# Synthetic Fixture Validation Notes

**Task ID:** SDE-AOM-TO-V3-PROJECTION-SPEC-001  
**Date:** 2026-12-10  
**Status:** SOURCE-REVIEWED; RUNTIME VALIDATION PENDING

## Fixtures

| Fixture | Expected JSON Schema | Expected SDE v3 semantic validator | Reason |
|---|---|---|---|
| `decision-request-v3.synthetic.valid.json` | Pass by source review | Pass by source-rule trace | Required v3 root/object fields and enums are present; the known SJI fact resolves to a unique registered verified SJI source. All criteria and constraint checks remain unknown; no known cost or benefit is fabricated. |
| `decision-request-v3.synthetic.ineligible-evidence.json` | Pass by source review | Fail | The known SJI fact points to a registered source with status `unverified`; v3 semantic validation requires eligible `verified` or `supported` evidence for known account facts. |
| `aom-projection-sidecar.synthetic.json` | Not a Decision Request; sidecar example | Not applicable | Demonstrates preservation of typed AOM fields that the closed v3 request cannot represent. |

## Checks performed

1. Read the active SDE request v3 schema and confirmed root required fields, schema/policy constants, enum values, closed-object boundaries, alternative required fields, evidence source structure, account fact/provenance rules, and sensitivity structure.
2. Read the actual v3 semantic validator and evidence-manifest resolver.
3. Traced the valid fixture's known fact to `synthetic:SJI:snapshot-001`: owner SJI, status verified, matching provenance owner/status.
4. Traced the negative fixture's known fact to the same registered ref with status unverified: syntactically permitted by the schema, but rejected by the validator's eligibility rule.
5. Confirmed the fixture avoids direct coin costs, known benefits, pass/fail checks, positive criteria, known risk severity, and sensitivity assumptions, so it does not fabricate evidence-dependent claims.

## Important limitation

These checks are **source-level/static reviews**, not execution of Ajv or the SDE Node.js validator. The current environment did not provide the SDE repository checkout/runtime dependencies or a supported way to execute the owner-branch validator against TestAccount fixtures. Therefore:
- Do not mark these fixtures as runtime-tested.
- Do not claim an SDE test suite pass.
- Before any integration or promotion, run both fixtures through the actual `validateRequest()` dispatcher on the SDE owner branch or an authorized cross-branch test harness, and record the exact command, Node/Ajv versions, stdout/stderr, and commit SHAs.
- Expected negative fixture behavior is semantic rejection, not JSON Schema rejection.


## SDE-AOM-V3-VALIDATOR-INTEGRATION-TEST-001 — execution attempt (2026-12-10)

**Result: BLOCKED; runtime validation not performed.**

### Read-only implementation facts
- SDE HEAD inspected: `9f62654ccd8eb31aa5a5a2c0d0b6dff7a773b140`.
- `src/validation/validate-request.mjs` dispatches schemaVersion `3.0.0` to `validate-request-v3.mjs`.
- The v3 validator compiles `contracts/decision-request.v3.schema.json` with `Ajv2020`, then checks evidence through `evidence-manifest.mjs`.
- Eligible statuses are `verified` and `supported`; known account facts require a registered eligible SJI source. This supports expected behavior by source trace only.
### Execution environment and workflow checks
- Local runtime: Node.js `v22.16.0`; npm `10.9.2`.
- `import('ajv/dist/2020.js')` failed with `ERR_MODULE_NOT_FOUND`.
- Read-only `git clone --depth 1 --branch SDE` failed because `github.com` could not be resolved.
- Existing `.github/workflows/sde-tests.yml` runs only for push/pull_request to SDE when `SDE/**` or that workflow changes. It does not accept TestAccount fixtures. Adding a workflow outside SDE-staging would violate project rules.
- Latest inspected SDE run `48137816686` succeeded on the inspected SDE HEAD; it did not execute these fixtures.
### Final status
- Valid fixture: expected semantic acceptance by source trace only; **not executed**.
- Ineligible-evidence fixture: expected semantic rejection by source trace only; **not executed**.
- JSON parsing/source review from the prior task is distinct from Ajv schema execution.
- Do not report an SDE v3 runtime test pass or fail. Resume when an approved cross-branch harness or available SDE checkout with Ajv can run the actual dispatcher against the staging fixtures.
