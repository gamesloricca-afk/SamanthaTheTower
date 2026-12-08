import { buildEvidenceIndex, resolveEvidenceReference } from "../validation/evidence-manifest.mjs";

const COIN_RESOURCE = /^coins?$/i;
const ACCOUNT_FACTS = {
  balance: new Set(["coins", "coinBalance"]),
  reserved: new Set(["reservedCoins", "coinsReserved"])
};

function readAccountFact(accountContext, acceptedFields, evidenceIndex) {
  const facts = (accountContext?.facts ?? []).filter(f => acceptedFields.has(f?.field));
  if (facts.length !== 1) {
    return { status: "indeterminate", reason: facts.length ? "duplicate_account_facts" : "account_fact_missing" };
  }
  const fact = facts[0];
  if (fact.state !== "known") return { status: "indeterminate", reason: `account_fact_${fact.state ?? "unknown"}` };
  if (typeof fact.value !== "number" || !Number.isFinite(fact.value) || fact.value < 0) {
    return { status: "indeterminate", reason: "account_fact_not_a_nonnegative_finite_number" };
  }
  const resolved = resolveEvidenceReference(evidenceIndex, fact.provenance?.ref, {
    allowedOwners: ["SJI"],
    requireEligible: true
  });
  if (!resolved.source || resolved.reason) {
    return { status: "indeterminate", reason: resolved.reason ?? "account_fact_provenance_unresolved" };
  }
  return { status: "known", value: fact.value, unit: fact.unit ?? null, evidenceRef: fact.provenance.ref };
}

function evaluateCoinAffordability(alternative, accountContext, evidenceIndex) {
  const coinCosts = (alternative.costs ?? []).filter(cost =>
    cost.costType === "direct" && COIN_RESOURCE.test(String(cost.resource ?? "").trim())
  );
  if (!coinCosts.length) return null;

  const units = new Set(coinCosts.map(cost => cost.unit));
  const amountsValid = coinCosts.every(cost =>
    typeof cost.amount === "number" && Number.isFinite(cost.amount) && cost.amount >= 0
  );
  const costSourcesValid = coinCosts.every(cost => {
    const resolved = resolveEvidenceReference(evidenceIndex, cost.provenance?.ref, {
      allowedOwners: ["GKB"],
      requireEligible: true
    });
    return Boolean(resolved.source && !resolved.reason);
  });
  if (evidenceIndex.errors.length || units.size !== 1 || !amountsValid || !costSourcesValid) {
    return {
      constraintId: "__affordability__:coins",
      status: "indeterminate",
      evidenceRef: null,
      note: evidenceIndex.errors.length ? "evidence_manifest_invalid_or_duplicated" : units.size !== 1 ? "coin_cost_units_conflict" : !amountsValid ? "coin_cost_must_be_a_nonnegative_finite_number" : "coin_cost_provenance_must_resolve_to_eligible_GKB_evidence"
    };
  }

  const balance = readAccountFact(accountContext, ACCOUNT_FACTS.balance, evidenceIndex);
  const reserved = readAccountFact(accountContext, ACCOUNT_FACTS.reserved, evidenceIndex);
  if (balance.status !== "known" || reserved.status !== "known") {
    return {
      constraintId: "__affordability__:coins",
      status: "indeterminate",
      evidenceRef: null,
      note: balance.reason ?? reserved.reason ?? "coin_balance_or_reservation_unavailable"
    };
  }

  const unit = [...units][0];
  if (balance.unit !== unit || reserved.unit !== unit) {
    return {
      constraintId: "__affordability__:coins",
      status: "indeterminate",
      evidenceRef: null,
      note: "coin_balance_reserved_and_upgrade_cost_units_must_match"
    };
  }

  const observedCoins = balance.value;
  const reservedCoins = reserved.value;
  const spendableCoins = observedCoins - reservedCoins;
  const upgradeCost = coinCosts.reduce((sum, cost) => sum + cost.amount, 0);
  if (spendableCoins < 0) {
    return {
      constraintId: "__affordability__:coins",
      status: "indeterminate",
      evidenceRef: null,
      note: "reserved_coins_exceed_observed_balance",
      observedCoins,
      reservedCoins,
      spendableCoins,
      upgradeCost,
      unit
    };
  }

  return {
    constraintId: "__affordability__:coins",
    status: spendableCoins >= upgradeCost ? "pass" : "fail",
    evidenceRef: null,
    note: spendableCoins >= upgradeCost ? "independently_calculated_affordable" : "insufficient_spendable_coins",
    observedCoins,
    reservedCoins,
    spendableCoins,
    upgradeCost,
    unit,
    accountEvidenceRefs: [balance.evidenceRef, reserved.evidenceRef],
    costEvidenceRefs: coinCosts.map(cost => cost.provenance.ref)
  };
}

export function checkFeasibility(alternative, constraints, evidenceSources = [], accountContext = null) {
  const evidenceIndex = buildEvidenceIndex(evidenceSources);
  const declared = new Map((constraints ?? []).filter(c => c.hard).map(c => [c.id, c]));
  const checks = new Map((alternative.constraintChecks ?? []).map(c => [c.constraintId, c]));
  const outcomes = [];

  for (const [id] of declared) {
    const check = checks.get(id);
    let status = check?.status ?? "unknown";
    let note = check?.note ?? null;
    if (["pass", "fail"].includes(status)) {
      const resolved = evidenceIndex.errors.length
        ? { source: null, reason: "evidence manifest contains invalid or duplicate refs" }
        : resolveEvidenceReference(evidenceIndex, check?.evidenceRef, { requireEligible: true });
      if (!resolved.source || resolved.reason) {
        status = "unknown";
        note = [note, resolved.reason ?? "constraint evidence is unresolved"].filter(Boolean).join("; ");
      }
    }
    outcomes.push({ constraintId: id, status, evidenceRef: check?.evidenceRef ?? null, note });
  }

  const extra = (alternative.constraintChecks ?? []).filter(c => !declared.has(c.constraintId));
  for (const c of extra) {
    outcomes.push({
      constraintId: c.constraintId,
      status: c.status,
      evidenceRef: c.evidenceRef ?? null,
      note: c.note ?? null,
      undeclared: true
    });
  }

  // Caller-supplied PASS values never establish affordability. It is recalculated
  // from SJI balance/reservation facts and GKB cost evidence for each direct coin cost.
  const affordability = evaluateCoinAffordability(alternative, accountContext, evidenceIndex);
  if (affordability) outcomes.push(affordability);

  const hasFail = outcomes.some(x => x.status === "fail");
  const unresolved = outcomes.some(x => ["unknown", "conflicting", "unsupported", "indeterminate"].includes(x.status));
  const status = hasFail ? "infeasible" : unresolved ? "indeterminate" : "feasible";
  return { status, checks: outcomes };
}
