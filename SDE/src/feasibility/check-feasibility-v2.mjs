export function checkFeasibility(alternative, constraints) {
  const declared = new Map((constraints ?? []).filter(c => c.hard).map(c => [c.id, c]));
  const checks = new Map((alternative.constraintChecks ?? []).map(c => [c.constraintId, c]));
  const outcomes = [];
  for (const [id] of declared) {
    const check = checks.get(id);
    outcomes.push({ constraintId: id, status: check?.status ?? "unknown", evidenceRef: check?.evidenceRef ?? null, note: check?.note ?? null });
  }
  const extra = (alternative.constraintChecks ?? []).filter(c => !declared.has(c.constraintId));
  for (const c of extra) outcomes.push({ constraintId: c.constraintId, status: c.status, evidenceRef: c.evidenceRef ?? null, note: c.note ?? null, undeclared: true });
  const hasFail = outcomes.some(x => x.status === "fail");
  const unresolved = outcomes.some(x => ["unknown","conflicting","unsupported"].includes(x.status));
  const status = hasFail ? "infeasible" : unresolved ? "indeterminate" : "feasible";
  return { status, checks: outcomes };
}
