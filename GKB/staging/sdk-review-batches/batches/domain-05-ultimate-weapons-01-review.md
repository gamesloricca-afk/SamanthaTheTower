# Domain 05 — Ultimate Weapons: General catalog and damage rules review

- Review date: 2026-11-30
- Canonical branch: `GKB`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`
- Scope: graph nodes 000067–000072; 18 assertions

## Inspection basis

GRE Domain 05 export: `GRE/1/05_ultimate_weapons.json` (70 type records: 33 named and 37 helper/compiler-generated records). GRE Domain 05 audit and interaction recheck establish metadata declarations and getter/handler interfaces, not native method bodies or runtime order.

The canonical domain registry includes `ultimate-weapons`, but no canonical `GKB/domains/ultimate-weapons/claims/` folder existed at review start. `GKB/ULTIMATE_WEAPONS_MECHANICS.md` is a draft marked Pending Owner Approval. Its legacy labels such as Supported/Verified are not canonical verification statuses and were not imported automatically.

The pinned SDK source includes:
- `src/knowledge/compartments/ultimate-weapons.ts`
- `src/data/ultimate-weapons/stones.data.ts`
- `src/data/ultimate-weapons/stats.ts`
- `src/mechanics/effective-paths/ultimate-weapons.ts`
- `tests/data/uw-catalog-vs-knowledge.test.ts`
- `tests/data/ultimate-weapon-reference.test.ts`
- `tests/mechanics/effective-paths-ultimate-weapons.test.ts`

The reference-data test compares more than 1,400 catalog upgrade values and costs against the Effective Paths reference data (the test asserts at least 1,400 comparisons). This supports the pinned SDK catalog's internal consistency, not independent live-game parity.

## Reconciliation

| Classification | Count | Disposition |
|---|---:|---|
| EXACT_DUPLICATE | 0 | None in this six-node batch |
| VERSION_VARIANT | 0 | No version-scoped alternate values |
| SAME_SUBJECT_REVIEW | 2 | Duplicate stat-name count and base-stat count retained as separate source assertions; no second claim |
| POTENTIAL_TEXT_MATCH | 0 | None |
| CONFLICT | 0 | No canonical conflict group created in this batch |
| NEW_CANDIDATE | 15 | All 15 approved as source-scoped claims |
| INSUFFICIENT_EVIDENCE | 1 | Renamed-stat count held due SDK map/comment discrepancy |
| **Total** | **18** | **15 approved; 3 deferred** |

## Approved canonical claims

- `CLM-D05-UW-001`: SDK catalog contains nine named Ultimate Weapons.
- `CLM-D05-UW-002`: wiki-cited total unlock cost is 9,705 Stones.
- `CLM-D05-UW-003`: SDK catalog calculates 423,792 Stones to max all stats, excluding unlock costs.
- `CLM-D05-UW-004`: wiki-cited per-run UW toggle limit is 40.
- `CLM-D05-UW-005`: three base upgradeable stats per UW.
- `CLM-D05-UW-006`: nine distinct base UW stat names.
- `CLM-D05-UW-007`: two UWs lack a Cooldown upgrade stat (Spotlight and Chain Lightning in the SDK catalog).
- `CLM-D05-UW-008`: lower Cooldown is better.
- `CLM-D05-UW-009`: the wiki-cited UW damage formula includes a Core Module multiplier.
- `CLM-D05-UW-010`: ordinary critical damage is already included in the UW damage result.
- `CLM-D05-UW-011`: the damage formula contains separate Critical and Super Critical factors.
- `CLM-D05-UW-012`: Ultimate Crit uses Workshop Critical Factor, per the wiki-cited statement.
- `CLM-D05-UW-013`: Ultimate Crit does not apply to percentage-based damage, per the wiki-cited statement.
- `CLM-D05-UW-014`: four catalog stat entries per UW comprise three base stats plus one UW+ stat.
- `CLM-D05-UW-015`: four UWs have an upgradeable Duration stat.

All approved claims are `EXTERNAL-UNVERIFIED`; none establishes current live-game behavior by itself.

## Deferred assertions and source discrepancy

- Node 000068 assertion 005 and node 000071 assertion 001 both record `renamedStatCount = 2`. The explicit `ULTIMATE_WEAPON_STAT_NAME_MAP` has two entries, while the same SDK file's statNaming summary/comment says three names differ. Hold the count pending source reconciliation.
- Node 000071 assertion 003 records `baseStatsPerWeapon = 3` from the wiki; it is the same base-stat count already recorded by node 000068 assertion 001 from the catalog. Preserve both source predicates, do not duplicate.
- The catalog's four entries per weapon are not four base stats: the fourth entry is the UW+ stat. This distinction is retained.

## Remaining gaps

- No live-game runtime test was available for the general UW rules.
- The 40-toggle limit remains wiki-sourced.
- The Ultimate Crit card percentage-damage exclusion and Workshop Crit Factor source remain wiki-sourced; the Effective Paths helper is a model, not runtime proof.
- The UW+ catalog assertions are deferred to the UW+ subdomain review.

## Next priority

Review individual UW catalog nodes 000073–000081 against the exact stone ladders, per-weapon stat names, and existing tests before publishing per-weapon values.

## Publication and validation

- Publisher workflow: `46441977319` — **SUCCESS**.
- Canonical publisher summary: **15 created, 0 skipped, 0 rejected**.
- All 15 claim files `CLM-D05-UW-001..015` were verified on branch `GKB`.
- The workflow ran the full canonical validation step successfully before committing the batch.
- Canonical claim count increased by 15; the dedicated `ultimate-weapons` claim folder now exists.
