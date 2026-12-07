# SJI-STAGING-001 — Project Changelog

## 2026-12-04 — Initial authorized implementation

- Authorization: Project Owner approved design, parser/validator implementation, and automated tests using synthetic data.
- Created isolated staging scope under `TestAccount/SJI-staging/`.
- Added a sanitized snapshot of the existing UAP manifest and exact-match version registry.
- Added a dependency-free parser and validator with explicit unsupported/unknown outcomes.
- Added field-level JSON provenance and manual-first/hybrid observation handling.
- Preserved hybrid conflicts without silently selecting or overwriting a value.
- Kept original JSON text separate from the UAP; no persistence or backend was introduced.
- Added synthetic fixtures and Node built-in automated tests.
- No changes to other branches, production runtime, canonical GKB data, account save files, or workflows.

## Validation

Pending execution of the staging test suite. Do not mark this work verified until the test command and resulting evidence are recorded.

## 2026-12-04 — Validation and hardening

- Restricted manual/hybrid field paths to canonical UAP data domains; reserved metadata namespaces and prototype-pollution segments are rejected.
- Corrected schema detection so version markers alone cannot qualify as a recognized save schema.
- Added negative tests for unsupported schema and reserved metadata writes.
- Local Node.js v22.16.0 test harness: 12 passed / 0 failed using a reduced manifest projection.
- Exact committed parser source and full 437-field schema snapshot passed five grouped in-memory validation checks; the synthetic fixture had zero structural errors among present fields.
- GitHub Actions CI was not run. No workflow outside this task folder was changed.
- Remaining: execute `npm test` directly from the committed folder in Node 20+; review results before any future runtime handoff.

## 2026-12-04 — Root navigation and SDK ingestion direction

- Updated the root SJI README as the single entry point so the current operational direction, architecture boundaries, readiness caveats, and links are visible without searching subfolders.
- Recorded the approved target flow: player JSON upload → TowerSDK ingestion/extraction → Samantha active-conversation working context → validation/reconciliation → analysis.
- Clarified that the SDK runtime is not yet proven to execute directly during ChatGPT upload. Do not claim SDK execution without evidence.
- Reaffirmed Player-Declared Authority, GKB isolation, and no personal save JSON in GitHub.
- Linked the detailed design in `SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md`.
- Documentation-only navigation update; no new folder, branch, parser code, fixtures, or player data changed.

## 2026-12-04 — TowerSDK runtime executed against four existing fixtures

- GitHub Actions run [47302212749](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47302212749) completed with overall conclusion `success`.
- The workflow installed the published `thetowersdk@0.14.1` package and executed it under Node.js 24.22.3 on Ubuntu.
- The new fixture runtime test called the SDK's public `readToolExportJson()` and seven public extractors: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- **Fixture result:** 4/4 SDK reads returned objects; each normalized root contained 437 fields.
- **Extractor result:** 28 calls; 24 returned objects, 4 returned arrays, 0 returned null, and 0 threw errors.
- The aggregate report is uploaded as workflow artifact `TowerSDK-four-player-save-fixture-test-0.14.1` (artifact ID `15824567542`, 30-day retention). It excludes raw JSON and player values.
- The older SDK graph/export compatibility validator still reports 17 passed, 1 failed, and 1 warning due to an origin/schema mismatch (`game` is observed but absent from the schema enum). That legacy check is advisory and did not block the new fixture runtime test; its failure is not represented as a pass.
- **Evidence boundary:** TowerSDK has now genuinely executed against these four repository fixtures in GitHub Actions. This does not provide a TowerSDK runtime inside ChatGPT, does not prove the live upload-to-Samantha flow, does not establish semantic correctness of extracted game data, and does not change Player-Declared Authority.
- No fixture, player JSON, parser, or other branch was modified. No new branch or folder was created.

## 2026-12-04 — SJI-BROWSER-TEST-003 authorized implementation

- Added a focused test folder under existing `TestAccount/SJI-staging/`.
- Tests public imports from `thetowersdk/save-decoder` and `thetowersdk/save` at exact version 0.14.1.
- Added browser-target ESM bundling, decoder/extractor parity checks, synthetic-only Chromium harness, and dedicated workflow.
- Initial CI run 47320642377: dependency installation and browser-target bundle build passed; Chromium install and browser tests were still running at this checkpoint.
- No fork, upstream modification, backend/API/MCP/storage, personal save data, new branch, or other-branch change.

## 2026-12-04 — SJI-BROWSER-TEST-003 validation completed

- GitHub Actions run [47320848430](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47320848430) succeeded.
- Public decoder and extractor subpaths bundled for browser; Chromium checks passed, including decoder/root parity, seven-extractor parity, malformed/binary rejection, and zero uncaught page errors.
- Artifact `SJI-browser-public-api-test-003`, ID `15833810494`.
- First run 47320642377 failed because the test page omitted two parity helpers from its exposed browser object; corrected in the test harness. This did not indicate an SDK defect.
- No fork or upstream change was needed. ChatGPT upload integration remains untested.

## 2026-12-04 — SJI-PYTHON-PARSER-001 initial implementation

- Added authorized folder `SJI-PYTHON-PARSER-001` under TestAccount/SJI-staging.
- Added independently written Python reader for the public TowerSDK 0.14.1 Tool Export JSON contract, seven raw domain-observation groups, Battle History live-list handling, synthetic tests, and SDK-oracle CI.
- Full typed parity for the seven extractors is not implemented; no full SDK equivalence claim.
- Synthetic fixtures only. Personal-looking repository save fixtures were not read or used.
- No backend, server, MCP, database, object storage, new branch, or other-branch changes. Initial validation pending.

## 2026-12-04 — Module Effects audit findings captured

- Recorded that the base Python reader preserves raw Module observations but does not decode Module Effects.
- Distinguished it from the separate typed Modules crosswalk, which already contains a 331-row effect catalog and partial label/rarity/benefit/lock decoding.
- Captured remaining gaps: exact eight-position validation, explicit decoded empty-slot records, array-shape diagnostics, SDK-equivalent display formatting, target-substat IDs, and SDK oracle parity.
- Added a proposed per-slot output contract and linked audit note under `SJI-MODULE-CROSSWALK-001/`.
- Player-specific module/effect values were deliberately excluded. Documentation only; no code, test, workflow, or player save data changed.


## 2026-12-04 — Follow-up static audit clarification

- Confirmed documentation scope: the typed decoder already exists in this folder; this task does not create a second decoder.
- Additional reported gaps: `build_report()` does not call `extract_modules()`, so the base parser CLI output does not contain decoded Module Effects.
- Reported base-reader helper risks: `_enum_number()` uses `math.floor()` and may accept fractional malformed values; `_boolean()` converts numeric values other than 1 to false, which may conceal invalid lock inputs.
- These are static-audit findings only. No code/test execution was performed as part of this update.


## 2026-12-04 — Expanded SJI validation audit

- Updated the crosswalk audit with additional static findings: malformed Effect IDs may collapse to 0; Boolean values can enter enum coercion; fractional enums/levels are floored; malformed lock values can become false; catalog duplicate keys can overwrite; metadata/field validation is absent; Assist duplicates and short primary arrays lack dedicated diagnostics; and string BOM handling differs from bytes.
- Added the prioritized synthetic negative-test matrix in the existing `SJI-MODULE-CROSSWALK-001` folder.
- Updated progress/checkpoint records to distinguish static findings and authored test design from executed tests.
- No code, tests, fixtures, catalogs, workflows, or other branches changed. No tests were run.

## 2026-12-04 — Consolidated Python ↔ TowerSDK parity audit capture

- Added the dedicated `SJI-SDK-PARITY-AUDIT-001/` audit folder and consolidated findings register.
- Captured parity comparator type-safety, numeric overflow/coercion, incomplete typed-domain coverage, Module Effects output parity, adapter mapping, catalog integrity, and inventory ownership validation.
- Combined new findings with earlier static comparison findings and retained the distinction between save-reader parity and preview-only decoder behavior.
- Updated the SJI staging navigation/progress/checkpoint records to point to the consolidated audit.
- Documentation only. No code, test source, fixture, catalog, workflow, or other branch changed. No tests were run; no full SDK parity claim is made.

## 2026-12-04 — Function-level Python vs TowerSDK audit addendum

- Linked the new detailed findings to the existing SJI SDK parity audit register.
- Recorded reported exact catalog snapshot matches and corrected false-positive parity concerns from earlier preliminary notes.
- Added the detailed numeric, Assist, migration, effects, comparator, overflow, BOM, and CI findings.
- Documentation only; no code, tests, fixtures, catalogs, workflows, or other branches changed. No tests run.

## 2026-12-04 — Authorized P0 parity correction batch

- Implemented audited numeric, Assist upgrade, migration, huge-integer, BOM, and oracle comparator corrections in existing SJI staging folders.
- Added synthetic regression cases; test execution and pinned SDK oracle comparison remain pending.
- No workflow, player data, runtime integration, new folder, new branch, or other-branch change.

## 2026-12-04 — SJI parity follow-up refinements

- Corrected migration flag-specific safe-integer coercion and expanded synthetic boundary cases.
- Refined unknown Module Effect save-substat fallback and targetSubstatId.
- Aligned malformed Effect normalization to SDK while retaining raw input observations.
- Added catalog duplicate/schema/version/count safeguards.
- Exact displayValue formatter and execution-based validation remain outstanding.


## 2026-12-05 — Authorized Labs + Workshop report implementation

- Added `SJI-LABS-WORKSHOP-REPORT-001` under the existing TestAccount/SJI-staging area.
- Inspected the AUDIT backlog and pinned TowerSDK 0.14.1 Labs and Workshop reader sources.
- Added a standalone report contract for Labs names/categories/progress/queue and Workshop active/preset data.
- Preserved raw active Workshop fields separately when supplied, because the SDK's active output may include selected-preset fallback behavior.
- Added non-authoritative active-versus-preset difference reporting and the approved Tower suffix formatter through `aj`.
- Added synthetic test source and per-workstream README/progress/checkpoint/changelog records.
- Tests have not yet been executed; no parity or runtime claim is made. No player save, workflow, or other branch changed.


## 2026-12-05 — Labs + Workshop synthetic validation

- Recorded successful report-layer validation using TowerSDK 0.14.1 public Labs and Workshop readers with an in-memory synthetic root.
- GitHub Actions run 47385734096 passed 6/6 report-contract tests and all synthetic oracle assertions.
- The first run exposed an SDK module-resolution issue; the oracle script was corrected to resolve the dependency from the existing parser package installation.
- Separate SJI Staging Tests run 47385734145 succeeded; existing-player-save validation was skipped.
- Real player saves, parser integration, and ChatGPT upload runtime were not tested.


## 2026-12-05 — Authorized ChatGPT-native upload runtime probe

- Added `SJI-CHATGPT-UPLOAD-RUNTIME-001` under the existing TestAccount/SJI-staging folder.
- Verified current-session Python 3.13.5 execution and read/parsed a temporary synthetic JSON file.
- Added a bounded native JSON inspection helper and 10 synthetic tests; all 10 passed in the current ChatGPT Python session.
- Probe reports aggregate-only file metadata and explicitly marks TowerSDK execution as `BLOCKED_SDK_RUNTIME_UNAVAILABLE`.
- Actual user-uploaded attachment handoff remains untested; no user JSON was supplied.
- No player save data, CI workflow, backend, API, server, database, storage, third environment, new branch, or other-branch change.


## 2026-12-06 — Replaced SJI operating flow with direct SDK-to-UAP model

- Updated the existing SJI entry README and `SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md` in place.
- New flow: upload JSON → TowerSDK reader/extractors → exact SDK output is UAP → Samantha analysis → findings/recommendations.
- Explicitly removed second-schema/field-mapping requirements from the target flow; exact SDK fields and return structures must be preserved.
- Reclassified Python parser, legacy SJI parser/validator, manifest, registry, and adapters as existing staging/reference assets rather than the direct UAP ingestion path.
- Kept the live runtime gate explicit: ChatGPT upload-triggered SDK execution and UAP handoff remain unproven; no false operational-ready claim.
- No new folder, branch, backend, API, database, storage, or player-save commit.


## 2026-12-06 — Prepare and verify current Data Analyst SDK runtime

- Updated existing run-sdk-extraction.mjs to support pinned npm package mode and prebuilt browser-bundle mode via --bundle; output is the SDK UAP envelope without extractor field remapping.
- Updated existing extraction README with repeatable Data Analyst invocation instructions and current execution evidence.
- Updated existing upload-runtime README, SJI operational design, root README, progress, and checkpoint to record the verified current-session Python → Node.js → TowerSDK route.
- Verified Node.js 22.16.0 executed TowerSDK 0.14.1 against uploaded Loricca-3dec2026.JSON (552,610 bytes): 456 root fields, seven extractors, no exceptions; game-version compatibility remains unverified.
- No new folder/file/branch; no player JSON committed; no backend/API/server/database/storage/third runtime environment added.


## 2026-12-06 — SDK-first interpretation policy aligned

- Updated existing SJI entry, operational design, runtime, and extraction documentation to make the player's game version non-prerequisite.
- Established TowerSDK output and SDK-shipped catalogs/lookups as the best available extraction/interpretation source until a specific limitation notice is issued.
- Reclassified `UNVERIFIED_GAME_VERSION` as provenance metadata only, not an analysis gate.
- Clarified that SDK catalog labels are a separate interpretation layer and do not modify the exact UAP.
- Updated existing progress/checkpoint records. No new folder/file/branch; no player save/UAP values committed.

## 2026-12-06 — Preset-aware player interpretation rules

- Updated the SJI entry README, operational design, upload-runtime record, and extraction record in place.
- Made multiple presets a required part of player analysis for Cards, Workshop/Workshop+, Bots, Modules, and Guardian.
- Documented different play conditions (including farming and Tournament), independent category preset indexes, and Global Preset cross-category references.
- Required reading all saved preset contents/statuses rather than reporting only the active preset.
- Removed player-facing implementation phrasing such as 'according to the SDK'; technical provenance remains internal only.
- Added progress and checkpoint records. No new files/folders/branches; no player JSON/UAP committed.


## 2026-12-06 — Ultimate Weapon run-activation interpretation corrected

- Recorded Project Owner clarification that Chrono Field (CF) and Poison Swamp (PS) were active in the inspected run because the **Unlock a Random Ultimate Weapon** perk granted them temporarily.
- Separated permanent UW unlock (`ultimateWeaponUnlocked`) from current-run activation (`ultimateWeaponOn`); a locked UW can validly be active for one run through the random-UW perk.
- Kept UW+ unlock status independent. Removed the prior false-positive classification of CF/PS as inconsistent save data.
- Updated existing SJI entry, operational design, upload-runtime, extraction, progress, and checkpoint documents in place.
- Documentation-only change in existing TestAccount/SJI-staging files. No new folder/file/branch; no player JSON/UAP values committed.


## 2026-12-06 — Account-specific run and full preset analysis standard

- Expanded SJI operating rules to require account- and run-specific analysis of random UW perk outcomes. The random UW granted to one player/run must never be assumed for another player/run; actual selection/result evidence is required.
- Clarified that perk availability, auto-pick order, and ban state do not alone prove the temporary UW granted. Unknown outcomes remain unknown.
- Standardized the separation of permanent UW unlock, current-run activation, and UW+ unlock.
- Expanded required preset analysis to every saved Cards, Workshop/Workshop+, Bots, Modules, and Guardian configuration, distinguishing saved, unlocked/usable, and selected/active states.
- Required category-specific inspection, Global Preset reference resolution, run-to-preset reconciliation, and conditional comparisons/recommendations for farming, Tournament, and other player-specific situations.
- Updated existing SJI README, operational design, upload-runtime, extraction, progress, checkpoint, and changelog documents in place.
- No new folder/file/branch; no changes outside TestAccount/SJI-staging; no player JSON/UAP values committed.


## 2026-12-06 — One-time authorized Loricca UAP template artifact
- Project Owner authorized a one-time exception to publish the complete TowerSDK UAP for Loricca as a test case and UAP template.
- Verified repository artifact at `SJI-SDK-UPLOADED-JSON-EXTRACTION-001/Loricca-3dec2026-TowerSDK-UAP-0.14.1.json`: 579,502 bytes; SHA-256 `c3fb29663c7601a0186b68c81fcb59587e999f5be76afeb77b73d256651226ba`; Git blob SHA `6700c7b3a0ddaa1a466df49b4e66de4db296c9b8`, matching the local artifact.
- Original source save JSON was not published. The exception is limited to this artifact; other player data remains private by default.
- No new branch/folder; existing TestAccount SJI documentation only.


## 2026-12-07 — SJI-PLAYER-REPORT-STANDARD-001
- Project Owner authorized a dedicated report-standard folder under the existing TestAccount/SJI-staging path.
- Added the 10-section report specification, template, field mapping, calculation rules, validation checklist, and task records.
- Updated SJI staging README to make this standard the default for player-account reports.
- Clarified that SDK extraction execution and full report validation are separate acceptance states.
- No code, parser, schema, runtime, CI, new branch, or player data added.

## 2026-12-07 — SJI-UAP-16-SECTION-ALIGNMENT-001

- **Task:** Reconcile existing SJI staging documentation and validation with the latest AUDIT decision for the 16-section chat UAP; avoid adding files/folders.
- **Repository / branch:** `gamesloricca-afk/SamanthaTheTower` / `TestAccount`.
- **Pre-change HEAD:** `dce6b281665ea5b10dd212b0fff3720ea2e7b514`.
- **Changed existing files:** `SJI-staging/README.md`; `SJI-staging/SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md`; `SJI-staging/SJI-SDK-UPLOADED-JSON-EXTRACTION-001/README.md`; `SJI-staging/SJI-SDK-UPLOADED-JSON-EXTRACTION-001/uap-structure-contract.mjs`; `SJI-staging/SJI-SDK-UPLOADED-JSON-EXTRACTION-001/test-uap-structure.mjs`; `SJI-staging/SJI-PLAYER-REPORT-STANDARD-001/README.md`; `.github/workflows/sji-staging-tests.yml`.
- **Changes:** distinguished immutable raw TowerSDK extraction from the interpreted UAP; aligned the operating flow to display all 16 UAP sections directly in chat; documented the optional structured JSON offer after the chat UAP and only with player consent; retained the ten-section Player Report as a separate specialized deliverable; added a validator for exact 16-section heading presence/order and positive/negative regression cases; wired the existing SJI CI workflow to run the raw SDK fixture and UAP heading contract test.
- **Integrity:** original TowerSDK envelope validator remains intact; the new Markdown validator checks section headings only and does not claim semantic, coverage, calculation, mapping, or provenance validation.
- **Privacy:** no player JSON/UAP artifact or account-specific values changed. Existing one-time Loricca test artifact remains unchanged.
- **No additions:** no new file, folder, branch, parser, hosted runtime, or database created.
- **Validation:** GitHub Actions run [47861770411](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47861770411) completed **SUCCESS** on implementation HEAD `b9a02b3547c7df1e2deb34784992c71cd31c566d`. The existing SJI integration tests passed; the raw TowerSDK fixture + 16-section heading validator passed; synthetic Module crosswalk tests and SDK oracle comparison passed. Existing player-save validation was SKIPPED. This is CI evidence only. No fresh SDK execution, player JSON read, actual UAP generation, optional JSON generation, or end-to-end upload test was performed.
- **Status:** DOCUMENTATION AND HEADING-VALIDATOR IMPLEMENTED; STAGING CI VERIFIED; FULL 16-SECTION UAP SEMANTIC ACCEPTANCE NOT VERIFIED.
- **Next:** poll CI on the final commit; fix any test failures; then reconcile the final verified status into the AUDIT project records under the separately authorized reporting scope.

## 2026-12-07 — SJI-UAP-16-SECTION-ALIGNMENT-001 final CI verification

- Verified final `TestAccount` HEAD `3db87cc9b38ccc8b751c543b0cae15160086b9cf`.
- GitHub Actions run [47861976900](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47861976900) completed SUCCESS on that HEAD. SJI integration tests, pinned TowerSDK raw extraction + 16-section heading contract, synthetic Module crosswalk tests, and SDK oracle comparison passed.
- Existing player-save validation was SKIPPED. No new player JSON read, SDK execution against a fresh upload, complete semantic UAP generation, optional structured JSON generation, or end-to-end upload handoff was performed.
- The validator's proven scope remains raw SDK structural shape plus exact 16-section Markdown heading presence/order/uniqueness. It does not validate section content, semantic mappings, data coverage, calculations, or provenance.
- No additional files/folders/branches were created; no player-specific values were added. Full semantic and end-to-end UAP acceptance remains open.
