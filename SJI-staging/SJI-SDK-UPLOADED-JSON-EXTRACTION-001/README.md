# SJI-SDK-UPLOADED-JSON-EXTRACTION-001

**Status:** SDK extraction completed; game-version semantic compatibility review pending.  
**Branch:** TestAccount  
**SDK:** thetowersdk 0.14.1  
**Input:** Project attachment `Loricca-3dec2026.JSON`

## Objective

Run the published TowerSDK JSON reader and seven public save extractors against the Project Owner's uploaded JSON, without copying the save into GitHub or changing the UAP manifest.

## Scope

1. Read the supplied JSON bytes locally.
2. Call the SDK JSON reader.
3. Call the public extractors: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
4. Preserve actual SDK return values and failures.
5. Record the export tuple and report compatibility as unverified unless supported by direct SDK evidence.

## Actual execution

The run used the already-built browser ESM bundle from the existing GitHub Actions artifact `SJI-TowerSDK-browser-bundle-0.14.1`, because installing the npm package in this environment timed out. The bundle exposes the public `readSjiBrowserExport(File/Blob)` function, which invokes the pinned SDK JSON reader and all seven extractors.

- Input size: 552,610 bytes.
- Runtime: Node.js v22.16.0.
- SDK: 0.14.1, source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- Root: 456 fields.
- Version tuple: 1 / 1301 / 35.
- Extractors: all seven returned; no thrown errors.
- Counts: Workshop 48 + 18 stats; Modules 190 inventory / 8 slots; Cards 40 definitions / 16 equipped; Labs 260 research / 5 active queue entries; Perks 8 banned indices / 34 auto-pick entries; Relics 350 records / 224 unlocked; Battle History 14 records.
- SDK compatibility label: `UNVERIFIED_GAME_VERSION`.

See `project-progress.md` and `project-checkpoint.md` for detailed output summaries and pending review items.

## Run with npm package (when registry access is available)

```sh
npm install --ignore-scripts --no-audit --no-fund
node run-sdk-extraction.mjs /absolute/path/to/tool_export.json
```

The local runner writes the SDK extraction report to stdout and, optionally, to a local report file. It does not upload the player save or report to GitHub. The report contains player save data and must be handled as private.

## Explicit non-goals

- No new branch.
- No changes outside this folder.
- No changes to UAP schemas, version registry, manifests, or existing parser.
- No uploading the player's JSON to GitHub Actions or repository fixtures.
- No claim of game-version compatibility merely because extraction succeeded.
