/**
 * SJI bridge for the pinned TowerSDK save readers.
 *
 * The SDK owns save decoding, typed domain interpretation, and Battle History
 * key normalization. This module only orchestrates those public readers and
 * adapts their output into the existing SJI farming-economy row contract.
 *
 * Pass the exports from `thetowersdk/save` as sdkSaveApi. Keeping the API
 * injected makes the bridge testable without duplicating SDK parsing logic.
 */

export const SJI_TOWER_SDK_VERSION = "0.14.1";

export const SJI_SDK_READER_BINDINGS = Object.freeze([
  { domain: "workshop", reader: "readWorkshopFromSaveRoot" },
  { domain: "modules", reader: "readModulesFromSaveRoot" },
  { domain: "cards", reader: "readCardsFromSaveRoot" },
  { domain: "labs", reader: "readLabsFromSaveRoot" },
  { domain: "perks", reader: "readPerkChoicesFromSaveRoot" },
  { domain: "relics", reader: "readRelicsFromSaveRoot" },
  { domain: "bots", reader: "readBotsFromSaveRoot" },
  { domain: "guardians", reader: "readGuardiansFromSaveRoot" },
  { domain: "ultimateWeapons", reader: "readUltimateWeaponsFromSaveRoot" },
  { domain: "lifetime", reader: "readLifetimeFromSaveRoot" },
  { domain: "purchases", reader: "readPurchasesFromSaveRoot" },
  { domain: "vault", reader: "readVaultFromSaveRoot" },
  { domain: "themes", reader: "readCollectedThemeNamesFromSaveRoot" },
  { domain: "currentRun", reader: "readCurrentRunFromSaveRoot" },
  { domain: "runtimeControls", reader: "readRuntimeControlsFromSaveRoot" },
  { domain: "dissonanceCycleWaves", reader: "readDissonanceCycleWavesFromSaveRoot" },
  // This SDK helper returns importable Battle History entries with legacy and
  // *ThisRound fields stitched to canonical keys, respecting serialized size.
  { domain: "battleHistory", reader: "listImportableBattleRuns" }
]);

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function finiteSaveNumber(value, seen = new Set()) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "bigint") {
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const number = Number(value.trim().replace(/,/g, ""));
    return Number.isFinite(number) ? number : null;
  }
  if (!value || typeof value !== "object" || seen.has(value) || seen.size >= 32) return null;
  seen.add(value);
  if (Object.hasOwn(value, "__value")) return finiteSaveNumber(value.__value, seen);
  if (Object.hasOwn(value, "value__")) return finiteSaveNumber(value.value__, seen);
  if (Object.hasOwn(value, "mantissa") && Object.hasOwn(value, "exponent")) {
    const mantissa = finiteSaveNumber(value.mantissa, seen);
    const exponent = finiteSaveNumber(value.exponent, seen);
    if (mantissa === null || exponent === null) return null;
    const number = mantissa * (10 ** exponent);
    return Number.isFinite(number) ? number : null;
  }
  return null;
}

function firstPresentKey(record, keys) {
  return keys.find(key => Object.hasOwn(record, key) &&
    record[key] !== null && record[key] !== undefined &&
    !(typeof record[key] === "string" && record[key].trim() === "")) ?? null;
}

/**
 * Invoke the pinned SDK's existing typed readers. Missing exports and reader
 * exceptions are reported per-domain; one unsupported reader does not erase
 * successful results from other domains. sdkRoot is returned unchanged.
 */
export function readSjiSdkDomains(sdkRoot, sdkSaveApi, { sdkVersion = SJI_TOWER_SDK_VERSION } = {}) {
  if (!isRecord(sdkRoot)) throw new TypeError("sdkRoot_must_be_an_object");
  if (!isRecord(sdkSaveApi)) throw new TypeError("sdk_save_api_must_be_an_object");

  const extracts = {};
  const readerStates = {};

  for (const { domain, reader } of SJI_SDK_READER_BINDINGS) {
    const read = sdkSaveApi[reader];
    if (typeof read !== "function") {
      readerStates[domain] = { status: "unavailable", reader, reason: "sdk_reader_export_missing" };
      continue;
    }

    try {
      const value = read(sdkRoot);
      extracts[domain] = value;
      readerStates[domain] = {
        status: value === null || value === undefined
          ? "no_data"
          : Array.isArray(value) && value.length === 0
            ? "empty"
            : "read",
        reader,
        ...(Array.isArray(value) ? { itemCount: value.length } : {})
      };
    } catch (error) {
      readerStates[domain] = {
        status: "error",
        reader,
        reason: error instanceof Error ? error.message : String(error)
      };
    }
  }

  const counts = Object.values(readerStates).reduce((result, state) => {
    result[state.status] = (result[state.status] ?? 0) + 1;
    return result;
  }, {});

  return {
    sdk: { name: "thetowersdk", version: sdkVersion },
    sdkRoot,
    extracts,
    readerStates,
    readerCoverage: {
      requested: SJI_SDK_READER_BINDINGS.length,
      returned: Object.keys(extracts).length,
      counts
    }
  };
}

/**
 * Adapt the SDK's listImportableBattleRuns() output for SJI farming-economy.
 * Duration interpretation is delegated to the SDK's readDurationSecondsFromSave
 * helper; this module does not maintain a parallel duration heuristic.
 */
export function adaptSjiBattleHistoryFromSdk(
  sdkRuns,
  { readDurationSecondsFromSave, snapshotRef, observedAt = null } = {}
) {
  if (typeof snapshotRef !== "string" || !snapshotRef.trim() || snapshotRef !== snapshotRef.trim()) {
    return { status: "invalid_input", reason: "explicit_snapshot_reference_required", history: [] };
  }
  if (!Array.isArray(sdkRuns)) {
    return { status: "indeterminate", reason: "sdk_battle_history_reader_did_not_return_an_array", history: [] };
  }
  if (typeof readDurationSecondsFromSave !== "function") {
    return { status: "unsupported", reason: "sdk_duration_reader_export_missing", history: [] };
  }

  const evidenceRef = `${snapshotRef}:battleHistory`;
  const history = sdkRuns.map((run, index) => {
    const entry = isRecord(run) ? run : {};
    const coinsKey = firstPresentKey(entry, ["coinsEarned", "coinsEarnedThisRound"]);
    const timeKey = firstPresentKey(entry, ["realTime", "realTimeThisRound", "gameplayTimeThisRound"]);
    const tournament = typeof entry.isTournament === "boolean" ? entry.isTournament : null;
    let realTimeSeconds = null;

    if (timeKey !== null) {
      try {
        const duration = readDurationSecondsFromSave(entry[timeKey]);
        realTimeSeconds = Number.isFinite(duration) && duration >= 0 ? duration : null;
      } catch {
        realTimeSeconds = null;
      }
    }

    return {
      runId: entry.battleDate != null ? String(entry.battleDate) : `sdk-battle-history:${index}`,
      runType: tournament === true ? "TOURNAMENT" : tournament === false ? "FARMING" : "UNKNOWN",
      tier: finiteSaveNumber(entry.tier),
      coinsEarned: coinsKey === null ? null : finiteSaveNumber(entry[coinsKey]),
      realTimeSeconds,
      observedAt: entry.battleDate ?? observedAt,
      battleDate: entry.battleDate ?? null,
      provenanceRef: evidenceRef,
      rawIndex: index,
      sourceFields: {
        coinsEarned: coinsKey,
        realTime: timeKey,
        isTournament: tournament === null ? null : "isTournament",
        sdkReader: "listImportableBattleRuns",
        sdkDurationReader: "readDurationSecondsFromSave"
      }
    };
  });

  return {
    status: "adapted",
    snapshotRef,
    observedAt,
    sdkVersion: SJI_TOWER_SDK_VERSION,
    battleRunCount: history.length,
    history,
    evidenceRef,
    rawSdkRunsPreserved: sdkRuns
  };
}
