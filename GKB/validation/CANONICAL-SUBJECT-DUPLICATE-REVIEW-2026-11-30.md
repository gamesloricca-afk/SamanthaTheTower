# Canonical Duplicate-Subject Review — 2026-11-30

- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Reviewed branch snapshot:** `GKB` at `9c081e812242c6286840f3da5dea545189a8a4d4`
- **Scope:** All 26 duplicate-subject groups reported by the canonical integrity audit.
- **Method:** Compare claim text, provenance references, SDK package/version, pinned SDK commit, source blob SHA, evidence, and limitations.
- **Important:** This is a content-review report, not an in-game mechanic verification. No claim status is promoted to `VERIFIED`. No canonical claim file is deleted or rewritten by this review.

## Summary

| Classification | Groups | Decision |
|---|---:|---|
| Duplicate / same source statement | 19 | Keep one preferred canonical representation after provenance is reconciled; preserve old IDs/history and do not delete records |
| Overlapping / different granularity | 4 | Keep distinct where they add scope or detail; refine subjects to avoid misleading duplicate warnings |
| Distinct statements sharing a broad subject | 2 | Keep both; split subject labels to reflect separate formula layers/functions |
| Conflicting source reports | 1 | Preserve all claims and the open conflict |
| **Total** | **26** | |

## Enemies — reviewed groups

### 1. Fleet contribution to Normal enemy population cap

- **Claims:** `GKB-ENEMIES-0003`, `0004`, `0005`
- **Classification:** CONFLICTING, not duplicate.
- **Evidence comparison:** `0003` reports the Tower Hub search-indexed snapshot as saying Fleets do not count toward the 120 Normal enemy cap. `0004` reports a separately opened Tower Hub page copy saying Fleets do count. `0005` reports Towerstats saying Fleets count.
- **Provenance distinction:** `0003` and `0004` are different snapshots of the same Tower Hub URL, with different last-verified dates/wording. `0005` is a separate community guide and was only available as indexed search text in the recorded review.
- **Decision:** Preserve all three as `CONFLICTING` under the existing open conflict group. Do not select a winner or merge.

### 2. Boss reroll proc

- **Claims:** `0119`, `0699`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state a 15% boss reroll-shard proc in `thetowersdk@0.14.1`; same SDK commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, source file `drops-game-data.ts`, blob `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe`.
- **Preferred representation:** `0119` (retains the batch-audit provenance in addition to the pinned SDK source).
- **Decision:** Candidate for consolidation after provenance is reconciled; keep both IDs/history.

### 3. Fetch reroll count

- **Claims:** `0124`, `0711`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both describe Fetch reroll count reusing the tier-base plus rounded-lab helper used for Boss reroll shards. Same SDK commit and source blob `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe`.
- **Preferred representation:** `0124` (includes the batch-audit provenance).
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 4. Fleet reroll branch

- **Claims:** `0130`, `0718`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state an 80% Fleet reward reroll-shard branch. Same SDK commit and source blob `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe`.
- **Preferred representation:** `0130` (includes the batch-audit provenance).
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 5. Fleet module branch

- **Claims:** `0131`, `0719`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state a 20% Fleet reward module-shard branch. Same SDK commit and source blob `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe`.
- **Preferred representation:** `0131` (includes the batch-audit provenance).
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 6. Wave Skip mastery interpolation

- **Claims:** `0143`, `0450`, `0763`
- **Classification:** OVERLAP plus a duplicate pair.
- **Evidence comparison:** All cite `drops-wave-context.ts`, SDK commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, blob `4354600a1602a7d9215a6955b93df6778ecf16d6`. `0143` states the general linear-interpolation rule. `0450` gives the level 1–8 interpolation between 1.235 and 2.85 using level/9. `0763` repeats those endpoints and range in shorter wording.
- **Decision:** Keep `0143` as the general rule and `0450` as the numeric detail; `0763` is a duplicate of `0450`. Consider more specific subjects for the general rule versus numeric endpoints.

### 7. Wave Skip burst correction

- **Claims:** `0152`, `0336`, `0920`
- **Classification:** DUPLICATE / differing granularity.
- **Evidence comparison:** All cite `wave-skip-per-wave.ts`, same SDK commit and blob `75fc123edeb18271af33a0f12b471ea226384015`. All describe the multi-skip burst correction using skip chance, anchor played-base payout, chain factor, and denominator (1 + p × extra).
- **Preferred representation:** `0152` (most complete wording and retains batch-audit provenance).
- **Decision:** Candidate for consolidation; preserve all IDs/history.

### 8. Cells card defaults

- **Claims:** `0161`, `0910`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state omitted Cells Card flat bonus defaults to zero and omitted mastery multiplier defaults to one. Same SDK commit and blob `de914a5fbba2f19070bf16dcbed3b7c41cbe902f`.
- **Preferred representation:** `0161` (includes batch-audit provenance).
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 9. Fetch expected proc formula

- **Claims:** `0190`, `0338`
- **Classification:** DISTINCT FORMULA LAYERS; same broad subject is misleading.
- **Evidence comparison:** `0190` states expected procs as attempts × find chance × (1 + double-find chance), sourced to `coin-fetch.ts`, blob `80a572f58addbb03651df755bdb1424adca962e7`. `0338` gives the simulation-level expansion of attempts using target wave × clamped average wave seconds ÷ cooldown, sourced to `drops-simulation.ts`, blob `84f8548da5dc8d73a6f7432006620b137edfcaa7`.
- **Decision:** Keep both. Refine subjects to distinguish the per-attempt expected-proc formula from the run-level attempt-count expansion. Do not mark as duplicate.

### 10. Elite chart tier column

- **Claims:** `0206`, `0780`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state chart column index (2 + (clamped tier - 1)). Same SDK commit and blob `317a4ccca9c7c0badd3244e42f4b244e6a27cc62`.
- **Preferred representation:** `0206` (retains the more explicit campaign-tier wording and limitations).
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 11. Coin mix scaled share cap

- **Claims:** `0258`, `0434`
- **Classification:** OVERLAPPING SCOPE.
- **Evidence comparison:** Both cite `spawn-type-chances-coin-mix.ts`, same SDK commit and blob `57e1c6b538ced0fe714b57052e5b6118a0304c8f`. `0258` records the full transformation detail: multiply fitted Fast/Tank/Ranged shares by tier weight, round, then cap each at 64. `0434` records only the individual cap at 64.
- **Decision:** Retain `0258` as the fuller operation and consider `0434` a narrower subclaim. Refine subjects if both remain canonical; do not erase the cap detail.

### 12. Coin mix Basic residual

- **Claims:** `0259`, `0435`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state Basic share = max(0, 100 − Fast − Tank − Ranged). Same SDK commit and blob `57e1c6b538ced0fe714b57052e5b6118a0304c8f`.
- **Preferred representation:** `0259`.
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 13. More Enemies complement gate

- **Claims:** `0276`, `0395`
- **Classification:** OVERLAP / same formula with different context.
- **Evidence comparison:** Both state clamp(1 − resistance, 0, 1), same SDK commit and blob `e843373e3d1c9ad44a0cebfb7bf3d92ad8151794`. `0276` explicitly identifies it as the v29 third gate probability; `0395` states the generic More Enemies gate pass probability.
- **Decision:** The formula is duplicated at the text level, but the third-gate context in `0276` is useful. Prefer `0276` as the fuller record; preserve the context and history. No game-version verification is implied by the SDK's v29 annotation.

### 14. Vault Coinskill multiplier

- **Claims:** `0282`, `0945`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state (1 + 0.05 × clamp(floor(level), 0, 3)). Same SDK commit and blob `8370d15b9e66835a93b3c423a198d09ad723bcf9`.
- **Preferred representation:** `0282`.
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 15. Wave Skip spawn fraction formula

- **Claims:** `0332`, `0912`
- **Classification:** DUPLICATE / differing completeness.
- **Evidence comparison:** Both cite `wave-skip-per-wave.ts`, same SDK commit and blob `75fc123edeb18271af33a0f12b471ea226384015`. Both state (1 / (1 + p × max(0, expectedSkipsPerProc - 1))); `0332` also records the zero-probability/zero-extra-skips fallback of 1.
- **Preferred representation:** `0332`.
- **Decision:** Candidate for consolidation; preserve the boundary condition and both IDs/history.

### 16. Fetch coin CPM fraction

- **Claims:** `0341`, `0475`, `0966`
- **Classification:** DUPLICATE / differing granularity.
- **Evidence comparison:** All cite `coin-fetch.ts`, same SDK commit and blob `80a572f58addbb03651df755bdb1424adca962e7`. `0341` gives the full payout composition (expected Fetch coin procs × run CPM × 0.002); `0475` isolates 0.002 (0.2%); `0966` paraphrases each successful outcome as approximately 0.2% of run CPM.
- **Preferred representation:** `0341` as the broad formula, with the 0.2% detail retained in its claim/evidence.
- **Decision:** Candidate for consolidation; preserve all source evidence and IDs/history.

### 17. Starter Pack coin multiplier

- **Claims:** `0361`, `0932`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state fixed multiplier 2; same SDK commit and blob `c39cc0c7698c5edac436fe847b54222fe29e77bd`.
- **Preferred representation:** `0361`.
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 18. Epic Pack coin multiplier

- **Claims:** `0362`, `0933`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state fixed multiplier 3; same SDK commit and blob `c39cc0c7698c5edac436fe847b54222fe29e77bd`.
- **Preferred representation:** `0362`.
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 19. Disable Ads coin multiplier

- **Claims:** `0363`, `0934`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state fixed multiplier 1.5; same SDK commit and blob `c39cc0c7698c5edac436fe847b54222fe29e77bd`.
- **Preferred representation:** `0363`.
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 20. Wave Skip chance clamp

- **Claims:** `0454`, `0771`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state skip chance is clamped to [0, 1] before resource multiplier calculation. Same SDK commit and blob `4354600a1602a7d9215a6955b93df6778ecf16d6`.
- **Preferred representation:** `0454`.
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 21. Boss interval clamp

- **Claims:** `0458`, `0777`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state a valid supplied boss interval is clamped to 1–10 waves. Same SDK commit and blob `4354600a1602a7d9215a6955b93df6778ecf16d6`.
- **Preferred representation:** `0777` (explicitly names `wavesPerBoss`).
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 22. Intro Sprint kill coin suppression

- **Claims:** `0463`, `0796`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state raw kill coins are set to zero at or below the Intro Sprint zero-coin wave cap. Same SDK commit and blob `efd5df48c692954a9d13331280c638a9e43fdcb6`.
- **Preferred representation:** `0463` (more descriptive wording).
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 23. Fetch run duration formula

- **Claims:** `0481`, `0970`
- **Classification:** DUPLICATE.
- **Evidence comparison:** Both state floored nonnegative target waves × max(1, average wave seconds) ÷ 60. Same SDK commit and blob `80a572f58addbb03651df755bdb1424adca962e7`.
- **Preferred representation:** `0481`.
- **Decision:** Candidate for consolidation; preserve both IDs/history.

### 24. Legacy damage input normalization

- **Claims:** `1014`, `1081`
- **Classification:** DISTINCT FUNCTIONS; subject is too broad.
- **Evidence comparison:** Both cite `public-wave-formulas.ts`, same SDK commit and blob `94b07fa06a71cfc4ce335859d616d742948b28fb`. `1014` documents `legacyNewDmg` (floors tier, minimum Tier 1, returns 1 below Tier 10). `1081` documents `legacyPublicEnemyDmg` (floors wave and tier independently and enforces minimum 1 for each).
- **Decision:** Keep both. Refine subject labels to name the function or normalization target. Both are explicitly historical pre-v22.6 community formula references, not current live-game behavior.

## Game Fundamentals — reviewed groups

### 25. Coin earning sources

- **Claims:** `GKB-GAME-FUNDAMENTALS-0026`, `0061`
- **Classification:** DISTINCT SOURCE ENUMERATIONS / overlapping scope.
- **Evidence comparison:** `0026` cites Tower Hub Gameplay and lists enemy kills, end-of-wave payouts, daily/weekly missions, Milestones and Tournaments. `0061` cites Tower Hub Currency and lists killing non-Basic enemies, Coins/Wave upgrade, daily missions and milestones.
- **Decision:** Keep both as source-specific enumerations. They are not identical claims and may reflect different page scope or editorial coverage. Do not combine into a single exhaustive list. Consider subjects that identify the source page/context.

### 26. Tier 5 Wave 60 Standard milestone reward

- **Claims:** `GKB-GAME-FUNDAMENTALS-0230`, `0231`
- **Classification:** EXACT DUPLICATE.
- **Evidence comparison:** Claim text, source URL, source page snapshot, evidence location, source version context, limitations and sourceRecord are identical.
- **Preferred representation:** `0230` (lower claim ID; records are otherwise identical).
- **Decision:** Exact duplicate candidate. Preserve `0231` as historical/superseded record if canonical deduplication is approved; do not delete it.

## Recommended next actions

1. Keep the Fleet population-cap conflict group open and preserve all three claims.
2. For the 19 duplicate groups, create a controlled deduplication change: retain preferred claims, preserve all provenance, and mark redundant records `SUPERSEDED` with explicit forward references to the retained claim. Do not delete canonical records.
3. For overlapping/distinct groups, refine subjects or retain both claims with a short scope distinction; do not supersede useful narrower facts.
4. Re-run the canonical integrity audit after any claim-file change and inspect the remaining subject warnings.
5. Keep all SDK-derived claims `EXTERNAL-UNVERIFIED`; this review does not validate SDK behavior against the live game.

## Validation status

- **Source records inspected:** all 52 claim files in the 26 groups.
- **Canonical claim files modified by this review:** none.
- **Schema modified:** no.
- **Live-game mechanics tested:** no.
- **Audit report status:** based on the read-only CI report for the reviewed GKB snapshot; this review document itself must be validated by the repository's existing checks before merge.
