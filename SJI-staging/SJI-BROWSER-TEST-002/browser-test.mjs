import assert from "node:assert/strict";
import { chromium } from "playwright";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { mkdir, writeFile } from "node:fs/promises";

const bundleDir = process.env.BUNDLE_DIR;
if (!bundleDir) {
  throw new Error("BUNDLE_DIR must point to the generated browser bundle directory.");
}

const outputDir = resolve(process.env.TEST_REPORT_DIR ?? ".");
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ["--allow-file-access-from-files"]
});

const page = await browser.newPage();
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));

const syntheticExport = {
  ResearchLevel: [],
  BattleHistory: [],
  UpgradeWorkshopLevel: [],
  ModuleInventory: []
};

async function uploadSynthetic(name, content) {
  await page.locator("#export-file").setInputFiles({
    name,
    mimeType: "application/json",
    buffer: Buffer.isBuffer(content) ? content : Buffer.from(content)
  });
}

async function waitForState(state) {
  await page.waitForFunction(
    expected => document.querySelector("#result")?.dataset.state === expected,
    state
  );
  return JSON.parse(await page.locator("#result").textContent());
}

const results = [];

try {
  await page.goto(pathToFileURL(join(bundleDir, "browser-test.html")).href);
  await page.waitForFunction(() => Boolean(window.SJI_TEST_API));

  await uploadSynthetic("tool_export.json", JSON.stringify(syntheticExport));
  const valid = await waitForState("passed");
  assert.equal(valid.sdkVersion, "0.14.1");
  assert.equal(valid.sourceFormat, "official-tool-export-json");
  assert.equal(valid.extractorNames.length, 7);
  assert.deepEqual(
    [...valid.extractorNames].sort(),
    ["battleHistory", "cards", "labs", "modules", "perks", "relics", "workshop"].sort()
  );
  assert.equal(valid.compatibilityStatus, "UNVERIFIED_GAME_VERSION");
  assert.equal(valid.sourceAuthority, "SUPPORTING_ONLY");
  results.push("Chromium file input and all seven SDK extractors: PASS");

  await uploadSynthetic("broken.json", "{");
  const malformed = await waitForState("rejected");
  assert.equal(malformed.status, "REJECTED");
  results.push("Malformed JSON rejection in Chromium: PASS");

  await uploadSynthetic(
    "private-save.dat",
    Buffer.from([0x54, 0x44, 0x53, 0x31])
  );
  const binary = await waitForState("rejected");
  assert.equal(binary.status, "REJECTED");
  results.push("Unsupported binary/private-save rejection in Chromium: PASS");

  const sizeLimit = await page.evaluate(async () => {
    const oversized = new File(["123456789"], "oversize.json");
    try {
      await window.SJI_TEST_API.readSjiBrowserExport(oversized, { maxBytes: 8 });
      return "UNEXPECTED_ACCEPT";
    } catch (error) {
      return error?.name ?? "Error";
    }
  });
  assert.equal(sizeLimit, "RangeError");
  results.push("Configured file-size limit in Chromium: PASS");

  assert.deepEqual(pageErrors, []);
  results.push("No uncaught browser page errors: PASS");

  const report = {
    status: "PASSED",
    browser: "Chromium (Playwright)",
    sdkVersion: valid.sdkVersion,
    testData: "synthetic-only",
    extractorCount: valid.extractorNames.length,
    extractorKinds: valid.extractorKinds,
    checks: results,
    evidenceBoundary: "Real Chromium browser execution with synthetic File objects; ChatGPT upload/runtime not tested."
  };

  await writeFile(
    join(outputDir, "browser-test-report.json"),
    JSON.stringify(report, null, 2) + "\n",
    "utf8"
  );
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
