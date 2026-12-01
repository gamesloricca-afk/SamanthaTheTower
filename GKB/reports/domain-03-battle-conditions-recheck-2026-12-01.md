# Domain 03 — Battle Conditions Recheck (2026-12-01)

**Disposition: OPEN — NOT CLOSED.** This recheck confirms that the existing Domain 03 canonical batch is persisted and that current repository validation passes. It also identifies unresolved evidence, provenance, and publication-route gaps. No claim files were changed and no new claim is represented as published by this report.

## 1. Repository and source snapshots

- Canonical repository: `gamesloricca-afk/SamanthaTheTower`, branch `GKB`.
- Canonical HEAD inspected before this report: `4adb2d9ffd60a096646bb7ef9ce2d01f20c9d9c7`.
- GRE branch: `TestAccount`, current HEAD `d1918c66c4a2d88656800515ef648124816680ec`.
- Original Domain 03 review source commit: `2050b6d806ae281990d0b06bab1204f63d7e9322`.
- Pinned GRE structural-inventory snapshot: `b338cc2b529be355c34bca3c4c516d6f4b14a312`.
- The Domain 03 Markdown, JSON, and Audit 04 blobs are identical at the original review commit, the pinned inventory snapshot, and current TestAccount HEAD:
  - `GRE/1/03_battle_conditions.md`: `88ad3e01bd8ebed427b330ce02a87563bcee834b`
  - `GRE/1/03_battle_conditions.json`: `b65ff036f8e243814977aa2cff82c60a24a066ec`
  - `GRE/AUDIT/04_domain_03_battle_conditions.md`: `3b6bbbe560a2f2823f2179cb648b8bb9245570de`
- The later TestAccount update changed only `GRE/EVIDENCE/sources/SRC-GRE-METADATA-V39.md`. It records an independent SHA-256 recheck of a user-uploaded `global-metadata.dat`: 11,069,036 bytes and SHA-256 `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c`, matching the GRE manifest. This verifies binary identity, not game version or runtime behavior.
- TheTowerSDK: package `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; graph version 3, generated for 2026-10-15. The GKB runtime lockfile pins this package version.

## 2. GRE structural review

The Domain 03 JSON contains **48 type records**: 34 named/non-generated and 14 compiler-generated/helper records. The complete structural inventory records **592 fields, 673 methods, and 210 properties**. It also records 29 `DECODED_CANDIDATE` fields. Field type references resolve 0/592; method return references 667/673; method parameter references 324/354. The metadata is format v39, not a verified game release identifier.

Relevant declared structures include:

- Heat/Overheat: `HeatDefinition` (#230: `IsOverheat`, `ConditionIndex`, `ActivationWave`, `Levels`), `Entry` (#231: `ConditionIndex`, `DisplayLevel`, `ActivationWave`), and `BattleConditionsSnapshot` (#232: `HeatEntries`, `OverheatEntries`).
- Dissonance: `DissonanceType`, `DissonantBoostDisplay`, `DissonanceRemoteData`, `DissonanceBoost`, `DissonanceManager`, and related UI types. The audit records category labels, remote-data fields, boost state, research-related method declarations, and selected-run state.
- Tournament: `TournamentLeagueID`, `TournamentManager`, attempt, leaderboard, prize, registry, and player-data structures.
- Battle History: `BattleHistoryEntry` (#619) has 148 fields, 297 methods, and 148 properties.
- Wave Info: `WaveInfoPanel` declares displayed enemy-stat fields and methods named `CalculateEnemyValues` and `ApplyVaultEnemyReductions`.

The GRE audit explicitly limits these to metadata declarations. It does not establish live condition catalogues, condition values/effects, activation semantics, stacking, formulas, remote configuration, tournament thresholds/rewards, or Battle History field population/units. The export is broader than Battle Conditions: Tournament and Battle History material must be split into their appropriate future domains rather than treated as independent Battle Conditions mechanics.

### GRE review dispositions

The GRE staging review has four candidate records:
- 2 approved and persisted: `CLM-D03-BC-001` (Heat/Overheat declarations) and `CLM-D03-BC-002` (Dissonance metadata declarations).
- 2 deferred as cross-domain:
  - Tournament league/ticket/attempt/leaderboard/prize declarations → Economy and Progression.
  - The 148-field BattleHistoryEntry → domain-by-domain decomposition; not 148 independent verified mechanics.

No Domain 03-specific GRE conflict file exists in `GRE/EVIDENCE/conflicts`. The cross-domain consistency audit shows Dissonance declarations also appear in Domain 20; this repeated membership is not independent corroboration. The relationship map leaves Dissonance research-to-boost `SCALES` as a hypothesis and does not promote a relationship edge. The TournamentLeagueID labels (`Champion`, `Legend`, `Mythic`) versus legacy `grandChampionTournamentPrizes` naming remain an unresolved metadata naming divergence.

## 3. SDK reconciliation and canonical state

The Domain 03 SDK review manifest records **46 assertions reviewed: 31 approved, 15 deferred, 0 rejected, 0 pending**. Six reviewed publication batches persisted all 31 approved SDK claims. All recorded publication workflows succeeded and their per-batch validations passed (46 checks, 0 failures).

Current canonical Domain 03 contains **33 claim files**:
- 2 GRE claims: `CLM-D03-BC-001`, `CLM-D03-BC-002`.
- 31 SDK claims: `CLM-D03-SDK-BC-001` through `CLM-D03-SDK-BC-031`.
- Status distribution: 4 `VERIFIED` (the two GRE declaration claims and two official v28.0.0 milestone claims); 29 `EXTERNAL-UNVERIFIED` (SDK/community-scoped statements).
- All 33 files are byte-identical to the files at the last Domain 03 SDK publication commit `7aea7d8d0014b9972614fbaaac0bb961b6790524`. No Domain 03 claim file changed between that commit and the inspected GKB HEAD.
- Canonical repository count at current validation: 4,655 records.

The SDK source files inspected include `src/mechanics/battle-conditions/tournament-heat-bc.ts`, `src/mechanics/battle-conditions/config.ts`, `src/data/tournaments/data.ts`, `src/knowledge/compartments/dissonance.ts`, and `src/builders/dissonance.ts`, plus the relevant tournament-heat and Dissonance tests. These establish what SDK 0.14.1 models and tests, not live-game behavior. In particular, the tournament-heat source comments label the implementation v29 while graph assertion provenance says `readAgainstVersion: v28.3.0`; the published SDK model claims preserve this mismatch, have no applicable game version, and remain `EXTERNAL-UNVERIFIED`.

The two verified Dissonance milestone claims are version-scoped to v28.0.0:
- `CLM-D03-SDK-BC-021`: Dissonance unlock at Tier 4 Wave 90.
- `CLM-D03-SDK-BC-022`: four Dissonant Echo labs unlock at Tier 17 Wave 60.
The third related community claim, `CLM-D03-SDK-BC-023`, records the 5,000-wave Dissonance cap but remains `EXTERNAL-UNVERIFIED`.

### Fifteen deferred SDK assertions

The remaining 15 are accounted for in the reviewed decision batches:
- 3 node 000208 assertions: decoded heat-index assignment, internal index-catalog count, and catalog collision statistic.
- 4 node 000211 assertions: tier-catalog aggregate/count metadata, not separate player-facing mechanics.
- 3 node 000221 assertions: one repeats the heat-index mapping from node 000208; two wave-specific Legend zero values overlap existing league-cap claims; source-version context remains unresolved.
- 2 node 000234 assertions: redundant category count and decoded `None=0` enum assignment.
- 1 node 000235 assertion: internal `maxTierIndex` implementation boundary.
- 2 node 000315 assertions: raw origin `game` compatibility is unresolved and the SDK source itself marks the name set incomplete.

These are deliberately not promoted. Their original values and source/version context remain in the SDK staging decision history.

## 4. Additional official Overheat evidence found in this recheck

Tech Tree Games' official v28.0.0 patch notes (2026-04-07) explicitly state:
- The Overheat button appears after Wave 4500 has been cleared on any Tier.
- For normal tiers, Enemy Skip Decay Overheat begins at a defined later wave; clearing Wave 4500 reveals the panel but does not itself start the effect.
- Overheat also appears in tournament runs through the existing Heat panel.
- Four tournament-only Overheat conditions are listed: Damage Decay, Health Decay, More Fleets, and More Elites, with their described effects.

Source: https://techtreegames.zendesk.com/hc/en-us/articles/50090926690715-v28-0-0-Patch-Notes-2026-04-07

This fills part of the historical feature-level evidence gap, but does not establish the current complete condition catalogue, exact values, later-version changes, stacking, or all activation-wave values. These official Overheat statements are not currently represented by a dedicated canonical Domain 03 claim.

## 5. Provenance and publication blockers

1. **Claims 024–030 have incomplete canonical provenance.** Their primary provenance records currently have `sourceType: UNKNOWN`, `sourceReference: null`, `sourceVersion: null`, and `evidence: null`. The pinned SDK implementation source is identifiable at `src/mechanics/battle-conditions/tournament-heat-bc.ts`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; the source explicitly labels its model v29. These seven records should not be considered provenance-complete.
2. The canonical publisher is explicitly no-overwrite. Existing claims 024–030 cannot be corrected in place through the current publisher. No existing Domain 03 amendment route was found. Directly editing canonical claim files would bypass the required publisher and was not done.
3. The existing GRE Domain 03 publisher workflow only accepts the two fixed GRE claim IDs `CLM-D03-BC-001` and `CLM-D03-BC-002`. The generic SDK controlled publisher consumes SDK graph assertion staging; it is not an official patch-note ingestion route. No existing workflow supports publishing the newly reviewed v28.0.0 Overheat statements as a new GRE/official-source claim. No workflow or infrastructure was added.
4. The SDK graph still has an unresolved origin compatibility conflict: raw origin `game` occurs 70 times; the graph JSON Schema rejects it while the inspected TypeScript declaration permits it. Domain 03 node 000315 is affected and remains deferred. Raw values were not rewritten.

## 6. Validation on current GKB HEAD

Current GKB HEAD `4adb2d9ffd60a096646bb7ef9ce2d01f20c9d9c7` has these completed workflows:

- GKB PR Regression: run `46578283872`, success. `npm run validate:gkb` passed; the consolidated runner executed 47 test scripts. Canonical records: 4,655; unique claim IDs and schema validation passed.
- Canonical integrity audit: passed with warnings; 0 errors, 6,829 warnings, 4,399 informational findings across 4,655 records. Warnings are repository-wide and are not evidence that Domain 03 has no unresolved gaps.
- GRE structural metadata inventory: run `46578283848`, success. Structural inventory, lookup, metadata explorer, and evidence navigator passed. The generated evidence index reported 17,889 records (12 GRE claims, 1 GRE conflict, 14,641 method declarations, 1,617 type declarations, 1,618 SDK assertions).
- GKB origin/SDK compatibility: run `46578283843`, workflow success. The SDK graph validator itself reports `COMPLETED_WITH_CONFLICTS`, `executionStatus: PASSED`, but `schemaValidationStatus: FAILED` with 70 unresolved `ORIGIN_GRAPH_SCHEMA_MISMATCH` occurrences for raw origin `game`.

The overall canonical validation is green, but that does not close the source-level origin conflict or the Domain 03 provenance gaps above.

## 7. Closure decision

**Domain 03 remains OPEN. Do not advance the roadmap to Domain 04 yet.**

Closure requires, at minimum:
1. A permitted existing-pipeline route (or explicit authorization to change the publication workflow) for the official v28.0.0 Overheat claim(s).
2. A publisher-supported correction/amendment route for the incomplete provenance on `CLM-D03-SDK-BC-024` through `CLM-D03-SDK-BC-030`, without direct canonical writes or semantic duplicate claims.
3. A documented disposition for the three remaining node 000221 assertions and the other deferred assertions, preserving the current reasons where no new evidence changes them.
4. Resolution or an explicit accepted exception for the `game` origin schema mismatch affecting node 000315.
5. A final Domain 03 review manifest/report that records these decisions, followed by a fresh canonical validation and persisted commit verification.

Until those conditions are met, the correct status is **published and validated in part, review still open — not complete**.


## 8. Post-commit validation of this recheck report

The recheck report was persisted on branch `GKB` in commit `e0333515dfebefd13d654282b918dc3063163ff8`. That commit triggered a fresh validation set; all three workflows completed successfully:

- GKB PR Regression: run `46579975880`, success; consolidated validation ran 47 test scripts. Canonical integrity audit: 0 errors, 6,829 warnings, 4,399 informational findings; canonical record count remained 4,655.
- GRE Structural Metadata Inventory: run `46579975729`, success.
- GKB Origin and SDK Compatibility Tests: run `46579975802`, workflow success; the SDK graph result still reports `COMPLETED_WITH_CONFLICTS`, `schemaValidationStatus: FAILED`, and 70 unresolved raw-origin `game` mismatches.

At this post-commit check, the GKB branch HEAD was `e0333515dfebefd13d654282b918dc3063163ff8`; all 33 Domain 03 canonical claim files remained present. This report commit changed no canonical claim files and added no canonical claim.


## 9. Authorized Domain 03 publication and provenance amendment — persisted

The requested workflow and publisher amendment route have now been implemented, tested, executed, and persisted on canonical branch `GKB`.

### Implementation

- Added `GKB/adapter/reviewed-source-claim-normalizer.mjs` for explicitly reviewed external-source evidence envelopes.
- Added `GKB/adapter/canonical-provenance-amendment.mjs` for SHA-pinned provenance-only amendments.
- Extended `GKB/adapter/canonical-publisher.mjs` with reviewed external evidence publishing and the explicit `--amend` route.
- Added regression tests for the new source-claim and amendment paths, including stale-blob protection, preservation of original provenance, and invariance of claim semantics and verification status.
- Added workflow `.github/workflows/gkb-publish-domain03-official-evidence.yml`. It is triggered by a one-time authorization commit, checks the exact batch, invokes the canonical publisher, validates, commits, and consumes the authorization file.
- No schema was changed and no files on `main` were modified.

### Canonical publication

Workflow: run `46582084583` — SUCCESS  
URL: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46582084583

Canonical publication commit: `87a3dedecc6e4d3fa409ee723d38a2d74ee45269`

1. New official-source claim:
   - `CLM-D03-BC-003`
   - Subject: Official v28.0.0 Overheat unlock and tournament conditions.
   - Verification: `VERIFIED`, applicable version `v28.0.0`.
   - Provenance: Tech Tree Games official v28.0.0 patch notes, publication date 2026-04-07.
   - Publisher report: `GKB/reports/domain-03-official-overheat-publish-report.json`.
   - Result: created 1, skipped 0, rejected 0.

2. Seven existing SDK claim provenance amendments:
   - `CLM-D03-SDK-BC-024` through `CLM-D03-SDK-BC-030`.
   - Source reference now points to the pinned TheTowerSDK 0.14.1 implementation file at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
   - Source type corrected from `UNKNOWN` to `OTHER`.
   - Source version/evidence now explicitly records the implementation's v29 label and the graph's `readAgainstVersion v28.3.0` discrepancy.
   - Original provenance values are preserved under `sourceRecord.provenanceAmendments`.
   - Claim text, `EXTERNAL-UNVERIFIED` status, and null `applicableGameVersion` are unchanged.
   - Amendment report: `GKB/reports/domain-03-sdk-provenance-amendment-report.json`.
   - Result: amended 7, rejected 0, semantic changes 0, verification-status changes 0.

### Canonical counts and validation

- Domain 03 canonical claim files: 33 → **34**.
- Total canonical claim files: 4,655 → **4,656**.
- Net new canonical claims: **+1**. The seven amendments do not count as new claims.
- GKB validation: **49/49 checks passed**, 0 failed.
- Canonical integrity audit: 0 errors, 6,815 warnings, 4,399 informational findings (11,214 total findings). Warnings remain repository-wide and are not represented as zero.

### Remaining closure blockers

**Domain 03 is still OPEN.** The publication and provenance blockers above are resolved, but the domain cannot yet be marked complete because:

1. The 15 deferred SDK assertions have not all received a final evidence-backed disposition. They remain deferred; the internal aggregates, duplicate assertions, enum assignments, and version/source-context gaps must not be promoted merely to close the domain.
2. The SDK graph raw-origin `game` mismatch remains unresolved: 70 occurrences, graph JSON Schema failure, and affected node 000315. No schema was changed and no exception was fabricated.
3. The GRE Tournament and Battle History records remain explicitly cross-domain deferred; they were not reclassified into Battle Conditions.

The successful validation above ran in the publication workflow before its canonical commit. A post-commit regression run on the resulting GKB HEAD is still required before claiming post-commit validation complete.


## 10. Post-publication review reconciliation and post-commit regression

The six persisted SDK review decision batches were re-read and reconciled by assertion ID, using the latest batch decision for any repeated assertion. This resolves an apparent count discrepancy in batch 01: later batches supersede selected earlier DEFER decisions.

**Effective unique SDK assertion disposition (46 unique assertions):**
- APPROVE: 31
- DEFER: 15
- REJECT: 0
- PENDING: 0

The 15 final deferred assertions and their reasons are:

- `sdk-graph-node-000208-assertion-001` — decoded heat-index mapping is not established by GRE.
- `sdk-graph-node-000208-assertion-002`, `-003` — SDK internal catalogue count/collision metadata, not demonstrated game mechanics.
- `sdk-graph-node-000211-assertion-001` through `-004` — tier-catalog aggregates/counts, not distinct player-facing mechanics.
- `sdk-graph-node-000221-assertion-001` through `-003` — v29 source label versus `readAgainstVersion v28.3.0` mismatch; preserve source values and do not assign a game version.
- `sdk-graph-node-000234-assertion-001` — same-subject/count information already represented by `CLM-D03-BC-002`; no duplicate claim.
- `sdk-graph-node-000234-assertion-002` — decoded `None=0` enum assignment is not independently supported by GRE.
- `sdk-graph-node-000235-assertion-002` — `maxTierIndex=25` is an SDK lookup/error boundary, not a player-facing game cap.
- `sdk-graph-node-000315-assertion-001`, `-002` — raw origin `game` remains incompatible with the graph JSON Schema and the SDK display-name set is explicitly incomplete.

The other 17 assertions that were initially deferred in batch 01 were subsequently re-reviewed and approved in batches 02–06. Their original decisions remain in history; the latest decisions are used for the effective count. No deferred assertion was silently promoted.

### Post-commit validator evidence

After the canonical publication commit `87a3dedecc6e4d3fa409ee723d38a2d74ee45269`, the report was updated in commit `8f9f3573344f509354c2819ff3eab8b6d4ffe421`. The post-commit GKB PR Regression run on that HEAD completed successfully:

- Run `46582287224`: SUCCESS.
- Consolidated GKB validation: 49/49 passed, 0 failed.
- Canonical integrity audit: 4,656 records, 0 errors, 6,815 warnings, 4,399 informational findings.
- GRE Structural Metadata Inventory run `46582287422`: SUCCESS.
- GKB Origin and SDK Compatibility run `46582287223`: workflow SUCCESS, but the graph validator itself still reports `COMPLETED_WITH_CONFLICTS`, `schemaValidationStatus: FAILED`, and 70 unresolved `ORIGIN_GRAPH_SCHEMA_MISMATCH` occurrences for raw origin `game`.

### Closure decision

The publication workflow gap, official Overheat claim gap, and seven incomplete SDK provenance records are now resolved and persisted. The 15 remaining SDK assertions have explicit, evidence-based DEFER dispositions and are not eligible for canonical promotion on current evidence.

**Domain 03 remains OPEN pending an explicit decision on the node 000315 origin mismatch.** This is a repository-wide SDK graph schema compatibility issue, not a missing Battle Conditions claim. No schema was modified because schema changes were outside the authorization granted for the publication workflow and publisher amendment. To close Domain 03 without changing schema, the owner must explicitly accept a domain-scoped exception that node 000315 remains excluded and deferred while the repository-wide 70-occurrence mismatch stays open. Otherwise, a separately authorized schema/compatibility correction is required.

No further Domain 03 candidates are approved for promotion by this review. Domain 04 has not been started.
