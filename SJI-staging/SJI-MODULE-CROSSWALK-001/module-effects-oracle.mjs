import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(new URL("../SJI-PYTHON-PARSER-001/package.json", import.meta.url));
const sdkPath = require.resolve("thetowersdk/save");
const sdk = await import(sdkPath);
const { readToolExportJson, decodeModuleSubstats } = sdk;
if (typeof readToolExportJson !== "function" || typeof decodeModuleSubstats !== "function") {
  throw new Error("Pinned TowerSDK save exports do not expose the required Module Effects oracle");
}

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error("Usage: node module-effects-oracle.mjs fixture.json output.json");
const bytes = await readFile(input);
const root = readToolExportJson(new Uint8Array(bytes));
if (!root || typeof root !== "object") throw new Error("TowerSDK rejected synthetic Module Effects fixture");

const primaryCategories = ["Cannon", "Armor", "Generator", "Core"];
const assistCategories = { 0: "Cannon", 1: "Armor", 2: "Generator", 3: "Core" };
const slots = {};
const primary = root.moduleEquipped;
if (Array.isArray(primary)) {
  primary.forEach((item, index) => {
    const category = primaryCategories[index];
    if (!category) return;
    slots[`primary:${category}`] = decodeModuleSubstats(Array.isArray(item?.effects) ? item.effects : [], category);
  });
}
const assists = root.assistModuleSlots;
if (Array.isArray(assists)) {
  assists.forEach((slot) => {
    const category = assistCategories[slot?.type];
    if (!category) return;
    slots[`assist:${category}`] = decodeModuleSubstats(
      Array.isArray(slot?.equippedModule?.effects) ? slot.equippedModule.effects : [],
      category,
    );
  });
}
await writeFile(output, JSON.stringify({ sdkVersion: "0.14.1", slots }, null, 2) + "\n");
console.log("PASS: TowerSDK Module Effects oracle generated from synthetic fixture.");
