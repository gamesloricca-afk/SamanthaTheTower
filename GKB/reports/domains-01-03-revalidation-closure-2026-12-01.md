# Domains 01–03 — Revalidation and Closure Register

- **Review date:** 2026-12-01
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Canonical branch:** `GKB`
- **GKB HEAD at the prior revalidation snapshot:** `4251834d36770aa76a611f2a69cd13535a2302fc`
- **D02 follow-up publisher:** workflow run `46588470865` SUCCESS; publication commit `1cfbbb3bea9e2eb719e11cc559b14dea62db23f0`.
- **GKB HEAD before this closure-report refresh:** `dc53b39629cc7b337c158bc04c955f175d2f936a`.
- **GRE source branch / HEAD:** `TestAccount` / `d1918c66c4a2d88656800515ef648124816680ec`
- **Supporting SDK:** `thetowersdk@0.14.1`
- **SDK commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## 1. Final status

| Domain | Canonical claims | Review result | Decision |
|---|---:|---|---|
| D01 — Game Fundamentals | 2,362 | 42 atomic SDK assertions disposed; 20 APPROVE, 22 DEFER; 2 GRE declarations published | **CLOSED WITH DOCUMENTED EVIDENCE GAPS** |
| D02 — Enemies | 1,394 | 121 SDK assertions disposed; 101 APPROVE, 20 DEFER; 5 GRE declarations published and 1 GRE candidate deferred | **CLOSED WITH DOCUMENTED EVIDENCE GAPS** |
| D03 — Battle Conditions | 34 | 46 SDK assertions disposed; 31 APPROVE, 15 DEFER; 2 GRE declarations published, 2 GRE candidates deferred, 1 official v28.0.0 claim published | **CLOSED WITH DOCUMENTED EVIDENCE GAPS** |

This register supersedes earlier staging summaries and review notes that still show a pending or open state. Those files remain as historical records of their original review checkpoints; their earlier status is not the current domain disposition.

## 2. D01 — Game Fundamentals

### Reconciliation and persistence

Canonical directory: `GKB/domains/game-fundamentals/claims/`

- Persisted claims: **2,362**
  - 2 GRE claims: `CLM-D01-GF-001`–`CLM-D01-GF-002`
  - 20 SDK claims: `CLM-D01-SDK-GF-001`–`CLM-D01-SDK-GF-020`
  - 2,340 pre-existing canonical claims.
- All 42 atomic SDK assertions have explicit dispositions: **20 APPROVE, 22 DEFER, 0 REJECT, 0 PENDING**.
- The 10 complete SDK node summaries were also reviewed. The four new Attack Speed records were persisted; 16 approved IDs already existed and were correctly skipped by the no-overwrite publisher.
- Final SDK review: `GKB/staging/sdk-domain-01-review/2026-12-01.md`.
- GRE publisher report: `GKB/reports/gre-domain-01-publish-report.json` (2 created, 0 skipped, 0 rejected).
- SDK publisher report: `GKB/reports/sdk-domain-01-publish-report.json` (4 created, 16 skipped, 0 rejected).

### Remaining gaps retained

- Game Speed per-speed modifier lookup remains DEFER / INSUFFICIENT_EVIDENCE: the inspected SDK source has no implementation body, lookup table, or test establishing the behavior.
- Protector Thorns penalty retains the 30% versus 60% source disagreement; no winner selected. The issue is routed to Combat Mechanics.
- eHP and Health Workshop table assertions remain routed to their respective domains.
- Duplicate/corroborating assertions remain in staging rather than being republished as duplicate canonical claims.
- SDK-derived claims remain source-scoped and `EXTERNAL-UNVERIFIED`; SDK verification labels are not promoted to Samantha verification.

**Decision:** D01 is closed for the inspected GRE TestAccount and TheTowerSDK 0.14.1 snapshots. The 22 deferred assertions have explicit dispositions and are not publishable on the evidence currently recorded.

## 3. D02 — Enemies

### Reconciliation and persistence

Canonical directory: `GKB/domains/enemies/claims/`

- Persisted claims: **1,394**
  - 6 GRE claims: `CLM-D02-EN-001`–`CLM-D02-EN-006`
  - 101 SDK claims: `CLM-D02-SDK-EN-001`–`CLM-D02-SDK-EN-101`
  - 1,287 pre-existing canonical claims.
- GRE review log: 7 decisions — **6 APPROVE, 1 DEFER**. The additional approved declaration is `CLM-D02-EN-006`. The deferred DamageReductionResult declaration is already represented by `CLM-D04-DR-006`; it was not duplicated.
- GRE publication reports:
  - `GKB/reports/gre-domain-02-publish-report.json`: 3 created.
  - `GKB/reports/gre-domain-02-publish-report-2026-12-01.json`: 2 created, 3 skipped, 0 rejected.
  - `GKB/reports/gre-domain-02-followup-publish-report-2026-12-01.json`: 1 created (`CLM-D02-EN-006`), 5 skipped, 0 rejected.
- SDK review batches 01–04 plus final-review contain 121 unique decisions: **101 APPROVE, 20 DEFER, 0 REJECT, 0 PENDING**.
- The 101 approved SDK claims are present in the canonical directory.
- `CLM-D02-EN-006` records 17 Enemy status/crowd-control field declarations (`shocked`, `shockStack`, `burnStack`, `burnTime`, `knockbackEndTime`, `knockbackBool`, `poisoned`, `poisonTime`, `poisonCount`, `flashbangMissChance`, `stunTime`, `fearedTime`, `shockwaveTime`, `stunEffectiveness`, `countedKnockback`, `countedStun`, `countedSlow`). The claim is VERIFIED only as a GRE metadata declaration; field types are unresolved and no runtime behavior, units, effect eligibility, stacking, or order is asserted. The 20 deferred assertions have explicit reasons in `GKB/staging/sdk-review-batches/batches/domain-02-enemies-final-review.json`.
- GRE structural inventory: 31 type records (21 named, 10 generated/helper), 387 fields, 244 methods, 37 properties. The inventory is complete for the inspected JSON artifact.

### Remaining gaps and conflicts retained

- The metadata export establishes declarations and signatures, not runtime execution. Enemy growth curves, attack cadence, stun eligibility/duration/decay/immunity, damage formulas/order, mini-boss chance/drop curves, remote-config values, and spawn distributions remain unestablished without method-body, configuration, or reproducible runtime evidence.
- The structural inventory records 103 decoded constant candidates. These values and units are not promoted to verified mechanics.
- The four GKB-ready declaration categories identified in the GRE audit have now been dispositioned: enemy type and damage-source labels, MiniBossController declarations, and Enemy status/effect fields are persisted; DamageReductionResult fields remain deferred because the same subject is already represented by `CLM-D04-DR-006`.
- GRE field type references are unresolved in the export (0/387 resolved); unresolved method parameter references remain unresolved rather than guessed.
- Fleet Thorns resistance disagreement remains preserved. The canonical SDK claim `CLM-D02-SDK-EN-090` remains `CONFLICTING`; no source is selected as the winner.
- Cross-domain identifiers and catalog-only flags remain deferred rather than being forced into Enemies.

### Publication and validation

- Explicit GRE Domain 02 publisher workflow run **46574306397**: SUCCESS.
- Its workflow verifies five GRE claims, 101 SDK claims, the Enemies domain search result count of 1,393, and the Fleet Thorns conflicting status.
- The older GRE evidence README and staging manifest retain their original checkpoint content. Their statements that only three GRE claims were published or that later candidates were unpublished are historical and superseded by the reports and canonical tree above.

**Decision:** D02 is closed for the inspected source snapshots. All declaration-level candidates identified as GKB-ready in GRE Audit 03 have now been either published or explicitly deferred as a cross-domain duplicate. No additional distinct declaration candidate remains eligible from this reviewed source set. The remaining gameplay questions require method bodies, live configuration, independent measurements, or runtime evidence. New implementation evidence, independent measurements, or a later pinned SDK/game snapshot may reopen the domain.

## 4. D03 — Battle Conditions

### Reconciliation and persistence

Canonical directory: `GKB/domains/battle-conditions/claims/`

- Persisted claims: **34**
  - 2 GRE metadata claims: `CLM-D03-BC-001`–`CLM-D03-BC-002`
  - 1 official v28.0.0 release-note claim: `CLM-D03-BC-003`
  - 31 SDK claims: `CLM-D03-SDK-BC-001`–`CLM-D03-SDK-BC-031`
- GRE review: 2 approved and 2 cross-domain deferred.
- SDK review: 46 assertions — **31 APPROVE, 15 DEFER, 0 REJECT, 0 PENDING**.
- Seven SDK provenance records (`CLM-D03-SDK-BC-024`–`030`) were amended without changing claim semantics or verification statuses.
- Official Overheat evidence was published as `CLM-D03-BC-003`.
- Final closure report: `GKB/reports/domain-03-battle-conditions-final-closure-2026-12-01.md`.

### Origin compatibility exception

The pinned SDK graph contains 70 raw `origin: "game"` occurrences. The SDK TypeScript `ClaimOrigin` declaration includes `game`, but the SDK JSON Schema enum does not. The 70-occurrence graph/schema mismatch remains a repository-wide compatibility issue.

The already-recorded domain-scoped exception is retained: the two node 000315 assertions stay excluded and DEFER; their raw origin is not rewritten; no source type is inferred; and no SDK schema or Samantha schema is changed. This closes D03's ingestion/review scope only. It does **not** claim that the global SDK graph/schema mismatch is fixed.

### Remaining evidence gaps

- Complete current live Battle Conditions catalogue, exact effects/values, activation-wave semantics, stacking, and later-version changes remain unverified.
- The 15 deferred SDK assertions remain deferred for their recorded reasons.
- Tournament and BattleHistory declarations remain routed to their appropriate domains.

**Decision:** D03 remains CLOSED WITH DOCUMENTED EVIDENCE GAPS under the accepted scope exception. The historical recheck report that said OPEN predates the final closure decision and is superseded by the final closure report and this register.

## 5. Canonical validation and safety

At the pre-report GKB HEAD `4251834d36770aa76a611f2a69cd13535a2302fc`:

- GKB PR Regression workflow run **46583983237**: SUCCESS.
- GRE Structural Metadata Inventory workflow run **46583983279**: SUCCESS.
- GKB Origin and SDK Compatibility workflow run **46583983240**: workflow SUCCESS. The underlying SDK graph/schema compatibility finding remains recorded as unresolved; workflow success is not described as a schema-validation pass.
- No schema changes were made.
- No canonical claims were added to `main`; all canonical data remains on `GKB`.

## 6. Final disposition

**D01, D02, and D03 are CLOSED WITH DOCUMENTED EVIDENCE GAPS.**

No additional claim from the reviewed and approved candidate sets is awaiting publication. Deferred, conflicting, cross-domain, duplicate, and insufficient-evidence items remain preserved with their original provenance and context. Reopen a domain only when new independent evidence, a new GRE source snapshot, or a separately pinned SDK/game version materially changes the evidence base.

Net new canonical claims from this revalidation cycle: **+1** (`CLM-D02-EN-006`). The report records the final reviewed state; no unsupported gameplay behavior is added.
