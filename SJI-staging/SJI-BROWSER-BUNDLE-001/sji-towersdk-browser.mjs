import {
  readToolExportJson,
  readWorkshopFromSaveRoot,
  readModulesFromSaveRoot,
  readCardsFromSaveRoot,
  readLabsFromSaveRoot,
  readPerkChoicesFromSaveRoot,
  readRelicsFromSaveRoot,
  readBotsFromSaveRoot,
  readGuardiansFromSaveRoot,
  readUltimateWeaponsFromSaveRoot,
  readLifetimeFromSaveRoot,
  readPurchasesFromSaveRoot,
  readVaultFromSaveRoot,
  readCollectedThemeNamesFromSaveRoot,
  readCurrentRunFromSaveRoot,
  readRuntimeControlsFromSaveRoot,
  readDissonanceCycleWavesFromSaveRoot,
  listImportableBattleRuns,
  readDurationSecondsFromSave
} from "thetowersdk/save";

import {
  SJI_SDK_READER_BINDINGS,
  SJI_TOWER_SDK_VERSION,
  readSjiSdkDomains,
  adaptSjiBattleHistoryFromSdk
} from "../SJI-SDK-TO-UAP-TRACEABILITY-001/sji-sdk-reader-bridge.mjs";

export const SDK_VERSION = SJI_TOWER_SDK_VERSION;
export const MAX_FILE_BYTES = 25 * 1024 * 1024;

const SDK_SAVE_API = Object.freeze({
  readWorkshopFromSaveRoot,
  readModulesFromSaveRoot,
  readCardsFromSaveRoot,
  readLabsFromSaveRoot,
  readPerkChoicesFromSaveRoot,
  readRelicsFromSaveRoot,
  readBotsFromSaveRoot,
  readGuardiansFromSaveRoot,
  readUltimateWeaponsFromSaveRoot,
  readLifetimeFromSaveRoot,
  readPurchasesFromSaveRoot,
  readVaultFromSaveRoot,
  readCollectedThemeNamesFromSaveRoot,
  readCurrentRunFromSaveRoot,
  readRuntimeControlsFromSaveRoot,
  readDissonanceCycleWavesFromSaveRoot,
  listImportableBattleRuns,
  readDurationSecondsFromSave
});

export const EXTRACTOR_NAMES = Object.freeze(
  SJI_SDK_READER_BINDINGS.map(({ domain }) => domain)
);

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Read an official External Tools Export locally from a browser File/Blob.
 * SDK decoding and domain interpretation remain owned by TowerSDK 0.14.1.
 * Raw sdkRoot is preserved; reader failures are reported per domain.
 */
export async function readSjiBrowserExport(file, options = {}) {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new TypeError("Expected a browser File or Blob with arrayBuffer().");
  }

  const maxBytes = options.maxBytes ?? MAX_FILE_BYTES;
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1) {
    throw new RangeError("maxBytes must be a positive safe integer.");
  }

  if (Number.isFinite(file.size) && file.size > maxBytes) {
    throw new RangeError("Export file exceeds the configured size limit.");
  }

  const buffer = await file.arrayBuffer();
  if (buffer.byteLength > maxBytes) {
    throw new RangeError("Export file exceeds the configured size limit.");
  }

  const sdkRoot = readToolExportJson(new Uint8Array(buffer));
  if (!isRecord(sdkRoot)) {
    throw new TypeError("Unsupported input. Select the official The Tower tool_export.json export.");
  }

  const sdkRead = readSjiSdkDomains(sdkRoot, SDK_SAVE_API, {
    sdkVersion: SDK_VERSION
  });
  const sjiBattleHistory = adaptSjiBattleHistoryFromSdk(
    sdkRead.extracts.battleHistory,
    {
      readDurationSecondsFromSave,
      snapshotRef: options.snapshotRef,
      observedAt: options.observedAt ?? null
    }
  );

  return {
    sdk: {
      name: "thetowersdk",
      version: SDK_VERSION
    },
    source: {
      format: "official-tool-export-json",
      byteLength: buffer.byteLength
    },
    compatibilityStatus: "UNVERIFIED_GAME_VERSION",
    sourceAuthority: "SUPPORTING_ONLY",
    sdkRoot: sdkRead.sdkRoot,
    extracts: sdkRead.extracts,
    readerStates: sdkRead.readerStates,
    readerCoverage: sdkRead.readerCoverage,
    sjiBattleHistory
  };
}
