# Strategic Decision Engine (SDE)

> **Architecture boundary (2026-12-04):** SDE is the strategic-decision owner branch. The source implementation and its tests are repository artifacts; GitHub CI evidence does not prove ChatGPT can execute the module. Samantha's user-facing analysis must use only capabilities actually available inside ChatGPT + GitHub.

**Status:** Implemented candidate; verification is limited to standalone tests in this branch.  
**Active contract version:** 2.0.0 (v1 schemas retained as historical artifacts).  
**Execution boundary:** Standalone Node.js implementation artifact; repository CI/standalone tests only. It is not invoked by ChatGPT and is not a deployed Samantha runtime.

## Responsibility and boundaries

SDE evaluates strategic alternatives using validated decision inputs. Ownership remains:
- **SJI:** player account/save context and validation.
- **GKB:** canonical universal game knowledge and provenance.
- **REL:** relationship retrieval; may be absent or partial.
- **SDE:** feasibility checks, structured comparison, calculation trace, risk/uncertainty, sensitivity, and recommendation/abstention.
- **SOP:** evidence, confidence, review, and operational governance.

This implementation consumes a caller-supplied decision request. It does not parse account saves, query GKB, traverse REL, mutate canonical records, publish knowledge, or integrate with the Samantha runtime.

## Safety and evaluation policy

The policy defines no numeric weights, no cross-resource exchange rate, and no scalar ranking. Nine framework criteria remain separate. Missing, unknown, conflicting, stale, and unsupported values are not zero or false. Resource costs retain original units. Benefits require a declared baseline and provenance. The engine abstains when constraints or evidence are insufficient.

Confidence labels (High, Moderate, Low, Insufficient) are qualitative, not calibrated probabilities.

## Sensitivity analysis (v2)

Optional one-factor-at-a-time analysis accepts caller-supplied low/base/high ranges only for an existing numeric input:
- `benefit_expected`: must match one known benefit's baseline, expected base, and unit. Output includes low/base/high incremental benefit (expected minus baseline), break-even baseline, and whether the range reaches/crosses it.
- `cost_amount`: must match one numeric cost amount and unit. Output reports low/base/high and range width in that same unit only.

Ranges must be finite and ordered. Each assumption must include a source reference and caller-declared provenance status `verified` or `supported`, matching an entry in the request's `evidence.sources` by both reference and status. SDE validates this in-request linkage but does not fetch or independently authenticate source claims. Sensitivity requires complete context, validated account context, and sufficient verified/supported evidence; otherwise it is `not_computable`.

Sensitivity is descriptive robustness analysis only. It does not assign weights, produce utility scores, rank alternatives, convert resources, infer probabilities, or alter feasibility/selection. A passing standalone suite does not establish upstream integration or Samantha operational acceptance.

## Layout

- `contracts/`: versioned JSON Schema request/result contracts; v1 retained, v2 active.
- `policies/`: versioned evaluation policy.
- `src/`: validation, feasibility, evaluation, and sensitivity logic.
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

The caller must assemble and validate SJI/GKB/REL context before invoking SDE. Identical JSON input and policy version produce deterministic output.
