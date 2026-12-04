import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const { parseAccountJson } = require("../src/sji.js");
const fixtureDir = fileURLToPath(new URL("../../fixtures/player-saves/", import.meta.url));
const fixtureNames = ["loricca.json", "tom.json", "tr3.json", "vxibes.json"];

export async function runPlayerSaveValidation() {
  const results = [];
  for (const name of fixtureNames) {
    const raw = await readFile(path.join(fixtureDir, name), "utf8");
    const parsed = parseAccountJson(raw, { sourceRef: "local-test-fixture" });
    const result = {
      fixture: name.replace(/\.json$/i, ""),
      status: parsed.status,
      errors: parsed.report?.errors?.length ?? -1,
      missingRootFields: parsed.report?.missing?.length ?? -1,
      unknownRootFields: parsed.report?.unknown?.length ?? -1,
      rootFieldsChecked: parsed.report?.checks?.rootFields ?? -1,
      arrayContractsChecked: parsed.report?.checks?.arrayContracts ?? -1,
      nestedContractsChecked: parsed.report?.checks?.nestedContracts ?? -1,
      crossReferencesChecked: parsed.report?.checks?.crossReferences ?? -1,
      schemaSupport: parsed.schema?.supportLevel ?? "NONE",
      warningCodes: (parsed.report?.warnings ?? []).map((warning) => warning.code)
    };
    results.push(result);
  }
  return results;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const results = await runPlayerSaveValidation();
  for (const item of results) {
    console.log([
      item.fixture,
      item.status,
      `errors=${item.errors}`,
      `root=${item.rootFieldsChecked}`,
      `arrays=${item.arrayContractsChecked}`,
      `nested=${item.nestedContractsChecked}`,
      `crossRefs=${item.crossReferencesChecked}`,
      `warnings=${item.warningCodes.join(",")}`
    ].join(" | "));
  }
  console.log(`Validated ${results.length} fixture(s); output intentionally excludes player data.`);
}
