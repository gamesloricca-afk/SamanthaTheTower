const CRITERIA = new Set(["account_fit","objective_fit","existing_synergy","resource_cost","opportunity_cost","immediate_value","long_term_value","reliability","flexibility"]);
const CONFIDENCE = new Set(["High","Moderate","Low","Insufficient"]);
const STATUSES = new Set(["complete","partial","missing","conflicting","unsupported","stale"]);

export function validateRequest(request) {
  const errors = [];
  if (!request || typeof request !== "object" || Array.isArray(request)) return ["request must be an object"];
  if (request.schemaVersion !== "1.0.0") errors.push("unsupported schemaVersion");
  if (request.policyVersion !== "1.0.0") errors.push("unsupported policyVersion");
  if (typeof request.requestId !== "string" || !request.requestId.trim()) errors.push("requestId is required");
  if (!request.objective || typeof request.objective.description !== "string" || !request.objective.description.trim()) errors.push("objective.description is required");
  if (!STATUSES.has(request.contextStatus)) errors.push("invalid contextStatus");
  if (!request.accountContext || request.accountContext.owner !== "SJI" || !["validated","partial","missing","conflicting","unsupported","stale"].includes(request.accountContext.status)) errors.push("accountContext must identify SJI ownership and a supported status");
  if (!Array.isArray(request.alternatives) || request.alternatives.length === 0) errors.push("at least one alternative is required");
  else {
    const ids = new Set();
    for (const [i, alt] of request.alternatives.entries()) {
      if (!alt || typeof alt.id !== "string" || !alt.id.trim() || ids.has(alt.id)) errors.push(`alternatives[${i}].id must be non-empty and unique`);
      else ids.add(alt.id);
      if (typeof alt.label !== "string" || !alt.label.trim()) errors.push(`alternatives[${i}].label is required`);
      for (const field of ["constraintChecks","criteria","costs","benefits","risks"]) if (!Array.isArray(alt[field])) errors.push(`alternatives[${i}].${field} must be an array`);
      for (const c of alt.criteria ?? []) if (!CRITERIA.has(c.criterionId) || !["positive","neutral","negative","unknown","conflicting","unsupported"].includes(c.assessment)) errors.push(`alternatives[${i}] contains an invalid criterion assessment`);
    }
  }
  if (!Array.isArray(request.constraints)) errors.push("constraints must be an array");
  if (!request.evidence || !["verified","supported","source_reported","unverified","conflicting"].includes(request.evidence.status) || !CONFIDENCE.has(request.evidence.confidence) || !Array.isArray(request.evidence.sources)) errors.push("evidence status, confidence, and sources are required");
  return errors;
}
