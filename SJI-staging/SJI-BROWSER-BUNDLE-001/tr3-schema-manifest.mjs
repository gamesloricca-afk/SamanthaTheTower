const ROOT_FIELD_CROSSWALK = Object.freeze({
  coins: 2, cash: 2, gems: 2, stones: 2, cells: 2, keys: 2, medals: 2, tokens: 2,
  currentTier: 2, highestWave: 2, ultimateWeaponLevel: 5,
  workshop: 3, workshopPresets: 3, workshopPreset: 3,
  cardSlots: 4, cards: 4, cardMastery: 4, labSlots: 5, researches: 5,
  bots: 6, currentBotPreset: 6, botPresetName: 6, flameBotPresets: 6,
  thunderBotPresets: 6, goldenBotPresets: 6, amplifyBotPresets: 6,
  botBotPresets: 6, synchronicityUnlocked: 6, synchronicityLevel: 6,
  modules: 7, moduleSlots: 7,
  guardianSlotsUnlocked: 8, guardianChipSlot: 8, guardianChipUnlocked: 8,
  guardianChipLevel: 8, guardianSkinIndex: 8, guardianUnlocked: 8,
  guardianSkinUnlocked: 8, guardianPresets: 8, currentGuardianPreset: 8,
  perkLevel: 10, perksPickedCount: 10, perksPicked: 10, bannedPerksIndex: 10,
  autoPickPerk: 10, autoPickOrder: 10,
  profileRelics: 11, relicsUnlocked: 11, trackAvailable: 11,
  milestonesPremiumUnlocked: 12, milestonesRewardClaimed: 12,
  milestonesRewardPremiumClaimed: 12, upgradeTierUnlocked: 12,
  upgradeDefenseTierUnlocked: 12, upgradeUtilityTierUnlocked: 12,
  towerUnlocked: 12, backgroundUnlocked: 12, menuUnlocked: 12,
  profileBannerUnlocked: 12, ultimateWeaponsSystemUnlocked: 12,
  guardianUnlocked: 12, tournamentRecords: 13, leagueID: 13,
  highestLeague: 13, tournamentNumber: 13, tournamentJoined: 13,
  playing: 13, lastGuildSeason: 13, battleHistory: 13
});
const DOMAIN_SECTION = Object.freeze({
  workshop: 3, modules: 7, cards: 4, labs: 5, perks: 10, relics: 11,
  bots: 6, guardians: 8, ultimateWeapons: 5, lifetime: 2, purchases: 12,
  vault: 12, themes: 2, currentRun: 13, runtimeControls: 2,
  dissonanceCycleWaves: 13, battleHistory: 13
});
const SENSITIVE_KEY = /(?:player|account|user).*(?:name|id|guid|uuid)|^(?:guid|uuid|email|username)$/i;
const SAFE_KEY = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function typeOf(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "object") return "object";
  return typeof value;
}
function walk(value, path, section, mappingStatus, entries, depth, budget) {
  if (budget.count >= 12000 || depth > 8) return;
  budget.count += 1;
  entries.set(path, {
    path, dataType: typeOf(value),
    presence: value === null ? "PRESENT_NULL" : "PRESENT",
    uapSection: section ?? null, mappingStatus
  });
  if (value === null || typeof value !== "object") return;
  if (Array.isArray(value)) {
    const union = new Map();
    const itemTypes = new Set(value.slice(0, 200).map(typeOf));
    const itemPath = `${path}[*]`;
    if (itemTypes.size > 0) {
      entries.set(itemPath, {
        path: itemPath,
        dataType: [...itemTypes].sort().join("|"),
        presence: value.length === 0 ? "EMPTY_ARRAY" : "PRESENT",
        uapSection: section ?? null,
        mappingStatus
      });
    } else {
      entries.set(itemPath, {
        path: itemPath,
        dataType: "UNKNOWN_EMPTY_ARRAY_ITEM_TYPE",
        presence: "EMPTY_ARRAY",
        uapSection: section ?? null,
        mappingStatus
      });
    }
    for (const item of value.slice(0, 200)) {
      if (item && typeof item === "object" && !Array.isArray(item)) {
        for (const key of Object.keys(item)) {
          if (!SAFE_KEY.test(key) || SENSITIVE_KEY.test(key)) continue;
          if (!union.has(key)) union.set(key, item[key]);
        }
      }
    }
    for (const [key, child] of union) {
      walk(child, `${itemPath}.${key}`, section, mappingStatus, entries, depth + 1, budget);
    }
    return;
  }
  for (const key of Object.keys(value)) {
    if (!SAFE_KEY.test(key) || SENSITIVE_KEY.test(key)) continue;
    walk(value[key], `${path}.${key}`, section, mappingStatus, entries, depth + 1, budget);
    if (budget.count >= 12000) break;
  }
}
/** Emits schema metadata only; never serializes account values or dynamic keys. */
export function buildTr3SchemaManifest({ sdkRoot, extracts }) {
  const entries = new Map();
  const budget = { count: 0 };
  if (sdkRoot && typeof sdkRoot === "object" && !Array.isArray(sdkRoot)) {
    for (const key of Object.keys(sdkRoot)) {
      if (!SAFE_KEY.test(key) || SENSITIVE_KEY.test(key)) continue;
      const section = ROOT_FIELD_CROSSWALK[key] ?? null;
      walk(sdkRoot[key], `sdkRoot.${key}`, section, section ? "CANDIDATE" : "UNMAPPED", entries, 0, budget);
    }
  }
  if (extracts && typeof extracts === "object") {
    for (const [domain, value] of Object.entries(extracts)) {
      if (!SAFE_KEY.test(domain)) continue;
      const section = DOMAIN_SECTION[domain] ?? null;
      walk(value, `extracts.${domain}`, section, section ? "CANDIDATE" : "UNMAPPED", entries, 0, budget);
    }
  }
  const presentRootKeys = new Set(sdkRoot && typeof sdkRoot === "object" ? Object.keys(sdkRoot) : []);
  const notPresent = Object.entries(ROOT_FIELD_CROSSWALK)
    .filter(([key]) => !presentRootKeys.has(key))
    .map(([key, section]) => ({
      path: `sdkRoot.${key}`, dataType: "NOT_OBSERVED", presence: "NOT_PRESENT",
      uapSection: section, mappingStatus: "NOT_PRESENT"
    }));
  const fields = [...entries.values(), ...notPresent].sort((a, b) => a.path.localeCompare(b.path));
  const counts = fields.reduce((result, field) => {
    result[field.mappingStatus] = (result[field.mappingStatus] ?? 0) + 1;
    return result;
  }, {});
  return {
    schemaVersion: "1.0.0",
    mode: "SCHEMA_ONLY_NO_ACCOUNT_VALUES",
    source: "Tr3 fixture; pinned TowerSDK 0.14.1",
    fieldCount: fields.length, counts,
    sectionCoverage: {
      "14": "NOT_APPLICABLE_TO_DIRECT_SDK_READER_FIELDS",
      "15": "NOT_APPLICABLE_TO_DIRECT_SDK_READER_FIELDS",
      "16": "NOT_APPLICABLE_TO_DIRECT_SDK_READER_FIELDS"
    },
    truncation: {
      maxVisitedNodes: 12000, maxArrayItemsInspectedPerPath: 200,
      visitedNodes: budget.count, truncated: budget.count >= 12000
    },
    fields
  };
}
