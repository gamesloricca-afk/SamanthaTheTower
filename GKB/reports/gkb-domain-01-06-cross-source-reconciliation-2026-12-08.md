# GKB D01–D06 Cross-Source Reconciliation — Progress Register

- **Work ID:** `GKB-DOMAIN-01-06-CROSS-SOURCE-RECONCILIATION-001`
- **Authorization:** Authorized by project owner on 2026-12-08
- **Status:** IN PROGRESS — baseline inventory captured; cross-source semantic reconciliation underway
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

- Build a domain-by-domain crosswalk from canonical GKB claim IDs to GRE evidence records and MyTower.App sections.
- Check whether the cited sources support the same predicate, unit, version, and scope—not merely whether they mention the same subject.
- Re-open existing conflict and deferred registers for D01–D06 and verify that MyTower/GRE evidence has not been incorrectly treated as conflict resolution.
- Compare prior integrity and publish reports with current claim inventories, recording stale-snapshot/count differences.
- Separate coverage gaps from verification gaps. A subject may be documented while its live behavior remains unverified.

## 7. Planned work

1. Complete D01 crosswalk: fundamentals, stats, initialization/tracking, game speed and version/context boundaries.
2. Complete D02 crosswalk: enemy types, enemy status/effects, damage reduction, waves/spawns and the canonical enemy-mechanics reference.
3. Complete D03 crosswalk: condition catalogue/effects, levels/labs, farm/tournament contexts, Heat/Overheat and Dissonance.
4. Complete D04 crosswalk: damage pipeline, Tower/Card/Bot/UW interactions, status effects, formulas, and cross-domain claim routing.
5. Complete D05 crosswalk: all nine UW systems, UW+ declarations/upgrades, unlock/stone tables, and open UW conflicts.
6. Complete D06 crosswalk: Workshop upgrade catalog, levels/costs/discounts, multi-buy, respec, presets and runtime gaps.
7. Produce a discrepancy register with severity, affected claim IDs, source references, recommended disposition, and whether owner authorization is needed.
8. Produce final per-domain status and an overall reconciliation conclusion.
9. Verify this report and its links against the repository after each material checkpoint.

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
