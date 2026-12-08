function summarize(values) {
  if (!values.length) {
    return { sampleCount: 0, median: null, mean: null, standardDeviation: null, min: null, max: null };
  }
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values.reduce((sum, value) => sum + ((value - mean) ** 2), 0) / values.length;
  return {
    sampleCount: values.length,
    median,
    mean,
    standardDeviation: Math.sqrt(variance),
    min: sorted[0],
    max: sorted[sorted.length - 1]
  };
}

export function calculateFarmingEconomy(history, { forecast = null, evidenceSources = [] } = {}) {
  const runs = Array.isArray(history) ? history : [];
  const eligibleRuns = [];
  const excludedRuns = [];

  for (const [index, run] of runs.entries()) {
    const runId = run?.runId ?? `row:${index}`;
    const runType = String(run?.runType ?? "UNKNOWN").toUpperCase();

    if (runType === "TOURNAMENT") {
      excludedRuns.push({ runId, reason: "tournament_run_excluded_from_farming_baseline" });
      continue;
    }
    if (runType !== "FARMING") {
      excludedRuns.push({ runId, reason: "run_type_missing_or_unclassified" });
      continue;
    }
    const runSource = evidenceSources.find(source => source?.ref === run?.provenanceRef);
    if (!runSource || runSource.owner !== "SJI" || !["verified", "supported"].includes(runSource.status)) {
      excludedRuns.push({ runId, reason: "battle_history_provenance_unresolved" });
      continue;
    }
    if (typeof run.coinsEarned !== "number" || !Number.isFinite(run.coinsEarned) || run.coinsEarned < 0) {
      excludedRuns.push({ runId, reason: "coins_earned_missing_or_invalid" });
      continue;
    }
    if (typeof run.realTimeSeconds !== "number" || !Number.isFinite(run.realTimeSeconds) || run.realTimeSeconds <= 0) {
      excludedRuns.push({ runId, reason: "real_time_seconds_missing_or_not_positive" });
      continue;
    }

    eligibleRuns.push({
      runId,
      tier: run.tier ?? null,
      observedAt: run.observedAt ?? null,
      battleDate: run.battleDate ?? null,
      evidenceRef: run.provenanceRef,
      coinsEarned: run.coinsEarned,
      realTimeSeconds: run.realTimeSeconds,
      coinsPerHour: run.coinsEarned / run.realTimeSeconds * 3600
    });
  }

  const values = eligibleRuns.map(run => run.coinsPerHour);
  // Prefer timestamps for true recency; do not assume undocumented BattleHistory ordering.
  const battleDatesComplete = eligibleRuns.every(run =>
    typeof run.battleDate === "string" && Number.isFinite(Date.parse(run.battleDate))
  );
  const purchaseOrderRuns = battleDatesComplete
    ? [...eligibleRuns].sort((a, b) => Date.parse(b.battleDate) - Date.parse(a.battleDate))
    : eligibleRuns;
  const recent10Runs = purchaseOrderRuns.slice(0, 10);
  const recent10 = summarize(recent10Runs.map(run => run.coinsPerHour));
  const tiers = new Map();
  for (const run of eligibleRuns) {
    if (run.tier === null || run.tier === undefined) continue;
    const key = String(run.tier);
    if (!tiers.has(key)) tiers.set(key, []);
    tiers.get(key).push(run.coinsPerHour);
  }

  const tierComparison = [...tiers.entries()]
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([tier, tierValues]) => ({ tier, ...summarize(tierValues) }));

  return {
    historical: {
      status: values.length ? "measured" : "unavailable",
      metric: "coins_per_hour",
      formula: "CoinsEarned / RealTimeSeconds * 3600",
      baselineStatistic: "median",
      ...summarize(values),
      eligibleRuns,
      excludedRunCount: excludedRuns.length,
      excludedRuns,
      tierComparison,
      recent10: {
        status: recent10.sampleCount ? "measured" : "unavailable",
        metric: "coins_per_hour",
        statistic: "arithmetic_mean",
        window: "up_to_10_most_recent_eligible_farming_runs",
        ...recent10,
        runIds: recent10Runs.map(run => run.runId),
        ordering: battleDatesComplete ? "battle_date_descending" : "source_order_unverified"
      },
      sampleQuality: "descriptive_only_no_minimum_sample_threshold_configured"
    },
    forecast: forecast === null
      ? { status: "not_provided", value: null }
      : { status: "separate_forecast_input", value: structuredClone(forecast) }
  };
}
