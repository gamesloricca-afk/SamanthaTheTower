import assert from "node:assert/strict";
import { buildTr3SchemaManifest } from "./tr3-schema-manifest.mjs";
const result = buildTr3SchemaManifest({
  sdkRoot: {
    coins: 123456, currentTier: 12,
    tournamentRecords: [{ rank: 3, leagueID: 2 }],
    unknownSaveField: "must-not-leak", playerName: "must-not-leak"
  },
  extracts: {
    modules: { equipped: [{ slot: 0, effects: [{ effectId: 42 }] }] },
    bots: { presets: [{ name: "must-not-leak", cooldown: 10 }] },
    themes: ["theme-a", "theme-b"],
    unknownDomain: { mystery: true }
  }
});
const serialized = JSON.stringify(result);
assert.ok(result.fields.some(f => f.path === "sdkRoot.coins" && f.dataType === "number"));
assert.ok(result.fields.some(f => f.path === "sdkRoot.tournamentRecords[*].rank"));
assert.ok(result.fields.some(f => f.path === "extracts.modules.equipped[*]" && f.dataType === "object"));
assert.ok(result.fields.some(f => f.path === "extracts.modules.equipped[*].slot"));
assert.ok(result.fields.some(f => f.path === "extracts.themes[*]" && f.dataType === "string"));
assert.ok(result.fields.some(f => f.path === "sdkRoot.coins" && f.mappingStatus === "CANDIDATE"));
assert.ok(result.fields.some(f => f.path === "sdkRoot.unknownSaveField" && f.mappingStatus === "UNMAPPED"));
assert.ok(result.fields.some(f => f.path === "sdkRoot.cash" && f.mappingStatus === "NOT_PRESENT"));
assert.ok(!serialized.includes("123456"));
assert.ok(!serialized.includes("must-not-leak"));
assert.ok(!serialized.includes("playerName"));
assert.ok(result.sectionCoverage["14"].startsWith("NOT_APPLICABLE"));
console.log("Tr3 schema manifest tests: PASS");
