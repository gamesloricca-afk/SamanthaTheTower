# Domain 02 — SDK legacy-match and review-queue reconciliation

- Review date: 2026-12-02
- Repository: `gamesloricca-afk/SamanthaTheTower`
- Canonical branch: `GKB`
- Source branch: `TestAccount`
- SDK: `thetowersdk@0.14.1`
- SDK release commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK release commit date: 2026-11-06
- Canonical snapshot before this report: 5,256 claim files; Enemies 1,394

## 1. Scope and source identity

Reviewed the 19 legacy `POTENTIAL_TEXT_MATCH` groups in the previous legacy-subject review, the five `SAME_SUBJECT_REVIEW` groups, the existing Fleet population-cap conflict, and the exact-duplicate milestone pair.

The SDK package manifest at the pinned release commit reports version 0.14.1. The SDK source references inspected for the legacy groups point to that same release commit. No second SDK version was mixed into this review.

## 2. Nineteen legacy potential-text-match groups

All claims below remain source-scoped `EXTERNAL-UNVERIFIED` statements. For each pair/group, the records point to the same SDK package version and commit, and the same source blob within that group. The review found no evidence that these pairs are SDK version variants.

| Subject | Canonical claim IDs | Source implementation | Review outcome |
|---|---|---|---|
| Boss reroll proc | `GKB-ENEMIES-0119`, `0699` | `drops-game-data.ts`, blob `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe` | Same 15% SDK proc assertion; wording differs on per-boss-kill context |
| Fleet reroll branch | `0130`, `0718` | `drops-game-data.ts`, same blob | Same 80% branch assertion |
| Fleet module branch | `0131`, `0719` | `drops-game-data.ts`, same blob | Same 20% branch assertion |
| Wave Skip mastery interpolation | `0143`, `0450`, `0763` | `drops-wave-context.ts`, blob `4354600a1602a7d9215a6955b93df6778ecf16d6` | Same interpolation model; some records state the endpoints and level range explicitly |
| Wave Skip burst correction | `0152`, `0336`, `0920` | `wave-skip-per-wave.ts`, blob `75fc123edeb18271af33a0f12b471ea226384015` | Same multi-skip correction terms; phrasing granularity differs |
| Cells card defaults | `0161`, `0910` | `card-rewards.ts`, blob `de914a5fbba2f19070bf16dcbed3b7c41cbe902f` | Same zero/one default behavior |
| Elite chart tier column | `0206`, `0780` | `elite-spawn-chance.ts`, blob `317a4ccca9c7c0badd3244e42f4b244e6a27cc62` | Same column-index formula |
| Coin mix Basic residual | `0259`, `0435` | `spawn-type-chances-coin-mix.ts`, blob `57e1c6b538ced0fe714b57052e5b6118a0304c8f` | Same residual formula |
| More Enemies complement gate | `0276`, `0395` | `update-spawn-gate-pass.ts`, blob `e843373e3d1c9ad44a0cebfb7bf3d92ad8151794` | Same clamped complement probability |
| Vault Coinskill multiplier | `0282`, `0945` | `coin-multipliers.ts`, blob `8370d15b9e66835a93b3c423a198d09ad723bcf9` | Same 5%-per-level, level-0-to-3 formula |
| Wave Skip spawn fraction | `0332`, `0912` | `wave-skip-per-wave.ts`, same blob | Same expected spawn-fraction formula |
| Fetch coin CPM fraction | `0341`, `0475` | `coin-fetch.ts`, blob `80a572f58addbb03651df755bdb1424adca962e7` | Same 0.002 SDK estimate |
| Starter Pack coin multiplier | `0361`, `0932` | `coin-iap.ts`, blob `c39cc0c7698c5edac436fe847b54222fe29e77bd` | Same x2 SDK pack multiplier |
| Epic Pack coin multiplier | `0362`, `0933` | `coin-iap.ts`, same blob | Same x3 SDK pack multiplier |
| Disable Ads coin multiplier | `0363`, `0934` | `coin-iap.ts`, same blob | Same x1.5 SDK pack multiplier |
| Wave Skip chance clamp | `0454`, `0771` | `drops-wave-context.ts`, same blob | Same clamp to [0,1] |
| Boss interval clamp | `0458`, `0777` | `drops-wave-context.ts`, same blob | Same valid-interval clamp to 1–10 |
| Intro Sprint kill coin suppression | `0463`, `0796` | `simulate-wave-coins.ts`, blob `efd5df48c692954a9d13331280c638a9e43fdcb6` | Same zero-kill-coin condition at/below the SDK cap |
| Fetch run duration formula | `0481`, `0970` | `coin-fetch.ts`, same blob | Same floored-wave-count and minimum-seconds duration calculation |

### Additional implementation context

- `waveSkipSpawnFraction` clamps skip chance to [0,1], uses `extra = max(0, expectedSkipsPerProc - 1)`, and returns `1 / (1 + p × extra)` when both p and extra are positive; otherwise it returns 1.
- The separate Wave Skip income helper models linear skipped income plus a burst correction using previous total payout, anchor played-base payout, chain factor and denominator `1 + p × extra`. It is not interchangeable with the context resource-multiplier helper.
- `simulateFetchDrops` computes attempts from target waves, clamped average wave duration and cooldown; expected procs then multiply by find chance and `(1 + doubleFindChance)`. The separate Fetch coin estimator uses the SDK's 0.002 CPM fraction, which its source comment labels community/wiki-derived.
- Fleet 80% reroll and 20% module branches are separate outcomes. The SDK separately models 5% per module type; do not merge these into one generic Fleet drop probability.
- Coin mix scaled-share cap group `GKB-ENEMIES-0258` / `0434` remains a `SAME_SUBJECT_REVIEW` item (not included in the 19 above): one record includes rounding and the 64 cap, while the other states the cap only.

## 3. Five same-subject review groups

| Subject | Claim IDs | Reconciliation |
|---|---|---|
| Fetch reroll count | `GKB-ENEMIES-0124`, `0711` | Both call the same SDK helper path: Fetch reroll count delegates to the Boss tier-base plus rounded-lab helper. Same implementation; retain both historical records pending the established duplicate-disposition workflow. |
| Fetch expected proc formula | `GKB-ENEMIES-0190`, `0338` | Same model. The more detailed record expands attempts into targetWave × clamped averageWaveSeconds ÷ cooldownSeconds; not a different game mechanic. |
| Coin mix scaled share cap | `GKB-ENEMIES-0258`, `0434` | Same helper. One record includes round(base × tierWeight) and min(64, …); the other records only the 64 cap. Preserve the extra precision in the broader record. |
| Legacy damage input normalization | `GKB-ENEMIES-1014`, `1081` | Distinct functions in the same historical public-wave formula file. `legacyNewDmg` floors tier, enforces Tier 1 minimum and returns 1 below Tier 10; `legacyPublicEnemyDmg` floors wave and tier independently and enforces minimum 1 for each. Not duplicates and not a conflict. Both are explicitly historical pre-v22.6 community formulas. |
| `economy.coins.earning-sources` | `GKB-GAME-FUNDAMENTALS-0026`, `0061` | Different Tower Hub pages enumerate different source sets. Preserve the page-specific statements; do not synthesize a union or declare conflict without additional evidence. |

## 4. Existing conflict and exact duplicate

- Fleet contribution to Normal enemy population cap remains a source conflict across `GKB-ENEMIES-0003`, `0004`, and `0005`. This review did not adjudicate it.
- `GKB-GAME-FUNDAMENTALS-0230` and `0231` remain the exact duplicate pair identified in the previous report. No record was deleted or rewritten.

## 5. D02 SDK graph review queue

The pinned SDK assertion staging artifact for this run reports 1,618 assertions across 320 graph nodes. Staging is not canonical publication.

Existing reviewed D02 batches show:
- Batches 01–04: 25 explicit approvals each (100 approvals).
- Final review: 21 records; one APPROVE and 20 DEFER.
- The approved final-review assertion is `CLM-D02-SDK-EN-101`, which preserves `shippedCoinWeightEstimate = 2.1364014175432753` separately from `measuredAverageCoinWeight = 2.14` (`CLM-D02-SDK-EN-054`). Both remain `EXTERNAL-UNVERIFIED`.
- Canonical files `CLM-D02-SDK-EN-001` through `CLM-D02-SDK-EN-101` are present in the current GKB tree.

The 20 DEFER decisions are intentionally not promoted:
1. One qualitative measured-mix characterization lacks independent dataset/parity evidence.
2. Two Vault tech-tree stat indices are cross-domain internal identifiers.
3. Two Protector lab research indices require Research-domain mapping.
4. Four `isFleetEnemy=false` flags are low-value catalog classifications without distinct gameplay behavior.
5. Fleet targetable-since-v28.3 belongs in Game Version History.
6. Seven duplicate/corroboration assertions are already represented by canonical enemy type/count/cap/coin-decay claims.
7. Two assertions describe SDK catalog coverage gaps, not missing in-game mechanics.
8. One `enemy.boss.spawnCap=10` assertion is semantically ambiguous between simultaneous cap and boss-wave interval.

No deferred record was promoted or silently reclassified.

## 6. Canonical disposition and state

- Legacy groups inspected: 26/26 (19 potential text matches, five same-subject reviews, one conflict group, one exact-duplicate group).
- D02 SDK graph assertion decisions: 101 APPROVE, 20 DEFER across the recorded batches.
- SDK release provenance: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- New canonical claims created by this review: 0.
- Existing canonical claim files changed: 0.
- Conflicts adjudicated: 0.
- Destructive deduplication performed: 0.
- Canonical claim count remains 5,256 total; Enemies remains 1,394.

The report is a reconciliation artifact. It does not claim that the SDK's modeled behavior is independently verified in the live game.

## 7. Remaining D02 gaps

1. Preserve and investigate the Fleet/Normal cap conflict using source-level evidence that can distinguish simultaneous population cap from category slot accounting.
2. Keep historical public-wave formulas explicitly version-scoped and separate from current formulas.
3. Do not promote account/save-derived enemy mix calibrations as universal constants.
4. Continue comparing GRE evidence and SDK assertion staging against canonical claims for genuinely new facts; avoid republishing the 101 already persisted D02 SDK assertions.
5. No claim from this reconciliation justifies marking D02 complete while the Fleet cap conflict and relevant deferred evidence remain unresolved.
