#!/usr/bin/env node
/**
 * Read-only TowerSDK 0.14.1 Tool Export runner.
 * Package mode: node run-sdk-extraction.mjs <save.json> [uap-output.json]
 * Bundle mode: node run-sdk-extraction.mjs --bundle <bundle.mjs> <save.json> [uap-output.json]
 * Emits the SDK UAP envelope; extractor values are not remapped.
 */
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const EXPECTED_SDK_VERSION = "0.14.1";
const args = process.argv.slice(2);
const bundleMode = args[0] === "--bundle";
const bundlePath = bundleMode ? args[1] : null;
const inputPath = bundleMode ? args[2] : args[0];
const outputPath = bundleMode ? args[3] : args[1];
if (!inputPath || (bundleMode && !bundlePath)) {
  console.error("Usage: node run-sdk-extraction.mjs <save.json> [uap-output.json]\n   or: node run-sdk-extraction.mjs --bundle <bundle.mjs> <save.json> [uap-output.json]");
  process.exit(2);
}
const bytes = await readFile(resolve(inputPath));
let uap;
try {
  if (bundleMode) {
    const api = await import(pathToFileURL(resolve(bundlePath)).href);
    if (api.SDK_VERSION !== EXPECTED_SDK_VERSION || typeof api.readSjiBrowserExport !== "function") {
      throw new Error("Browser bundle identity/API mismatch; expected TowerSDK 0.14.1.");
    }
    uap = await api.readSjiBrowserExport(new Blob([bytes]));
  } else {
    const sdk = await import("thetowersdk/save");
    const root = sdk.readToolExportJson(new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength));
    if (!root || typeof root !== "object" || Array.isArray(root)) throw new TypeError("TowerSDK JSON reader did not return a save-root object.");
    const extractors = {
      workshop: sdk.readWorkshopFromSaveRoot, modules: sdk.readModulesFromSaveRoot,
      cards: sdk.readCardsFromSaveRoot, labs: sdk.readLabsFromSaveRoot,
      perks: sdk.readPerkChoicesFromSaveRoot, relics: sdk.readRelicsFromSaveRoot,
      battleHistory: sdk.findBattleHistoryItems
    };
    const extracts = {};
    for (const [name, extractor] of Object.entries(extractors)) extracts[name] = extractor(root);
    uap = {
      sdk: { name: "thetowersdk", version: EXPECTED_SDK_VERSION },
      source: { format: "official-tool-export-json", byteLength: bytes.byteLength },
      compatibilityStatus: "UNVERIFIED_GAME_VERSION", sourceAuthority: "SUPPORTING_ONLY",
      sdkRoot: root, extracts
    };
  }
  if (!uap || typeof uap !== "object" || !uap.sdkRoot || !uap.extracts) throw new TypeError("TowerSDK returned an unexpected UAP envelope.");
} catch (error) {
  const failure = { status: "SDK_EXTRACTION_FAILED", sdk: { name: "thetowersdk", expectedVersion: EXPECTED_SDK_VERSION }, error: { name: error?.name ?? "Error", message: error?.message ?? String(error) } };
  console.error(JSON.stringify(failure, null, 2));
  process.exit(1);
}
const output = JSON.stringify(uap, null, 2);
if (outputPath) await writeFile(resolve(outputPath), output + "\n", "utf8");
process.stdout.write(output + "\n");
