# Strategic Decision Engine (SDE)

> **Architecture boundary (2026-12-04):** SDE is the strategic-decision owner branch. The source implementation and its tests are repository artifacts; GitHub CI evidence does not prove ChatGPT can execute the module. Samantha's user-facing analysis must use only capabilities actually available inside ChatGPT + GitHub.

**Status:** Implemented candidate; verification is limited to standalone tests in this branch.  
**Active request contract:** Decision Request v3.0.0; v2.0.0 is retained as a historical compatibility contract.  
**Active result contract:** Decision Result v2.0.0.  
**Active evaluation policy:** policyVersion 2.0.0.  
**Execution boundary:** Standalone Node.js implementation artifact; repository CI/standalone tests only. It is not invoked by ChatGPT and is not a deployed Samantha runtime.

## Contract versioning

The three version identifiers have separate responsibilities and must not be inferred from one another:

| Contract / policy | Current identity | Disposition |
|---|---|---|
| Decision Request | schemaVersion: 3.0.0 | Active request contract; includes the hardened provenance requirements |
| Decision Request | schemaVersion: 2.0.0 | Historical compatibility contract; retained with its v2-specific validation/evaluation path |
| Decision Result | schemaVersion: 2.0.0 | Current result contract; unchanged by the request-contract major-version change |
| Evaluation Policy | policyVersion: 2.0.0 | Current evaluation policy; unchanged by the request-contract major-version change |

The v3 request schema is contracts/decision-request.v3.schema.json; the v2 request schema remains contracts/decision-request.v2.schema.json. Request validation dispatches by schemaVersion to the corresponding version-specific validator. Unsupported or missing request versions are rejected; the supported policy version remains independently validated as 2.0.0.

A request-schema version change does not automatically change the result schema or evaluation policy. Update those identifiers only when their own contract or semantics materially change, with separate compatibility analysis and approval.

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

## Sensitivity analysis (policy v2.0.0)

Optional one-factor-at-a-time analysis accepts caller-supplied low/base/high ranges only for an existing numeric input:
- benefit_expected: must match one known benefit's baseline, expected base, and unit. Output includes low/base/high incremental benefit (expected minus baseline), break-even baseline, and whether the range reaches/crosses it.
- cost_amount: must match one numeric cost amount and unit. Output reports low/base/high and range width in that same unit only.

Ranges must be finite and ordered. Each assumption must include a source reference and caller-declared provenance status verified or supported, matching an entry in the request's evidence.sources by both reference and status. SDE validates this in-request linkage but does not fetch or independently authenticate source claims. Sensitivity requires complete context, validated account context, and sufficient verified/supported evidence; otherwise it is not_computable.

Sensitivity is descriptive robustness analysis only. It does not assign weights, produce utility scores, rank alternatives, convert resources, infer probabilities, or alter feasibility/selection. A passing standalone suite does not establish upstream integration or Samantha operational acceptance.

## Layout

- contracts/: versioned JSON Schema request/result contracts; request v3 is active, request v2 is historical compatibility, and Decision Result v2 remains current.
- policies/: versioned evaluation policy; policyVersion 2.0.0 is current.
- src/: validation, feasibility, evaluation, and sensitivity logic.
- tests/: unit, contract, and regression tests.

## Run

    npm test

## API

    import { evaluateDecision } from "./src/index.mjs";
    const result = evaluateDecision(request);

The caller must assemble and validate SJI/GKB/REL context before invoking SDE. Identical JSON input and policy version produce deterministic output.


## CF same-snapshot regression — 2026-12-09

The SDE regression suite now includes a four-way comparison envelope for CF Duration, CF Range, CF Damage Reduction, and Save/Defer. All alternatives share the same SJI account snapshot and farming median. Unknown survival effects remain UNKNOWN.

The regression deliberately does **not** promote the current Tower Hub / TheTowerSDK CF Lab values into eligible cost evidence: the corresponding GKB claims remain EXTERNAL-UNVERIFIED and have no resolved applicable game version. Direct costs backed by an ineligible source are rejected as invalid input; alternatives whose affordability evidence is unresolved do not receive a recommendation. Save/Defer remains visible, but is not automatically declared strategically optimal.

The SJI adapter's current account context also preserves `reservedCoins` as missing because the pinned SDK player-data catalog does not define that field. SDE therefore cannot independently pass a direct coin-affordability check until a separate verified reservation observation is supplied.

**Validation:** 59/59 SDE tests pass on the current owner-branch commit, including a GitHub Actions cross-branch test that checks out SJI and invokes the actual SJI adapter, farming-economy calculator, SDE account-context projection, and SDE v3 evaluator in one synthetic trace. This validates module-to-module compatibility and abstention behavior, not a player-facing runtime.
