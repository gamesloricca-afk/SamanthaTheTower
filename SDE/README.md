# Strategic Decision Engine (SDE)

**Status:** Implemented candidate; verification is limited to the standalone tests in this branch.  
**Contract version:** 1.0.0  
**Runtime:** Node.js >=20, ES Modules, Node built-in test runner. No third-party runtime dependency.

## Responsibility and boundaries

SDE evaluates strategic alternatives using validated decision inputs. Ownership remains:
- **SJI:** player account/save context and validation.
- **GKB:** canonical universal game knowledge and provenance.
- **REL:** relationship retrieval; may be absent or partial.
- **SDE:** feasibility checks, structured comparison, calculation trace, risk/uncertainty handling, and recommendation/abstention.
- **SOP:** evidence, confidence, review, and operational governance.

This implementation consumes a caller-supplied decision request. It does not parse account saves, query GKB, traverse REL, mutate canonical records, publish knowledge, or integrate with the Samantha runtime.

## Safety and scoring policy

The initial policy intentionally defines **no numeric weights** and no cross-resource exchange rate. The nine framework criteria remain visible as separate dimensions. A scalar score or ranked winner is prohibited until a versioned, owner-approved weighting and normalization policy exists.

Unknown, missing, conflicting, stale, and unsupported values are not zero and are not false. Resource costs retain their original units. Benefits require a declared baseline and provenance. The engine abstains when constraints or evidence are insufficient.

Decision confidence uses the SOP categories: `High`, `Moderate`, `Low`, and `Insufficient`. These are supplied qualitative assessments, not calibrated probabilities.

## Layout

- `contracts/`: JSON Schema request/result contracts.
- `policies/`: versioned evaluation policy.
- `src/`: standalone validation, feasibility, evaluation, and output logic.
- `tests/`: unit, contract, and regression tests.

## Run

```sh
npm test
```

## API

```js
import { evaluateDecision } from "./src/index.mjs";
const result = evaluateDecision(request);
```

The caller must validate and assemble account, knowledge, relationship, and evidence context before invoking SDE. The engine returns a deterministic result for identical JSON input and policy version.

## Status semantics

A passing standalone test suite does not establish SJI/GKB/REL integration, SOP approval, runtime integration, or Samantha operational acceptance.
