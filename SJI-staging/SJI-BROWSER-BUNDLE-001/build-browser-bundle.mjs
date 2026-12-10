import { build, version as esbuildVersion } from "esbuild";
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = resolve(process.argv[2] ?? join(ROOT, "dist"));
const SDK_PACKAGE_JSON = fileURLToPath(import.meta.resolve("thetowersdk/package.json"));
const SDK_DIR = dirname(SDK_PACKAGE_JSON);
const sdkPackage = JSON.parse(await readFile(SDK_PACKAGE_JSON, "utf8"));

if (sdkPackage.name !== "thetowersdk" || sdkPackage.version !== "0.14.1") {
  throw new Error("Unexpected TowerSDK package identity or version.");
}

await mkdir(OUTPUT_DIR, { recursive: true });
const outputFile = join(OUTPUT_DIR, "sji-towersdk-browser.mjs");

await build({
  entryPoints: [join(ROOT, "sji-towersdk-browser.mjs")],
  outfile: outputFile,
  bundle: true,
  platform: "browser",
  format: "esm",
  target: ["es2022"],
  treeShaking: true,
  minify: true,
  sourcemap: false,
  legalComments: "none",
  logLevel: "info"
});

await Promise.all([
  copyFile(join(SDK_DIR, "LICENSE"), join(OUTPUT_DIR, "LICENSE")),
  copyFile(join(SDK_DIR, "NOTICE"), join(OUTPUT_DIR, "NOTICE"))
]);

const bundle = await readFile(outputFile);
const fileStats = await stat(outputFile);
const includedReaders = [
  "readWorkshopFromSaveRoot",
  "readModulesFromSaveRoot",
  "readCardsFromSaveRoot",
  "readLabsFromSaveRoot",
  "readPerkChoicesFromSaveRoot",
  "readRelicsFromSaveRoot",
  "readBotsFromSaveRoot",
  "readGuardiansFromSaveRoot",
  "readUltimateWeaponsFromSaveRoot",
  "readLifetimeFromSaveRoot",
  "readPurchasesFromSaveRoot",
  "readVaultFromSaveRoot",
  "readCollectedThemeNamesFromSaveRoot",
  "readCurrentRunFromSaveRoot",
  "readRuntimeControlsFromSaveRoot",
  "readDissonanceCycleWavesFromSaveRoot",
  "listImportableBattleRuns"
];
const report = {
  status: "BROWSER_TARGET_BUILD_PASSED",
  sdk: {
    name: sdkPackage.name,
    version: sdkPackage.version,
    sourceCommit: "9a95672578fa064d71ddd54fad2ce5027a310b3a"
  },
  bundler: {
    name: "esbuild",
    version: esbuildVersion
  },
  target: {
    platform: "browser",
    format: "esm",
    ecmaScript: "es2022"
  },
  output: {
    file: "sji-towersdk-browser.mjs",
    bytes: fileStats.size,
    sha256: createHash("sha256").update(bundle).digest("hex")
  },
  readerBridge: {
    module: "../SJI-SDK-TO-UAP-TRACEABILITY-001/sji-sdk-reader-bridge.mjs",
    requestedDomains: includedReaders.length,
    includedReaders,
    battleHistoryDurationHelper: "readDurationSecondsFromSave"
  },
  privacy: "No player data is read during build; no account values are included in this report."
};

await writeFile(join(OUTPUT_DIR, "build-report.json"), JSON.stringify(report, null, 2) + "\n", "utf8");
console.log(JSON.stringify(report, null, 2));
