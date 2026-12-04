import assert from "node:assert/strict";
import { chromium } from "playwright";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { mkdir, writeFile } from "node:fs/promises";

const bundleDir = process.env.BUNDLE_DIR;
if (!bundleDir) throw new Error("BUNDLE_DIR is required.");
const reportDir = resolve(process.env.TEST_REPORT_DIR ?? ".");
await mkdir(reportDir, { recursive: true });
const browser = await chromium.launch({ headless: true, args: ["--allow-file-access-from-files"] });
const page = await browser.newPage();
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));
const synthetic = { ResearchLevel: [], BattleHistory: [], UpgradeWorkshopLevel: [], ModuleInventory: [] };
const checks = [];
async function upload(name, data) {
  await page.locator("#export-file").setInputFiles({ name, mimeType: "application/json",
    buffer: Buffer.isBuffer(data) ? data : Buffer.from(data) });
}
async function waitState(expected) {
  await page.waitForFunction(value => document.querySelector("#result")?.dataset.state === value, expected);
  return JSON.parse(await page.locator("#result").textContent());
}
try {
  await page.goto(pathToFileURL(join(bundleDir, "browser-test.html")).href);
  await page.waitForFunction(() => Boolean(window.SJI_PUBLIC_API_TEST));
  const parity = await page.evaluate(async () => {
    const api = window.SJI_PUBLIC_API_TEST;
    const bytes = new TextEncoder().encode(JSON.stringify({
      ResearchLevel: [], BattleHistory: [], UpgradeWorkshopLevel: [], ModuleInventory: []
    }));
    const direct = await api.decodeWithPublicBrowserApi(bytes);
    const inflated = api.decodeWithPublicInflatedApi(bytes);
    const jsonReader = api.decodeWithPublicJsonReader(bytes);
    return {
      rootMatchesInflated: JSON.stringify(direct) === JSON.stringify(inflated),
      rootMatchesJsonReader: JSON.stringify(direct) === JSON.stringify(jsonReader),
      extractorsMatch: JSON.stringify(api.extractAll(direct)) === JSON.stringify(api.extractAll(jsonReader)),
      rootKeyCount: Object.keys(direct).length, sdkVersion: api.SDK_VERSION,
      extractorNames: api.EXTRACTOR_NAMES
    };
  });
  assert.equal(parity.sdkVersion, "0.14.1");
  assert.equal(parity.rootMatchesInflated, true);
  assert.equal(parity.rootMatchesJsonReader, true);
  assert.equal(parity.extractorsMatch, true);
  assert.equal(parity.extractorNames.length, 7);
  checks.push("Public decodeSaveFile browser API resolves and executes: PASS");
  checks.push("Decoded root parity across public decoder/JSON-reader APIs: PASS");
  checks.push("Seven extractor outputs match across public decode paths: PASS");
  await upload("tool_export.json", JSON.stringify(synthetic));
  const valid = await waitState("passed");
  assert.equal(valid.sdkVersion, "0.14.1");
  assert.equal(valid.rootIsObject, true);
  assert.equal(valid.extractorNames.length, 7);
  checks.push("Chromium File input and seven extractors: PASS");
  const malformed = await page.evaluate(async () => {
    try {
      await window.SJI_PUBLIC_API_TEST.decodeWithPublicBrowserApi(new TextEncoder().encode("{"));
      return false;
    } catch { return true; }
  });
  assert.equal(malformed, true);
  checks.push("Malformed JSON rejected: PASS");
  const binary = await page.evaluate(async () => {
    try {
      await window.SJI_PUBLIC_API_TEST.decodeWithPublicBrowserApi(new Uint8Array([0x54,0x44,0x53,0x31]));
      return false;
    } catch { return true; }
  });
  assert.equal(binary, true);
  checks.push("Unsupported binary/private-save input rejected: PASS");
  assert.deepEqual(pageErrors, []);
  checks.push("No uncaught Chromium page errors: PASS");
  const report = { status: "PASSED", browser: "Chromium (Playwright)", sdkVersion: parity.sdkVersion,
    testData: "synthetic-only", rootKeyCount: parity.rootKeyCount,
    extractorCount: parity.extractorNames.length, checks,
    evidenceBoundary: "Public SDK browser API executed in local Chromium with synthetic data; ChatGPT upload/runtime not tested." };
  await writeFile(join(reportDir, "browser-public-api-report.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
} finally { await browser.close(); }
