# GKB D01–D06 Cross-Source Reconciliation — Progress Register

- **Work ID:** `GKB-DOMAIN-01-06-CROSS-SOURCE-RECONCILIATION-001`
- **Authorization:** Authorized by project owner on 2026-12-08
- **Status:** DOMAIN-LEVEL PASS COMPLETE — documented evidence gaps and follow-up items remain
- **Report date:** 2026-12-08
- **Owner branch:** `GKB`
- **Report location:** `GKB/reports/`
- **Scope:** GKB Domains 01–06 compared with GRE evidence on `TestAccount` and MyTower.App references on `TestAccount`
- **Write boundary:** This work item may add/update its report in the existing `GKB/reports/` directory only. No claim files, schemas, adapters, source files, folders, or other branches are changed by this report.

## 1. Objective

Reconcile the first six GKB knowledge domains against the corresponding GRE structural evidence and MyTower.App documentation. Identify:
- coverage and subject mapping;
- source provenance and version scope;
- claims supported only as static declarations or SDK reference-model statements;
- semantic duplicates, cross-domain routing, and conflicts;
- gaps, stale snapshots, and inconsistencies between existing reports and current branch contents.

The objective is not to force every source into agreement. Source-specific statements and unresolved conflicts must remain distinct.

## 2. Branch snapshots

| Branch | Inspected HEAD | Role in this review |
|---|---|---|
| GKB | `128cdfe91de4bd86f35befcc23f5f65f8314d7ff` | Canonical claims, domain registry, prior reports, integrity/publish reports |
| TestAccount | `45c4992d5e696796e239b744304cb8472d8afba2` | GRE source/evidence and MyTower.App reference documentation |

GRE source identity recorded by the six structural inventories:
- Metadata label: `Assembly-CSharp.dll metadata v39` (metadata format label, **not** a verified public game release/build).
- Binary manifest SHA-256: `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c`.
- Each domain inventory records the JSON/Markdown blob SHA separately.

Known pinned SDK context in prior GKB reports:
- `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Knowledge graph v3; generated 2026-10-15; `readAgainstVersion: v28.3.0` where specified. These are SDK provenance fields and must not be conflated with a verified current game version.

## 3. Current canonical baseline

Counts below were recomputed from the recursive GKB tree at the GKB HEAD above, by counting JSON files under each domain's canonical `claims/` directory.

| Domain | GKB canonical claim files | Existing prior disposition recorded in GKB reports |
|---|---:|---|
| D01 — Game Fundamentals | 2,362 | Closed with documented evidence gaps |
| D02 — Enemies | 1,408 | Closed for inspected ingestion pass; open conflicts/runtime evidence gaps retained |
| D03 — Battle Conditions | 43 | Closed with documented evidence gaps and a scoped SDK-origin exception |
| D04 — Combat Mechanics | 99 | Prior closure report says reviewed/populated/validated; Damage Reduction and Protector Thorns conflicts remain open |
| D05 — Ultimate Weapons | 148 | Prior completion report says canonical ingestion/validation complete; UW+ and Golden Combo conflicts remain open |
| D06 — Workshop | 28 | Prior progress report says candidate ingestion published; runtime/gameplay verification gaps remain open |

**Count interpretation:** these are file counts, not counts of unique verified facts. They do not prove that every claim is current, evidence-complete, semantically unique, or live-game verified.

**Baseline correction:** earlier conversational estimates of these six counts were not all current. The counts in this register are recomputed from the current GKB branch tree and supersede the earlier rough figures in conversation. Historical reports may show earlier counts because they were written at earlier GKB HEADs.

## 4. GRE structural baseline

The six current GRE Markdown exports and their paired structural inventory reports were located on TestAccount.

| Domain | GRE type records | Named/non-generated | Generated/helper |
|---|---:|---:|---:|
| D01 — Game Fundamentals | 53 | 16 | 37 |
| D02 — Enemies | 31 | 21 | 10 |
| D03 — Battle Conditions | 48 | 34 | 14 |
| D04 — Combat Mechanics | 79 | 25 | 54 |
| D05 — Ultimate Weapons | 70 | 33 | 37 |
| D06 — Workshop | 35 | 9 | 26 |

The inventories are structural inventories of the inspected metadata exports. They establish the presence of declared types/members in that artifact, not runtime behavior, formulas, current game values, or execution order. Numeric decoded constants remain candidates unless separately supported.

Structural inventory files:
- `GRE/AUDIT/40_domain_01_game_fundamentals_complete_structural_inventory.md`
- `GRE/AUDIT/41_domain_02_enemies_complete_structural_inventory.md`
- `GRE/AUDIT/42_domain_03_battle_conditions_complete_structural_inventory.md`
- `GRE/AUDIT/43_domain_04_combat_mechanics_complete_structural_inventory.md`
- `GRE/AUDIT/44_domain_05_ultimate_weapons_complete_structural_inventory.md`
- `GRE/AUDIT/45_domain_06_workshop_complete_structural_inventory.md`

## 5. Work completed

As of this checkpoint:

1. Confirmed the owner branch and current HEADs for GKB and TestAccount.
2. Confirmed the existing `GKB/reports/` directory and reviewed its existing report inventory; no new directory is required.
3. Recomputed the six current GKB claim-file counts from the branch tree.
4. Located all six GRE domain exports and their complete structural inventory reports.
5. Captured the GRE type-record counts and metadata/version limitations.
6. Read the prior GKB closure/progress reports for D01–D06 and noted that their counts/statuses are historical snapshots, not a substitute for this current reconciliation.
7. Confirmed MyTower.App has relevant reference material for enemies, battle conditions, combat mechanics, Ultimate Weapons, Workshop, and cross-domain documentation. Initial targeted reads include `Enemies-Mechanics.md`, `Battle-Conditions.md`, and `UltimateWeapons.md`.

No canonical GKB claims or source artifacts have been changed.

## 6. Work currently in progress

The domain-level cross-source pass is complete and no repository write operation is currently running. The following deeper follow-up reviews remain open and are explicitly not represented as completed:
- Full individual provenance/semantic review of the 2,340 legacy D01 records.
- Claim-by-claim source-envelope and conflict-link audit for all new D02–D06 additions (the commit delta and representative records were checked, but not every new JSON claim was individually reopened).
- Detailed review of every MyTower claim in D04–D06, beyond the source-group inventory and targeted samples.
- Reconciliation or repair of the malformed D05/D06 integrity-report artifacts, which requires a separate authorized write scope.

## 7. Planned follow-up work

1. If the owner wants deeper assurance, authorize a separate D01 legacy-record audit (2,340 records); do not infer that a file-count inventory is a semantic review.
2. Authorize a separate claim-level provenance/conflict-link review of the 7 D02, 9 D03, 27 D04, 23 D05, and 16 D06 post-snapshot additions.
3. Review the full D04–D06 MyTower claim sets, prioritizing source-origin differences, formulas/order, UW upgrade-table completeness, and Workshop numeric gaps.
4. Decide whether to authorize repair/regeneration of the D05/D06 integrity reports and follow-up of the 22 conflict-link warnings.
5. Any canonical claim, source document, schema, adapter, or workflow change must be proposed separately and approved before implementation.

## 8. Explicit exclusions and safeguards

- No branch creation.
- No new folders.
- No writes to GRE, MyTower.App, or canonical claim directories.
- No schema, adapter, runtime, publisher, or workflow changes.
- No claim status changes or claim publication as part of this reconciliation.
- Do not infer runtime behavior from GRE names/signatures/declarations.
- Do not promote SDK assertions or third-party documentation to Samantha `VERIFIED` merely because they are present in those sources.
- Preserve conflicting source statements; do not select a winner without adequate evidence and authorization.
- If a proposed fix requires modifying canonical claims, source files, schemas, or tooling, record it as a recommendation and request separate authorization before implementation.

## 9. Progress log

| Date | Status | Update |
|---|---|---|
| 2026-12-08 | STARTED | Owner authorization received; current branch snapshots and canonical D01–D06 claim counts captured. |
| 2026-12-08 | BASELINE COMPLETE | Six GRE exports and structural inventories located; initial MyTower references and prior GKB reports inspected. |
| 2026-12-08 | IN PROGRESS | Domain-level semantic crosswalk, conflict review, and discrepancy register remain underway. |

## 10. Change log

- 2026-12-08 — Initial progress register created in the existing `GKB/reports/` directory after explicit owner authorization. No other repository paths changed.


## 11. Interim cross-source findings — 2026-12-08

This section records findings from the first semantic pass. It is not the final discrepancy register.

### 11.1 Current claim-source composition

A filename-prefix inventory of the current canonical tree gives the following useful source-group signals:

| Domain | Current claim files | Explicit MyTower-prefixed claim files | Other notable groups |
|---|---:|---:|---|
| D01 | 2,362 | 0 | 2 GRE, 20 SDK, 2,340 legacy `GKB-GAME-FUNDAMENTALS` |
| D02 | 1,408 | 1 | 101 SDK, 7 Fleet, 6 GRE Enemy, 1 official, 1 Tower Hub, 2 Tower Hub Escort, 1 Reddit, 1 Fandom, 1 MyTower Elite, 1 other legacy Fleet |
| D03 | 43 | 5 | 31 SDK, 3 general D03, 4 official-source claims |
| D04 | 99 | 27 | 10 SDK-CM, 10 Damage Reduction, 16 Attack, 13 Survival, 9 Thorns, plus other mechanics groups |
| D05 | 148 | 23 | 121 UW/SDK claims and 4 GRE claims |
| D06 | 28 | 16 | 7 SDK and 5 GRE claims |

The MyTower-prefix counts are filename-group counts only. They do not include every claim that may cite MyTower as a secondary/corroborating source, and they do not measure evidentiary strength.

### 11.2 D01 — Game Fundamentals

- GRE's 53 records are a mixed structural view: `StatType`, `ActiveStatsTracker`, `FTUEManager`, `GameClock`, `GameInitializer`, `GameplayUI`, and a large shared `Main` type, plus generated helpers.
- The current canonical D01 inventory still contains 2,340 legacy `GKB-GAME-FUNDAMENTALS` files. The existing D01 checkpoint explicitly says those 2,340 records were counted, not individually reopened in that checkpoint.
- The currently visible GRE and SDK additions (2 GRE + 20 SDK) therefore do not, by themselves, establish that the large legacy population has been semantically deduplicated or fully re-provenanced.
- MyTower's current Source Notes include Data, Help, Profile, and general references, but the reviewed folder does not expose a single dedicated D01 fundamentals catalogue. This is a source coverage/organization gap, not proof that all D01 subjects are absent from MyTower.

**Interim disposition:** D01's ingestion pass is documented as closed with evidence gaps; a complete semantic/provenance audit of the 2,340 legacy records remains unproven by the reviewed checkpoint.

### 11.3 D02 — Enemies

- GRE's 31 type records include `Enemy` (215 fields, 117 methods, 16 properties), `EnemyType`, `FleetType`, `DamageSource`, `EnemyProjectile`, and MiniBoss-related declarations.
- MyTower has comparatively direct gameplay explanations across `Enemies.md`, `Enemies and Waves.md`, and `Enemies-Mechanics.md`: per-enemy effects, Ultimate-condition exceptions, stats/multipliers, waves, spawn rules, and mechanics interactions.
- The current D02 claim population is 1,408, while the 2026-12-02 final closure report records 1,401 at its inspected snapshot. A commit comparison from that closure snapshot to the current GKB HEAD confirms exactly seven added D02 files: one developer-source claim, one Fandom claim, one MyTower Elite claim, one Reddit claim, one Tower Hub claim, and two Tower Hub Escort claims. No D02 claim file was modified or removed in that comparison. The seven Fleet claims are not the seven-file delta; they were already part of the earlier canonical inventory.
- Existing D02 reports preserve Fleet spawn-cap and Thorns-related disagreements. The official v28.3 Fleet Thorns patch-note context is not automatically a direct resistance percentage and must not be converted into one without an explicit supported formula.

**Interim disposition:** strong cross-source topical coverage; Fleet population and Thorns interpretations remain conflict-sensitive. GRE declarations are not behavioral proof.

### 11.4 D03 — Battle Conditions

- GRE's 48 records span condition/Heat/Overheat structures, Dissonance, battle history, tournament lifecycle/data, and UI. The GRE domain is broader than a simple condition catalogue.
- MyTower provides explanatory condition mechanics in `Files/Battle-Conditions.md` and selected numeric/indexed references in `Data.md`; the captured Tournament Heat claim itself records internal inconsistencies (14-row summary versus 17-row expanded list; Enemy Speed Heat 1,000 values L95/190% versus L99/198%).
- Five MyTower-prefixed D03 claims are present. Their status remains source-scoped; the recorded internal disagreements must remain explicit.
- The current 43-file count exceeds the 34-file count in the 2026-12-01 final closure report. Commit comparison confirms exactly nine added D03 files after the closure snapshot: five MyTower source claims and four official-source claims. No D03 claim file was modified or removed in that comparison.

**Interim disposition:** gameplay explanation is useful, but the complete numeric condition matrix is not captured. Official release-note claims, SDK statements, and MyTower indexed values need distinct version/scope treatment.

### 11.5 D04 — Combat Mechanics

- GRE's 79 records include overlapping shared types such as `Enemy`, `Main`, `UpgradeType`, `DamageReductionResult`, `LandMine`, `Projectile`, and `Shockwave`. GRE D04 overlaps structurally with D01, D02, D05, and D06; domain assignment must follow the claim predicate rather than the class name alone.
- MyTower's `Tower-Stats.md`, `Cards.md`, `Bots.md`, and `Enemies-Mechanics.md` provide broader player-facing explanations. The Enemies mechanics document contains 30 interactions across Tower, Cards, UW, Bots, and Guardian, with Guardian explicitly treated as a separate interaction group.
- Twenty-seven MyTower-prefixed D04 claim files are present. At least one current claim (`CLM-D04-MYTOWER-DAMAGE-PRODUCT-001`) is explicitly `USER-PROVIDED`, based on text supplied by the repository owner and not an independent live-page retrieval. It must not be described as independently retrieved MyTower evidence.
- Existing D04 closure material retains Damage Reduction and Protector Thorns conflicts. MyTower material can add a source position but does not resolve those conflicts by itself.

**Interim disposition:** rich cross-category coverage; formula/order claims need exact predicate, unit, and source-boundary checks. Separate owner-provided transcription from independently indexed captures.

### 11.6 D05 — Ultimate Weapons

- GRE's 70 records cover UW identities/controllers/effects, stat getters, selection/UI structures, and generic/shared types. It does not by itself establish all weapon behavior.
- MyTower's `UltimateWeapons.md` currently documents the positional nine-UW unlock cost table and selected Chrono Field and Poison Swamp upgrade examples. Its own coverage note says it is not a complete nine-UW and UW+ table extraction.
- `Help.md` includes a deeper indexed explanation of UW calculation order, switching, perks, and mechanics. The source remains an independent fan-made reference with unknown page publication/game version unless explicitly scoped.
- Twenty-three MyTower-prefixed D05 claims are present, including behavior topics such as Chain Lightning targeting, Black Hole capture, Death Wave overlap, Golden Combo eligibility, cooldown timer, and UW stat assembly.
- Current canonical count is 148 versus 125 in the 2026-11-30 completion report. Commit comparison confirms exactly 23 added D05 files after the completion snapshot, matching the 23 MyTower-prefixed D05 claim files in the current tree. No D05 claim file was modified or removed in that comparison.
- Prior D05 report retains UW+ maximum-tier/row-count and Golden Combo table/helper conflicts.

**Interim disposition:** broad behavior coverage but incomplete numeric upgrade-table coverage. Do not label UW numeric tables complete from the current MyTower snapshot.

### 11.7 D06 — Workshop

- GRE's 35 records include `UpgradeType`, `UpgradeMultiplier`, `Main`, `PlayerData`, and `WorkshopPanelTabs`; there is no dedicated named `Workshop` class in the inspected inventory. Workshop declarations sit mainly in shared types.
- MyTower `Workshop.md` cross-references all 48 base Workshop upgrades and 18 Enhancements against SDK and Tower Hub references. Its 2026-12-07 direct-route audit records 62 inaccessible routes, four shell-only pages, and zero readable numeric tables; historical indexed captures remain partial.
- Sixteen MyTower-prefixed D06 claims are present. Example `CLM-D06-MYTOWER-ATTACK-SPEED-OPENING-001` deliberately preserves only an indexed early-row capture, not a complete current level-by-level table. The claim is `EXTERNAL-UNVERIFIED`.
- Current canonical count is 28 versus 12 in the 2026-11-30 Domain 06 report. Commit comparison confirms exactly 16 added D06 files after the report snapshot, matching the 16 MyTower-prefixed D06 claim files in the current tree. No D06 claim file was modified or removed in that comparison.
- The existing D06 report correctly distinguishes base Workshop from Workshop Enhancements (Domain 07) and does not claim runtime verification.

**Interim disposition:** catalog crosswalk is broad, but direct MyTower numeric extraction is materially incomplete. Preserve indexed captures as partial source evidence; do not infer missing levels, costs, or formulas.

### 11.8 Cross-domain observations

1. GRE domain files are not disjoint partitions of code. Shared `Main`, `Enemy`, `DamageReductionResult`, and data/helper types appear across domain exports. A class-level count cannot be used as a count of unique game systems.
2. MyTower coverage is asymmetric: strong explanatory references for Enemies and Combat Mechanics; useful but incomplete Battle Conditions and UW tables; Workshop route inventory with no readable current numeric tables in the latest direct pass; no dedicated D01 fundamentals reference document found in the inspected folder.
3. The current six-domain claim counts have moved since their older closure reports. The delta must be reconciled to claim provenance and publisher reports, not treated as proof of a new semantic audit.
4. All static GRE metadata claims must retain metadata-only scope. SDK claims remain source-scoped. MyTower claims remain independent fan-made source statements unless another evidence source independently corroborates them.
5. A successful structural integrity audit is not a semantic agreement audit and does not prove current live-game correctness.

## 12. Updated progress log

| Date | Status | Update |
|---|---|---|
| 2026-12-08 | STARTED | Owner authorization received; branch snapshots and current claim counts captured. |
| 2026-12-08 | BASELINE COMPLETE | Six GRE exports/inventories and prior GKB domain reports located. |
| 2026-12-08 | FIRST CROSS-SOURCE PASS | Current source-group composition and initial D01–D06 mapping recorded; stale report-count deltas and key evidence boundaries identified. |
| 2026-12-08 | IN PROGRESS | Claim-level provenance and publisher-lineage checks, conflict register review, and final per-domain dispositions remain underway. |


## 13. Commit-level delta verification

A GitHub compare was run from the D02 closure snapshot `507d81c6b519bff11b9ea9549f6642c75c837dc2` to the current pre-report GKB snapshot `128cdfe91de4bd86f35befcc23f5f65f8314d7ff`. The comparison reports 287 commits ahead and 288 changed files repository-wide. Within D01–D06 canonical claim directories, the relevant file delta is:

| Domain | Added | Modified | Removed | Interpretation |
|---|---:|---:|---:|---|
| D01 | 0 | 0 | 0 | No canonical claim-file delta |
| D02 | 7 | 0 | 0 | Seven new source-scoped claims (DEV, Fandom, MyTower Elite, Reddit, Tower Hub, 2 Tower Hub Escort) |
| D03 | 9 | 0 | 0 | Five MyTower claims and four official-source claims |
| D04 | 27 | 0 | 0 | Twenty-seven MyTower claims |
| D05 | 23 | 0 | 0 | Twenty-three MyTower claims |
| D06 | 16 | 0 | 0 | Sixteen MyTower claims |

This resolves the arithmetic for the post-closure file-count changes: each increase from the earlier closure/progress snapshot is accounted for by newly added source-scoped claim files. It does **not** by itself prove semantic correctness or source truth; that still depends on each claim's review decision, evidence, limitations, and verification status.

The comparison also confirms that the six-domain claim directories were append-only over this interval: no claim file was modified or removed in these six domains. This is a file-level result for the compared commits, not a full history audit of all earlier changes.

## 14. Additional evidence-boundary checks

- The sampled MyTower claim `CLM-D03-MYTOWER-TOURNAMENT-HEAT-001` is `EXTERNAL-UNVERIFIED` and explicitly preserves both the source's 14-versus-17 condition-row discrepancy and its Heat 1,000 Enemy Speed L95/190% versus L99/198% discrepancy.
- The sampled MyTower claim `CLM-D05-MYTOWER-CHAIN-LIGHTNING-TARGETING-001` is `EXTERNAL-UNVERIFIED`; its evidence is an indexed Help summary, not independent live-page HTML retrieval or controlled game testing.
- The sampled MyTower claim `CLM-D06-MYTOWER-ATTACK-SPEED-OPENING-001` is `EXTERNAL-UNVERIFIED`; it records only an indexed early-row capture and explicitly excludes inference of missing levels/costs.
- The sampled D04 claim `CLM-D04-MYTOWER-DAMAGE-PRODUCT-001` is `USER-PROVIDED`, because the corresponding Tower Stats text was supplied by the repository owner. Its claim must not be represented as independently retrieved MyTower content.
- The current MyTower Workshop report states that the 48/48 base Workshop and 18/18 Enhancement routes have a reference-side catalogue crosswalk, but the latest direct 66-route retrieval produced 62 inaccessible results, four shell-only pages, and zero readable numeric tables. This is a catalogue crosswalk, not a complete numeric-table extraction.


## 15. Prior integrity-report review

The existing `gre-domain-01` through `gre-domain-06` integrity report files were re-opened. They must not be treated as six directly comparable domain-level verdicts without confirming their input scopes:

| Report | Recorded sourceCount | Parser result | Recorded status / summary |
|---|---:|---|---|
| D01 | 3,724 | Valid JSON | PASSED_WITH_WARNINGS; 9,269 findings, 0 errors |
| D02 | 26 | Valid JSON | PASSED_WITH_WARNINGS; 62 findings, 0 errors |
| D03 | 3,843 | Valid JSON | PASSED_WITH_WARNINGS; 9,528 findings, 0 errors |
| D04 | 23 | Valid JSON | PASSED_WITH_WARNINGS; 53 findings, 0 errors |
| D05 | 4,059 | Invalid as stored | PASSED_WITH_WARNINGS when trailing literal `\\n` is removed; 10,014 findings, 0 errors |
| D06 | 4,064 | Invalid as stored | PASSED_WITH_WARNINGS when trailing literal `\\n` is removed; 10,029 findings, 0 errors |

### Integrity-report observations

1. The `sourceCount` values are inconsistent in scale: D01/D03/D05/D06 look like historical repository-wide claim snapshots, while D02/D04 show much smaller counts. The filenames alone do not establish that every report audits only its named domain. Their scope metadata/input manifests must be checked before comparing totals.
2. The D05 and D06 files end with the literal two-character sequence `\\n` after the closing JSON object. Standard JSON parsing fails on the committed files as stored. Removing that trailing sequence in memory allows parsing, but no repair was made.
3. The D05 and D06 parsed summaries both show zero reported errors but substantial warnings: D05 has 6,213 warnings and D06 has 6,223 warnings. The reports list provenance, version-context, duplicate-subject, reference-resolution, and conflict-group findings. Zero errors in the report's own checks does not erase these warnings.
4. D05/D06 both carry 22 conflict-group consistency warnings in the global snapshot, including the known Golden Combo conflict linkage. These require review against the actual canonical claims/conflict registry, not a blanket dismissal as harmless.
5. The D04 integrity report is a small-scope audit with 23 sources and 53 findings; it is not evidence that all 99 current D04 canonical claims were freshly audited by that report.
6. No integrity report was regenerated in this work item. Existing files are treated as historical evidence artifacts only.

**Action boundary:** malformed integrity reports, warning cleanup, and audit regeneration are recorded as follow-up recommendations. They are not repaired by this reconciliation because the current authorization is to add/update this report, not to alter prior report artifacts or validation outputs.

## 16. Reconciliation assessment at this checkpoint

| Domain | Coverage assessment | Main remaining reconciliation risk |
|---|---|---|
| D01 | Partial cross-source coverage | 2,340 legacy records were not individually reopened in the reviewed checkpoint; MyTower has no dedicated D01 catalogue in the inspected source-notes folder |
| D02 | Strong topical coverage | Need preserve source distinctions around Fleet cap/Thorns and verify claim-to-source lineage; GRE is metadata-only |
| D03 | Partial-to-strong explanatory coverage | MyTower indexed table has internal discrepancies and incomplete numeric cells; GRE also includes tournament/history structures outside condition mechanics |
| D04 | Strong explanatory coverage | 27 MyTower source claims add substantial coverage, but source provenance differs (indexed capture vs owner-provided transcription); formulas/order and Thorns/DR conflicts remain |
| D05 | Strong behavior coverage, incomplete numeric coverage | MyTower upgrade table extraction is incomplete; UW+ tier/row-count and Golden Combo disagreements remain |
| D06 | Broad catalogue crosswalk, weak direct numeric capture | 48 base + 18 Enhancement routes cross-referenced, but latest direct retrieval yielded no readable numeric tables; do not infer missing values |

This is an evidence-coverage assessment, not a declaration that the domains are fully verified or that their existing closure states should be revoked.

## 17. Remaining work before final closure

- [ ] Verify each current D02–D06 newly added claim's `sourceRecord.reviewDecision`, source evidence envelope, and related conflict links against the exact publication report. The commit comparison proves the file delta, not the semantic quality of every new claim.
- [ ] Review the D01 legacy population strategy: determine whether a representative sample or full individual provenance pass is required; do not label 2,340 records individually audited without evidence.
- [ ] Check all D02 conflict references and the official Fleet source context without converting the official remaining-health statement into an unsupported resistance percentage.
- [ ] Review D03's four new official claims and five MyTower claims for game-version scope and consistency with the earlier closure.
- [ ] Inspect D04's 27 MyTower claims for exact source class (indexed capture, owner-provided text, or other) and verify no source-origin/status promotion occurred.
- [ ] Review all 23 D05 MyTower claims against the actual MyTower Help/Data snapshots and preserve incomplete numeric-table scope.
- [ ] Review all 16 D06 MyTower claims against the 2026-12-07 direct-route audit; separate historical indexed data from inaccessible/current routes.
- [ ] Confirm whether D05/D06 integrity JSON trailing characters and conflict-link warnings have already been addressed by a later report; otherwise submit a separate written repair request.
- [ ] Finish a final claim-level discrepancy register with explicit disposition: MATCHED, PARTIAL, SOURCE-CONFLICT, SCOPE-MISMATCH, STALE-SNAPSHOT, or NOT-ESTABLISHED.

## 18. Updated progress log

| Date | Status | Update |
|---|---|---|
| 2026-12-08 | STARTED | Owner authorization received; branch snapshots and current claim counts captured. |
| 2026-12-08 | BASELINE COMPLETE | Six GRE exports/inventories and prior GKB domain reports located. |
| 2026-12-08 | FIRST CROSS-SOURCE PASS | Source-group composition and initial D01–D06 mapping recorded. |
| 2026-12-08 | DELTA VERIFIED | Commit comparison confirms all D02–D06 post-closure claim additions; no claim files in D01–D06 were modified/removed in the compared interval. |
| 2026-12-08 | INTEGRITY ARTIFACT REVIEW | Existing integrity reports inspected; D05/D06 contain trailing literal `\\n` and fail strict JSON parsing as stored. |
| 2026-12-08 | DOMAIN-LEVEL PASS COMPLETE | Six-domain crosswalk, source-boundary findings, commit-level deltas, key conflicts, integrity-report caveats, and follow-up actions recorded. Detailed claim-by-claim legacy/new-claim reviews remain separate follow-ups. |


## 19. Closure of the authorized domain-level pass

**Disposition:** `COMPLETED WITH DOCUMENTED OPEN ITEMS`.

The authorized comparison of GKB D01–D06 against the inspected GRE and MyTower.App snapshots is complete at the domain/source-group level. The following are the main results:

- **D01:** GKB contains 2,362 claims, including 2,340 legacy records not individually reopened in the prior D01 checkpoint. GRE offers 53 structural records; MyTower's inspected source-notes folder has no dedicated D01 catalogue. Treat D01's broad legacy population as a priority for any deeper provenance audit.
- **D02:** The current population is 1,408, with seven post-closure additions verified by commit comparison. MyTower provides useful per-enemy/wave/effect documentation. Fleet Thorns remains an unresolved 85%/90% source disagreement; the official v28.3 patch-note statement is a distinct remaining-health/effectiveness statement and must not be converted into an unsupported resistance percentage.
- **D03:** The current population is 43, with nine post-closure additions verified by commit comparison. MyTower provides condition explanations and selected indexed data, but the Tournament Heat transcription contains internal row-count and Enemy Speed value discrepancies. Official claims are version-scoped to v28.0.0/v28.3.0.
- **D04:** The current population is 99, with 27 MyTower additions after the earlier closure snapshot. MyTower adds substantial player-facing mechanics detail. Owner-provided Tower Stats transcriptions are correctly distinguished from independent retrieval; Protector Thorns is explicitly retained as CONFLICTING rather than resolved.
- **D05:** The current population is 148, with 23 MyTower additions after the earlier completion snapshot. MyTower offers useful UW behavior and calculation-order references, but the numeric upgrade-table capture is explicitly incomplete. UW+ row/tier and Golden Combo disagreements remain open.
- **D06:** The current population is 28, with 16 MyTower additions after the earlier progress snapshot. The 48 base Workshop and 18 Enhancement route crosswalk is broad, but the latest direct MyTower route audit produced no readable numeric tables. The EHLS 6,000-level control is not evidence by itself of a 6,000-purchase cap.

### What this pass establishes

- The D01–D06 current claim counts are reproducible from the GKB tree at the inspected HEAD.
- The post-closure file additions for D02–D06 are explained by commit-level deltas; no D01–D06 claim files were modified or removed in that interval.
- The reviewed source types and version boundaries are distinct and must remain distinct in Samantha answers.
- Existing closures/completion reports describe earlier ingestion passes; they do not mean all mechanics are live-game verified or all numeric data is complete.
- Existing integrity reports are historical artifacts; D05/D06 strict JSON parsing currently fails due to trailing literal escaped newline characters.

### What this pass does not establish

- It does not individually re-audit all 2,340 legacy D01 records.
- It does not individually reopen every one of the 82 post-snapshot D02–D06 claims.
- It does not establish that GRE metadata declarations are runtime behavior.
- It does not establish that SDK or MyTower statements are live-game truth.
- It does not resolve the existing Fleet Thorns, Protector Thorns, Damage Reduction, UW+ tier/row, or Golden Combo conflicts.
- It does not repair any integrity report or alter any canonical claim.

### Final progress status

| Work state | Items |
|---|---|
| **Done** | Authorization, branch snapshot, claim counts, six GRE inventories, MyTower domain mapping, commit-level deltas, representative claim provenance checks, key source conflicts, integrity report syntax check, report verification |
| **Still open** | Full D01 legacy semantic/provenance audit; exhaustive claim-level review of all D02–D06 additions; detailed complete MyTower claim review; integrity report repair/regeneration |
| **Next** | Obtain separate owner authorization for whichever deeper review or repository repair is selected. No further files or claims will be changed under this completed domain-level pass. |


## 20. D01 legacy deep-audit follow-up — checkpoint 2026-12-09

- **Follow-up authorization:** Owner instruction “oke, lanjutkan” received on 2026-12-09 for the recommended D01 deep audit.
- **Scope of this checkpoint:** read-only review of the current D01 inventory, existing D01 review artifacts, the prior canonical integrity findings, targeted claim samples, and available GRE/MyTower source coverage. No canonical claim writes.
- **Current GKB HEAD inspected:** `43f906030a924e33696ad0a271b459474084cad7`.
- **D01 count at this HEAD:** 2,362 claim files.

### 20.1 Exact legacy inventory check

The current D01 tree contains:
- 2 GRE claims: `CLM-D01-GF-001` and `CLM-D01-GF-002`.
- 20 SDK claims: `CLM-D01-SDK-GF-001` through `CLM-D01-SDK-GF-020`.
- 2,340 legacy claims: `GKB-GAME-FUNDAMENTALS-0001` through `GKB-GAME-FUNDAMENTALS-2340`.

The legacy filename sequence is contiguous:
- Total files: 2,340.
- Lowest suffix: 0001.
- Highest suffix: 2340.
- Unique suffixes: 2,340.
- Missing suffixes in that range: 0.

This confirms file inventory completeness by identifier sequence. It does **not** prove semantic completeness or correctness of the claims.

### 20.2 Existing manual review coverage

The pre-existing `legacy-subject-group-review-2026-12-02.md` records a human review of all 26 subject groups surfaced by the then-current canonical integrity audit. Two groups belong to D01:

1. `economy.coins.earning-sources`
   - `GKB-GAME-FUNDAMENTALS-0026` reports the broader earning-source list from Tower Hub Gameplay.
   - `GKB-GAME-FUNDAMENTALS-0061` reports a four-source list from Tower Hub Currency.
   - The sources are different pages and the lists are not identical. This is a same-subject/source-scope review, not an exact duplicate and not proof that either page is complete. Preserve both attributed statements.

2. `milestone.tier-5.wave-60.standard-reward`
   - `GKB-GAME-FUNDAMENTALS-0230` and `GKB-GAME-FUNDAMENTALS-0231` have identical claim text, source page, table coordinates, and evidence wording.
   - The group review classifies this as `EXACT_DUPLICATE`.
   - Both records remain in canonical storage. No deletion, merge, supersession, or status change is authorized by this audit.

This prior review is limited to the 26 groups surfaced by the integrity audit. It is not an exhaustive semantic comparison of all 2,340 legacy claims.

### 20.3 Existing integrity findings scoped to D01

The historical `gre-domain-01-integrity-audit.json` was parsed and its findings filtered to `game-fundamentals/claims/`.

| Finding | D01 finding count | Unique affected claims | Interpretation |
|---|---:|---:|---|
| `PROVENANCE_COMPLETENESS` | 4,121 | 2,062 | Missing optional `publicationDate` and/or `sourceVersion` fields |
| `DATE_AND_VERSION_CONTEXT` | 2,092 | 2,092 | Applicable game version is not recorded; the audit classifies this as INFO |
| `CLAIM_SUBJECT_DUPLICATES` | 2 groups | 4 claims | The two D01 groups described above |

The 4,121 provenance findings break down into:
- Missing `publicationDate`: 2,064 findings.
- Missing `sourceVersion`: 2,057 findings.

The two provenance counts are finding counts, not necessarily unique claim counts; a single claim can carry more than one provenance warning. The 2,062 unique affected-claim figure is the union of the affected records.

**Staleness limitation:** the integrity artifact reports `sourceCount=3724` and was generated against an older repository snapshot. It is not a fresh validation run against current GKB HEAD `43f9060...`. The D01-specific findings are useful as a diagnostic baseline, but must be regenerated before they are presented as current validator output. The artifact itself reports `PASSED_WITH_WARNINGS`, zero errors, and 9,269 findings across its historical full-repository input.

### 20.4 Targeted legacy record inspection

A targeted sample was reopened from low, middle, and high portions of the legacy identifier range, including records around:
- 0001–0003: run-history fields, export instructions, and wave structure;
- 0026 and 0061: different Coin earning-source lists;
- 0100: tournament promotion/demotion rules with v25 source wording;
- 0230–0231: milestone reward duplicate pair;
- 0300, 0500, 0700: milestone, Fleet unlock and static Battle Condition statements;
- 0900: Coin sinks;
- 1000: Cash value at a specific wave;
- 1100, 1400, 1700, 1800, 1950, 2000, 2038–2043, 2050: Workshop Enhancement multiplier rows and level-specific statements;
- 2100, 2150, 2200, 2250, 2300, 2320, 2340: SDK Coin Bonus enhancement per-level cost and cumulative-spend statements.

In the targeted sample, the records retain explicit source references, retrieval/review dates, limitations, and `sourceRecord.reviewDecision=ACCEPT_AS_EXTERNAL_UNVERIFIED`; sampled verification status remains `EXTERNAL-UNVERIFIED`. The sample includes Tower Hub community pages and pinned TheTowerSDK 0.14.1 cost data. This is a targeted sample, not a census of all 2,340 records; no claim is made that every record has identical provenance quality or review metadata.

### 20.5 D01 source coverage comparison

**GRE**
- The inspected GRE export contains 53 type records: 16 named/non-generated and 37 compiler-generated/helper records.
- Relevant declarations include `StatType`, `ActiveStatsTracker`, `FTUEManager`, `GameClock`, `GameInitializer`, `GameplayUI`, `UpgradeType`, `UpgradeMultiplier`, and shared data types.
- The export is Assembly-CSharp metadata v39. It contains declarations/signatures, not method bodies or a verified game release identifier. It cannot independently prove runtime semantics or numeric behavior.

**MyTower.App**
- `Data.md` provides selected indexed data snapshots and route coverage, including Battle Conditions, Elite Spawns, and Workshop. Its own coverage statement says it is not a complete export of every generated upgrade row.
- `Help.md` is a large explanatory reference, but the inspected current document is focused primarily on Ultimate Weapons; it is not a complete Game Fundamentals reference catalogue.
- `Profile.md` describes public profiles, save synchronization, and profile comparison. These are useful tool/account-context notes, not a comprehensive D01 gameplay mechanics source.
- Therefore, MyTower has relevant fragments for D01 subjects, but the inspected files do not provide a complete independent crosswalk for all 2,340 legacy records.

### 20.6 D01 interim findings and risk classification

| Finding | Severity | Status | Required treatment |
|---|---|---|---|
| 2,340 legacy files form a contiguous ID sequence | LOW | MATCHED at inventory level | Keep count; do not equate sequence continuity with semantic validation |
| 2,062 unique D01 claims have historical provenance completeness warnings | HIGH | HISTORICAL BASELINE | Inspect affected fields claim-by-claim; distinguish optional metadata gaps from absent source evidence |
| 2,092 D01 claims lack applicable game-version metadata in historical audit | MEDIUM | HISTORICAL BASELINE | Preserve unknown version; do not infer from retrieval date or SDK readAgainstVersion |
| Coin earning-source same-subject pair | MEDIUM | PARTIAL / SOURCE-SCOPE DIFFERENCE | Preserve both source-page claims; do not force completeness or conflict |
| Milestone reward exact duplicate pair | MEDIUM | EXACT DUPLICATE IDENTIFIED | Request separate owner disposition before any canonical cleanup |
| 42 SDK assertions already reviewed (20 approve / 22 defer) | MEDIUM | REVIEWED FOR THAT BATCH | Do not reopen as unreviewed; retain all deferred evidence gaps and conflict boundaries |
| GRE 53 declarations | MEDIUM | STRUCTURAL ONLY | Do not use as runtime proof |
| MyTower D01 coverage | MEDIUM | PARTIAL | Use as source-specific corroboration only where the relevant page is actually captured |

### 20.7 D01 work state

**Completed in this follow-up**
- Current GKB HEAD and D01 inventory rechecked.
- Exact contiguous legacy ID range confirmed.
- Existing D01 checkpoint, SDK review, review manifest, duplicate dispositions, and legacy subject-group review re-read.
- All D01-specific findings in the historical integrity artifact counted and categorized.
- Two D01 subject-group cases checked against their canonical claim records.
- Targeted samples inspected across the legacy identifier range.
- GRE and MyTower D01-relevant source coverage rechecked.

**Still open**
- Full individual semantic/provenance review of all 2,340 legacy claims has **not** been completed.
- The 2,062-claim provenance-warning set needs a current per-claim field audit.
- The 2,092 missing-version records need a current per-claim scope audit.
- The exact duplicate pair `GKB-GAME-FUNDAMENTALS-0230/0231` needs owner disposition before canonical cleanup.
- The historical integrity report needs a fresh run against the current GKB tree before its findings can be called current.

**Next**
1. Build a per-claim audit ledger for the 2,340 legacy records, separating provenance completeness, applicable-version context, source scope, source-record decision, and subject overlap.
2. Prioritize records with missing source reference/evidence or ambiguous source identity before records missing only optional publication dates.
3. Reconcile the per-claim ledger against the two known D01 duplicate groups and any new subject groups discovered by semantic comparison.
4. Submit the exact duplicate pair as a separate canonical disposition request; do not alter either claim in this audit.
5. Request separate authorization before adding any new validator/workflow or changing canonical claim JSON.

## 21. Updated D01 progress log

| Date | Status | Update |
|---|---|---|
| 2026-12-09 | AUTHORIZED | Owner approved continuation of the D01 deep-audit follow-up. |
| 2026-12-09 | INVENTORY VERIFIED | Confirmed 2,362 D01 files and a contiguous 2,340-file legacy ID range. |
| 2026-12-09 | HISTORICAL FINDINGS RECOUNTED | Filtered D01 findings from the prior integrity artifact: 4,121 provenance findings and 2,092 missing-version INFO findings. |
| 2026-12-09 | DUPLICATE GROUPS RECHECKED | Re-read the two D01 legacy subject groups; one is source-scope difference, one exact duplicate pair. |
| 2026-12-09 | SOURCE COVERAGE RECHECKED | GRE structural-only and MyTower partial coverage boundaries recorded. |
| 2026-12-09 | IN PROGRESS | Full claim-by-claim audit ledger for all 2,340 legacy records remains to be built; no canonical claims changed. |
