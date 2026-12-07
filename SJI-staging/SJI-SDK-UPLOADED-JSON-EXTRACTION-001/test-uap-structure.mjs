#!/usr/bin/env node
/**
 * Repeatable structural test for the pinned Loricca UAP test artifact.
 *
 * Usage:
 *   node test-uap-structure.mjs [path/to/uap.json]
 *
 * No npm dependency is required; uses Node.js built-ins only.
 */

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { validateUap0141, UAP_PRESENTATION_SECTIONS, validateUapMarkdownSections } from "./uap-structure-contract.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const defaultPath = join(here, "Loricca-3dec2026-TowerSDK-UAP-0.14.1.json");
const inputPath = resolve(process.argv[2] ?? defaultPath);
const raw = await readFile(inputPath);
const actualSha256 = createHash("sha256").update(raw).digest("hex");
const uap = JSON.parse(raw.toString("utf8"));

const pinnedFixture = inputPath === resolve(defaultPath);
if (pinnedFixture) {
  assert.equal(raw.length, 579502, "Pinned fixture byte length changed");
  assert.equal(
    actualSha256,
    "c3fb29663c7601a0186b68c81fcb59587e999f5be76afeb77b73d256651226ba",
    "Pinned fixture SHA-256 changed",
  );
}

const sectionMarkdown = UAP_PRESENTATION_SECTIONS
  .map((section, index) => `## ${index + 1}. ${section}\n\nSection status: NOT_INSPECTED`)
.join("\n\n");
const sectionResult = validateUapMarkdownSections(sectionMarkdown);
assert.equal(sectionResult.valid, true, sectionResult.errors.join("\n"));
assert.equal(sectionResult.sectionHeadings.length, 16);

const missingSection = sectionMarkdown.replace("## 9. Bots\n\nSection status: NOT_INSPECTED\n\n", "");
assert.equal(validateUapMarkdownSections(missingSection).valid, false, "Missing UAP section must fail");

const duplicatedSection = sectionMarkdown.replace(
  "## 9. Bots\n\nSection status: NOT_INSPECTED",
  "## 9. Bots\n\nSection status: NOT_INSPECTED\n\n## 9. Bots\n\nDuplicate",
);
assert.equal(validateUapMarkdownSections(duplicatedSection).valid, false, "Duplicate UAP section must fail");

const reorderedSection = sectionMarkdown.replace(
  "## 8. Guardians & Chips\n\nSection status: NOT_INSPECTED\n\n## 9. Bots\n\nSection status: NOT_INSPECTED",
  "## 9. Bots\n\nSection status: NOT_INSPECTED\n\n## 8. Guardians & Chips\n\nSection status: NOT_INSPECTED",
);
assert.equal(validateUapMarkdownSections(reorderedSection).valid, false, "Out-of-order UAP sections must fail");


const result = validateUap0141(uap);
assert.equal(result.valid, true, result.errors.join("\n"));

assert.equal(uap.sdk.name, "thetowersdk");
assert.equal(uap.sdk.version, "0.14.1");
assert.equal(Object.keys(uap.sdkRoot).length, 456, "Pinned sample root field count changed");
assert.deepEqual(Object.keys(uap.extracts), [
  "workshop", "modules", "cards", "labs", "perks", "relics", "battleHistory",
]);

// Sample-specific collection observations. These are fixture regression checks,
// not universal limits or requirements for other player exports.
if (pinnedFixture) {
  assert.equal(uap.extracts.workshop.presets.length, 1);
  assert.equal(uap.extracts.modules.equipped.length, 8);
  assert.equal(uap.extracts.modules.inventory.length, 190);
  assert.equal(uap.extracts.cards.cards.length, 40);
  assert.equal(uap.extracts.cards.equippedCards.length, 16);
  assert.equal(uap.extracts.cards.presetSlots.length, 0);
  assert.equal(uap.extracts.labs.researches.length, 260);
  assert.equal(uap.extracts.labs.activeQueue.length, 5);
  assert.equal(uap.extracts.perks.bannedIndices.length, 8);
  assert.equal(uap.extracts.perks.autoPickOrder.length, 34);
  assert.equal(uap.extracts.relics.relics.length, 350);
  assert.equal(uap.extracts.battleHistory.length, 14);

  // Explicitly guard meaningful distinctions observed in raw output.
  assert.equal(uap.extracts.perks.firstTradeOffPerkIndex, null);
  assert.equal(uap.extracts.modules.shards.cannon, null);
  assert.equal(uap.extracts.cards.presetSlots.length, 0);
}

console.log("PASS — TowerSDK 0.14.1 raw extraction contract + 16-section chat UAP heading validator");
console.log(`Input: ${inputPath}`);
console.log(`Bytes: ${raw.length}`);
console.log(`SHA-256: ${actualSha256}`);
console.log(`sdkRoot fields: ${result.diagnostics.sdkRootFieldCount}`);
console.log(`Extractors: ${result.diagnostics.extractorNames.join(", ")}`);
console.log(`Battle History records: ${result.diagnostics.battleHistoryCount}`);
console.log("Note: raw-shape and heading checks do not certify semantic mappings, section coverage truthfulness, calculations, or game-version compatibility.");
