"""SJI Labs + Workshop report contract.

Consumes SDK-shaped extraction results; it does not parse raw save JSON or claim
that TowerSDK executed. Active Workshop state and saved presets remain separate.
"""
from __future__ import annotations

from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from typing import Any

TOWER_SUFFIXES = [
    (10**3, "K"), (10**6, "M"), (10**9, "B"), (10**12, "T"),
    (10**15, "q"), (10**18, "Q"), (10**21, "s"), (10**24, "S"),
    (10**27, "O"), (10**30, "N"), (10**33, "D"), (10**36, "aa"),
    (10**39, "ab"), (10**42, "ac"), (10**45, "ad"), (10**48, "ae"),
    (10**51, "af"), (10**54, "ag"), (10**57, "ah"), (10**60, "ai"),
    (10**63, "aj"),
]


def format_tower_number(value: Any, decimals: int = 3) -> str | None:
    """Format a numeric value using the Owner-approved suffix sequence.

    Values below 1,000 are rendered without a suffix. Raw source values are
    never changed. Values beyond the known suffix table remain scientific
    notation rather than receiving an invented suffix.
    """
    if isinstance(value, bool) or value is None:
        return None
    try:
        number = Decimal(str(value))
    except (InvalidOperation, ValueError, TypeError):
        return None
    if not number.is_finite():
        return None
    magnitude = abs(number)
    if magnitude >= Decimal(10**66):
        return format(number.normalize(), "E")
    if magnitude < 1000:
        return _plain_decimal(number, decimals)
    chosen = None
    for threshold, suffix in TOWER_SUFFIXES:
        if magnitude >= threshold:
            chosen = (Decimal(threshold), suffix)
        else:
            break
    if chosen is None:
        return _plain_decimal(number, decimals)
    threshold, suffix = chosen
    scaled = number / threshold
    return f"{_plain_decimal(scaled, decimals)}{suffix}"


def _plain_decimal(number: Decimal, decimals: int) -> str:
    quantum = Decimal(1).scaleb(-max(0, decimals))
    rounded = number.quantize(quantum, rounding=ROUND_HALF_UP)
    text = format(rounded, "f")
    if "." in text:
        text = text.rstrip("0").rstrip(".")
    return text or "0"


def build_labs_report(labs: dict[str, Any]) -> dict[str, Any]:
    """Build a readable report from a TowerSDK-shaped Labs extraction."""
    researches = list(labs.get("researches") or [])
    active_queue = list(labs.get("activeQueue") or [])
    return {
        "summary": {
            "labsUnlocked": labs.get("labsUnlocked"),
            "researchesComplete": labs.get("researchesComplete"),
            "researchedCount": labs.get("researchedCount"),
            "maxedCount": labs.get("maxedCount"),
            "namedResearchCount": labs.get("namedResearchCount"),
            "hiddenUnnamedCount": labs.get("hiddenUnnamedCount"),
            "totalCoinsSpentOnResearchRaw": labs.get("totalCoinsSpentOnResearch"),
            "totalCoinsSpentOnResearchDisplay": format_tower_number(
                labs.get("totalCoinsSpentOnResearch")
            ),
        },
        "researches": [
            {
                "index": row.get("index"),
                "name": row.get("displayName"),
                "slug": row.get("slug"),
                "category": row.get("category"),
                "level": row.get("level"),
                "percentComplete": row.get("percentComplete"),
                "remainingSeconds": row.get("remainingSeconds"),
            }
            for row in researches
        ],
        "activeQueue": [
            {
                "slotIndex": row.get("slotIndex"),
                "active": row.get("active"),
                "labLevel": row.get("labLevel"),
                "researchIndex": row.get("researchInt"),
                "researchName": (row.get("research") or {}).get("displayName"),
                "researchLevel": (row.get("research") or {}).get("level"),
                "percentComplete": (row.get("research") or {}).get("percentComplete"),
                "speedUp": row.get("speedUp"),
                "speedUpRemainingSeconds": row.get("speedUpRemainingSeconds"),
            }
            for row in active_queue
        ],
        "warnings": list(labs.get("warnings") or []),
        "sourceSemantics": "TowerSDK-shaped extraction; raw save parsing is outside this report layer.",
    }


def _snapshot(snapshot: dict[str, Any] | None) -> dict[str, Any]:
    snapshot = snapshot or {}
    return {
        "levels": dict(snapshot.get("levels") or {}),
        "enhancementLevels": dict(snapshot.get("enhancementLevels") or {}),
    }


def build_workshop_report(workshop: dict[str, Any]) -> dict[str, Any]:
    """Keep SDK active snapshot and each stored preset as distinct records."""
    meta = dict(workshop.get("meta") or {})
    sdk_active = _snapshot(workshop.get("active"))
    has_raw_active = "activeRaw" in workshop
    active = _snapshot(workshop.get("activeRaw")) if has_raw_active else sdk_active
    presets = list(workshop.get("presets") or [])
    names = list(meta.get("presetNames") or [])
    current_index = meta.get("currentPreset", 0)
    preset_rows = []
    for index, preset in enumerate(presets):
        preset_rows.append({
            "index": index,
            "name": names[index] if index < len(names) else None,
            **_snapshot(preset),
        })
    return {
        "meta": meta,
        "active": active,
        "sdkResolvedActive": sdk_active if has_raw_active else None,
        "activeSnapshotSemantics": "RAW_SAVE_FIELDS" if has_raw_active else "SDK_ACTIVE_OUTPUT_MAY_INCLUDE_PRESET_FALLBACK",
        "presets": preset_rows,
        "activePresetIndex": current_index,
        "activePresetName": names[current_index] if isinstance(current_index, int)
            and 0 <= current_index < len(names) else None,
        "warnings": list(workshop.get("warnings") or []),
        "sourceSemantics": (
            "When activeRaw is supplied, raw active save fields and SDK-resolved active output "
            "are both preserved separately. Without activeRaw, the SDK active output may already "
            "contain its documented fallback from the selected stored preset."
        ),
    }


def compare_active_to_selected_preset(
    report: dict[str, Any], preset_index: int
) -> dict[str, Any]:
    """Return differences without treating either snapshot as authoritative."""
    active = report.get("active") or {}
    presets = report.get("presets") or []
    preset = next((p for p in presets if p.get("index") == preset_index), None)
    if preset is None:
        return {"presetIndex": preset_index, "status": "PRESET_NOT_FOUND", "differences": []}
    differences = []
    for section in ("levels", "enhancementLevels"):
        left = active.get(section) or {}
        right = preset.get(section) or {}
        for key in sorted(set(left) | set(right)):
            if left.get(key) != right.get(key):
                differences.append({
                    "section": section,
                    "stat": key,
                    "active": left.get(key),
                    "preset": right.get(key),
                })
    return {
        "presetIndex": preset_index,
        "presetName": preset.get("name"),
        "status": "DIFFERENCES_FOUND" if differences else "MATCH",
        "differences": differences,
    }
