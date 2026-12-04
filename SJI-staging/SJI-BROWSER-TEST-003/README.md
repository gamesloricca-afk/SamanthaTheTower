# SJI Browser Test 003 — Public Decoder API Compatibility

**Status:** IMPLEMENTED — CI pending  
**Branch:** TestAccount  
**Authorization:** Project Owner approval, 2026-12-04  
**SDK:** thetowersdk@0.14.1

## Purpose
Verify direct public browser APIs: `thetowersdk/save-decoder` (`decodeSaveFile`, `decodeInflatedSave`) and `thetowersdk/save` (JSON reader and seven extractors). Determine whether SJI can use the upstream decoder without a fork.

## Tests
1. Install exact SDK version 0.14.1.
2. Bundle public subpaths with esbuild (`platform: browser`, ESM, ES2022).
3. Fail if external imports remain or public decoder/extractor sources are absent.
4. Run synthetic official-export JSON through local Chromium.
5. Compare roots from `decodeSaveFile`, `decodeInflatedSave`, and `readToolExportJson`.
6. Compare all seven extractor outputs.
7. Reject malformed JSON and unsupported binary/private-save input.

## Boundaries
No fork, upstream patch, backend, API, MCP server, database, object storage, personal save data, or branch outside TestAccount. GitHub Actions is CI only. Passing Chromium tests do not prove ChatGPT upload runtime. Game-version semantic compatibility remains unverified. Player-Declared Authority is unchanged.
