# Project Changelog — SJI-SDK-UPLOADED-JSON-EXTRACTION-001

## 2026-12-06 — Initial authorized staging
- Created this isolated task folder in TestAccount.
- Added README, pinned package manifest, and local read-only SDK extraction runner.
- Added progress and checkpoint records.
- Reused only the already-established public TowerSDK API surface.
- No existing project files were modified.
- No player save was uploaded to GitHub.
- SDK execution against the uploaded JSON remained pending at this point.

## 2026-12-06 — Actual TowerSDK execution completed
- Retrieved the existing TowerSDK 0.14.1 browser bundle from the previously built GitHub Actions artifact `SJI-TowerSDK-browser-bundle-0.14.1`.
- Used the browser bundle's public `readSjiBrowserExport(File/Blob)` entry point with the uploaded JSON as a local Blob; avoided the npm install path, which timed out.
- SDK JSON reader returned a 456-field root for the 552,610-byte uploaded save.
- All seven public extractors completed: Workshop, Modules, Cards, Labs, Perks, Relics, Battle History.
- No thrown extractor errors; warning arrays were empty in Workshop, Modules, Cards, Labs, and Relics.
- Recorded exact counts and the SDK compatibility label in project-progress.md and project-checkpoint.md.
- Compatibility remains `UNVERIFIED_GAME_VERSION` for tuple 1/1301/35.
- The player save was processed locally and was not uploaded to GitHub or committed.
- No UAP manifest, version registry, parser, or files outside this task folder were modified.


## 2026-12-06 — One-time authorized UAP test-case publication
- Project Owner explicitly authorized publishing the complete Loricca TowerSDK extraction output as a one-time exception, limited to test-case retention and UAP-template creation.
- Verified the existing repository artifact `Loricca-3dec2026-TowerSDK-UAP-0.14.1.json` against the locally prepared output: 579,502 bytes; SHA-256 `c3fb29663c7601a0186b68c81fcb59587e999f5be76afeb77b73d256651226ba`; Git blob SHA `6700c7b3a0ddaa1a466df49b4e66de4db296c9b8`. Both hashes match the local file.
- Artifact contains the complete SDK UAP envelope, sdkRoot, and seven extractor outputs. Original source save JSON was not published.
- This is a one-time, artifact-specific exception; it does not change the default privacy policy for other or future player data.
- No new branch or folder; existing documentation only.


## 2026-12-06 — UAP structural contract and repeatable test added
- Added `uap-structure-contract.mjs`, a dependency-free structural validator for the observed TowerSDK 0.14.1 envelope and seven extractor output boundaries.
- Added `test-uap-structure.mjs`, a Node.js built-in-only regression test pinned to the authorized Loricca UAP artifact by byte length and SHA-256.
- Contract preserves nulls, empty arrays, primitive types, nested objects, and array order. It does not impose sample-specific collection lengths as universal limits and does not claim semantic or game-version compatibility.
- No raw UAP changes, no new folder/branch, no CI workflow, and no changes outside the existing TestAccount SJI task folder.


## 2026-12-06 — Structural audit of the published UAP
- Re-read the exact repository UAP and checked the same envelope, extractor key sets, and selected nested type constraints represented by the new contract.
- Result: 13/13 structural checks passed against the actual JSON; no structural errors were found.
- Observed fixture edge cases were retained: nullable perk/shard values remain null, while Cards `presetSlots` remains an empty array.
- This was a JavaScript-runtime structural audit of the actual artifact, not execution of the committed Node CLI test file. The repeatable Node CLI test remains pending local execution.
