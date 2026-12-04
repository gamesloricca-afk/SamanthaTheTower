"""Typed, conservative Modules extraction aligned to TowerSDK 0.14.1 source."""
from __future__ import annotations

import json
import math
import re
import sys
from pathlib import Path
from typing import Any

PARSER_DIR = Path(__file__).resolve().parent.parent / "SJI-PYTHON-PARSER-001"
if str(PARSER_DIR) not in sys.path:
    sys.path.insert(0, str(PARSER_DIR))

from tower_sdk_compat import coerce_save_number, read_save_list_items

SDK_VERSION = "0.14.1"
CATEGORIES = ("Cannon", "Armor", "Generator", "Core")
RARITIES = (
    "Common", "Rare", "Rare +", "Epic", "Epic +", "Legendary",
    "Legendary +", "Mythic", "Mythic +", "Ancestral", "Ancestral 1",
    "Ancestral 2", "Ancestral 3", "Ancestral 4", "Ancestral 5",
)
ASSIST_TYPE_TO_CATEGORY = {0: "Cannon", 1: "Armor", 2: "Generator", 3: "Core"}
ASSIST_SLOT_KEYS = {0: "assist:Cannon", 1: "assist:Armor", 2: "assist:Generator", 3: "assist:Core"}
PRIMARY_SLOT_KEYS = tuple(f"primary:{category}" for category in CATEGORIES)


def _index_catalog_rows(payload: dict[str, Any], *, rows_key: str, id_key: str,
                        required: dict[str, type], declared_count_key: str | None = None) -> dict[int, dict[str, Any]]:
    rows = payload.get(rows_key)
    if not isinstance(rows, list):
        raise ValueError(f"Catalog {rows_key} must be an array")
    if declared_count_key and payload.get(declared_count_key) != len(rows):
        raise ValueError(f"Catalog {declared_count_key} does not match {rows_key} length")
    indexed: dict[int, dict[str, Any]] = {}
    for position, row in enumerate(rows):
        if not isinstance(row, dict):
            raise ValueError(f"Catalog {rows_key}[{position}] must be an object")
        for field, expected_type in required.items():
            value = row.get(field)
            if expected_type is int:
                valid = isinstance(value, int) and not isinstance(value, bool)
            elif expected_type is float:
                valid = isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)
            else:
                valid = isinstance(value, expected_type)
            if not valid:
                raise ValueError(f"Catalog {rows_key}[{position}].{field} has invalid type/value")
        identifier = row[id_key]
        if identifier in indexed:
            raise ValueError(f"Duplicate catalog {id_key}: {identifier}")
        indexed[identifier] = row
    return indexed


def _load_catalog() -> dict[int, dict[str, Any]]:
    path = Path(__file__).with_name("module_catalog.json")
    payload = json.loads(path.read_text(encoding="utf-8"))
    indexed = _index_catalog_rows(
        payload, rows_key="modules", id_key="infoIndex",
        required={"infoIndex": int, "name": str, "initials": str, "category": str, "unique": bool},
        declared_count_key="namedRows",
    )
    if payload.get("sdkVersion") != SDK_VERSION or payload.get("catalogRows") != 53:
        raise ValueError("Module catalog SDK version/row metadata drift")
    if payload.get("emptyIndex") != 0 or payload.get("missingIndices") != [49]:
        raise ValueError("Module catalog empty/missing index metadata drift")
    return indexed


MODULE_CATALOG = _load_catalog()


def _load_effect_catalog() -> dict[int, dict[str, Any]]:
    path = Path(__file__).with_name("module_effect_catalog.json")
    payload = json.loads(path.read_text(encoding="utf-8"))
    indexed = _index_catalog_rows(
        payload, rows_key="effects", id_key="effectId",
        required={"effectId": int, "category": str, "rarity": str, "benefit": float,
                  "benefitType": int, "clusterIndex": int, "label": str},
        declared_count_key="effectRows",
    )
    if payload.get("sdkVersion") != SDK_VERSION or len(indexed) != 331:
        raise ValueError("Module effect catalog SDK version/row metadata drift")
    if any(row.get("clusterCategory") is not None and not isinstance(row.get("clusterCategory"), str)
           for row in indexed.values()):
        raise ValueError("Module effect catalog clusterCategory must be a string or null")
    return indexed



MODULE_EFFECT_CATALOG = _load_effect_catalog()


def _load_substat_chart() -> dict[str, Any]:
    path = Path(__file__).with_name("module_substat_chart.json")
    payload = json.loads(path.read_text(encoding="utf-8"))
    if payload.get("sdkVersion") != SDK_VERSION or payload.get("sdkSourceCommit") != "9a95672578fa064d71ddd54fad2ce5027a310b3a":
        raise ValueError("Module substat chart SDK version/source metadata drift")
    rows = payload.get("rows")
    if not isinstance(rows, list) or len(rows) != 73:
        raise ValueError("Module substat chart row metadata drift")
    indexed: dict[tuple[str, str], dict[str, Any]] = {}
    canonical_categories = {"Cannon", "Defense", "Generator", "Core"}
    for row in rows:
        if (not isinstance(row, dict) or row.get("category") not in canonical_categories
                or not isinstance(row.get("label"), str) or not isinstance(row.get("valuesByRarity"), dict)):
            raise ValueError("Module substat chart row has invalid shape")
        for rarity, value in row["valuesByRarity"].items():
            if rarity not in payload.get("baseRarities", []) or not isinstance(value, str):
                raise ValueError("Module substat chart rarity/value is invalid")
        key = (row["category"], row["label"])
        if key in indexed:
            raise ValueError(f"Duplicate substat chart label: {row['label']}")
        indexed[key] = row
    return {"metadata": payload, "rows": indexed}


MODULE_SUBSTAT_CHART = _load_substat_chart()


def _parse_canonical_value(raw: str) -> float | None:
    cleaned = raw.strip()
    for suffix in ("%", "x", "s", "m", "°"):
        if cleaned.endswith(suffix):
            cleaned = cleaned[:-len(suffix)]
            break
    if cleaned.startswith("+"):
        cleaned = cleaned[1:]
    match = re.search(r"-?\d+(?:\.\d+)?", cleaned)
    if not match:
        return None
    try:
        value = float(match.group(0))
    except ValueError:
        return None
    return value if math.isfinite(value) else None


def _format_effect_display_value(label: str, category: str, tier: str, benefit_value: int | float) -> str | None:
    metadata = MODULE_SUBSTAT_CHART["metadata"]
    canonical_category = metadata["categoryMap"].get(category)
    canonical_label = metadata.get("labelAliases", {}).get(label, label)
    if canonical_label == "Death Wave - Quantity":
        values = {"Epic": "+1", "Legendary": "+2", "Mythic": "+3", "Ancestral": "+4"}
        if tier in values:
            return values[tier]
    definition = MODULE_SUBSTAT_CHART["rows"].get((canonical_category, canonical_label))
    if definition is None:
        return f"+{benefit_value}" if benefit_value else None
    values = definition["valuesByRarity"]
    if tier in metadata["baseRarities"] and values.get(tier):
        return values[tier]
    if not benefit_value:
        return None
    best = None
    for rarity in metadata["baseRarities"]:
        canonical = values.get(rarity)
        if not canonical:
            continue
        parsed = _parse_canonical_value(canonical)
        if parsed is None:
            continue
        delta = abs(abs(float(benefit_value)) - abs(parsed))
        if best is None or delta < best[0]:
            best = (delta, canonical)
    return best[1] if best else f"+{benefit_value}"


def _enum_number(raw: Any) -> int | float | None:
    """Read the SDK-coerced number without flooring fractional values."""
    number = coerce_save_number(raw)
    if number is None or not math.isfinite(number):
        return None
    return int(number) if number.is_integer() else number


def _safe_integer(raw: Any) -> int | None:
    """Match JavaScript Number.isSafeInteger for raw JSON numeric values."""
    if isinstance(raw, bool) or not isinstance(raw, (int, float)):
        return None
    if isinstance(raw, float) and not math.isfinite(raw):
        return None
    if raw < -(2**53 - 1) or raw > (2**53 - 1):
        return None
    if isinstance(raw, float) and not raw.is_integer():
        return None
    return int(raw)


def _coerced_safe_integer(raw: Any) -> int | None:
    """Match Number.isSafeInteger(coerceSaveNumber(raw)) for migrated branches."""
    number = coerce_save_number(raw)
    if number is None or not math.isfinite(number) or not number.is_integer():
        return None
    if number < -(2**53 - 1) or number > (2**53 - 1):
        return None
    return int(number)


def _boolean(raw: Any) -> bool:
    if isinstance(raw, bool):
        return raw
    return coerce_save_number(raw) == 1


def _rarity(raw: Any) -> tuple[int | float | None, str | None]:
    enum = _enum_number(raw)
    if enum is None or not isinstance(enum, int) or enum <= 0 or enum > len(RARITIES):
        return enum, None
    return enum, RARITIES[enum - 1]


def _js_number_string(value: Any) -> str:
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, (int, float)) and math.isfinite(float(value)):
        number = float(value)
        return str(int(number)) if number.is_integer() else format(number, ".15g")
    return str(value)


def _target_substat_id(category: str, label: str) -> str:
    """Mirror TowerSDK ids.ts targetSubstatIdForLabel slug construction."""
    slug = re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-") or "substat"
    return f"{category.lower()}-{slug}"


def _decode_effects(effects: list[int | float | None], locks: list[bool], category: str | None,
                    locks_raw: list[Any] | None = None) -> list[dict[str, Any] | None]:
    """Mirror TowerSDK decodeModuleSubstats with explicit Samantha lock-input diagnostics."""
    decoded: list[dict[str, Any] | None] = [None] * 8

    def lock_state(index: int) -> tuple[bool | None, bool | None]:
        if not isinstance(locks_raw, list) or index >= len(locks_raw):
            return None, None
        raw_lock = locks_raw[index]
        valid = isinstance(raw_lock, bool) or coerce_save_number(raw_lock) in (0.0, 1.0)
        if not valid or index >= len(locks):
            return None, False
        return locks[index], True
    module_types = {"Cannon": 0, "Armor": 1, "Generator": 2, "Core": 3}
    rarity_values = {"Common": 1, "Rare": 2, "Epic": 4, "Legendary": 6, "Mythic": 8, "Ancestral": 10}
    seen_labels: set[str] = set()
    for slot_index in range(min(len(effects), 8)):
        effect_id = effects[slot_index]
        locked, lock_valid = lock_state(slot_index)
        if effect_id == 0:
            decoded[slot_index] = {
                "slotIndex": slot_index, "effectId": 0, "isEmpty": True,
                "label": None, "tier": None, "rarity": None, "rarityValue": None,
                "moduleType": None, "benefitType": None, "clusterIndex": None,
                "benefitValue": None, "displayValue": None, "targetSubstatId": None,
                "locked": locked, "lockInputValid": lock_valid, "category": None, "error": None,
                "decodeStatus": "EMPTY_SLOT",
            }
            continue
        effect_key = None
        if isinstance(effect_id, (int, float)) and not isinstance(effect_id, bool):
            numeric_id = float(effect_id)
            if math.isfinite(numeric_id) and numeric_id.is_integer():
                effect_key = int(numeric_id)
        row = MODULE_EFFECT_CATALOG.get(effect_key) if effect_key is not None else None
        if row is None:
            label = f"Unknown Effect {_js_number_string(effect_id)}"
            duplicate_error = f"Duplicate substat '{label}' on this module" if label in seen_labels else None
            seen_labels.add(label)
            decoded[slot_index] = {
                "slotIndex": slot_index, "effectId": effect_id, "isEmpty": False,
                "label": label, "tier": "Unknown", "rarity": "Common",
                "rarityValue": 0, "moduleType": 0, "benefitType": 0,
                "clusterIndex": -1, "benefitValue": 0, "displayValue": None,
                "targetSubstatId": _target_substat_id(category, label) if category else None,
                "locked": locked, "lockInputValid": lock_valid, "category": None,
                "error": "Effect ID not in module effects table" + (f"; {duplicate_error}" if duplicate_error else ""),
                "decodeStatus": "UNKNOWN_EFFECT_ID",
            }
            continue
        error = None
        if row["category"] and category and row["category"] != category:
            error = f"Effect {_js_number_string(effect_id)} belongs to {row['category']}, not {category}"
        label = row["label"]
        tier = row["rarity"]
        display = _format_effect_display_value(label, category, tier, row["benefit"]) if category else None
        if label in seen_labels:
            duplicate_error = f"Duplicate substat '{label}' on this module"
            error = f"{error}; {duplicate_error}" if error else duplicate_error
        else:
            seen_labels.add(label)
        decoded[slot_index] = {
            "slotIndex": slot_index, "effectId": effect_id, "isEmpty": False,
            "label": label, "tier": tier, "rarity": tier,
            "rarityValue": rarity_values.get(tier, 0),
            "moduleType": module_types.get(row["category"], 0),
            "benefitType": row["benefitType"],
            "clusterIndex": row["clusterIndex"], "benefitValue": row["benefit"],
            "displayValue": display,
            "targetSubstatId": _target_substat_id(category, label) if category else None,
            "locked": locked, "lockInputValid": lock_valid, "category": row["category"], "error": error,
            "decodeStatus": "DECODED",
        }
    return decoded


def _read_item(raw: Any) -> dict[str, Any]:
    if not isinstance(raw, dict):
        raw = {}
    info_index = _enum_number(raw.get("infoIndex"))
    rarity_enum, rarity_label = _rarity(raw.get("currentRarity"))
    effects_raw = raw.get("effects")
    effects = []
    if isinstance(effects_raw, list):
        for value in effects_raw:
            numeric_effect = coerce_save_number(value)
            effects.append(numeric_effect if numeric_effect is not None else 0)
    locks_raw = raw.get("effectLocked")
    locks = [_boolean(value) for value in locks_raw] if isinstance(locks_raw, list) else []
    identity = MODULE_CATALOG.get(info_index) if info_index is not None else None
    category = identity["category"] if identity else None
    return {
        "infoIndex": info_index,
        "identity": identity,
        "category": category,
        "moduleName": identity["name"] if identity else None,
        "initials": identity["initials"] if identity else None,
        "level": _enum_number(raw.get("level")),
        "rarityEnum": rarity_enum,
        "rarity": rarity_label,
        "effects": effects,
        "effectsRaw": list(effects_raw) if isinstance(effects_raw, list) else [],
        "effectLocked": locks,
        "effectLockedRaw": list(locks_raw) if isinstance(locks_raw, list) else [],
        "decodedEffects": _decode_effects(effects, locks, category, list(locks_raw) if isinstance(locks_raw, list) else []),
        "guid": raw.get("guid") if isinstance(raw.get("guid"), str) and raw["guid"].strip() else None,
        "rerollCounter": _enum_number(raw.get("rerollCounter")),
        "shardsSpent": _enum_number(raw.get("shardsSpent")),
        # SDK numeric projection may lose Int64 precision; preserve the original JSON value too.
        "coinsSpent": coerce_save_number(raw.get("coinsSpent")),
        "coinsSpentRaw": raw.get("coinsSpent"),
        "isNew": _boolean(raw.get("isNew")),
        "favorite": _boolean(raw.get("favorite")),
    }


def _migrated_primary_level(root: dict[str, Any], slot_index: int, item_level: int | float | None) -> int | None:
    if "hasMigratedModuleLevelsToSlots" in root and not _boolean(root["hasMigratedModuleLevelsToSlots"]):
        return item_level
    levels = root.get("slotLevels")
    if not isinstance(levels, list) or slot_index >= len(levels):
        return item_level
    if "hasMigratedModuleLevelsToSlots" not in root:
        level = _safe_integer(levels[slot_index])
        if level is None or level <= 0:
            return item_level
        return level
    level = _coerced_safe_integer(levels[slot_index])
    return level if level is not None and level >= 0 else item_level


def _migrated_assist_level(root: dict[str, Any], slot: dict[str, Any], item_level: int | float | None) -> int | None:
    if "hasMigratedModuleLevelsToSlots" in root and not _boolean(root["hasMigratedModuleLevelsToSlots"]):
        return item_level
    if "hasMigratedModuleLevelsToSlots" not in root:
        level = _safe_integer(slot.get("level"))
        if level is None or level <= 0:
            return item_level
        return level
    level = _coerced_safe_integer(slot.get("level"))
    return level if level is not None and level >= 0 else item_level


def _slot_record(raw: Any, *, slot_key: str, role: str, category: str,
                 root: dict[str, Any], slot_index: int | None = None) -> dict[str, Any]:
    item = _read_item(raw)
    level = (_migrated_primary_level(root, slot_index, item["level"])
             if role == "primary" and slot_index is not None else item["level"])
    item["decodedEffects"] = _decode_effects(item["effects"], item["effectLocked"], category, item.get("effectLockedRaw", []))
    effects_length = len(item["effectsRaw"])
    locks_raw = item.get("effectLockedRaw", [])
    locks_length = len(locks_raw)
    slot_warnings = []
    if effects_length != 8:
        slot_warnings.append(f"Effects array has {effects_length} entries; expected 8.")
    if locks_length != 8:
        slot_warnings.append(f"EffectLocked array has {locks_length} entries; expected 8.")
    item["effectSlotDiagnostics"] = {
        "expectedSlots": 8, "effectsLength": effects_length, "effectLockedLength": locks_length,
        "effectsShapeValid": effects_length == 8, "effectLockedShapeValid": locks_length == 8,
        "lockInputValidity": [
            (isinstance(locks_raw[index], bool) or coerce_save_number(locks_raw[index]) in (0.0, 1.0))
            if index < locks_length else None
            for index in range(8)
        ],
    }
    item["effectSlotWarnings"] = slot_warnings
    return {
        "slotKey": slot_key, "role": role, "category": category,
        "mappedCategory": item["category"],
        "level": level, **{key: value for key, value in item.items()
                           if key not in ("level", "category", "decodedEffects")},
        "decodedEffects": item["decodedEffects"],
        "assistUniqueEffectUpgradeLevel": None,
        "assistSlotUniqueRarity": None,
        "effectiveUniqueRarity": None,
    }


def extract_modules(root: dict[str, Any]) -> dict[str, Any] | None:
    """Return typed Modules observations, preserving unknown inventory rows and warnings."""
    if not isinstance(root, dict):
        return None
    warnings: list[str] = []
    shards = {
        "cannon": coerce_save_number(root.get("moduleCannonShards")),
        "armor": coerce_save_number(root.get("moduleArmorShards")),
        "generator": coerce_save_number(root.get("moduleGeneratorShards")),
        "core": coerce_save_number(root.get("moduleCoreShards")),
        "rerollCurrency": coerce_save_number(root.get("moduleRerollCurrency")),
        "tickets": coerce_save_number(root.get("moduleTickets")),
        "autoShatter": _boolean(root.get("moduleAutoShatter")),
        "autoShatterRare": _boolean(root.get("moduleAutoShatterRare")),
    }
    equipped: list[dict[str, Any]] = []

    primary = root.get("moduleEquipped")
    if isinstance(primary, list):
        for index, raw in enumerate(primary):
            if index >= len(CATEGORIES):
                warnings.append(f"moduleEquipped[{index}] has no mapped primary slot.")
                continue
            category = CATEGORIES[index]
            item = _slot_record(raw, slot_key=PRIMARY_SLOT_KEYS[index], role="primary",
                                category=category, root=root, slot_index=index)
            if item["infoIndex"] is not None and item["identity"] is None:
                warnings.append(f"Unknown module infoIndex {item['infoIndex']} in primary {category}.")
            if item["identity"] and item["mappedCategory"] != category:
                warnings.append(f"infoIndex {item['infoIndex']} ({item['moduleName']}) category "
                                f"{item['mappedCategory']} does not match expected primary {category}.")
            equipped.append(item)
            warnings.extend(f"{item['slotKey']}: {warning}" for warning in item.get("effectSlotWarnings", []))
    else:
        warnings.append("moduleEquipped array missing from save.")

    assists = root.get("assistModuleSlots")
    if isinstance(assists, list):
        for index, raw in enumerate(assists):
            if not isinstance(raw, dict):
                warnings.append(f"assistModuleSlots[{index}] is not an object.")
                continue
            type_value = _enum_number(raw.get("type"))
            category = ASSIST_TYPE_TO_CATEGORY.get(type_value)
            slot_key = ASSIST_SLOT_KEYS.get(type_value)
            if category is None or slot_key is None:
                warnings.append(f"assistModuleSlots[{index}] has unknown type {type_value}.")
                continue
            item = _slot_record(raw.get("equippedModule"), slot_key=slot_key, role="assist",
                                category=category, root=root)
            item["level"] = _migrated_assist_level(root, raw, item["level"])
            if item["infoIndex"] is not None and item["identity"] is None:
                warnings.append(f"Unknown module infoIndex {item['infoIndex']} in assist {category}.")
            if item["identity"] and item["mappedCategory"] != category:
                warnings.append(f"infoIndex {item['infoIndex']} ({item['moduleName']}) category "
                                f"{item['mappedCategory']} does not match assist type {category}.")
            raw_upgrade = raw.get("uniqueEffectEfficiencyLevel")
            # SDK decodeAssistUniqueEffectLevel accepts only a JS Number integer 0..3.
            upgrade = _safe_integer(raw_upgrade)
            if upgrade is not None and 0 <= upgrade <= 3:
                item["assistUniqueEffectUpgradeLevel"] = upgrade
                ladder = ("Epic", "Legendary", "Mythic", "Ancestral")
                item["assistSlotUniqueRarity"] = ladder[upgrade]
                if item["rarity"] and item["rarity"].split(" ")[0] in ladder:
                    module_rung = ladder.index(item["rarity"].split(" ")[0])
                    item["effectiveUniqueRarity"] = ladder[min(upgrade, module_rung)]
            equipped.append(item)
            warnings.extend(f"{item['slotKey']}: {warning}" for warning in item.get("effectSlotWarnings", []))
    else:
        warnings.append("assistModuleSlots array missing from save.")

    inventory_raw = read_save_list_items(root.get("inventory"))
    inventory_observations: list[dict[str, Any]] = []
    inventory: list[dict[str, Any]] = []
    skipped_unknown = 0
    for record_index, raw in enumerate(inventory_raw):
        item = _read_item(raw)
        known = item["identity"] is not None and item["category"] is not None
        owned = known and item["rarity"] is not None and (
            (item["level"] or 0) > 0 or any(effect is not None and effect > 0 for effect in item["effects"])
        )
        reason = None
        if not known:
            reason = "UNKNOWN_INFO_INDEX_OR_IDENTITY"
            if item["infoIndex"] is not None and item["infoIndex"] > 0:
                skipped_unknown += 1
        elif item["rarity"] is None:
            reason = "RARITY_MISSING_OR_UNSUPPORTED"
        elif not owned:
            reason = "DOES_NOT_MEET_SDK_OWNED_ITEM_FILTER"
        inventory_observations.append({
            "recordIndex": record_index, **item,
            "sdkOwnedItemEligible": bool(owned), "classificationReason": reason
        })
        if owned:
            inventory.append({"recordIndex": record_index, **item})
    if skipped_unknown:
        warnings.append(f"Skipped {skipped_unknown} inventory modules with unknown infoIndex.")

    has_data = bool(equipped or inventory or any(
        shards[key] is not None for key in ("cannon", "armor", "generator", "core")
    ))
    if not has_data:
        return None
    if any(item["infoIndex"] is not None and item["infoIndex"] > 0 and
           not (item["level"] is not None and item["level"] > 0) for item in equipped) or (
           inventory and not any(item["infoIndex"] is not None and item["infoIndex"] > 0 and
                                 item["level"] is not None and item["level"] > 0 for item in equipped)):
        warnings.append("This file does not include all current module slot levels. Existing module progress "
                        "will be kept for missing levels.")
    return {
        "sdkReference": {"version": SDK_VERSION, "sourceCommit": "9a95672578fa064d71ddd54fad2ce5027a310b3a"},
        "status": {"typedExtraction": "PYTHON_TYPED_MODULES_COMPAT_EXTRACTOR",
                   "effectLabelDecoding": "PINNED_SDK_ASSET_CATALOG_CROSSWALK",
                   "gameVersionCompatibility": "UNVERIFIED",
                   "sourceAuthority": "SUPPORTING_ONLY",
                   "decisionAuthority": "PLAYER_DECLARATION"},
        "shards": shards, "equipped": equipped, "inventory": inventory,
        "inventoryObservations": inventory_observations, "warnings": warnings,
        "catalogCoverage": {"namedModuleIdentities": len(MODULE_CATALOG),
                            "catalogRowsIncludingEmpty": 53, "knownMissingIndices": [49]},
    }
