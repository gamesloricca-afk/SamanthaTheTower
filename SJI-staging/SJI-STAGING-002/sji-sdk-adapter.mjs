/**
 * TowerSDK 0.14.1 compatibility sidecar for SJI.
 *
 * This adapter consumes an already-produced SDK modules extract. It never
 * mutates the original save, feeds SDK values into the canonical decision
 * projection, or replaces player declarations.
 */
const SUPPORTED_SDK_VERSION = "0.14.1";

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function toSjiModule(item) {
  if (!isRecord(item)) return null;
  return {
    Guid: typeof item.guid === "string" ? item.guid : null,
    InfoIndex: Number.isInteger(item.infoIndex) ? item.infoIndex : null,
    CurrentRarity: Number.isInteger(item.rarityEnum) ? item.rarityEnum : null,
    Level: Number.isFinite(item.level) ? item.level : null,
    Effects: Array.isArray(item.effects) ? [...item.effects] : [],
    EffectLocked: Array.isArray(item.effectLocked) ? [...item.effectLocked] : [],
    IsNew: item.isNew === true,
    CoinsSpent: Number.isFinite(item.coinsSpent) ? item.coinsSpent : null,
    ShardsSpent: Number.isFinite(item.shardsSpent) ? item.shardsSpent : null,
    Favorite: item.favorite === true,
    RerollCounter: Number.isFinite(item.rerollCounter) ? item.rerollCounter : null
  };
}

export function adaptTowerSdkModules(extract, options = {}) {
  const sdkVersion = options.sdkVersion;
  if (sdkVersion !== SUPPORTED_SDK_VERSION) {
    throw new RangeError(`Unsupported TowerSDK version: expected ${SUPPORTED_SDK_VERSION}`);
  }
  if (!isRecord(extract)) throw new TypeError("TowerSDK module extract must be an object");

  const inventory = Array.isArray(extract.inventory)
    ? extract.inventory.map(toSjiModule).filter(Boolean)
    : [];
  const equipped = Array.isArray(extract.equipped)
    ? extract.equipped.map((item) => {
        const module = toSjiModule(item);
        return module ? { slotKey: item.slotKey ?? null, role: item.role ?? null, module } : null;
      }).filter(Boolean)
    : [];

  const warnings = [
    "SDK output is a derived sidecar only; original JSON and unknown fields remain authoritative observations.",
    "SDK 0.14.1 game-version tuple compatibility has not been verified.",
    "SDK-derived values must not overwrite Player-Declared Authority decision values."
  ];
  if (Array.isArray(extract.warnings)) warnings.push(...extract.warnings.map(String));
  if (extract.skippedUnknownInventory > 0) {
    warnings.push("SDK reported skipped unknown inventory records; sidecar completeness is not guaranteed.");
  }

  return {
    adapterVersion: "1.0.0",
    sdk: { name: "TheTowerSDK", version: sdkVersion },
    gameVersion: options.gameVersion ?? null,
    compatibilityStatus: "UNVERIFIED_GAME_VERSION",
    versionTupleVerified: false,
    sourceAuthority: "SUPPORTING_ONLY",
    decisionAuthority: "PLAYER_DECLARATION",
    rawSourcePreserved: true,
    derived: { inventory, equipped },
    warnings
  };
}

export { SUPPORTED_SDK_VERSION };
