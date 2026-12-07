# Data Integration Progress

## Current state
- Status: **IN PROGRESS — Domain 01 revalidated across GRE, MyTower.App, TheTowerSDK, and current GKB; Domain 02 is now active for the same full revalidation.**
- Last checked: 2026-12-07
- Canonical target: `GKB` branch only
- Completed domains: **1/20**
- Current domain: **Enemies (Domain 02)**
- Current publishing batch: 0/100 claims
- No canonical claim files were written by this progress-update session.

## Current repository and source heads
- Repository: `gamesloricca-afk/SamanthaTheTower`
- `GKB` HEAD immediately before this update: `5a174e9865ba873d3d7accb6b8b86a4d81af8e28`
- `TestAccount` HEAD: `b80c577620d9ebb587811cecc3c30ec7154a7a20`
- `TestAccount` advanced from `ec648d4ebbb9f24de01d656df867b4360f0736ff` during this review; the intervening commit changed only `SJI-staging/UO-11-UAP-GOLDEN-OUTPUT-001/`. No GRE, MyTower.App, or SDK snapshot paths in scope changed.
- `main` HEAD last observed: `4dca3d58284c37ddebd7dd18ed6066112c54c152`; not modified.
- SDK: `thetowersdk@0.14.1`, release commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The exact commit resolves in the upstream repository; TestAccount's package snapshot manifest declares version 0.14.1.
- GRE Domain 01 source JSON at current TestAccount HEAD: blob `9e254db404a2b4760d6864483b32a7a81a9fa15e`.
- GRE Domain 02 source JSON at current TestAccount HEAD: blob `4e2419bbb156bac83e343ffdc9a5a7dcff3ae4b0`; companion Markdown `73674dd08de172fc4da63a6524d4a2ffb3bc2610`; audit blobs `b0c4c9217832857f491d215f19b4eae3cb3e7ab0` and `b35dae9dd655508a6c0395fc7fedc0c7025d5b4c`. These match the D02 staged snapshot.
- MyTower.App `README.md` blob: `cfbcbd24daa126da0bd9bec39b659943bb518f30`; `Data.md` blob: `9186170e45336f8e9b521aa9f5d7b4f664efbf70`; `Workshop.md` blob: `86814b6af179e9cf8fcd27573078cd960372d962`; `Help.md` blob: `59291fd58fd61f66d235c2bc1827f30b200075bf`; `Inventory.md` blob: `dfbbfaaa09243dacfdf211de10133baea9bce48b`; `Paths.md` blob: `8199ef87817f6cce1b04895b2b74c17775fad21d`; `TheTowerSDK.md` blob: `2fbe9e0c197fb7f8acaead7d773bf2a8cc6e29a0`. These were inspected for D01 cross-domain relevance; remaining domain-specific MyTower documents are to be inspected when their domains become active.

## Canonical baseline and structure
- Canonical domain registry: 20 domains; unchanged.
- Current canonical source registry: 8 source identities; MyTower.app was added as `mytower-app` after source-governance review (fan-made/community source; visible linkback required; license remains unassessed). Registry blob `8fa0edb6a4f27d22ffd7add80c77f9e57eb2bcb4`; source-registry update commit `61693038e963c53d15368161e0bae44b88beb7b1`.
- Canonical claim files at current GKB baseline: **5,283** across all domains.
- Game Fundamentals claim files: **2,362**.
- Enemies claim files: **1,407**.
- Existing pipeline remains in place: GRE staging/review, SDK staging/review, duplicate guard, controlled previews, canonical publisher, schemas, and validators. No replacement infrastructure was created.

## Domain 01 — Game Fundamentals

### Reconciliation and prior reviewed publication
- Domain 01 was already processed by existing GKB workflows before this integration tracker was created. `GKB/staging/sdk-domain-01-review/2026-12-01.md` documents review, publication, validation, and closure with evidence gaps.
- SDK source: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; graph generated for 2026-10-15. SDK statements remain `EXTERNAL-UNVERIFIED` unless independently established.
- Atomic SDK batch: 42 assertions. Historical read-only duplicate report: 12 `NEW_CANDIDATE`, 30 `SAME_SUBJECT_REVIEW`; the 30 same-subject matches were within the incoming batch, not canonical duplicates. Manual review approved 20 and deferred 22.
- Ten complete SDK node summaries were also manually reviewed; they were not ten additional atomic claims. Cross-domain items, duplicate/corroborating assertions, terminology issues, implementation gaps, and the unresolved Thorns 30% vs 60% conflict were retained/deferred.
- Controlled SDK publish workflow run: `46571213567`. Of 20 approved assertions, 4 canonical files were created, 16 skipped because their canonical IDs already existed, and 0 rejected. The workflow reports full canonical validation **47 passed, 0 failed** and checked all 20 approved IDs for persistence.
- Publication commit: `009a328d94828433ee18660b4ac028065ab22237`.
- New persisted IDs: `CLM-D01-SDK-GF-017` through `CLM-D01-SDK-GF-020`; approved but already-existing IDs skipped: `CLM-D01-SDK-GF-001` through `CLM-D01-SDK-GF-016`.
- Historical count change: Game Fundamentals 2,358 → 2,362 (+4); all canonical claims 4,646 → 4,650 (+4).
- Compare from publication commit `009a328...` to current GKB HEAD before this update found zero changes under `GKB/domains/game-fundamentals/claims/`. Current Domain 01 count remains 2,362.
- Historical duplicate-review workflow runs: atomic `46384007035`, node summary `46384312698`; both recorded read-only checks, zero automatic approvals, zero canonical writes, and successful duplicate-guard tests.
- GRE Domain 01 candidates `CLM-D01-GF-001` and `CLM-D01-GF-002` already exist in canonical GKB with matching claim content and GRE metadata provenance: `EXACT_DUPLICATE`; no republish.
- GRE Domain 01 inventory: 53 metadata type records (16 named/non-generated, 37 compiler-generated/helper); 49 decoded constant candidates remain unverified. Metadata format v39 is not a game release version.
- MyTower.App is an independent fan-made reference and is absent from the canonical source registry. No Domain 01-specific MyTower capture was imported.
- Remaining gaps: live-game validation of SDK assertions; applicable game release for GRE metadata; independent validation of decoded constants; unresolved Thorns conflict and cross-domain/deferred assertions.
- Outcome before this revalidation: **CLOSED for the reviewed GRE/SDK ingestion pass**. The following four-source revalidation supersedes the limited source-coverage statement but does not alter the prior claim dispositions.

### Four-source revalidation — 2026-12-07

- Reopened Domain 01 because MyTower.App had not been systematically compared in the previous pass. Re-read the complete integration plan and progress tracker, checked current `GKB`, `TestAccount`, and `main` heads, and rechecked the canonical domain/source registries, claim schema, duplicate guard, publisher, source normalizer, provenance-amendment implementation, and existing D01 review workflows.
- Current source refs: `GKB` started at `8146283792e919f4879cf691552bb1c75f4a5cbf`; current head after audit reports is `5a174e9865ba873d3d7accb6b8b86a4d81af8e28`. `TestAccount` remains `b80c577620d9ebb587811cecc3c30ec7154a7a20`; no in-scope GRE or MyTower files changed during this pass. `main` remains `4dca3d58284c37ddebd7dd18ed6066112c54c152` and was not modified.
- MyTower source identity was verified from its own README and page footer: independent fan-made reference, not affiliated with The Tower/Tech Tree Games, and requests a visible credit/linkback. Added the `mytower-app` source record to the existing source registry; no license permission was inferred (`license: null`). No schema or adapter was created.
- MyTower D01-relevant material inspected: `Workshop.md`, `Help.md`, `Data.md`, `Paths.md`, `Inventory.md`, `README.md`, and `TheTowerSDK.md`. The Attack Speed indexed sample records level 0 = 1.00, levels 1–6 = 1.05–1.30, and page maximum 99 levels. This is a historical indexed MyTower snapshot; a direct page-open retry on 2026-12-07 was inaccessible. The captured excerpt does **not** show the level-99 value 5.95. It therefore corroborates the opening progression and level cap, not a direct MyTower observation of the terminal value. This subject is Workshop (Domain 06) and is routed to that domain's later cross-source reconciliation rather than duplicated into D01.
- Other MyTower observations relevant to prior D01 assertions were insufficient: Thorns page shows level 0–5 values 0–5 and a 99-level maximum, but not the boss penalty or a global 99% cap; Defense % route, Orbs, Shockwave and Wall numeric pages were inaccessible or not captured; Path/Help references to game speed do not establish a 6.25x global maximum or the SDK per-speed lookup. No MyTower fact was inferred from route existence or UI inputs.
- `loricca.json` was inspected only as a user-provided account export/schema reference. Account-specific progression, balances, build, and profile values were excluded from universal GKB knowledge.
- GRE Domain 01 source remains the pinned TestAccount snapshot: JSON blob `9e254db404a2b4760d6864483b32a7a81a9fa15e`, companion Markdown `6bae1d60da7ea169744f1a5cf643cf5b4c2e2528`, audit `a44ff90614a559b50ed00864737e4fdfa76f1b91`, binary identity SHA-256 `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c`, metadata format v39 (not a game version). Inventory: 53 types (16 named, 37 generated/helper), 1,210 fields, 810 methods, 136 properties; 49 decoded constants remain candidates. Metadata declarations and decoded candidates do not establish runtime behavior.
- SDK rechecked at `thetowersdk@0.14.1`, exact commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; package manifest blob `6956cab352e6af0b08932f753f83273186faa50a`; D01 knowledge graph source `src/knowledge/compartments/tower.ts`, blob `66598336173bf5d7c912b7f464fe93dd70ff0994`; Workshop table `src/data/workshop/table.json`, blob `9ff130308dcbfa9eb2655bea02278aa8ccf63d52`. SDK remains supporting software evidence, not live-game verification.
- GRE candidate reconciliation: the two reviewed GRE enum-declaration candidates are already represented by `CLM-D01-GF-001` and `CLM-D01-GF-002`; exact duplicate/no republish. Their VERIFIED scope remains declaration presence in the inspected metadata only; enum numeric assignments remain unverified candidates.
- SDK atomic duplicate workflow `47742504404` completed SUCCESS. Fresh read-only comparison: 42 incoming assertions, 5,283 existing canonical/staging records; 12 `NEW_CANDIDATE`, 30 `SAME_SUBJECT_REVIEW`, 0 `EXACT_DUPLICATE`, 0 `VERSION_VARIANT`, 0 `POTENTIAL_TEXT_MATCH`, 0 invalid. All 99 reported match references were `INCOMING_BATCH`; the 30 same-subject results are not canonical duplicates. Canonical writes 0; automatic approvals 0.
- SDK node-summary duplicate workflow `47742565909` completed SUCCESS. Fresh read-only comparison: 10 incoming summaries, 5,283 existing records; 10 `NEW_CANDIDATE`, all other classifications 0; invalid 0; canonical writes 0; automatic approvals 0. These are node summaries, not ten additional atomic claims. Existing manual dispositions remain in force: approve/defer split 20/22 for atomic assertions; cross-domain, conflict, and insufficient-evidence items remain deferred.
- Workflow validation: GKB PR Regression `47742565881` SUCCESS; GKB Origin and SDK Compatibility `47742565945` SUCCESS; GRE Structural Metadata Inventory `47742565876` SUCCESS; D01 atomic duplicate review `47742504404` SUCCESS; D01 node duplicate review `47742565909` SUCCESS.
- Canonical inventory before/after: 5,283 total claims; Domain 01 remains 2,362. New canonical claims 0; modified canonical claim files 0; net claim growth 0. Source registry increased from 7 to 8 source identities. The five changed files between GKB start and audit report head were source registry, two D01 staging candidate metadata files, and two D01 duplicate-review reports; no claim files changed.
- D01 disposition: **REVALIDATED AND CLOSED FOR THIS PASS WITH DOCUMENTED EVIDENCE GAPS**. No new D01 claims were eligible. The MyTower Attack Speed observation is queued for Domain 06 Workshop review; it is not imported as a second copy of the existing D01 SDK claims. No generic existing pipeline supports a D01 provenance amendment, and the existing provenance-amendment adapter is explicitly Domain 03-only; therefore no bypass/manual claim edit was made.

| Revalidation stage | Count / outcome |
|---|---|
| Extracted | 42 SDK atomic assertions; 10 SDK node summaries; 2 GRE enum candidates; MyTower D01-relevant indexed observations reviewed |
| Staged | Existing D01 SDK/GRE staging retained; revalidation context metadata added to the two existing SDK candidate files |
| Reviewed | Existing 42 atomic decisions retained (20 APPROVE, 22 DEFER); 10 node-summary dispositions retained; GRE 2 mapped to existing canonical IDs; MyTower evidence routed by domain |
| Validated | Atomic and node duplicate workflows SUCCESS; GKB PR Regression SUCCESS; Origin/SDK Compatibility SUCCESS; GRE Structural Inventory SUCCESS |
| Published | 0 claims |
| Persisted | 0 new claims; MyTower source registry identity persisted; refreshed duplicate reports persisted |

- Remaining D01 gaps: no live-game validation for SDK-only claims; Thorns 30% vs 60% source conflict remains routed to Combat Mechanics; Game Speed per-speed modifier lookup remains insufficiently evidenced; decoded GRE constants remain unverified; source version/game release mapping remains unknown; MyTower direct pages for relevant Workshop items remain inaccessible. Reopen if new readable MyTower capture, official clarification, controlled version-matched test, or new pinned SDK/GRE snapshot supplies evidence.

| Domain | Extracted | Staged | Reviewed | Validated | Published | Persisted | Status / gaps |
|---|---:|---:|---:|---:|---:|---:|---|
| 01 Game Fundamentals | 42 atomic SDK assertions + 2 GRE candidates (10 node summaries supplemental) | 44 primary candidates | 42 SDK decisions + 2 GRE approvals | 20 approved SDK assertions; historical full validator 47 passed / 0 failed | 4 created; 16 existing IDs skipped | 4 historical net-new claims | CLOSED; live behavior, game-version, decoded constants, source conflict, cross-domain gaps remain |

## Domain 02 — Enemies

### Source inspection and identity
- The current TestAccount GRE export and both audit files have the same blob SHAs as the pinned GKB staging snapshot `TestAccount-8991fb9b`; the source snapshot commit is `8991fb9bcfbe309b4d41ec17b021886cec825e58`.
- GRE metadata format v39; source binary identity SHA-256 recorded as `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c`. It is not mapped to a public game release.
- Structural inventory: 31 type records (21 named/non-generated, 10 compiler-generated/helper), 387 fields, 244 methods, 37 properties. Type-reference resolution: 0/387 field types, 243/244 method return types, 113/131 method parameter types.
- GRE inventory records 103 `DECODED_CANDIDATE` fields. These are not promoted to runtime facts. Method/field declarations do not establish runtime behavior.
- SDK source pinned to `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; no other SDK version was mixed into the review.
- MyTower.App `Data.md` includes an indexed Elite Spawns table with selected tier/wave threshold rows. The README distinguishes indexed reference captures from current direct MyTower page access. MyTower is absent from `GKB/sources/source-registry.json`; no MyTower values were imported. Its fan-made status and requested linkback/attribution need source-governance review before future use.
- The current source registry also does not list Towerstats or Tech Tree Games as separate source identities, although historical D02 canonical claims cite them. This is recorded as a governance gap; no source registry changes were made in this pass.

### Reconciliation
- GRE's seven-record candidate envelope: five `EXACT_DUPLICATE` mappings to `CLM-D02-EN-001` through `CLM-D02-EN-005`; DamageReductionResult fields are `SAME_SUBJECT_REVIEW` against Combat Mechanics claim `CLM-D04-DR-006`; the status/crowd-control record was previously published as `CLM-D02-EN-006`. No extra declaration claim was justified.
- The prior GRE follow-up publisher report records 1 created, 5 skipped, 0 rejected.
- Legacy SDK reconciliation reviewed 19 `POTENTIAL_TEXT_MATCH` groups and five `SAME_SUBJECT_REVIEW` groups. Four detailed same-subject groups were re-opened against exact SDK source paths/blobs. Distinct helper/formula scopes were preserved; no automatic merge or deletion.
- Fleet source packet `GKB/reports/domain-02-fleet-publish-report-2026-12-02.json`: 7 created, 0 skipped, 0 rejected (`CLM-D02-FLEET-001` through `CLM-D02-FLEET-007`).
- Fleet Thorns source packet `GKB/reports/domain-02-fleet-thorns-publish-report-2026-12-03.json`: 4 created, 0 skipped, 0 rejected (`CLM-D02-FAN-001`, `CLM-D02-REDDIT-001`, `CLM-D02-TOWERHUB-001`, `CLM-D02-DEV-001)). The three fan/community claims remain `CONFLICTING` in the open Thorns source conflict. The official claim is `VERIFIED` only as a statement in the V28.3 patch notes; 15% effectiveness is not converted to 85% resistance.
- Tower Hub escort follow-up `GKB/reports/reviewed-source-followup-d02-fleet-escort-publish.json`: 2 created, 0 skipped, 0 rejected (`CLM-D02-TOWERHUB-ESCORT-001`, `CLM-D02-TOWERHUB-ESCORT-002)); both remain `EXTERNAL-UNVERIFIED`.
- The 10–14 escort range in `CLM-D02-TOWERHUB-ESCORT-001` is from Tower Hub's page last verified 2026-07-29. Earlier `CLM-D02-FLEET-007` records Tower Hub's 10–15 range with no page date. Preserve both as a same-subject/source discrepancy; do not select a value. Towerstats separately reports 10–14.
- Compare from the 2026-12-02 D02 closure baseline `507d81c...` to current GKB HEAD before this update found exactly six subsequent D02 claim additions: the four Thorns claims and two escort claims. No D02 claim files were modified in that comparison.
- Current canonical Enemies claim count: **1,407**.

### Validation and persistence
- Existing D02 closure report `GKB/reports/domain-02-enemies-final-closure-2026-12-02.md` documents the initial ingestion-pass closure at 1,401 Enemies claims, with open conflicts and runtime gaps.
- The later Fleet source and Fleet Thorns workflows use the existing reviewed-source normalizer, canonical publisher, canonical-record/search checks, duplicate guard, and canonical integrity audit.
- Persisted integrity reports for the Thorns and escort follow-up batches show `PASSED_WITH_WARNINGS`, **0 errors**, and respectively 7,436 and 7,438 warnings. These are integrity-audit results, not a claim that every warning is a defect or that the full GKB validator was rerun in this session.
- The earlier D02 closure report records GKB Regression, GKB Origin, and GRE Structural Inventory checks passed on its preceding report commit. The closure report itself noted its own CI result was pending at that time.
- Current D02 claim files are present on GKB. Historical batch net growth after the 1,394-claim checkpoint: +7 Fleet source claims; the later thorns and escort follow-ups add +6; the earlier GRE follow-up adds 1 relative to its pre-follow-up checkpoint. Current domain count is 1,407.
- No D02 canonical files were written by this progress-update session.

### Conflicts and remaining evidence gaps
- Fleet Thorns conflict `CNF-D02-EN-001-THORNS-RESISTANCE` remains OPEN: SDK/Tower Hub report 85%; Fandom/Reddit report 90%; official V28.3 patch notes state 15% effectiveness and remaining-health calculation, not a resistance percentage. The SDK calculator's 0.85 implementation and nearby 15%-effectiveness wording remain internally inconsistent; no winner is selected.
- Fleet main-unit population cap remains unresolved: SDK/Towerstats/Fandom say Fleet units consume normal slots; Tower Hub reports the opposite. Official V28.3 evidence confirms a separate escort/support cap but does not establish Fleet main-unit slot accounting or numeric escort cap.
- Escort range statements remain source-specific: Towerstats 10–14; Tower Hub 10–15 in an undated claim and 10–14 in its 2026-07-29 claim. Preserve the discrepancy.
- GRE metadata v39 is not a game version; the 103 decoded constants, spawn curves, remote-config values, and native method behavior remain unverified.
- Source-governance gaps: Towerstats and Tech Tree Games are not separately listed in the current source registry; MyTower.App is also absent. Do not import further claims from these sources until their governance/attribution is reviewed.
- Outcome: **CLOSED for the inspected snapshots and reviewed ingestion pass, with the above conflicts and evidence/governance gaps retained.** Reopen if a new GRE snapshot, new pinned SDK, developer clarification, or controlled version-matched player test adds material evidence.

| Domain | Extracted / reviewed scope | Staged | Reviewed | Validated | Published | Persisted | Status / gaps |
|---|---|---:|---:|---:|---:|---:|---|
| 02 Enemies | 7 GRE candidates; 19 potential-text and 5 same-subject SDK groups; 7 Fleet + 4 Thorns + 2 escort source claims | Existing GRE/SDK and reviewed-source batches | All seven GRE candidates reconciled; legacy groups reviewed; 13 external source claims explicitly approved | Integrity audits: 0 errors, 7,436 / 7,438 warnings; historical structural/regression/origin checks as noted | 1 GRE follow-up + 7 Fleet + 4 Thorns + 2 escort claims across historical batches | Current Enemies count 1,407 | CLOSED; Thorns/cap/escort-range conflicts, GRE runtime/version limits, and source governance gaps remain |

## Domain 03 — Battle Conditions
- Previously closed in the earlier limited-source pass, but **not yet revalidated with MyTower.App included**. It is downstream of the active Domain 02 revalidation and must be reopened when reached.
- Prior canonical Battle Conditions claim count: 36.
- Prior closure report: `GKB/reports/domain-03-battle-conditions-final-closure-2026-12-01.md`; re-open the full source and validation evidence, compare source snapshots and claims against current branch heads, and reconcile any later changes before deciding its current status.
- Next action after Domain 02: re-read the full Domain 03 closure report, GRE exports/audits/evidence, current canonical claims, SDK v0.14.1 references, source registry, and all relevant MyTower captures. Do not assume the prior report is current.
- Current canonical Battle Conditions claim count: 36.
- A prior closure report is present: `GKB/reports/domain-03-battle-conditions-final-closure-2026-12-01.md`. Re-open its full source and validation evidence, compare its source snapshot and claims against current branch heads, and reconcile any later changes before deciding whether Domain 03 can be closed from existing records.
- Next action: re-read the full Domain 03 closure report, GRE exports/audits/evidence, current canonical claims, SDK v0.14.1 references, source registry, and any MyTower captures. Do not assume the prior report is current without branch/blob checks.

## Batch log
- No publishing batch was executed by this progress-update session.
- Historical Domain 01 and Domain 02 batches are recorded above and distinguished from work performed in this session.
- For each new batch, record source and commit/version; candidate counts by reconciliation class; review decisions; actual validation results; published IDs; commit SHA; canonical before/after counts; unresolved conflicts and gaps.

## Planning artifact status
- `DataIntegration-Plan.md`: present on GKB; unchanged.
- `DataIntegration-Progress.md`: updated with the four-source Domain 01 revalidation and the Domain 02 restart point.
- No canonical claim files were modified in this revalidation checkpoint.
- No other files were created or modified by this progress update.
