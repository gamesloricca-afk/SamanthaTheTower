import { validateRequest } from "../validation/validate-request.mjs";
import { checkFeasibility } from "../feasibility/check-feasibility.mjs";

const CRITERIA = [
  ["account_fit","Account Fit"],["objective_fit","Objective Fit"],["existing_synergy","Existing Synergy"],
  ["resource_cost","Resource Cost"],["opportunity_cost","Opportunity Cost"],["immediate_value","Immediate Value"],
  ["long_term_value","Long-Term Value"],["reliability","Reliability"],["flexibility","Flexibility"]
];

export function evaluateDecision(request) {
  const errors = validateRequest(request);
  if (errors.length) return {
    schemaVersion:"1.0.0", requestId:String(request?.requestId ?? "unknown"), policyVersion:String(request?.policyVersion ?? "unknown"),
    status:"invalid_input", recommendation:null, objective:String(request?.objective?.description ?? ""),
    inputs:{}, sources:[], accountContext:{}, alternatives:[], costBenefit:[], opportunityCost:[], riskAndUncertainty:[],
    criteriaAndWeights:{criteria:CRITERIA.map(([id,label])=>({id,label})),weighting:"not_configured_no_scalar_score"},
    sensitivity:{status:"not_computed",analysis:"qualitative_only",reason:"Input validation failed; no sensitivity analysis was evaluated.",drivers:[]},
    confidence:"Insufficient", reasoning:["Input validation failed; no decision was evaluated."],
    conditionsThatCouldChangeRecommendation:["Supply a request conforming to the supported input schema and policy version."],
    calculationTrace:[{step:"input_validation",result:"failed",errors}], limitations:["No recommendation was produced from invalid input."], errors
  };
  const evaluated = request.alternatives.map(alt => {
    const feasibility = checkFeasibility(alt, request.constraints);
    const criteria = CRITERIA.map(([id,label]) => {
      const entries = alt.criteria.filter(x => x.criterionId === id);
      return { criterionId:id, label, assessment:entries.length === 1 ? entries[0].assessment : entries.length === 0 ? "unknown" : "conflicting", evidence:entries };
    });
    return { id:alt.id, label:alt.label, feasibility, criteria, costs:alt.costs, benefits:alt.benefits, risks:alt.risks };
  });
  const feasible = evaluated.filter(x => x.feasibility.status === "feasible");
  const unresolvedContext = ["partial","missing","conflicting","unsupported","stale"].includes(request.contextStatus) ||
    ["partial","missing","conflicting","unsupported","stale"].includes(request.accountContext.status);
  const materialUnknown = evaluated.some(x => x.criteria.some(c => ["unknown","conflicting","unsupported"].includes(c.assessment)));
  const hardUnresolved = evaluated.some(x => x.feasibility.status === "indeterminate");
  let status = "comparative_only";
  let recommendation = null;
  if (feasible.length === 0) status = "abstained";
  else if (feasible.length === 1 && evaluated.length > 1 && !unresolvedContext && !materialUnknown && !hardUnresolved &&
      request.evidence.confidence !== "Insufficient" && ["verified","supported"].includes(request.evidence.status)) {
    status = "recommendation";
    recommendation = { alternativeId:feasible[0].id, basis:"sole_feasible_option" };
  } else if (request.evidence.confidence === "Insufficient" || unresolvedContext || hardUnresolved) status = "abstained";
  const allCosts = evaluated.flatMap(a => a.costs.map(c => ({ alternativeId:a.id, ...c })));
  const allBenefits = evaluated.flatMap(a => a.benefits.map(b => {
    let incremental = { status:"not_calculated", reason:"A numeric baseline, expected value, unit, explicit formula, and provenance are required." };
    if (b.state === "known" && typeof b.baseline === "number" && typeof b.expected === "number" &&
        typeof b.unit === "string" && typeof b.formula === "string" && b.provenance && typeof b.provenance === "object") {
      incremental = { status:"calculated", value:b.expected-b.baseline, unit:b.unit, formula:b.formula, provenance:b.provenance };
    }
    return { alternativeId:a.id, ...b, incremental };
  }));
  const allRisks = evaluated.flatMap(a => a.risks.map(r => ({ alternativeId:a.id, ...r })));
  const reasons = status === "recommendation" ? ["Only one alternative satisfies all declared hard constraints; no weighted score was used."] :
    status === "abstained" ? ["A safe recommendation cannot be made from the supplied feasibility, context, or evidence state."] :
    ["Alternatives are presented as a multidimensional comparison; no approved weighting policy permits scalar ranking."];
  const conditions = ["A validated account-context update may change feasibility or account fit.","New or corrected GKB/REL evidence may change criteria assessments.","An approved, versioned weighting policy may enable a governed ranking in a future policy version."];
  return {
    schemaVersion:"1.0.0", requestId:request.requestId, policyVersion:request.policyVersion, status, recommendation,
    objective:request.objective.description,
    inputs:{contextStatus:request.contextStatus, alternativeIds:evaluated.map(a=>a.id), constraintCount:request.constraints.length},
    sources:request.evidence.sources, accountContext:request.accountContext, alternatives:evaluated,
    costBenefit:allBenefits, opportunityCost:allCosts.filter(c=>c.costType === "opportunity"),
    riskAndUncertainty:allRisks,
    sensitivity:{
      status:"not_computed",
      analysis:"qualitative_only",
      reason:"No approved numeric weighting, normalization, or calibrated probability model exists.",
      drivers:evaluated.flatMap(a=>a.criteria.filter(c=>["unknown","conflicting","unsupported"].includes(c.assessment)).map(c=>({alternativeId:a.id,criterionId:c.criterionId,state:c.assessment})))
    },
    criteriaAndWeights:{criteria:CRITERIA.map(([id,label])=>({id,label})), weighting:"not_configured_no_scalar_score"},
    confidence:status==="abstained" ? "Insufficient" : request.evidence.confidence,
    reasoning:reasons, conditionsThatCouldChangeRecommendation:conditions,
    calculationTrace:[
      {step:"input_validation",result:"passed",detail:"Request structure and supported versions validated."},
      {step:"hard_constraints",result:evaluated.map(a=>({alternativeId:a.id,status:a.feasibility.status,checks:a.feasibility.checks}))},
      {step:"incremental_benefits",result:allBenefits.map(b=>({alternativeId:b.alternativeId,metric:b.metric,incremental:b.incremental}))},
      {step:"scoring",result:"not_performed",detail:"No approved numeric weights, normalization, or cross-resource conversion exists."},
      {step:"selection",result:status,detail:"Recommendation is permitted only for a sole feasible option with complete context and sufficient evidence."}
    ],
    limitations:["SDE does not retrieve or validate upstream SJI, GKB, or REL data.","No numeric weights, scalar score, probability, or cross-resource conversion is configured.","A qualitative criterion assessment is not a measured benefit.","No end-to-end Samantha integration is claimed."]
  };
}
