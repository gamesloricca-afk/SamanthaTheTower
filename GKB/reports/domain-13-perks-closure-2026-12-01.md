# Domain 13 — Perks closure report

- Date: 2026-12-01
- Status: **REVIEWED, POPULATED, VALIDATED; DOMAIN CLOSED WITH DOCUMENTED EVIDENCE LIMITATIONS**
- Canonical branch: `GKB`
- GKB HEAD before this closure report: `f2626c25763301f46d8e2c88dd2889441df2b8e1`
- GRE branch inspected: `TestAccount`
- GRE commit: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE source: `GRE/2/13_perks.json`, blob `0dfbc592dec429c7ef46371d9c9a5e451a4fe5bc`
- GRE companion: `GRE/2/13_perks.md`, blob `45e6e7731c436015bfe7236637732654e89da8f9`
- GRE metadata label: `Assembly-CSharp.dll metadata v39` (metadata format; **not** a verified game release)
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK package manifest and Perks implementation, catalog, and tests were inspected at that exact commit.

## 1. Objective and closure decision

Complete Domain 13 by auditing the complete GRE Perks export, reconciling it with TheTowerSDK 0.14.1 and existing canonical claims, preserving conflicts and evidence limitations, publishing eligible claims through the existing ingestion pipeline, and validating canonical persistence.

**Closure decision:** the domain's available structural declarations and SDK knowledge candidates have been reviewed and represented in canonical GKB. Remaining runtime-behavior questions are explicitly documented as evidence gaps; they are not silently converted into verified game mechanics. Domain 13 is closed for the currently inspected source snapshots. Reopen it if a newer GRE snapshot, SDK version, game build, or independent runtime evidence becomes available.

This report supersedes the earlier statement in the GRE structural audit that GKB promotion had not been performed. That statement remains part of the historical source audit and is not edited in place.

## 2. Inspection — complete GRE structure

The pinned JSON contains **39 type records**, **1,984 fields**, **2,349 methods**, and **937 properties**.

Relevant Perks structure:
- `ChoicesType` (#775): 5 fields.
- Perks compiler-generated helper `<>c` (#776): 4 fields and 5 methods.
- Perks compiler-generated helper `<>c__DisplayClass97_0` (#777): 2 fields and 3 methods.
- `Perks` (#778): **72 fields, 39 methods, 4 properties**.
- `PerkPick` (#779): **2 fields, 6 methods, 2 properties**.
- Shared `Main` (#618): 946 fields, 487 methods, 62 properties; it declares a field named `perks`.
- Shared `PlayerData` (#873): 836 fields, 1,674 methods, 835 properties; Perks-related saved-data field names are separately recorded.

The other records in the 39-type export include shared Main members, compiler-generated Main coroutine/helper records, and combat-related types. They were not treated as 39 independent Perks mechanics classes. Their inclusion in this export is preserved in the structural inventory and does not justify importing unrelated combat declarations as Perks behavior.

The GRE structural audit records:
- Field type references: **0/1,984 resolved**.
- Method return type references: **2,158/2,349 resolved**.
- Method parameter type references: **911/1,163 resolved**.
- Property declarations: 937, represented through getter/setter method indices.

The complete Perks field and method inventories and the missing signature/accessor detail are represented by GRE claims `CLM-D13-GRE-001` through `CLM-D13-GRE-019`. The five latest claims (`015`–`019`) were added from the complete JSON arrays, not reconstructed from the shorter Markdown summary.

No dedicated Domain 13 record was found under `GRE/EVIDENCE/` in the inspected TestAccount tree. The domain's GRE evidence is therefore limited to the pinned metadata export, companion index, and structural audit; no absent evidence claim is inferred.

## 3. Source reconciliation

### GRE

Canonical GKB contains 19 Domain 13 GRE claim files:
- `CLM-D13-GRE-001` through `CLM-D13-GRE-019`.

They cover the structural inventory, Perks and PerkPick declarations, ChoicesType labels and decoded candidates, Perks fields and methods, selected and complete method signatures, shared Main/PlayerData Perks references, nested helper types, and decoded constant candidates.

The latest follow-up batch published:
- `CLM-D13-GRE-015`: complete 72-field Perks declaration inventory.
- `CLM-D13-GRE-016`: complete 39-method Perks signature inventory.
- `CLM-D13-GRE-017`: PlayerData Perks-related field/property/accessor declarations.
- `CLM-D13-GRE-018`: Perks nested helper declarations.
- `CLM-D13-GRE-019`: complete PerkPick method signatures.

### TheTowerSDK

The inspected package manifest reports `thetowersdk@0.14.1` at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. Perks compartment, benefit implementation, data catalog, and perk-benefit regression tests were inspected at that commit. The SDK is a third-party reference model, not an official game source.

Canonical GKB contains 112 SDK-origin Perks claims, including catalog, note, wave-bracket, and graph-derived material. The six SDK catalog publisher reports record **73 created claims** (25 + 25 + 9 + 1 + 2 + 11), with zero skipped or rejected in those reports. Earlier SDK-origin claims were already present before those six batches.

The seventh graph assertion review batch records 57 assertions:
- 38 previously published;
- 1 approved new candidate;
- 8 exact duplicates;
- 7 same-subject reviews;
- 2 conflicts;
- 1 insufficient-evidence item.

Its single new approval is retained as `EXTERNAL-UNVERIFIED`. Deferred, duplicate, conflicting, and insufficient-evidence assertions were not silently promoted.

## 4. Canonical reconciliation and result

Current canonical Perks directory contains **133 claim files**:
- 19 GRE-origin claims;
- 112 SDK-origin claims;
- 2 explicit conflict claims.

The two conflict records remain separate:
- `GKB-PERKS-0001`: code-origin source reports Perk Wave Requirement `appliedAs=multiply`.
- `GKB-PERKS-0002`: wiki-origin source reports `appliedAs=add`.

Both remain `CONFLICTING`; neither is selected as the winner. The related SDK formula variants and GRE decoded constant candidates retain their original source context and limitations.

Canonical growth from the immediately preceding baseline:
| Metric | Before | After | Net |
|---|---:|---:|---:|
| Perks canonical claim files | 128 | 133 | **+5** |

The five latest claim files are present on branch `GKB`. No changes were made to `main`.

## 5. Implementation and validation

Existing GRE staging, reviewed-claim checks, controlled preview, canonical publisher, canonical search, integrity audit, and full GKB validation were reused. No replacement ingestion infrastructure or schema change was introduced.

Latest GRE follow-up batch 03 workflow:
- Run: [46570163292](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46570163292)
- Result: **SUCCESS**; all workflow steps completed successfully.
- Publisher report: **5 created, 0 skipped, 0 rejected**.
- Canonical integrity audit: **PASSED_WITH_WARNINGS**; **0 errors**, 6,818 warnings, 4,390 informational findings.
- Canonical retrieval checks for all five new IDs: passed.
- Complete existing GKB test suite: passed.

The repository-wide warnings are retained as findings; they are not represented as errors or claimed to be fixed by this domain batch. Earlier successful checks also include the GRE structural inventory workflow and GKB origin/SDK compatibility workflow on the same integration push.

## 6. Evidence status and remaining gaps

The following limitations remain intentionally open:
1. GRE metadata v39 does not identify a game release/build.
2. The JSON contains declarations and selected decoded constant candidates, not method bodies or IL. It cannot establish runtime control flow, formulas, exact application order, side effects, or live-game behavior from method names alone.
3. Field type references are unresolved in this export. They remain explicit metadata indices and must not be guessed.
4. Decoded values such as `ULTIMATE_CHANCE`, `TRADE_OFF_CHANCE`, and wave brackets remain candidate values where their source records say so; the export alone does not prove the live rule.
5. The SDK's own `readAgainstVersion` and wiki verification dates are preserved as SDK context, not substituted for an applicable game version.
6. The Perk Wave Requirement additive-versus-multiplicative conflict remains unresolved pending stronger, independent evidence.
7. The absence of a dedicated GRE Domain 13 `GRE/EVIDENCE/` record limits corroboration beyond the metadata export and its audit.

These gaps are not reasons to fabricate claims or silently choose a conflicting source. They are the documented boundary of what the reviewed source snapshots support.

## 7. Final status

**DOMAIN 13 — PERKS: CLOSED for the inspected GRE TestAccount snapshot and TheTowerSDK 0.14.1 snapshot.**

Canonical result: **133 persisted claims**, including **5 net new GRE metadata claims** in the final follow-up batch. Validation: publisher success, canonical integrity audit with zero errors, and full GKB test suite passed. Conflicts and evidence gaps remain visible and unresolved where the sources do not support a stronger conclusion.

Next roadmap domain: **Domain 14 — Relics**.
