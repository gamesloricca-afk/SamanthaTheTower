import { writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(new URL("../SJI-PYTHON-PARSER-001/package.json", import.meta.url));
const sdkPath = require.resolve("thetowersdk/save");
const { readLabsFromSaveRoot, readWorkshopFromSaveRoot } = await import(sdkPath);

const [output] = process.argv.slice(2);
if (!output) throw new Error("Usage: node sdk-oracle.mjs output.json");

const zeros = (length = 100) => Array.from({ length }, () => 0);
const matrix = (firstValue) => {
  const rows = Array.from({ length: 5 }, () => zeros());
  rows[0][0] = firstValue;
  return rows;
};

const researchLevels = zeros(260);
researchLevels[0] = 7;
const researchPercents = zeros(260);
researchPercents[0] = 0.25;

const root = {
  labsUnlocked: 5,
  researchesComplete: 123,
  totalCoinsSpentOnResearch: 10 ** 15,
  researchLevel: researchLevels,
  researchPercentComplete: researchPercents,
  labLevel: [50, 40, 30, 20, 10],
  labResearchInt: [0, 1, 2, 3, 4],
  labActiveBool: [true, false, false, false, false],
  labSpeedUpSpeed: [6, 6, 6, 6, 6],
  labSpeedUpRemainingSeconds: [120, 0, 0, 0, 0],
  upgradeWorkshopLevel: zeros(),
  upgradeWorkshopDefenseLevel: zeros(),
  upgradeWorkshopUtilityLevel: zeros(),
  enhancementLevel: zeros(),
  enhancementDefenseLevel: zeros(),
  enhancementUtilityLevel: zeros(),
  presetUpgradeWorkshopLevel: matrix(12),
  presetUpgradeWorkshopDefenseLevel: matrix(23),
  presetUpgradeWorkshopUtilityLevel: matrix(34),
  presetEnhancementLevel: matrix(4),
  presetEnhancementDefenseLevel: matrix(5),
  presetEnhancementUtilityLevel: matrix(6),
  workshopPresetName: ["Synthetic Fark", "Synthetic Alt", "Preset 3", "Preset 4", "Preset 5"],
  currentWorkshopPreset: 0,
};

const labs = readLabsFromSaveRoot(root);
const workshop = readWorkshopFromSaveRoot(root);
if (!labs || !workshop) throw new Error("TowerSDK rejected the synthetic save root");
if (!Array.isArray(labs.researches) || !Array.isArray(labs.activeQueue)) {
  throw new Error("TowerSDK Labs output shape is unexpected");
}
if (!Array.isArray(workshop.presets) || !workshop.active) {
  throw new Error("TowerSDK Workshop output shape is unexpected");
}

await writeFile(output, JSON.stringify({
  sdkVersion: "0.14.1",
  sdkCommit: "9a95672578fa064d71ddd54fad2ce5027a310b3a",
  producer: "TowerSDK.readLabsFromSaveRoot+readWorkshopFromSaveRoot",
  fixtureKind: "synthetic-in-memory-save-root",
  labs,
  workshop,
}, null, 2) + "\n");
console.log("PASS: TowerSDK 0.14.1 Labs + Workshop synthetic oracle generated.");
