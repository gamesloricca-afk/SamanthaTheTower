#!/usr/bin/env node
/**
 * Local read-only execution of the public TheTowerSDK JSON reader and seven
 * save extractors against a user-supplied Tool Export JSON file.
 *
 * Usage:
 *   node run-sdk-extraction.mjs /absolute/path/to/save.json [report.json]
 *
 * The input save is never copied, uploaded, or modified.
 */
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  readToolExportJson,
  readWorkshopFromSaveRoot,
  readModulesFromSaveRoot,
  readCardsFromSaveRoot,
  readLabsFromSaveRoot,
  readPerkChoicesFromSaveRoot,
  readRelicsFromSaveRoot,
  findBattleHistoryItems,
} from "thetowersdk/save";

const inputPath = process.argv[2];
const reportPath = process.argv[3] ? resolve(process.argv[3]) : null;

if (!inputPath) {
  console.error("Usage: node run-sdk-extraction.mjs <save.json> [report.json]");
  process.exit(2);
}

const extractors = {
  workshop: readWorkshopFromSaveRoot,
  modules: readModulesFromSaveRoot,
  cards: readCardsFromSaveRoot,
  labs: readLabsFromSaveRoot,
  perks: readPerkChoicesFromSaveRoot,
  relics: readRelicsFromSaveRoot,
  battleHistory: findBattleHistoryItems,
};

function summarizeError(error) {
  return {
    name: error?.name ?? "Error",
    message: error?.message ?? String(error),
  };
}

const report = {
  task: "SJI-SDK-UPLOADED-JSON-EXTRACTION-001",
  sdk: { package: "thetowersdk", expectedVersion: "0.14.1" },
  input: { fileName: inputPath.split(/[\\/]/).at(-1), byteCount: null },
  status: "RUNNING",
  rootMetadata: null,
  sdkRoot: null,
  extraction: {},
  errors: {},
};

try {
  const bytes = await readFile(resolve(inputPath));
  report.input.byteCount = bytes.byteLength;

  const root = readToolExportJson(
    new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  );

  if (!root || typeof root !== "object" || Array.isArray(root)) {
    throw new TypeError("TowerSDK JSON reader did not return a save-root object.");
  }

  report.rootMetadata = {
    ExportVersion: root.ExportVersion ?? null,
    VersionNumber: root.VersionNumber ?? null,
    DataVersion: root.DataVersion ?? null,
    rootFieldCount: Object.keys(root).length,
  };

  report.sdkRoot = root;

  for (const [name, extractor] of Object.entries(extractors)) {
    try {
      report.extraction[name] = extractor(root);
    } catch (error) {
      report.errors[name] = summarizeError(error);
    }
  }

  report.status = Object.keys(report.errors).length === 0
    ? "SDK_EXTRACTION_COMPLETED"
    : "SDK_EXTRACTION_PARTIAL";
} catch (error) {
  report.status = "SDK_EXTRACTION_FAILED";
  report.errors.inputOrRoot = summarizeError(error);
}

report.finishedAt = new Date().toISOString();
const output = JSON.stringify(report, null, 2);
if (reportPath) await writeFile(reportPath, output + "\n", "utf8");
console.log(output);

if (report.status === "SDK_EXTRACTION_FAILED") process.exitCode = 1;
