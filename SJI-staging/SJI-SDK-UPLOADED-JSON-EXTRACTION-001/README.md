# SJI-SDK-UPLOADED-JSON-EXTRACTION-001

**Status:** TowerSDK 0.14.1 raw extraction executed successfully in the documented current ChatGPT Data Analyst session; this artifact is a raw extraction test case, not the final 16-section interpreted UAP.
**Branch:** TestAccount
**Input:** Loricca-3dec2026.JSON

## Current runtime result — 2026-12-06

The current Data Analyst Python runtime exposed Node.js, allowing the existing prebuilt browser ESM bundle to execute directly without installing the npm package.

- Python 3.13.5; Node.js 22.16.0.
- SDK bundle: SJI-TowerSDK-browser-bundle-0.14.1.zip.
- SDK 0.14.1, source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- Input: 552,610 bytes.
- SDK reader completed; normalized root has 456 fields.
- Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History all returned without exception.
- SDK metadata: `UNVERIFIED_GAME_VERSION`. Retain this label as provenance only; it is not a gate. The project does not require knowing the player's game version and accepts the SDK output as the best available result unless a specific limitation notice is issued.

The successful execution used the bundle public readSjiBrowserExport(Blob) API. The returned raw SDK extraction object was retained in the active Data Analyst execution context. At the time of the initial runtime record, only aggregate metadata was recorded; the later one-time, separately authorized UAP test artifact is documented in the publication section below. The original source save JSON was not committed.

## Repeatable runner

The existing run-sdk-extraction.mjs supports both the pinned npm package and the prebuilt browser bundle.

Bundle mode:

    node run-sdk-extraction.mjs --bundle /absolute/path/sji-towersdk-browser.mjs /absolute/path/tool_export.json

Package mode:

    npm install --ignore-scripts --no-audit --no-fund
    node run-sdk-extraction.mjs /absolute/path/tool_export.json

An optional final argument writes the raw SDK extraction envelope locally. Treat it as private player data by default; never upload it to GitHub, CI, fixtures, or project artifacts unless the Project Owner gives explicit, artifact-specific written authorization. The Loricca UAP publication documented below is a one-time exception only.

## Raw SDK extraction contract

The raw extraction envelope contains sdk, source, compatibilityStatus, sourceAuthority, sdkRoot, and extracts. Seven extractor return values are preserved as returned. Do not rename, translate, flatten, replace nulls, or invent missing values. The envelope metadata is provenance; sdkRoot and extracts contain raw SDK result data. Use catalogs/lookups shipped by the same SDK (for example, the Perk catalog) as a separate interpretation/display layer; never rewrite raw extraction indices or values.

The final human-readable Unified Account Profile is a separate 16-section presentation shown directly in ChatGPT, governed by `AUDIT/UAP-OUTPUT-PRESENTATION-CONTRACT-2026-12-05.md` and the 2026-12-07 UAP chat-output decision. This folder validates the raw SDK envelope; it does not claim to generate or semantically validate the 16-section profile.

## Data Analyst invocation

When the uploaded bundle ZIP and player JSON are available in Data Analyst, extract only sji-towersdk-browser.mjs to a temporary directory, invoke Node.js with the existing runner in --bundle mode (or call readSjiBrowserExport(new Blob([bytes])) directly), retain the returned object in the active analysis session, and pass it to Samantha's analysis. Do not print the full raw SDK extraction unless required.

Temporary files and Python variables do not persist automatically into a new session. The bundle and uploaded JSON must be available to that session.

## Interpretation coverage and preset handling

The seven extractor results are not the entire account. Interpret additional root domains when present, including Ultimate Weapons and UW+, Vault/Power/Harmony Nodes, Guardian, Bots, Global Presets, Tournament, Events, Milestones, targeting, and round statistics. Route supported observations into the corresponding 16-section chat UAP; keep unsupported or uninspected domains explicit rather than omitting their sections. Use matching catalogs/lookups in the pinned SDK bundle to resolve names and effects. Preserve raw UAP values; translated names and formatted effects belong only in the separate interpretation layer.

For each account, inspect every saved preset separately for **Cards, Workshop/Workshop+, Bots, Modules, and Guardian**. Distinguish saved, unlocked/usable, and currently selected/active states. Workshop/Workshop+ values must be compared per preset; never generalize one preset's zero or populated values to the whole account. Inspect Bot unlock/active state and upgrade values without inventing unmapped numeric labels. Inspect Module Primary and Assist slots, including effects, rarity, locks, and empties. Inspect Guardian preset availability, chip slots/levels, and skin without treating saved as unlocked.

Resolve Global Preset category indexes against each category's own preset collection. Treat Global Presets as orchestration/reference records, not substitutes for the underlying preset contents. Compare combinations for evidenced or player-declared situations such as farming and Tournament. For a specific run, reconcile actual run configuration with saved presets when the data supports it; do not assume the currently selected preset identifies the setup of a historical run. Mark missing run-to-preset links as unknown.

Random UW results are specific to each account and each run. Inspect actual perk selection/result evidence for the run; availability, auto-pick order, or a ban list alone does not prove which random UW was granted. Separate permanent UW unlock, temporary run activation, and UW+ unlock. A permanently locked UW can be active in a run through **Unlock a Random Ultimate Weapon**. If the exact UW is not supported by the data, report unknown and do not transfer another player's/run's outcome. Analyze run performance using only the temporary UW and perks evidenced for that run.

Player-facing reports must not say 'according to the SDK' or explain extraction internals. Report the game feature and its meaning directly. Internal technical records may retain exact package/version provenance.

## Ultimate Weapon status interpretation

For base Ultimate Weapons, distinguish permanent unlock from current-run activation. A locked UW (`ultimateWeaponUnlocked = false`) can be active during a run (`ultimateWeaponOn = true`) if the **Unlock a Random Ultimate Weapon** perk temporarily grants it. Project Owner confirmed this explains CF and PS in the inspected run; it is not a data inconsistency and must not be interpreted as permanent unlock. UW+ unlock remains an independent status.

## Failure and privacy

- Bundle/API mismatch or SDK exception: stop and report failure; do not silently substitute another parser.
- Do not send player JSON or UAP to GitHub, CI, workflow artifacts, or GKB by default. The one-time, artifact-specific Loricca exception documented above/below does not authorize any other player data.
- No backend, API, Samantha server, database, object storage, or third execution environment is introduced.
- No new branch or folder is required.


## Authorized UAP test-case publication — 2026-12-06

**Project Owner authorization:** The Project Owner explicitly authorized a one-time exception to publish the complete TowerSDK extraction output for the Loricca test case, for test-case retention and UAP-template creation. This is a narrowly scoped exception; it does not change the default player-data privacy rule.

Published artifact:
- File: `Loricca-3dec2026-TowerSDK-UAP-0.14.1.json`
- Branch/path: `TestAccount/SJI-staging/SJI-SDK-UPLOADED-JSON-EXTRACTION-001/`
- Size: 579,502 bytes
- SHA-256: `c3fb29663c7601a0186b68c81fcb59587e999f5be76afeb77b73d256651226ba`
- Git blob SHA: `6700c7b3a0ddaa1a466df49b4e66de4db296c9b8`
- Verified against the locally prepared artifact: byte count, SHA-256, and Git blob hash match.

The published UAP contains the SDK envelope, the 456-field `sdkRoot`, and the seven extractor outputs: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History. It is the complete SDK extraction output, not the original uploaded save JSON.

**Scope and privacy boundary**
- This publication is authorized only for this Loricca test case and UAP-template purpose.
- It does not authorize publishing other players' saves/UAP, additional Loricca-derived private analysis, or future player data.
- The original `Loricca-3dec2026.JSON` source save is not included.
- Do not copy this artifact into CI fixtures, workflow artifacts, logs, GKB, or other branches.
- Future player UAP remains private by default and requires its own explicit authorization before repository publication.
- No branch or folder was created; only existing documentation files were updated.


## Structural contract and regression test — 2026-12-06

Two authorized files define and exercise the pinned TowerSDK 0.14.1 UAP structural profile:

- `uap-structure-contract.mjs`: exports `validateUap0141` and `UAP_0141_CONTRACT`. It checks the envelope, SDK/source metadata, seven extractor domains, their top-level key sets, and selected nested value types.
- `test-uap-structure.mjs`: repeatable Node.js test for the pinned Loricca artifact. It checks the fixture byte length and SHA-256, validates the structural contract, and guards sample-specific collection counts and null/empty distinctions.

Run from this folder:

    node test-uap-structure.mjs

The contract deliberately does not treat the sample's 456 root fields or collection lengths as universal requirements. It preserves nulls, empty arrays, primitive types, nested objects, and array order; it does not establish semantic correctness or game-version compatibility. No npm dependency or CI workflow was added.
