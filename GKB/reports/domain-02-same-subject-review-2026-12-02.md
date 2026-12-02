# D02 — Same-subject review of legacy SDK claim groups

- Review date: 2026-12-02
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Canonical branch: `GKB`

## Scope

This report deepens the Domain 02 same-subject review groups identified in the legacy subject-group audit. Four Enemies groups were re-opened at both the canonical claim and exact SDK source level.

## Findings

### 1. Fetch reroll count — `GKB-ENEMIES-0124`, `0711`

- Source: `src/mechanics/enemies/drops-game-data.ts`
- Source blob: `8425bcb6ede1b9b4c426ef0f06967eb37e8fd9fe`
- SDK implementation:
  - `getFetchRerollShardCount(tier, labBenefit)` returns `getBossRerollShardCount(tier, labBenefit)`.
  - `getBossRerollShardCount` adds the tier base to the rounded finite reroll-shards lab benefit.
  - The tier is floored and clamped to the supported campaign tier range before selecting the base.
- Disposition: `SAME_SUBJECT_REVIEW`, with high-confidence semantic overlap. The claims describe the same helper delegation, one at a higher level and one in calculation terms.
- Do not merge automatically; keep both source records intact until a supported D02 amendment workflow exists.

### 2. Fetch expected proc formula — `GKB-ENEMIES-0190`, `0338`

- `0190` source: `src/mechanics/resource-drops/coin-fetch.ts`, blob `80a572f58addbb03651df755bdb1424adca962e7`.
- `0338` source: `src/mechanics/enemies/drops-simulation.ts`, blob `84f8548da5dc8d73a6f7432006620b137edfcaa7`.
- SDK implementation:
  - Expected procs = attempts × find chance × (1 + double-find chance).
  - Attempts = target wave × clamped average wave seconds ÷ max(1, cooldown seconds).
  - `simulateFetchDrops` uses the expanded expression and then applies loot outcome weights.
- Disposition: `SAME_SUBJECT_REVIEW`. These are related but not interchangeable records: one states the generic proc expectation; the other expands the simulation's time/cooldown input calculation. Keep both.

### 3. Coin mix scaled share cap — `GKB-ENEMIES-0258`, `0434`

- Source: `src/mechanics/waves/spawn-type-chances-coin-mix.ts`
- Source blob: `57e1c6b538ced0fe714b57052e5b6118a0304c8f`
- SDK implementation:
  - `scaledSpawnShare(base, weight)` returns `Math.min(64, Math.round(base * weight))`.
  - Fast, Tank, and Ranged shares are each calculated through this helper.
  - Basic is then the nonnegative residual: `Math.max(0, 100 - fast - tank - ranged)`.
- Disposition: `SAME_SUBJECT_REVIEW`. Claim 0258 includes the rounding/tier-weight context and the 64 cap; claim 0434 isolates the cap. One is a narrower sub-assertion of the other, not a separate implementation. Preserve the narrower record as provenance/context until a supported amendment is available.

### 4. Legacy damage input normalization — `GKB-ENEMIES-1014`, `1081`

- Source: `src/mechanics/waves/reference/public-wave-formulas.ts`
- Source blob: `94b07fa06a71cfc4ce335859d616d742948b28fb`
- SDK implementation:
  - `legacyNewDmg(tier)` floors tier, enforces a minimum of Tier 1, and returns a tier-dependent attenuation factor.
  - `legacyPublicEnemyDmg(wave, tier, tournament)` independently floors wave and tier and enforces a minimum of 1 for each before evaluating the legacy formula.
- Disposition: `SAME_SUBJECT_REVIEW`, but these are distinct functions and contracts. Do not merge them. Also preserve the SDK's explicit documentation that these are legacy community-reference formulas, not live calculator output.

## Reconciliation totals for this review

- SAME_SUBJECT_REVIEW groups inspected: 4.
- High-confidence overlapping helper/sub-assertion: 2 (Fetch reroll count; Coin mix scaled share cap).
- Distinct but related formula scopes: 2 (Fetch expected procs; legacy damage input normalization).
- Canonical claim changes: 0.
- New canonical claims: 0.

## Pipeline and publication decision

The existing canonical publisher rebuilds and appends explicitly approved claims; it does not overwrite existing claim IDs. The existing provenance amendment adapter has a hard-coded Domain 03-only allowlist. The existing Domain 02 GRE publish workflow is bound to its pinned GRE candidate envelope and exact authorized claim IDs. None of these is a supported mechanism for amending or consolidating these legacy SDK claim records.

No schema, adapter, or workflow changes were made. All source-specific records, SDK version/commit references, and `EXTERNAL-UNVERIFIED` statuses remain unchanged.

## Remaining D02 same-subject item

The Fleet/Normal enemy population-cap conflict remains a separate source conflict, not a duplicate group. Preserve the conflicting source claims without choosing a winner.
