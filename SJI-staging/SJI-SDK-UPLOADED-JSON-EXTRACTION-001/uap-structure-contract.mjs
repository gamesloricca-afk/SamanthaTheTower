/**
 * SJI UAP structural contract for the pinned TowerSDK 0.14.1 output shape.
 *
 * This describes the UAP envelope and the seven extractor result boundaries
 * observed from the official SDK. It deliberately does not impose fixed
 * player-specific collection lengths, game-version compatibility, or
 * semantic interpretations on sdkRoot values.
 *
 * Nulls, empty arrays, numeric values, and nested objects are valid raw data.
 */

const EXPECTED_ENVELOPE_KEYS = [
  "sdk", "source", "compatibilityStatus", "sourceAuthority", "sdkRoot", "extracts",
];

const EXTRACTOR_KEYS = {
  workshop: ["meta", "active", "presets", "workshopStatCount", "enhancementStatCount", "warnings"],
  modules: ["shards", "equipped", "inventory", "warnings"],
  cards: ["slotsUnlocked", "cardsBoughtTotal", "currentPreset", "presetNames", "cards", "equippedCards", "presetSlots", "warnings"],
  labs: ["labsUnlocked", "researchesComplete", "totalCoinsSpentOnResearch", "speedUpSpeed", "speedUpRemainingSeconds", "activeQueue", "hasActiveQueueData", "researches", "researchedCount", "maxedCount", "namedResearchCount", "hiddenUnnamedCount", "favoriteLabs", "hasFavoriteLabs", "warnings"],
  perks: ["bannedIndices", "firstPerkIndex", "firstTradeOffPerkIndex", "autoPickPerk", "autoPickOrder"],
  relics: ["relics", "profileRelicIndices", "unlockedCount", "warnings"],
  battleHistory: null, // SDK returns this domain as an array, not an object.
};

export const UAP_PRESENTATION_SECTIONS = Object.freeze([
  "Account Overview",
  "Progression & Economy",
  "Workshop & Enhancements",
  "Research & Labs",
  "Ultimate Weapons",
  "Cards & Masteries",
  "Modules & Equipment",
  "Guardians & Chips",
  "Bots",
  "Perks",
  "Relics",
  "Milestones & Unlocks",
  "Tournament & Battle Records",
  "Data Quality & Coverage",
  "Unmapped / Candidate Identifiers",
  "Provenance & Reader Metadata",
]);

/**
 * Validate the mandatory heading skeleton of a chat-rendered UAP Markdown.
 * Checks section presence and order only; semantic values, coverage truthfulness,
 * calculations, and provenance content require separate review.
 */
export function validateUapMarkdownSections(markdown) {
  const errors = [];
  if (typeof markdown !== "string") {
    return { valid: false, errors: ["UAP Markdown must be a string"], sectionHeadings: [] };
  }

  const lines = markdown.split(/\r?\n/);
  const positions = [];
  for (let index = 0; index < UAP_PRESENTATION_SECTIONS.length; index += 1) {
    const heading = `## ${index + 1}. ${UAP_PRESENTATION_SECTIONS[index]}`;
    const matches = [];
    for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
      if (lines[lineIndex].trim() === heading) matches.push(lineIndex);
    }
    if (matches.length !== 1) {
      errors.push(`Section ${index + 1} (${UAP_PRESENTATION_SECTIONS[index]}) must appear exactly once; found ${matches.length}`);
    }
    if (matches.length > 0) positions.push({ index, position: matches[0] });
  }

  for (let index = 1; index < positions.length; index += 1) {
    if (positions[index].position <= positions[index - 1].position) {
      errors.push("The 16 UAP sections are not in the required order");
      break;
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    sectionHeadings: UAP_PRESENTATION_SECTIONS,
  };
}

const isRecord = (value) =>
");
    const pattern = new RegExp(`^##\\\\s+${index + 1}\\\\.\\\\s+${escaped}\\\\s*/**
 * SJI UAP structural contract for the pinned TowerSDK 0.14.1 output shape.
 *
 * This describes the UAP envelope and the seven extractor result boundaries
 * observed from the official SDK. It deliberately does not impose fixed
 * player-specific collection lengths, game-version compatibility, or
 * semantic interpretations on sdkRoot values.
 *
 * Nulls, empty arrays, numeric values, and nested objects are valid raw data.
 */

const EXPECTED_ENVELOPE_KEYS = [
  "sdk", "source", "compatibilityStatus", "sourceAuthority", "sdkRoot", "extracts",
];

const EXTRACTOR_KEYS = {
  workshop: ["meta", "active", "presets", "workshopStatCount", "enhancementStatCount", "warnings"],
  modules: ["shards", "equipped", "inventory", "warnings"],
  cards: ["slotsUnlocked", "cardsBoughtTotal", "currentPreset", "presetNames", "cards", "equippedCards", "presetSlots", "warnings"],
  labs: ["labsUnlocked", "researchesComplete", "totalCoinsSpentOnResearch", "speedUpSpeed", "speedUpRemainingSeconds", "activeQueue", "hasActiveQueueData", "researches", "researchedCount", "maxedCount", "namedResearchCount", "hiddenUnnamedCount", "favoriteLabs", "hasFavoriteLabs", "warnings"],
  perks: ["bannedIndices", "firstPerkIndex", "firstTradeOffPerkIndex", "autoPickPerk", "autoPickOrder"],
  relics: ["relics", "profileRelicIndices", "unlockedCount", "warnings"],
  battleHistory: null, // SDK returns this domain as an array, not an object.
};

, "gm");
    const matches = [...markdown.matchAll(pattern)];
    if (matches.length !== 1) {
      errors.push(`Section ${index + 1} (${section}) must appear exactly once; found ${matches.length}`);
    }
    if (matches[0]) positions.push({ index, position: matches[0].index });
  }

  for (let index = 1; index < positions.length; index += 1) {
    if (positions[index].position <= positions[index - 1].position) {
      errors.push("The 16 UAP sections are not in the required order");
      break;
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    sectionHeadings: UAP_PRESENTATION_SECTIONS,
  };
}

const isRecord = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const sameKeySet = (value, expected) =>
  isRecord(value) &&
  Object.keys(value).length === expected.length &&
  expected.every((key) => Object.hasOwn(value, key));

/**
 * Validate structural compatibility with the observed TowerSDK 0.14.1 UAP
 * profile. Returns { valid, errors, diagnostics }; does not mutate input.
 */
export function validateUap0141(uap) {
  const errors = [];
  const requireRecord = (value, path) => {
    if (!isRecord(value)) errors.push(`${path} must be an object`);
  };
  const requireArray = (value, path) => {
    if (!Array.isArray(value)) errors.push(`${path} must be an array`);
  };
  const requireString = (value, path) => {
    if (typeof value !== "string") errors.push(`${path} must be a string`);
  };
  const requireNumber = (value, path) => {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      errors.push(`${path} must be a finite number`);
    }
  };
  const requireBoolean = (value, path) => {
    if (typeof value !== "boolean") errors.push(`${path} must be a boolean`);
  };
  const requireKeys = (value, expected, path) => {
    if (!sameKeySet(value, expected)) {
      errors.push(`${path} keys must match the TowerSDK 0.14.1 contract: ${expected.join(", ")}`);
    }
  };
  const requireObjectItems = (value, path) => {
    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (!isRecord(item)) errors.push(`${path}[${index}] must be an object`);
      });
    }
  };

  requireRecord(uap, "UAP");
  if (!isRecord(uap)) return { valid: false, errors, diagnostics: null };

  requireKeys(uap, EXPECTED_ENVELOPE_KEYS, "UAP");
  requireRecord(uap.sdk, "UAP.sdk");
  if (isRecord(uap.sdk)) {
    requireKeys(uap.sdk, ["name", "version"], "UAP.sdk");
    requireString(uap.sdk.name, "UAP.sdk.name");
    requireString(uap.sdk.version, "UAP.sdk.version");
    if (uap.sdk.name !== "thetowersdk") errors.push("UAP.sdk.name must be thetowersdk");
    if (uap.sdk.version !== "0.14.1") errors.push("UAP.sdk.version must be 0.14.1 for this contract profile");
  }

  requireRecord(uap.source, "UAP.source");
  if (isRecord(uap.source)) {
    requireKeys(uap.source, ["format", "byteLength"], "UAP.source");
    requireString(uap.source.format, "UAP.source.format");
    requireNumber(uap.source.byteLength, "UAP.source.byteLength");
    if (uap.source.byteLength < 0) errors.push("UAP.source.byteLength must not be negative");
  }
  requireString(uap.compatibilityStatus, "UAP.compatibilityStatus");
  requireString(uap.sourceAuthority, "UAP.sourceAuthority");
  requireRecord(uap.sdkRoot, "UAP.sdkRoot");
  requireRecord(uap.extracts, "UAP.extracts");

  if (isRecord(uap.extracts)) {
    requireKeys(uap.extracts, Object.keys(EXTRACTOR_KEYS), "UAP.extracts");
    for (const [name, expected] of Object.entries(EXTRACTOR_KEYS)) {
      const value = uap.extracts[name];
      const path = `UAP.extracts.${name}`;
      if (name === "battleHistory") {
        requireArray(value, path);
        requireObjectItems(value, path);
      } else {
        requireRecord(value, path);
        if (!isRecord(value)) continue;
        requireKeys(value, expected, path);
      }
    }

    const w = uap.extracts.workshop;
    if (isRecord(w)) {
      requireRecord(w.meta, "UAP.extracts.workshop.meta");
      requireRecord(w.active, "UAP.extracts.workshop.active");
      requireArray(w.presets, "UAP.extracts.workshop.presets");
      requireNumber(w.workshopStatCount, "UAP.extracts.workshop.workshopStatCount");
      requireNumber(w.enhancementStatCount, "UAP.extracts.workshop.enhancementStatCount");
      requireArray(w.warnings, "UAP.extracts.workshop.warnings");
      if (isRecord(w.active)) {
        requireRecord(w.active.levels, "UAP.extracts.workshop.active.levels");
        requireRecord(w.active.enhancementLevels, "UAP.extracts.workshop.active.enhancementLevels");
      }
    }

    const m = uap.extracts.modules;
    if (isRecord(m)) {
      requireRecord(m.shards, "UAP.extracts.modules.shards");
      requireArray(m.equipped, "UAP.extracts.modules.equipped");
      requireArray(m.inventory, "UAP.extracts.modules.inventory");
      requireArray(m.warnings, "UAP.extracts.modules.warnings");
      requireObjectItems(m.equipped, "UAP.extracts.modules.equipped");
      requireObjectItems(m.inventory, "UAP.extracts.modules.inventory");
    }

    const c = uap.extracts.cards;
    if (isRecord(c)) {
      for (const key of ["slotsUnlocked", "cardsBoughtTotal", "currentPreset"]) requireNumber(c[key], `UAP.extracts.cards.${key}`);
      for (const key of ["presetNames", "cards", "equippedCards", "presetSlots", "warnings"]) requireArray(c[key], `UAP.extracts.cards.${key}`);
      requireObjectItems(c.cards, "UAP.extracts.cards.cards");
      requireObjectItems(c.equippedCards, "UAP.extracts.cards.equippedCards");
    }

    const l = uap.extracts.labs;
    if (isRecord(l)) {
      for (const key of ["labsUnlocked", "researchesComplete", "totalCoinsSpentOnResearch", "researchedCount", "maxedCount", "namedResearchCount", "hiddenUnnamedCount"]) requireNumber(l[key], `UAP.extracts.labs.${key}`);
      for (const key of ["speedUpSpeed", "speedUpRemainingSeconds", "activeQueue", "researches", "favoriteLabs", "warnings"]) requireArray(l[key], `UAP.extracts.labs.${key}`);
      requireBoolean(l.hasActiveQueueData, "UAP.extracts.labs.hasActiveQueueData");
      requireBoolean(l.hasFavoriteLabs, "UAP.extracts.labs.hasFavoriteLabs");
      requireObjectItems(l.activeQueue, "UAP.extracts.labs.activeQueue");
      requireObjectItems(l.researches, "UAP.extracts.labs.researches");
    }

    const p = uap.extracts.perks;
    if (isRecord(p)) {
      requireArray(p.bannedIndices, "UAP.extracts.perks.bannedIndices");
      requireArray(p.autoPickOrder, "UAP.extracts.perks.autoPickOrder");
      requireNumber(p.firstPerkIndex, "UAP.extracts.perks.firstPerkIndex");
      requireBoolean(p.autoPickPerk, "UAP.extracts.perks.autoPickPerk");
      // firstTradeOffPerkIndex is intentionally nullable in the observed SDK output.
    }

    const r = uap.extracts.relics;
    if (isRecord(r)) {
      requireArray(r.relics, "UAP.extracts.relics.relics");
      requireArray(r.profileRelicIndices, "UAP.extracts.relics.profileRelicIndices");
      requireNumber(r.unlockedCount, "UAP.extracts.relics.unlockedCount");
      requireArray(r.warnings, "UAP.extracts.relics.warnings");
      requireObjectItems(r.relics, "UAP.extracts.relics.relics");
    }
  }

  const diagnostics = isRecord(uap.sdkRoot) && isRecord(uap.extracts)
    ? {
        sdkVersion: isRecord(uap.sdk) ? uap.sdk.version : null,
        sdkRootFieldCount: Object.keys(uap.sdkRoot).length,
        extractorNames: Object.keys(uap.extracts),
        battleHistoryCount: Array.isArray(uap.extracts.battleHistory) ? uap.extracts.battleHistory.length : null,
        nullValuesArePreserved: true,
        note: "Collection lengths and sdkRoot field count are diagnostics, not universal schema constraints.",
      }
    : null;

  return { valid: errors.length === 0, errors, diagnostics };
}

export const UAP_0141_CONTRACT = Object.freeze({
  sdk: "thetowersdk@0.14.1",
  envelopeKeys: EXPECTED_ENVELOPE_KEYS,
  extractorNames: Object.keys(EXTRACTOR_KEYS),
  policy: Object.freeze([
    "Preserve null values and empty arrays as distinct values.",
    "Preserve numbers, booleans, strings, nested objects, and array order.",
    "Do not flatten, rename, normalize, infer, or populate raw SDK values.",
    "Treat sdkRoot and each extractor output as separate raw-data domains.",
    "Do not infer game-version compatibility from structural validation.",
  ]),
});
