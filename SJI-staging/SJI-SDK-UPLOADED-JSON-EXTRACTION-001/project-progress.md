# Project Progress — SJI-SDK-UPLOADED-JSON-EXTRACTION-001

## Completed
- [x] Project scope authorized by Project Owner on 2026-12-06.
- [x] Confirmed existing SDK public API import names from SJI-BROWSER-TEST-003.
- [x] Added a local read-only runner using pinned TowerSDK 0.14.1.
- [x] Obtained the existing, previously built TowerSDK 0.14.1 browser bundle from the successful GitHub Actions artifact; no npm package install was needed for the actual run.
- [x] Executed the SDK bundle against the Project Owner's uploaded `Loricca-3dec2026.JSON` (552,610 bytes).
- [x] SDK JSON reader returned a root object with 456 fields.
- [x] All seven public extractors returned successfully: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- [x] SDK warning arrays were empty for Workshop, Modules, Cards, Labs, and Relics.
- [x] Recorded the actual extraction summary in the conversation.

## Actual execution result
- SDK: `thetowersdk@0.14.1`, source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- Export tuple: `ExportVersion=1, VersionNumber=1301, DataVersion=35`.
- ExportedAt: `2026-12-03T13:39:52.492Z`.
- Root fields: 456.
- Extracted: Workshop (48 workshop stats, 18 enhancement stats), Modules (190 inventory records, 8 equipped slot records), Cards (40 definitions, 16 equipped), Labs (260 research records, 5 active queue entries), Perks (8 banned indices, 34 auto-pick entries), Relics (350 records, 224 unlocked), Battle History (14 records).
- Compatibility status returned by the SDK browser wrapper: `UNVERIFIED_GAME_VERSION`.
- No extractor threw. The SDK returned no warning entries for the five warning-bearing domains.

## Pending
- [ ] Compare the tuple (1, 1301, 35) against the current SJI version registry and SDK evidence; do not add compatibility support without authorization.
- [ ] Review unusual-looking but non-error output shapes (Workshop presets=1 despite five preset names; Cards presetSlots=0; assist:Cannon empty; several shard values null) against source fields and SDK semantics before classifying anything as a defect.
- [ ] Reconcile any findings with Player-Declared Authority; SDK extraction does not grant decision authority.
- [ ] Decide whether a separately authorized version-registry or adapter task is needed.

## Evidence boundary
This is now a real SDK execution against the uploaded save, not a fixture test or basic JSON parse. The SDK wrapper itself explicitly reports game-version compatibility as unverified. A successful extraction proves the reader and seven extractors returned values; it does not prove that every decoded value is semantically correct for game version 1301 / data version 35.

The uploaded player save was read locally. It was not copied into the repository, uploaded to GitHub Actions, or committed. No UAP manifest, version registry, existing parser, or other project component was modified.


## 2026-12-06 — One-time authorized UAP publication verified
- [x] Received explicit Project Owner authorization for this single Loricca UAP artifact as a test case and UAP template.
- [x] Confirmed the artifact exists in the existing TestAccount SJI extraction folder.
- [x] Verified exact size (579,502 bytes), SHA-256, and Git blob SHA against the locally prepared file.
- [x] Confirmed scope: complete SDK UAP only; original source save JSON not included.
- [x] Recorded the one-time exception and continuing privacy boundary in the existing project records.
- [ ] Conduct a separate semantic review of the extracted data against SDK behavior; hash identity alone does not prove semantic correctness.
- [ ] Use this artifact to derive a structural UAP template/test contract without modifying the raw UAP.


## 2026-12-06 — UAP contract implementation
- [x] Added `uap-structure-contract.mjs` for the observed TowerSDK 0.14.1 UAP structure.
- [x] Added `test-uap-structure.mjs` with pinned fixture integrity and structural regression assertions.
- [x] Added run instructions and documented privacy exception boundaries.
- [ ] Execute the test using Node.js against the pinned UAP; do not mark passed before runtime evidence exists.
- [ ] Keep semantic compatibility review separate from structural validation.


## Structural audit result
- [x] Re-read the published UAP from GitHub.
- [x] Ran equivalent JavaScript structural checks against the actual parsed UAP: 13/13 passed, zero errors.
- [x] Confirmed null values and empty arrays remain distinct in the observed sample.
- [ ] Run the committed `test-uap-structure.mjs` with Node.js locally; not yet claimed as executed.
