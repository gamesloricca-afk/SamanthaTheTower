# SJI-PYTHON-PARSER-001 — TowerSDK-compatible Python reader

**Status:** Partial implementation; CI validation pending.  
**Branch:** TestAccount. **Reference:** thetowersdk 0.14.1, source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

## Purpose
A Python implementation of the public TowerSDK Tool Export JSON ingestion contract, intended for possible use in a ChatGPT Python/Data Analysis session after the code is made available to that session. GitHub does not automatically import or execute this code in ChatGPT.

## Implemented
- Strict UTF-8 JSON reading; byte/depth bounds.
- SDK-style first-character key canonicalization and top-level `ModuleInventory` → `inventory`.
- Root schema/signature checks, unsafe-key/collision rejection.
- Number coercion and Unity `List<T>` live-item helpers.
- Case-insensitive Battle History lookup respecting `_size`.
- Seven raw domain observation groups, preserving source fields.
- Synthetic tests and parity comparison with pinned SDK for normalized root and Battle History list.

## Compatibility boundary
This is a **partial compatibility reader**, not a full port of the seven typed TowerSDK extractors. Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History groups (except Battle History list lookup) are raw source observations, not catalog-backed SDK outputs. Module identity/effect decoding, lab/relic/card catalogs, workshop stat mapping, and complete SDK warning semantics are not implemented.

Status labels: `typedExtractorParity=NOT_IMPLEMENTED`, `gameVersionCompatibility=UNVERIFIED`, `sourceAuthority=SUPPORTING_ONLY`, `decisionAuthority=PLAYER_DECLARATION`.

## Run
```bash
python -m unittest discover -s tests -v
python tower_sdk_compat.py path/to/tool_export.json
```
No save file or output is persisted by the CLI; JSON report goes to stdout.

## Privacy and architecture
Synthetic fixtures only. Do not use the personal-looking files in `fixtures/player-saves/`. No backend, API, server, MCP, database, object storage, or third environment. GitHub Actions is CI only, not Samantha runtime.

Upstream behavior reference: [TheTowerSDK pinned source](https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a). Independent Python implementation; see THIRD-PARTY-NOTICES.md.
