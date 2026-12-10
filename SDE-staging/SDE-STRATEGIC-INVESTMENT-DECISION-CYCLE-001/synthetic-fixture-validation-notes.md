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
