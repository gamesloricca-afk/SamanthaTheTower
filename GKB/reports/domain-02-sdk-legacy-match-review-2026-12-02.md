# D02 — Evidence review of legacy SDK potential text matches

- Review date: 2026-12-02
- Canonical branch: `GKB`
- SDK package: `thetowersdk@0.14.1`
- SDK repository: `TmRxJD/TheTowerSDK`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Scope: all 19 Enemies-domain groups previously classified `POTENTIAL_TEXT_MATCH` in `legacy-subject-group-review-2026-12-02.md`.

## Method

Re-opened every canonical claim record in the 19 groups and compared:
- claim text and scope;
- SDK source URL and source file;
- source blob SHA recorded in provenance;
- SDK package version and commit;
- verification status.

For each group below, the records in that group point to the same SDK source file and identical source blob SHA. All remain `EXTERNAL-UNVERIFIED`; the SDK commit is the same pinned commit listed above. This establishes shared source provenance and supports close semantic overlap, but does not alone authorize deleting or merging canonical records.

## Group-by-group findings

| Claim IDs | Subject | SDK source file | Shared source blob SHA | Review finding |
|---|---|---|---|---|
| `0119, 0699` | Boss reroll proc | `src/mechanics/enemies/drops-game-data.ts` | `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe` | Same 15% constant; one expresses it as 15%, the other as 0.15 / 15% per boss kill. |
| `0130, 0718` | Fleet reroll branch | `src/mechanics/enemies/drops-game-data.ts` | `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe` | Same 80% Fleet reroll-shard branch weight. |
| `0131, 0719` | Fleet module branch | `src/mechanics/enemies/drops-game-data.ts` | `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe` | Same 20% Fleet module-shard branch weight. |
| `0143, 0450, 0763` | Wave Skip mastery interpolation | `src/mechanics/enemies/drops-wave-context.ts` | `4354600a1602a7d9215a6955b93df6778ecf16d6` | Same linear interpolation between 1.235 and 2.85 across mastery 0–9; one record is less explicit about endpoints. |
| `0152, 0336, 0920` | Wave Skip burst correction | `src/mechanics/resource-drops/wave-skip-per-wave.ts` | `75fc123edeb18271af33a0f12b471ea226384015` | Same burst-correction inputs and denominator; one record qualifies the correction as conditional. |
| `0161, 0910` | Cells card defaults | `src/mechanics/resource-drops/card-rewards.ts` | `de914a5fbba2f19070bf16dcbed3b7c41cbe902f` | Same omitted-value defaults: flat bonus 0 and mastery multiplier 1. |
| `0206, 0780` | Elite chart tier column | `src/mechanics/enemies/elite-spawn-chance.ts` | `317a4ccca9c7c0badd3244e42f4b244e6a27cc62` | Same column index expression: 2 + (clamped tier − 1). |
| `0259, 0435` | Coin mix Basic residual | `src/mechanics/waves/spawn-type-chances-coin-mix.ts` | `57e1c6b538ced0fe714b57052e5b6118a0304c8f` | Same Basic residual expression: max(0, 100 − Fast − Tank − Ranged). |
| `0276, 0395` | More Enemies complement gate | `src/mechanics/waves/update-spawn-gate-pass.ts` | `e843373e3d1c9ad44a0cebfb7bf3d92ad8151794` | Same clamped complement probability; one record explicitly calls out the v29 third gate. |
| `0282, 0945` | Vault Coinskill multiplier | `src/mechanics/resource-drops/coin-multipliers.ts` | `8370d15b9e66835a93b3c423a198d09ad723bcf9` | Same expression: 1 + 0.05 × clamp(floor(level), 0, 3). |
| `0332, 0912` | Wave Skip spawn fraction | `src/mechanics/resource-drops/wave-skip-per-wave.ts` | `75fc123edeb18271af33a0f12b471ea226384015` | Same expected spawned-wave fraction and clamped skip chance. |
| `0341, 0475, 0966` | Fetch coin CPM fraction | `src/mechanics/resource-drops/coin-fetch.ts` | `80a572f58addbb03651df755bdb1424adca962e7` | Overlapping 0.002 / 0.2% model; one record states the full payout expression while others isolate the fraction. Preserve the more explicit scope distinction. |
| `0361, 0932` | Starter Pack coin multiplier | `src/mechanics/resource-drops/coin-iap.ts` | `c39cc0c7698c5edac436fe847b54222fe29e77bd` | Same fixed multiplier ×2. |
| `0362, 0933` | Epic Pack coin multiplier | `src/mechanics/resource-drops/coin-iap.ts` | `c39cc0c7698c5edac436fe847b54222fe29e77bd` | Same fixed multiplier ×3. |
| `0363, 0934` | Disable Ads coin multiplier | `src/mechanics/resource-drops/coin-iap.ts` | `c39cc0c7698c5edac436fe847b54222fe29e77bd` | Same fixed multiplier ×1.5. |
| `0454, 0771` | Wave Skip chance clamp | `src/mechanics/enemies/drops-wave-context.ts` | `4354600a1602a7d9215a6955b93df6778ecf16d6` | Same clamp of skip chance to [0, 1]. |
| `0458, 0777` | Boss interval clamp | `src/mechanics/enemies/drops-wave-context.ts` | `4354600a1602a7d9215a6955b93df6778ecf16d6` | Same clamp of supplied valid waves-per-boss interval to 1–10. |
| `0463, 0796` | Intro Sprint kill coin suppression | `src/mechanics/resource-drops/simulate-wave-coins.ts` | `efd5df48c692954a9d13331280c638a9e43fdcb6` | Same zero raw kill-coin behavior at or below the Intro Sprint cap. |
| `0481, 0970` | Fetch run duration formula | `src/mechanics/resource-drops/coin-fetch.ts` | `80a572f58addbb03651df755bdb1424adca962e7` | Same floored nonnegative target-wave × max(1, average-wave-seconds) / 60 expression. |

## Disposition

- All 19 groups were re-opened and their canonical records compared.
- Every group has identical pinned SDK source-file/blob provenance within the group.
- The underlying SDK implementation is shared; the claim records are separately authored and sometimes differ in specificity.
- Retain the existing `POTENTIAL_TEXT_MATCH` disposition for this report. Do not silently rewrite it to `EXACT_DUPLICATE` based only on source-blob identity.
- Keep every original claim, source reference, SDK version/commit, and verification status unchanged.
- No canonical claim was deleted, merged, overwritten, or promoted.

## Pipeline constraint

The current `canonical-publisher.mjs` is append-only for claims: it creates new files and does not overwrite existing claim IDs. The existing `canonical-provenance-amendment.mjs` is explicitly restricted to seven Domain 03 claim IDs and cannot safely amend D02. The Domain 02 GRE publish workflow is pinned to the seven-record GRE staging envelope and a one-time authorization for three specific claim IDs; it is not a generic SDK duplicate-merger.

Therefore, there is no existing supported D02 merge/amendment operation for these legacy records. Creating a new generic merge tool or widening workflow authorization would be new pipeline infrastructure and is outside this review. Preserve the current canonical records until a supported, reviewable amendment workflow exists.

## State

- Reviewed: 19/19 potential-text-match groups.
- New canonical claims: 0.
- Canonical claim edits: 0.
- Persisted artifact: this report only.
- Net canonical claim growth from this batch: 0.
