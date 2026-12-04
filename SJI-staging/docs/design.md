# SJI-STAGING-001 — Design and Implementation Notes

## 1. Scope and non-goals

This package is a stateless SJI ingestion/validation prototype. It covers JSON parsing, exact-version gating, structural checks against a pinned manifest snapshot, UAP projection, field provenance, manual observations, and hybrid conflict preservation.

It does not implement authenticated identity, tenant isolation, persistence, encrypted object storage, a backend API, ChatGPT upload handling, live game verification, or runtime handoff. It must not be described as a production SJI service.

## 2. Evidence and compatibility policy

The schema snapshot is derived from `TestAccount/schemas/Samantha_UAP_Manifest.json` (blob `e893bb3cd3ea1084cbd02381154620a88b6a9aa9`, manifest `1.0.0-draft`). The manifest records 437 root fields and an observed version tuple: `ExportVersion=1`, `VersionNumber=1262`, `DataVersion=32`.

The registry admits only an exact tuple match. Its support level is `STRUCTURAL_ONLY`, and its status remains `STRUCTURALLY_VALIDATED_PENDING_RUNTIME_VALIDATION`. This is not a claim that this save format is current, fully supported, or semantically verified in the live game.

Observed array lengths from the draft manifest are warnings when they differ, not universal hard constraints. Field type violations and selected structural/cross-reference violations are errors.

## 3. Processing pipeline

1. Require original JSON text and enforce a configurable byte limit (default 5 MiB).
2. Parse JSON; malformed text returns `PARSE_FAILED`.
3. Require an object root; other roots return `INVALID`.
4. Require all three version markers. Missing markers return `VERSION_UNKNOWN`; malformed markers return `INVALID`.
5. Match all version markers exactly against the registry. No exact match returns `UNSUPPORTED_VERSION`.
6. Require at least one non-version manifest field to identify the schema. Otherwise return `UNSUPPORTED_SCHEMA`.
7. Validate manifest-declared root types, observed array contracts, module records/GUID uniqueness, completed-lab references, and perk references.
8. Project recognized fields into their manifest-owned UAP domains.
9. Attach field-level provenance and explicit validation scope.
10. Return status, diagnostics, UAP, and the unchanged source string as a separate value.

The parser does not mutate the input string and does not put `raw_account_data` inside UAP. Callers are responsible for safe handling of the returned raw source. This package does not persist or log it.

## 4. Status mapping

| Status | Condition |
|---|---|
| `PARSE_FAILED` | JSON syntax failure |
| `INVALID` | Wrong input/root type, size limit, invalid version marker, or structural errors |
| `VERSION_UNKNOWN` | One or more version markers absent |
| `UNSUPPORTED_VERSION` | Complete version tuple is not registered |
| `UNSUPPORTED_SCHEMA` | Exact version exists but no non-version manifest field matches |
| `PARTIALLY_AVAILABLE` | Valid registered version with missing manifest fields |
| `VALID_WITH_WARNINGS` | No missing fields, but draft registry, unknown fields, or non-fatal warnings remain |
| `VALID` | No errors, missing fields, or warnings; not currently reachable for the draft registry entry |

A successful JSON parse alone never means a valid UAP.

## 5. UAP mapping and provenance

Each declared root field maps according to its `sourceGroup` to a canonical UAP domain and optional subdomain. Each projected field receives provenance with:

- `sourceType: JSON`
- optional caller-provided source reference
- schema identifier
- `fieldState: PRESENT_VALIDATED`
- `validationScope: STRUCTURAL_ONLY`
- value kind, observation time where available, and extraction time

The state indicates that the structural checks in this prototype passed for the field; it does not certify the underlying game mechanic or account truth.

## 6. Manual-first and hybrid behavior — Player-Declared Authority

`createManualUap()` accepts path-keyed player observations. Paths must begin with a canonical data domain; reserved metadata namespaces and prototype-pollution segments are rejected. Manual fields are marked `PRESENT_USER_REPORTED` and `USER_REPORTED_ONLY`.

`mergeHybrid()` applies the **Player-Declared Authority** rule:
- the latest explicit player declaration is always the downstream decision value;
- JSON remains a supporting observation and is retained separately as `jsonObservedValue`;
- when values differ, the UAP field contains the player-declared value and provenance records `decisionSource: PLAYER_DECLARATION`;
- the discrepancy is reported as `PLAYER_DECLARED_JSON_DISCREPANCY`, with both values displayed explicitly; SJI does not decide which source is factually correct;
- a player declaration can populate a field absent from JSON;
- a later player declaration replaces the prior decision value and appends a correction event to `correction_history`.

The discrepancy is informational, not a reason to reject or override the player's declaration. Structural/type/security validation still applies to input shape, but JSON disagreement is never used to disqualify a player statement.

## 7. Data integrity and privacy

- No player save file is copied into this folder.
- The committed fixture is synthetic and explicitly marked.
- The original JSON source is returned separately and not persisted.
- No user identity, account ID, credential, token, or personal account record is required.
- No shared/global mutable account cache exists; calls are stateless.
- This is not a tenant-isolation implementation and must not be used as persistent multi-user storage.

## 8. Known limitations

- Only one draft version tuple is registered.
- Duplicate JSON object keys are not detected by native `JSON.parse`.
- Nested unknown-field enumeration is not exhaustive; the unchanged raw source is the preservation boundary.
- The manifest has pending runtime validation status.
- The current tests use synthetic data only.
- No GitHub Actions workflow or production integration was changed/created under this scope.
