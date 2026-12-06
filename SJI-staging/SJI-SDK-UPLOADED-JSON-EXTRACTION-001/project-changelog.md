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
