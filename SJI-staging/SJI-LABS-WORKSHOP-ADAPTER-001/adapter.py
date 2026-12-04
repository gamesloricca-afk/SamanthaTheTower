"""Adapter from validated TowerSDK extraction objects to SJI report contracts.

This module does not read save JSON, execute TowerSDK, or upgrade raw observations
into typed extraction results. Its caller must supply the direct SDK result objects.
"""
from __future__ import annotations

from typing import Any
from pathlib import Path
import sys

REPORT_DIR = Path(__file__).resolve().parent.parent / "SJI-LABS-WORKSHOP-REPORT-001"
if str(REPORT_DIR) not in sys.path:
    sys.path.insert(0, str(REPORT_DIR))

from report_contract import build_labs_report, build_workshop_report, compare_active_to_selected_preset

SDK_VERSION = "0.14.1"
SDK_COMMIT = "9a95672578fa064d71ddd54fad2ce5027a310b3a"
PRODUCER = "TowerSDK.readLabsFromSaveRoot+readWorkshopFromSaveRoot"


class AdapterInputError(ValueError):
    """Raised when input is not a supported TowerSDK extraction envelope."""


def _require_mapping(value: Any, name: str) -> dict[str, Any]:
    if not isinstance(value, dict):
        raise AdapterInputError(f"{name} must be an object")
    return value


def adapt_sdk_extraction(envelope: dict[str, Any]) -> dict[str, Any]:
    """Validate a versioned SDK extraction envelope and build report outputs."""
    envelope = _require_mapping(envelope, "envelope")
    if envelope.get("sdkVersion") != SDK_VERSION:
        raise AdapterInputError(f"unsupported SDK version; expected {SDK_VERSION}")
    if envelope.get("sdkCommit") != SDK_COMMIT:
        raise AdapterInputError("SDK commit does not match the pinned reference")
    if envelope.get("producer") != PRODUCER:
        raise AdapterInputError("producer does not identify the supported TowerSDK readers")

    labs = _require_mapping(envelope.get("labs"), "labs")
    workshop = _require_mapping(envelope.get("workshop"), "workshop")
    for key in ("researches", "activeQueue"):
        if not isinstance(labs.get(key), list):
            raise AdapterInputError(f"labs.{key} must be an array")
    if not isinstance(workshop.get("presets"), list):
        raise AdapterInputError("workshop.presets must be an array")
    _require_mapping(workshop.get("active"), "workshop.active")
    _require_mapping(workshop.get("meta"), "workshop.meta")

    labs_report = build_labs_report(labs)
    workshop_report = build_workshop_report(workshop)
    selected_index = workshop_report.get("activePresetIndex")
    preset_comparison = (
        compare_active_to_selected_preset(workshop_report, selected_index)
        if isinstance(selected_index, int) and not isinstance(selected_index, bool)
        else {"status": "ACTIVE_PRESET_INDEX_UNAVAILABLE", "differences": []}
    )

    return {
        "adapter": {
            "name": "SJI-LABS-WORKSHOP-ADAPTER-001",
            "schemaVersion": 1,
            "sdkVersion": SDK_VERSION,
            "sdkCommit": SDK_COMMIT,
            "producer": PRODUCER,
            "sourceSemantics": "caller-supplied TowerSDK extraction output; execution is not performed by this adapter",
        },
        "labs": labs_report,
        "workshop": workshop_report,
        "activePresetComparison": preset_comparison,
    }
