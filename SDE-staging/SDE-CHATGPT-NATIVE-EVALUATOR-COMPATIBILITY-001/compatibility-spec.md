# Compatibility Specification

## Fixed inputs

- SDE source branch: `SDE`
- Source HEAD: `db9b0c3824fab7d65005085da2f4637d7d262ddd`
- Request contract: Decision Request v3.0.0
- Evaluation policy: 2.0.0
- Result contract: Decision Result v2.0.0
- Input: `fixtures/sde-v3-request.json`
- ChatGPT-native expected projection: `fixtures/chatgpt-native-projection.json`

The request is a minimized synthetic form of REC-INT-001's existing adapter fixture. Its account fact is explicitly unknown, its SJI evidence status is unverified, GKB evidence is conflicting, context is partial, and evidence confidence is insufficient. No player/account data is used.

## Comparison model

The test does not compare free-form prose. It compares deterministic semantic fields:

1. Request validation errors.
2. Result/request/policy versions and request identity.
3. Final status and recommendation/abstention.
4. Context status, alternatives and feasibility.
5. The nine independent criteria assessments.
6. Cost, opportunity cost and risk counts.
7. Weighting policy (no scalar score).
8. Sensitivity status and computation status.
9. Confidence, reasoning, trace-step order and limitations count.

Fields intentionally excluded from the projection include full evidence records and verbose nested result payloads. They remain available in the evaluator result for a later expanded comparison.

## Expected ChatGPT-native interpretation

- Unknown account fact is not converted to zero.
- An unverified source may remain linked to an unknown fact; it is not eligible proof for a known fact.
- Conflicting GKB evidence does not become verified.
- Partial context and Insufficient confidence require abstention.
- No declared hard constraints means the alternative's mechanical feasibility check is feasible; this does not override the context/evidence abstention.
- No weights or scalar ranking are created.
- Sensitivity is not computed because it was not requested.

## Negative controls

- Promoting the account fact to `known` while retaining unverified SJI provenance must fail semantic validation.
- Duplicate evidence references must fail validation.
- Unsupported request schema version must produce `invalid_input`.

## Acceptance

**PASS** only when the harness runs against the exact manifest source blobs and all tests pass.

**FAIL** when actual output contradicts the expected projection or a negative control behaves unexpectedly.

**BLOCKED / NOT RUN** when the exact source cannot be loaded, dependencies are unavailable, or Node.js execution cannot be performed.

No test result from static schema validation alone qualifies as evaluator parity.
