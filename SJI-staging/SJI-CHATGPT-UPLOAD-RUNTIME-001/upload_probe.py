"""ChatGPT-native JSON file inspection probe.

This is deliberately NOT a TowerSDK runtime. It performs bounded, read-only
JSON inspection and reports the SDK execution gate explicitly.
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

DEFAULT_MAX_BYTES = 25 * 1024 * 1024
DEFAULT_MAX_DEPTH = 128
DEFAULT_MAX_NODES = 1_000_000
VERSION_MARKERS = ("ExportVersion", "VersionNumber", "DataVersion")


class UploadInspectionError(ValueError):
    pass


def _unique_object(pairs: list[tuple[str, Any]]) -> dict[str, Any]:
    result: dict[str, Any] = {}
    for key, value in pairs:
        if key in result:
            raise UploadInspectionError("DUPLICATE_JSON_KEY")
        result[key] = value
    return result


def _reject_constant(value: str) -> None:
    raise UploadInspectionError("NON_STANDARD_JSON_NUMBER")


def _check_complexity(root: Any, max_depth: int, max_nodes: int) -> tuple[int, int]:
    stack = [(root, 1)]
    nodes = 0
    deepest = 0
    while stack:
        value, depth = stack.pop()
        nodes += 1
        deepest = max(deepest, depth)
        if nodes > max_nodes:
            raise UploadInspectionError("JSON_NODE_LIMIT_EXCEEDED")
        if depth > max_depth:
            raise UploadInspectionError("JSON_DEPTH_LIMIT_EXCEEDED")
        if isinstance(value, dict):
            stack.extend((child, depth + 1) for child in value.values())
        elif isinstance(value, list):
            stack.extend((child, depth + 1) for child in value)
    return nodes, deepest


def inspect_json_bytes(
    raw: bytes,
    *,
    max_bytes: int = DEFAULT_MAX_BYTES,
    max_depth: int = DEFAULT_MAX_DEPTH,
    max_nodes: int = DEFAULT_MAX_NODES,
) -> dict[str, Any]:
    if not isinstance(raw, bytes):
        raise UploadInspectionError("INPUT_MUST_BE_BYTES")
    if len(raw) > max_bytes:
        raise UploadInspectionError("FILE_SIZE_LIMIT_EXCEEDED")
    try:
        text = raw.decode("utf-8-sig", errors="strict")
    except UnicodeDecodeError as exc:
        raise UploadInspectionError("INVALID_UTF8") from exc
    try:
        root = json.loads(
            text,
            object_pairs_hook=_unique_object,
            parse_constant=_reject_constant,
        )
    except UploadInspectionError:
        raise
    except (json.JSONDecodeError, RecursionError) as exc:
        raise UploadInspectionError("INVALID_JSON") from exc

    if not isinstance(root, dict):
        raise UploadInspectionError("ROOT_MUST_BE_OBJECT")
    node_count, max_observed_depth = _check_complexity(root, max_depth, max_nodes)

    return {
        "inspectionStatus": "JSON_SYNTAX_VALID",
        "source": "CHATGPT_NATIVE_FILE_INSPECTION",
        "parser": "PYTHON_JSON_NATIVE",
        "fileBytes": len(raw),
        "rootFieldCount": len(root),
        "nodeCount": node_count,
        "maxObservedDepth": max_observed_depth,
        "versionMarkersPresent": [key for key in VERSION_MARKERS if key in root],
        "sdkExecutionStatus": "BLOCKED_SDK_RUNTIME_UNAVAILABLE",
        "sdkVersion": None,
        "accountValuesPersisted": False,
        "rawContentReturned": False,
    }


def inspect_uploaded_file(file_path: str | Path, **limits: int) -> dict[str, Any]:
    path = Path(file_path)
    max_bytes = limits.get("max_bytes", DEFAULT_MAX_BYTES)
    with path.open("rb") as stream:
        raw = stream.read(max_bytes + 1)
    return inspect_json_bytes(raw, **limits)
