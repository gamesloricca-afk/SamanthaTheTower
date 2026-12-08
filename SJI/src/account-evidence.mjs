function getPath(source, path) {
  const parts = Array.isArray(path) ? path : String(path).split(".");
  let value = source;
  for (const part of parts) {
    if (value === null || typeof value !== "object" || !Object.hasOwn(value, part)) {
      return { present: false, value: undefined };
    }
    value = value[part];
  }
  return { present: true, value };
}

export function extractMappedFacts(rawAccount, fieldMappings, { saveVersion = rawAccount?.saveVersion ?? null, evidenceSources = [] } = {}) {
  if (!rawAccount || typeof rawAccount !== "object" || Array.isArray(rawAccount)) {
    return { raw: rawAccount ?? null, facts: [], errors: ["account_snapshot_must_be_an_object"] };
  }
  const facts = [];
  const errors = [];
  const seen = new Set();

  for (const mapping of fieldMappings ?? []) {
    if (!mapping || typeof mapping.field !== "string" || !mapping.field.trim() ||
        !(typeof mapping.path === "string" || Array.isArray(mapping.path))) {
      errors.push("mapping_requires_field_and_path");
      continue;
    }
    if (seen.has(mapping.field)) {
      errors.push(`duplicate_mapping:${mapping.field}`);
      continue;
    }
    seen.add(mapping.field);

    const observed = getPath(rawAccount, mapping.path);
    const mappingStatus = mapping.provenance?.status;
    const registeredMappingSource = evidenceSources.find(source => source?.ref === mapping.provenance?.ref);
    const mappingEligible = Boolean(
      registeredMappingSource &&
      ["GKB", "external"].includes(registeredMappingSource.owner) &&
      ["verified", "supported"].includes(registeredMappingSource.status) &&
      registeredMappingSource.status === mappingStatus
    );
    const versionMatches = typeof saveVersion === "string" && saveVersion.length > 0 &&
      mapping.saveVersion === saveVersion;
    if (!mappingEligible || !versionMatches) {
      facts.push({
        field: mapping.field,
        state: "unsupported",
        value: observed.present ? observed.value : null,
        unit: mapping.unit ?? null,
        rawPath: mapping.path,
        provenance: mapping.provenance ?? null,
        reason: !mappingEligible
          ? "field_mapping_requires_registered_eligible_provenance"
          : "field_mapping_save_version_missing_or_mismatched"
      });
      continue;
    }

    facts.push({
      field: mapping.field,
      state: !observed.present ? "missing" : observed.value === null ? "null" : "known",
      value: observed.present ? observed.value : null,
      unit: mapping.unit ?? null,
      rawPath: mapping.path,
      provenance: mapping.provenance
    });
  }

  return {
    raw: structuredClone(rawAccount),
    rawPreserved: true,
    saveVersion,
    facts,
    errors
  };
}

export function reconcileDeclaredValue({
  field,
  declaredPresent = false,
  declaredValue = null,
  observedPresent = false,
  observedValue = null,
  unit = null
}) {
  let status = "consistent";
  if (!observedPresent) status = "observed_missing";
  else if (observedValue === null) status = "observed_null";
  else if (!declaredPresent) status = "declaration_missing";
  else if (!Object.is(declaredValue, observedValue)) status = "conflicting";

  return {
    field,
    status,
    declared: { present: declaredPresent, value: declaredPresent ? declaredValue : null },
    observed: { present: observedPresent, value: observedPresent ? observedValue : null },
    unit
  };
}

export function reconcileCfDuration({
  baseSeconds,
  totalSeconds,
  declaredLabLevel = null,
  labContributionSeconds = null,
  labContributionMapping = null,
  saveVersion = null,
  evidenceSources = [],
  toleranceSeconds = 0.001
}) {
  const validBase = Number.isFinite(baseSeconds) && baseSeconds >= 0;
  const validTotal = Number.isFinite(totalSeconds) && totalSeconds >= 0;
  if (!validBase || !validTotal || totalSeconds < baseSeconds) {
    return {
      status: "indeterminate",
      baseSeconds: baseSeconds ?? null,
      totalSeconds: totalSeconds ?? null,
      declaredLabLevel,
      derivedLabContributionSeconds: null,
      labLevelMappingStatus: "unresolved",
      reason: "base_and_total_duration_must_be_finite_nonnegative_values_with_total_not_below_base"
    };
  }

  const derived = totalSeconds - baseSeconds;
  const explicitContributionValid = Number.isFinite(labContributionSeconds) && labContributionSeconds >= 0;
  const durationConsistent = !explicitContributionValid ||
    Math.abs(baseSeconds + labContributionSeconds - totalSeconds) <= toleranceSeconds;

  let mappedContribution = null;
  let mappingAvailable = false;
  const registeredMappingSource = evidenceSources.find(source => source?.ref === labContributionMapping?.provenance?.ref);
  const mappingEligible = Boolean(
    registeredMappingSource &&
    ["GKB", "external"].includes(registeredMappingSource.owner) &&
    ["verified", "supported"].includes(registeredMappingSource.status) &&
    registeredMappingSource.status === labContributionMapping?.provenance?.status &&
    typeof saveVersion === "string" && saveVersion.length > 0 &&
    labContributionMapping?.applicableGameVersion === saveVersion
  );
  const levelMap = labContributionMapping?.byLevel;
  if (mappingEligible && declaredLabLevel !== null && levelMap &&
      Object.hasOwn(levelMap, String(declaredLabLevel))) {
    mappedContribution = levelMap[String(declaredLabLevel)];
    mappingAvailable = Number.isFinite(mappedContribution) && mappedContribution >= 0;
  }

  const labLevelMappingStatus = !mappingAvailable
    ? "unresolved"
    : Math.abs(mappedContribution - derived) <= toleranceSeconds
      ? "consistent"
      : "conflicting";

  const status = !durationConsistent || labLevelMappingStatus === "conflicting"
    ? "conflicting"
    : labLevelMappingStatus === "consistent"
      ? "consistent"
      : "partially_reconciled";

  return {
    status,
    baseSeconds,
    totalSeconds,
    explicitLabContributionSeconds: explicitContributionValid ? labContributionSeconds : null,
    derivedLabContributionSeconds: derived,
    declaredLabLevel,
    mappedLabContributionSeconds: mappingAvailable ? mappedContribution : null,
    labMappingProvenance: mappingEligible ? labContributionMapping.provenance : null,
    labMappingVersion: mappingEligible ? labContributionMapping.applicableGameVersion : null,
    labLevelMappingStatus,
    arithmeticConsistent: durationConsistent,
    note: labLevelMappingStatus === "unresolved"
      ? "Derived duration contribution is not a Lab-level identifier; a version-applicable level-to-duration mapping is required."
      : null
  };
}


const TOWER_SDK_VERSION = "0.14.1";
const TOWER_SDK_COMMIT = "9a95672578fa064d71ddd54fad2ce5027a310b3a";
const TOWER_SDK_SOURCE_URLS = [
  "https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/save/battle/history.ts",
  "https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/save/battle/history-normalize.ts",
  "https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/save/battle/duration.ts",
  "https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/player-stats/fields.data.ts"
];

function readLiveList(value) {
  if (Array.isArray(value)) return { status: "present", items: value };
  if (!value || typeof value !== "object") return { status: "malformed", items: [] };
  const items = Array.isArray(value._items) ? value._items : Array.isArray(value.items) ? value.items : null;
  if (!items) return { status: "malformed", items: [] };
  if (!Number.isInteger(value._size) || value._size < 0 || value._size > items.length) {
    return { status: "indeterminate", items: [], reason: "battle_history_live_size_missing_or_invalid" };
  }
  return { status: "present", items: items.slice(0, value._size) };
}

function finiteSaveNumber(value, seen = new Set()) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "bigint") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value.trim());
    if (Number.isFinite(parsed)) return parsed;
  }
  if (!value || typeof value !== "object" || seen.has(value) || seen.size >= 32) return null;
  seen.add(value);
  if (Object.hasOwn(value, "__value")) return finiteSaveNumber(value.__value, seen);
  if (Object.hasOwn(value, "value__")) return finiteSaveNumber(value.value__, seen);
  if (Object.hasOwn(value, "mantissa") && Object.hasOwn(value, "exponent")) {
    const mantissa = finiteSaveNumber(value.mantissa, seen);
    const exponent = finiteSaveNumber(value.exponent, seen);
    if (mantissa === null || exponent === null) return null;
    const parsed = mantissa * (10 ** exponent);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function readSdkBoolean(value) {
  if (typeof value === "boolean") return value;
  const numeric = finiteSaveNumber(value);
  return numeric === 1 ? true : numeric === 0 ? false : null;
}

const SDK_TICKS_PER_SECOND = 10_000_000;
const SDK_MIN_TICKS_MAGNITUDE = 1_000_000_000;
const SDK_MIN_DECODER_MILLISECONDS_MAGNITUDE = 1_000_000;
const SDK_MAX_PLAUSIBLE_SECONDS = 86_400 * 35;

function pickSdkDurationSeconds(abs) {
  const candidates = [{seconds:abs,kind:"raw"}];
  if (abs >= SDK_MIN_TICKS_MAGNITUDE) candidates.push({seconds:abs/SDK_TICKS_PER_SECOND,kind:"ticks"});
  candidates.push({seconds:abs/1000,kind:"ms"});
  const plausible = candidates.filter(x=>x.seconds>0&&x.seconds<=SDK_MAX_PLAUSIBLE_SECONDS);
  if (!plausible.length) {
    if (abs >= SDK_MIN_TICKS_MAGNITUDE) return abs/SDK_TICKS_PER_SECOND;
    if (abs >= SDK_MIN_DECODER_MILLISECONDS_MAGNITUDE) return abs/1000;
    return abs;
  }
  const raw = plausible.find(x=>x.kind==="raw");
  const ms = plausible.find(x=>x.kind==="ms");
  const ticks = plausible.find(x=>x.kind==="ticks");
  if (ticks && (!raw || ticks.seconds >= raw.seconds/10)) return ticks.seconds;
  if (raw && ms) {
    const millisecondInteger = Number.isInteger(abs) && abs%1000===0 &&
      Math.abs(ms.seconds*1000-abs)<=1;
    if (millisecondInteger) return ms.seconds;
    if (raw.seconds>=86_400 && ms.seconds<3_600 && abs<SDK_MIN_DECODER_MILLISECONDS_MAGNITUDE) return raw.seconds;
    if (raw.seconds<86_400 && ms.seconds<3_600 && raw.seconds>ms.seconds*10) return raw.seconds;
  }
  return Math.max(...plausible.map(x=>x.seconds));
}

function normalizeSdkDurationMagnitude(value, forceTicks = false) {
  const abs = Math.abs(value);
  if (abs === 0) return 0;
  if (forceTicks && abs >= 1) return abs/SDK_TICKS_PER_SECOND;
  return pickSdkDurationSeconds(abs);
}

function readSdkBattleSeconds(raw) {
  if (raw && typeof raw === "object") {
    const isTimeSpan = String(raw.typeName ?? "").toLowerCase().includes("timespan");
    if (raw.__type === "BigInt" && raw.__value != null) {
      const ticks = finiteSaveNumber(raw.__value);
      return ticks !== null ? normalizeSdkDurationMagnitude(Math.abs(ticks), true) : null;
    }
    if (Object.hasOwn(raw, "value__")) {
      const inner = finiteSaveNumber(raw.value__);
      return inner === null ? null : normalizeSdkDurationMagnitude(Math.abs(inner), isTimeSpan && Math.abs(inner)>=1_000_000_000);
    }
    if (typeof raw.totalSeconds === "number" && Number.isFinite(raw.totalSeconds) && raw.totalSeconds>=0) return normalizeSdkDurationMagnitude(raw.totalSeconds);
    if (typeof raw.seconds === "number" && Number.isFinite(raw.seconds) && raw.seconds>=0) return normalizeSdkDurationMagnitude(raw.seconds);
    return null;
  }
  const value = finiteSaveNumber(raw);
  return value === null || value < 0 ? null : normalizeSdkDurationMagnitude(value);
}

function firstPresentValue(record, keys) {
  for (const key of keys) {
    const value = record[key];
    if (value === null || value === undefined) continue;
    if (typeof value === "string" && value.trim() === "") continue;
    if (typeof value === "number" && !Number.isFinite(value)) continue;
    return { key, value };
  }
  return { key: null, value: undefined };
}

/**
 * Adapt the parsed root returned by TheTowerSDK 0.14.1's official-export decoder.
 * This does not decrypt private saves or treat an SDK catalog as live-game proof.
 */
export function adaptTheTowerSdkOfficialExport(parsedRoot, {
  snapshotRef = null,
  observedAt = null
} = {}) {
  const sdkVersion = TOWER_SDK_VERSION;
  const sdkCommit = TOWER_SDK_COMMIT;
  if (!parsedRoot || typeof parsedRoot !== "object" || Array.isArray(parsedRoot)) {
    return { status: "invalid_input", reason: "decoded_save_root_must_be_an_object", history: [], evidenceSources: [] };
  }
  if (typeof snapshotRef !== "string" || !snapshotRef.trim() || snapshotRef !== snapshotRef.trim()) {
    return { status: "invalid_input", reason: "explicit_snapshot_reference_required", history: [], evidenceSources: [] };
  }
  const versionNumber = finiteSaveNumber(parsedRoot.versionNumber);
  const saveFormatVersion = versionNumber === null ? null : String(versionNumber);
  const sdkMappingRef = `external:TheTowerSDK@${sdkVersion}:${sdkCommit}:battleHistory-and-player-coins`;
  const accountEvidenceRef = `${snapshotRef}:battleHistory`;
  const evidenceSources = [
    { ref: sdkMappingRef, owner: "external", status: "supported", source: "TheTowerSDK official-export field and BattleHistory reader", sdkVersion, sdkCommit, sourceUrls: TOWER_SDK_SOURCE_URLS },
    { ref: accountEvidenceRef, owner: "SJI", status: "verified", source: "Observed decoded official-export snapshot", observedAt }
  ];
  const historyKey = Object.keys(parsedRoot).find(key => key.toLowerCase() === "battlehistory");
  if (!historyKey) {
    return { status: "partial", reason: "battle_history_missing_from_save", snapshotRef, observedAt, raw: structuredClone(parsedRoot), rawPreserved: true, saveFormatVersion, sdkVersion, sdkCommit, history: [], evidenceSources, accountEvidenceRef, sdkMappingRef };
  }
  const live = readLiveList(parsedRoot[historyKey]);
  if (live.status !== "present") {
    return { status: "indeterminate", reason: live.reason ?? "battle_history_shape_unrecognized", snapshotRef, observedAt, raw: structuredClone(parsedRoot), rawPreserved: true, saveFormatVersion, sdkVersion, sdkCommit, history: [], evidenceSources, accountEvidenceRef, sdkMappingRef };
  }
  const history = live.items.map((raw, index) => {
    const entry = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const coinsField = firstPresentValue(entry, ["coinsEarned", "coinsEarnedThisRound"]);
    const timeField = firstPresentValue(entry, ["realTime", "realTimeThisRound", "gameplayTimeThisRound"]);
    const coinsRaw = coinsField.value;
    const timeRaw = timeField.value;
    const tournament = readSdkBoolean(entry.isTournament);
    return {
      runId: entry.battleDate != null ? String(entry.battleDate) : `battleHistory:${index}`,
      runType: tournament === true ? "TOURNAMENT" : tournament === false ? "FARMING" : "UNKNOWN",
      tier: finiteSaveNumber(entry.tier),
      coinsEarned: finiteSaveNumber(coinsRaw),
      realTimeSeconds: readSdkBattleSeconds(timeRaw),
      observedAt: entry.battleDate ?? observedAt,
      battleDate: entry.battleDate ?? null,
      provenanceRef: accountEvidenceRef,
      rawIndex: index,
      sourceFields: {
        coinsEarned: coinsField.key,
        realTime: timeField.key,
        isTournament: typeof tournament === "boolean" ? "isTournament" : null
      }
    };
  });
  const coinsPresent = Object.hasOwn(parsedRoot, "coins");
  const coinsValue = coinsPresent ? finiteSaveNumber(parsedRoot.coins) : null;
  return {
    status: "adapted",
    snapshotRef,
    observedAt,
    saveFormatVersion,
    sdkVersion,
    sdkCommit,
    sourceUrls: TOWER_SDK_SOURCE_URLS,
    raw: structuredClone(parsedRoot),
    battleHistoryStatus: "present",
    battleRunCount: history.length,
    history,
    accountFacts: [{
      field: "coins",
      state: !coinsPresent ? "missing" : coinsValue === null ? "unsupported" : "known",
      value: coinsValue,
      unit: "Coins",
      rawPath: "coins",
      provenance: { ref: accountEvidenceRef, owner: "SJI", status: "verified" }
    }, {
      field: "reservedCoins",
      state: "missing",
      value: null,
      unit: "Coins",
      rawPath: null,
      provenance: null,
      reason: "TheTowerSDK player-data field catalog does not define a reservedCoins field; reservation must be separately supplied or remain unknown."
    }],
    evidenceSources,
    accountEvidenceRef,
    sdkMappingRef,
    rawPreserved: true
  };
}


/** Build the SJI-owned accountContext envelope consumed by SDE request v3. */
export function buildDecisionAccountContext(adaptedExport, farmingEconomy) {
  if (!adaptedExport || !["adapted", "partial", "indeterminate"].includes(adaptedExport.status)) {
    return { owner: "SJI", status: "unsupported", accountRef: null, observedAt: null, facts: [] };
  }
  const facts = structuredClone(adaptedExport.accountFacts ?? []);
  const history = farmingEconomy?.historical;
  const hasMeasuredCph = history?.status === "measured" &&
    Number.isFinite(history.median) && history.median >= 0 && history.sampleCount > 0;
  const recent10 = history?.recent10;
  const hasRecent10Cph = recent10?.status === "measured" &&
    Number.isFinite(recent10.mean) && recent10.mean >= 0 && recent10.sampleCount > 0;
  facts.push({
    field: "coins_per_hour_10_run",
    state: hasRecent10Cph ? "known" : "unknown",
    value: hasRecent10Cph ? recent10.mean : null,
    unit: "Coins/hour",
    provenance: hasRecent10Cph
      ? { ref: adaptedExport.accountEvidenceRef, owner: "SJI", status: "verified" }
      : null,
    statistic: "arithmetic_mean",
    sampleCount: recent10?.sampleCount ?? 0,
    runIds: recent10?.runIds ?? [],
    ordering: recent10?.ordering ?? "unavailable"
  });
  facts.push({
    field: "coins_per_hour",
    state: hasMeasuredCph ? "known" : "unknown",
    value: hasMeasuredCph ? history.median : null,
    unit: "Coins/hour",
    provenance: hasMeasuredCph
      ? { ref: adaptedExport.accountEvidenceRef, owner: "SJI", status: "verified" }
      : null,
    statistic: "median",
    sampleCount: history?.sampleCount ?? 0,
    excludedRunCount: history?.excludedRunCount ?? 0
  });
  const requiredFactsKnown = ["coins", "reservedCoins"].every(field =>
    facts.some(fact => fact.field === field && fact.state === "known")
  );
  const status = adaptedExport.status !== "adapted" ? "partial" : requiredFactsKnown ? "validated" : "partial";
  return {
    owner: "SJI",
    status,
    accountRef: adaptedExport.snapshotRef ?? null,
    observedAt: adaptedExport.observedAt ?? null,
    facts,
    evidenceSources: structuredClone(adaptedExport.evidenceSources ?? [])
  };
}
