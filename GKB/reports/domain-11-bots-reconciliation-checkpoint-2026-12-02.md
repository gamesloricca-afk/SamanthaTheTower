# Domain 11 — Bots: reconciliation checkpoint and source-node mapping blocker

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: `Assembly-CSharp.dll metadata v39` (metadata format, not a game release identifier)
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK knowledge graph: v3, generated 2026-10-15; graph read-against marker v28.3.0
- SDK bot reference fixture: `facts/v29.0.0/bots.json` and `facts/v29.0.0/bot-formulas.json`
- GKB HEAD inspected: `7b6863c6b05364b341b81cd3f2521506b29a1932`

## 1. Status

**D11 is NOT CLOSED.** Existing canonical content is populated and the earlier D11 publication reports are present, but a second review artifact named `domain-11-bots-rejected-node-map-2026-11-30.json` contains 11 APPROVE decisions whose staging IDs point to the wrong SDK graph nodes and whose claim IDs collide with existing canonical records. These decisions cannot be published or treated as valid approvals for the corresponding source assertions.

The correct source assertions are available in the pinned SDK assertion-staging object and map to graph nodes 197–207, not 457–467. The mapping discrepancy must be reconciled through the existing review/publisher path before D11 can be closed.

## 2. Inspection

### GRE — TestAccount

Reviewed:
- `GRE/2/11_bots.json` and `GRE/2/11_bots.md`
- `GRE/AUDIT/24_domain_11_bots_complete_type_inventory.md`
- `GKB/staging/gre-domain-11-bots/gre-import-report.json`
- Existing GRE staging and source references.

The export contains 42 type records. It declares:
- `BotType` and `AiState` enum member labels.
- `Bot` with 16 fields, 19 methods, and 5 properties.
- `Bots` manager with 47 fields, 58 methods, and 7 properties.
- `UserBotData` and `UserSynchronicityData` save/data-model members.

The GRE import report records 4 claims parsed/staged, 1 source, 0 conflicts, 0 invalid records, 0 unmapped domains, 0 missing sources, 0 unresolved references, 0 unknown fields, and 0 automatic approvals/writes. All four GRE candidates were classified `NEW_CANDIDATE` and published in the existing report as `CLM-D11-GRE-001` through `CLM-D11-GRE-004`.

All four GRE claims are `VERIFIED` only for the presence of declarations in the inspected metadata. They do not verify movement, cooldown, state transitions, unlock rules, upgrade costs, synchronization, or save behavior. Decoded numeric values remain candidates.

### Canonical GKB

Current Bots claim directory contains **35 files**:
- 4 GRE claims: `CLM-D11-GRE-001`–`004`.
- 31 SDK claims: `CLM-D11-SDK-001`–`031`.

Status split:
- 4 `VERIFIED` (GRE declaration presence only).
- 31 `EXTERNAL-UNVERIFIED` (pinned SDK model statements).

Current repository totals at the inspected GKB head:
- Total canonical claims: **5,263**.
- Bots domain claims: **35**.

## 3. SDK review and publication history

Pinned SDK files inspected:
- `src/data/bots/data.ts`
- `src/mechanics/bots/effective-range.ts`
- `src/mechanics/bots/compute.ts`
- `src/mechanics/bots/geometry.ts`
- `tests/data/bots.test.ts`
- `tests/data/bots-reference-values.test.ts`
- `tests/mechanics/bots-match-the-catalog.test.ts`
- `tests/mechanics/bot-formulas-match-the-game.test.ts`
- `facts/v29.0.0/bots.json`
- `facts/v29.0.0/bot-formulas.json`

Existing reviewed SDK batches:
- `domain-11-bots-01-2026-11-30.json`: 17 APPROVE decisions, published as `CLM-D11-SDK-001`–`017`.
- `domain-11-bots-02-2026-11-30.json`: 14 APPROVE and 1 DEFER decision; 14 approved claims published as `CLM-D11-SDK-018`–`031`. The deferred assertion concerns an aggregate Thunder Bot max-upgrade-level statement that does not match the per-stat ceilings in the pinned catalog/fixture.
- The archived copy of the first 17-decision file is historical duplication and is not counted as a second batch.

The SDK graph and fixture provenance are not conflated: the graph read-against marker is v28.3.0, while the supporting bot fixtures are labeled v29.0.0. Canonical SDK claims remain `EXTERNAL-UNVERIFIED`; SDK tests verify internal model consistency, not independent live-game behavior.

## 4. Rejected node-map artifact: exact reconciliation

The artifact `GKB/staging/sdk-review-batches/batches/domain-11-bots-rejected-node-map-2026-11-30.json` contains 11 APPROVE decisions, but the `stagingRecordId` values point to graph nodes 457–467. The pinned assertion-staging object contains the relevant Bots compartment at graph nodes 197–207. The decision artifact therefore does not bind those approvals to the correct staged source assertions. A corrected, separate review packet has now been staged at `GKB/staging/sdk-review-batches/batches/domain-11-bots-corrected-assertions-2026-12-02.json`. It uses the correct source IDs for nodes 199–201 and unique claim IDs `CLM-D11-SDK-032`–`034`; it does not modify or overwrite the rejected artifact.

The 11 claim IDs in that artifact also reuse `CLM-D11-SDK-001`–`011`, which already exist canonically with different subject/predicate scopes. The current publisher is append-only and will not overwrite those records. The artifact cannot be sent to the canonical publisher unchanged.

### Candidate classification after checking the correct staged nodes

| Rejected-map entry | Reconciliation against existing GKB |
|---|---|
| Bot catalog summary / five entries / stat structure | `SAME_SUBJECT_REVIEW`; existing claims 001–005 already store the atomic counts and stat-set assertions |
| Shared 31-entry base medal ladder | `SAME_SUBJECT_REVIEW`; existing claims 007–009 already store the ladder length, first cost, and step |
| Bot range amplified by tower range | `NEW_CANDIDATE` in content, but requires a corrected review envelope bound to source node 199 |
| Cooldown improves downward / upgrade floor details | `SAME_SUBJECT_REVIEW` for the universal-stat predicate; the additional floor/level details require atomic review bound to source node 200 |
| Bonus stat appears on three bots and is not universal | `NEW_CANDIDATE` in content, but requires a corrected review envelope bound to source node 201 |
| Bot+ ability catalogue and unlock cost | `SAME_SUBJECT_REVIEW`; existing claims 010–017 already cover ability count, irregular ladder, per-ability levels, and stone cost |
| Five individual bot stat-order statements | `EXACT_DUPLICATE` in meaning and content scope of existing claims 018–022 |

The correct staged assertion IDs include:
- `sdk-graph-node-000199-assertion-002` — `bot.range.amplifiedByTowerRange`.
- `sdk-graph-node-000200-assertion-002` — `bot.cooldown.improvesDownward`.
- `sdk-graph-node-000201-assertion-001` and `002` — `bot.bonus.isAUniversalBotStat=false` and `botsWithThisStat=3`.

The parent source nodes 199–201 contain additional source context and limitations. The wrong-map decisions are not used as evidence of approval for these corrected staging IDs. No new claim is published from this artifact in this checkpoint.

## 5. Source-model inconsistencies retained

1. The graph's Thunder Bot aggregate `maxUpgradeLevel=30` assertion is deferred because the pinned `BOT_UPGRADES_DATA` and v29.0.0 fixture specify per-stat ceilings; Duration and Linger are 20, Cooldown and Range are 15. Do not convert the aggregate node value into a universal per-stat cap.
2. The SDK model says Bot range is amplified by tower range; this is a source-model dependency and still needs independent live-game validation.
3. Cooldown improves downward; the SDK's source node distinguishes the upgrade-only floor from the lower floor after labs. Do not conflate these two limits.
4. The term Bonus is not semantically uniform across Golden Bot, Amplify Bot, and Bot Bot. The SDK source explicitly warns that the same field name has different effects.
5. Flame Bot has a fixed three-second duration in the SDK model and no Duration upgrade stat; its uptime is not computed from a Duration stat.
6. The SDK includes v29.0.0 Synchronicity and Bot+ context; those version labels remain fixture/source context and are not assigned as a universal applicable game version.

## 6. Provenance and validation notes

The 31 SDK claims preserve raw origin `code` and `originMappingStatus=UNMAPPED_REQUIRES_REVIEW` in their provenance. This checkpoint does not silently map the origin or change source type. The GKB Origin workflow passing at repository level does not mean the unresolved semantic origin mapping has been adjudicated.

The preserved D11 integrity audit reports 10,230 findings: 0 errors, 6,329 warnings, and 3,901 informational findings. These are audit-report totals, not D11-specific issue counts.

The subsequent GKB commit `7b6863c6b05364b341b81cd3f2521506b29a1932`, containing the current D11 canonical records, passed GKB Regression, GKB Origin, and GRE Structural Inventory. All three checks concluded `success`. This validates the current repository snapshot, not the rejected node-map artifact as a valid publication batch.

No canonical claims were changed in this checkpoint. No schema or workflow was changed. `main` was not modified.

## 7. Remaining D11 work

1. The corrected review packet for three new assertions is staged at `GKB/staging/sdk-review-batches/batches/domain-11-bots-corrected-assertions-2026-12-02.json`, using source IDs 199–201 and unique IDs 032–034.
2. Reconcile the cooldown level/floor detail with the exact source fixture and keep the upgrade-only floor separate from the lab-adjusted floor.
3. Preserve the graph-versus-catalog Thunder Bot max-upgrade discrepancy as deferred until version applicability is resolved.
4. Keep the 11 wrong-map decisions out of the publisher; their reused IDs and incorrect staging references make them unsafe to publish unchanged.
5. The generic SDK publisher workflow consumes `GKB/staging/sdk-review-batches/current/decisions.json`. That file currently contains 25 approved D17 Formulas and Calculations decisions. Temporarily replacing it for D11 would make restoration trigger the D17 publisher out of roadmap order, so the D11 packet is not sent through that shared workflow yet. Preserve the D17 active queue exactly.
6. Once the shared current queue can be used without prematurely publishing D17, run the existing assertion normalizer, controlled preview, duplicate guard, canonical publisher, and validators. Do not add a new ingestion adapter or change the schema.

**D11 remains active.** Do not move to D12 until the corrected candidate review is completed, eligible claims are published through the existing pipeline, and the remaining source gaps are recorded.
