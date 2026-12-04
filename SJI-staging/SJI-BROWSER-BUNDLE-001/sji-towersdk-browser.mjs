import {
  readToolExportJson,
  readWorkshopFromSaveRoot,
  readModulesFromSaveRoot,
  readCardsFromSaveRoot,
  readLabsFromSaveRoot,
  readPerkChoicesFromSaveRoot,
  readRelicsFromSaveRoot,
  findBattleHistoryItems
} from "thetowersdk/save";

export const SDK_VERSION = "0.14.1";
export const MAX_FILE_BYTES = 25 * 1024 * 1024;

const EXTRACTORS = Object.freeze({
  workshop: readWorkshopFromSaveRoot,
  modules: readModulesFromSaveRoot,
  cards: readCardsFromSaveRoot,
  labs: readLabsFromSaveRoot,
  perks: readPerkChoicesFromSaveRoot,
  relics: readRelicsFromSaveRoot,
  battleHistory: findBattleHistoryItems
});

export const EXTRACTOR_NAMES = Object.freeze(Object.keys(EXTRACTORS));

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Read an official External Tools Export locally from a browser File/Blob.
 * The SDK-normalized root and extractor values are returned in memory only.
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

  const extracts = {};
  for (const [name, extractor] of Object.entries(EXTRACTORS)) {
    extracts[name] = extractor(sdkRoot);
  }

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
    sdkRoot,
    extracts
  };
}
