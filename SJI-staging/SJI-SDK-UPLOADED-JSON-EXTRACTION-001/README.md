# SJI-SDK-UPLOADED-JSON-EXTRACTION-001

**Status:** Staged — SDK execution against the uploaded save is pending runtime access.  
**Branch:** TestAccount  
**SDK target:** thetowersdk 0.14.1  
**Input:** Project attachment `Loricca-3dec2026.JSON`

## Objective

Run the published TowerSDK JSON reader and seven public save extractors against the Project Owner's uploaded JSON, without copying the save into GitHub or changing the UAP manifest.

## Scope

1. Read the supplied JSON bytes locally in a Node.js runtime.
2. Call `readToolExportJson()` from `thetowersdk/save`.
3. Call the existing public extractors: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
4. Preserve and report the actual SDK return values and failures.
5. Record the export tuple (ExportVersion, VersionNumber, DataVersion) and report compatibility as unverified unless supported by direct SDK evidence.

## Existing public API contract reused

The import names and function signatures are taken from the existing `SJI-BROWSER-TEST-003/browser-entry.mjs` and the existing four-fixture runtime test. This staging task does not claim that the new runner has executed.

## Run

From this directory, with Node.js and npm available:

```sh
npm install --ignore-scripts --no-audit --no-fund
node run-sdk-extraction.mjs /absolute/path/to/Loricca-3dec2026.JSON
```

The runner writes the full SDK extraction report to stdout and to a local report file. It does not upload the player save or report to GitHub. The report may contain personal game-save data; handle it as private.

## Current blockers

- The ChatGPT session's Python execution was unavailable for the requested parser run.
- The available GitHub integration can read repository files and Actions results, but cannot dispatch a new workflow.
- Existing GitHub Actions tests use repository fixtures; they do not read this conversation's attachment.
- No SDK execution against `Loricca-3dec2026.JSON` has yet occurred in this task.

## Explicit non-goals

- No new branch.
- No changes outside this folder.
- No changes to UAP schemas, version registry, manifests, parser, or SDK package.
- No uploading the player's JSON to GitHub Actions or repository fixtures.
- No claim of ChatGPT-native runtime integration.
