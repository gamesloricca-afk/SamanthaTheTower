import { evaluateDecision as evaluateV2 } from "./evaluate-decision-v2.mjs";
import { evaluateDecision as evaluateV3 } from "./evaluate-decision-v3.mjs";

export function evaluateDecision(request) {
  if (request?.schemaVersion === "2.0.0") return evaluateV2(request);
  if (request?.schemaVersion === "3.0.0") return evaluateV3(request);
  const errors = [`/schemaVersion unsupported or missing: ${String(request?.schemaVersion ?? "missing")}`];
  return {
    schemaVersion: "2.0.0",
    requestId: String(request?.requestId ?? "unknown"),
    policyVersion: String(request?.policyVersion ?? "2.0.0"),
    status: "invalid_input",
    recommendation: null,
    objective: String(request?.objective?.description ?? ""),
    inputs: {},
    sources: [],
    accountContext: {},
    alternatives: [],
    costBenefit: [],
    opportunityCost: [],
    riskAndUncertainty: [],
    criteriaAndWeights: { criteria: [], weighting: "not_configured_no_scalar_score" },
    confidence: "Insufficient",
    reasoning: ["Unsupported request schema version; no decision was evaluated."],
    conditionsThatCouldChangeRecommendation: ["Supply a supported decision-request.v2 or decision-request.v3 request."],
    calculationTrace: [{ step: "input_validation", result: "failed", errors }],
    limitations: ["No recommendation was produced from an unsupported request version."],
    sensitivity: { status: "not_computable", method: "one_factor_at_a_time", analysis: "not_computed", reason: "Unsupported request version.", assumptions: [], summary: { requestedCount: 0, computedCount: 0, breakEvenAssumptions: [], selectionImpact: "not_evaluated_no_scalar_score" } },
    errors
  };
}
