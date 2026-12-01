# Domain 03 — Battle Conditions: Final Closure Report

- **Status:** CLOSED WITH DOCUMENTED EVIDENCE GAPS
- **Closure date:** 2026-12-01
- **Canonical repository / branch:** `gamesloricca-afk/SamanthaTheTower` / `GKB`
- **GKB HEAD inspected:** `ca1ca3ab1d555773082fbeb5cde38ece9de9d036`
- **GRE source:** `TestAccount` / `d1918c66c4a2d88656800515ef648124816680ec`
- **SDK:** `thetowersdk@0.14.1`
- **SDK source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## 1. Closure decision

Domain 03 is closed for this ingestion pass. The available in-scope GRE declarations, reviewed SDK assertions, and additional official v28.0.0 Overheat evidence have been reconciled. All eligible Domain 03 claims are persisted on canonical branch `GKB`. The remaining assertions are deliberately deferred with recorded reasons, not silently discarded or promoted.

The user explicitly accepted the limited Domain 03 exception for SDK raw origin `game`: keep the affected node 000315 assertions excluded from publication and DEFER, retain the global schema/declaration incompatibility as an unresolved technical issue, and do not change the schema. This is a scoped closure decision, not a resolution of the global SDK origin mismatch.

Closure does not mean that every Battle Conditions mechanic or current live-game value is known or verified.

## 2. Final canonical inventory

The current canonical directory `GKB/domains/battle-conditions/claims/` contains **34 claim files**:

| Provenance group | Persisted claims | IDs |
|---|---:|---|
| GRE metadata | 2 | `CLM-D03-BC-001`–`CLM-D03-BC-002` |
| Official game release notes | 1 | `CLM-D03-BC-003` |
| TheTowerSDK | 31 | `CLM-D03-SDK-BC-001`–`CLM-D03-SDK-BC-031` |
| **Total** | **34** | |

The third non-SDK claim, `CLM-D03-BC-003`, was published after the earlier 33-claim recheck. It records official Tech Tree Games v28.0.0 Overheat unlock and tournament-condition statements, version-scoped to v28.0.0.

Verification statuses in the final 34 files:
- 5 `VERIFIED`: two GRE metadata-declaration claims, two official v28.0.0 Dissonance milestone claims, and the official v28.0.0 Overheat claim.
- 29 `EXTERNAL-UNVERIFIED`: SDK-scoped implementation/community statements.

No SDK claim was promoted merely because the SDK labels an assertion verified.

## 3. GRE review

The GRE Domain 03 export was reviewed at the pinned TestAccount source commit. Its JSON contains 48 type records (34 named/non-generated and 14 generated/helper records), with 592 fields, 673 methods, and 210 properties in the structural inventory.

Four GRE candidate records were reviewed:
- 2 approved and persisted: `CLM-D03-BC-001` (Heat/Overheat metadata declarations) and `CLM-D03-BC-002` (Dissonance metadata declarations).
- 2 deferred as cross-domain material: Tournament league/ticket/attempt/leaderboard/prize declarations are reserved for Economy and Progression; BattleHistoryEntry is reserved for later domain-by-domain decomposition.

The GRE metadata does not establish runtime behavior, current condition catalogues, condition values/effects, activation semantics, stacking, or formulas. Metadata format v39 is not treated as a game version.

## 4. SDK reconciliation

The SDK review manifest records 46 assertions:
- 31 APPROVE — all 31 published as `CLM-D03-SDK-BC-001` through `CLM-D03-SDK-BC-031`.
- 15 DEFER — retained with explicit reasons in their review batches.
- 0 REJECT.
- 0 PENDING.

The six reviewed publication batches persisted all 31 approved SDK claims. The 15 deferred assertions comprise internal/aggregate metadata, redundant or overlapping values, unresolved source-version context, and the two affected node 000315 assertions. They are not treated as missing approvals or silently promoted.

The provenance amendment report confirms claims 024–030 were amended:
- 7 amended.
- 0 rejected.
- 0 claim semantics changed.
- 0 verification statuses changed.

Claims 024–030 now identify the pinned SDK implementation source and retain the v29 source-comment / v28.3.0 graph-context mismatch as provenance limitations. Their status remains `EXTERNAL-UNVERIFIED`.

## 5. Additional official evidence and publication

The official Tech Tree Games v28.0.0 patch notes were reviewed and imported through the reviewed-source publication route:
- Claim: `CLM-D03-BC-003`.
- Publisher report: `GKB/reports/domain-03-official-overheat-publish-report.json`.
- Outcome: 1 created, 0 skipped, 0 rejected, 0 exact semantic duplicates rejected.
- Claim scope: Wave 4500 Overheat panel reveal; later normal-tier Enemy Skip Decay activation; and the four tournament Overheat conditions described in the v28.0.0 notes.
- Status: `VERIFIED`, scoped strictly to v28.0.0 historical official release-note evidence.

This closes the previously identified route gap for the official Overheat statements. It does not establish later-version behavior or the complete current condition catalogue.

## 6. Origin/schema exception

The SDK graph contains 70 raw `game` origin occurrences. The inspected JSON Schema rejects this value while the TypeScript declaration accepts it. Domain 03 node 000315 is affected.

Disposition for this domain:
- Keep the two affected assertions DEFER and unpublished.
- Preserve raw source values and original decision history.
- Do not modify the JSON Schema or rewrite source origins.
- Record the global compatibility issue as unresolved technical debt outside this domain's accepted publication scope.

The domain is closed with this explicit exception; the global origin/schema issue is not reported as fixed.

## 7. Validation and persistence

The latest inspected GKB HEAD is `ca1ca3ab1d555773082fbeb5cde38ece9de9d036`.

On that exact commit:
- GKB PR Regression workflow run `46583632617`: **SUCCESS**.
- Consolidated GKB validation step: **SUCCESS**.
- Canonical integrity audit step: **SUCCESS**.
- GKB origin compatibility self-test: **SUCCESS**.
- TypeScript origin declaration parser tests: **SUCCESS**.
- Source origin mapping self-test: **SUCCESS**.
- SDK JSON Schema dialect inspection: **SUCCESS**.
- Actual SDK knowledge graph validation step: **SUCCESS**.

The successful workflow steps do not mean the known 70-occurrence schema/declaration mismatch has been resolved; the conflict remains explicitly recorded as above.

The final tree at this GKB HEAD contains 34 JSON claim files in the Battle Conditions canonical claims directory. No schema changes were made and no changes were made to `main`.

## 8. Remaining evidence gaps

The following are retained for future evidence-driven updates, not blockers to closing this ingestion pass:

1. The complete current live Battle Conditions catalogue and exact values/effects are not established by the reviewed GRE metadata or pinned SDK alone.
2. Later-version changes to Overheat and tournament conditions are not established by the v28.0.0 patch notes.
3. Activation-wave semantics, stacking, and all runtime behavior remain incompletely evidenced.
4. The 15 deferred SDK assertions remain deferred for their recorded reasons; node 000315 remains under the accepted schema-origin exception.
5. GRE Tournament and BattleHistory declarations remain assigned to their appropriate future domains rather than being misclassified as Battle Conditions mechanics.

## 9. Final disposition

**Domain 03 — Battle Conditions: CLOSED WITH DOCUMENTED EVIDENCE GAPS.**

Final persisted canonical count: **34 claims**. Eligible reviewed knowledge has been published and the current GKB regression validation passes. No further Domain 03 claim is promoted from the reviewed source set without new independent evidence. Future discoveries may reopen the domain through the normal evidence review and publication process.

**Next roadmap priority: Domain 04 — Combat Mechanics.**
