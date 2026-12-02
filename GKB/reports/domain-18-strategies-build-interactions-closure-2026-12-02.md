# Domain 18 — Strategies and Build Interactions: ingestion closure

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK knowledge graph: v3, generated 2026-10-15; readAgainstVersion v28.3.0
- GKB HEAD before this closure report: `1a897431df9531f3a3e9ee29c592a64bbb1ba37c`

## 1. Closure decision

**D18 — Strategies and Build Interactions: CLOSED FOR THIS INGESTION PASS WITH COMMUNITY-DERIVED MODEL LIMITATIONS DOCUMENTED.**

The reviewed claims represent the pinned SDK's build-target grammar and community-derived interaction thresholds. They do not define a native in-game build mode, prove that every combination is reachable, or constitute a universal build recommendation.

## 2. Sources inspected

### GRE — TestAccount

Reviewed the pinned Strategy Interactions export, companion index, complete structural audit, source snapshot, controlled staging preview, and publisher report.

The two GRE claims are:
- `CLM-D18-GRE-001`: 58 type records, 1,565 fields, 1,247 methods, and 235 properties.
- `CLM-D18-GRE-002`: `GlobalPresetManager` declared interface with 14 fields, 27 methods, and 4 properties. Declared members include context labels `TIER_CONTEXT`, `TOURNAMENT_CONTEXT`, and `DISSONANT_CONTEXT`, and methods for saving/selecting context presets and applying Workshop, Cards, Bots, Modules, and Guardians.

Both GRE claims are VERIFIED only for the presence of the inspected declarations. Their signatures do not establish the implementation or exact order of preset application.

GRE publisher report: 2 created, 0 skipped, 0 rejected.

### TheTowerSDK

Reviewed the pinned SDK build-target grammar, Ultimate Weapon stat catalog, and community-derived strategy threshold model. The single D18 decision packet `domain-18-strategy-01-2026-12-01.json` contains 10 assertions:
- APPROVE: 10.
- DEFER: 0.
- REJECT: 0.
- Exact duplicates: 0.
- Conflicts: 0.

All ten canonical IDs `CLM-D18-SDK-001`–`010` are present in the canonical directory and remain EXTERNAL-UNVERIFIED.

## 3. Reconciled findings

1. The SDK community-vocabulary grammar recognizes nine weapon initials for build-target shorthand. This is shorthand vocabulary, not a game-defined mode.
2. Every weapon initial in that grammar resolves to a weapon name in the SDK Ultimate Weapon stat catalog. This is a parser/catalog mapping, not proof that every combination is reachable.
3. The SDK catalog partitions all nine weapons into disjoint perma-target and quantity-target sets.
4. Four weapons in the pinned catalog have both Duration and Cooldown stats; only those four satisfy the SDK's perma-target condition.
5. The SDK perma-target definition requires both Duration and Cooldown.
6. Five weapons in the pinned catalog have a Quantity stat.
7. The SDK community-derived build-target model records module Quantity sub-stat contributions as floored rather than rounded.
8. The SDK community-derived slow-threshold model records Chrono Field's own Speed Reduction maximum as 75%.
9. The same model records an overall slow hard cap of 90% across sources.
10. The model records slow sources as multiplying rather than adding.

These are ten distinct source assertions. They remain attributed to the SDK's community-vocabulary or community-derived model and are not upgraded to verified live-game rules.

## 4. Canonical persistence

The canonical Strategies and Build Interactions directory contains **12 claim files**:
- 2 GRE claims: `CLM-D18-GRE-001`–`002`.
- 10 SDK claims: `CLM-D18-SDK-001`–`010`.

All ten approved SDK IDs are present. The ten claims have no canonical conflict relationships and no exact duplicate decisions in the reviewed packet.

## 5. Evidence boundaries and remaining gaps

1. The SDK grammar is a community shorthand format, not a game-native build mode.
2. A parsed weapon initial or stat combination is not proof that the player can currently reach that exact build.
3. The four perma-target weapons and five Quantity-target weapons are counts from the pinned SDK catalog; a newer catalog may differ.
4. Flooring of Quantity sub-stat contributions is a community-derived SDK statement, not independent runtime verification.
5. Chrono Field's 75% own-stat maximum and the 90% overall slow cap are source-model values; their version applicability is not assigned to a verified game build.
6. Multiplicative slow stacking is retained as a community-derived assertion. No independent in-game test was supplied in this ingestion pass.
7. GRE `GlobalPresetManager` declarations do not reveal the complete save/restore behavior or application order for every preset category.
8. GRE metadata v39 is a metadata format, not a public game release.

## 6. Validation

The saved D18 integrity audit predates the latest D11 publication: its `sourceCount` is 5,247, while the current canonical tree contains 5,266 claim files. Therefore that saved D18 audit is explicitly treated as historical and is **not** cited as validation of the current tree.

The complete `npm run validate:gkb` suite previously passed in the D11 controlled SDK publisher workflow after the D11 claims were generated in the publisher working tree. This closure-report commit also triggers the existing GKB PR Regression workflow, which runs consolidated GKB validation and canonical integrity audit against the current branch. Its final result is tracked by the associated GitHub Actions run; no success is claimed in advance.

## 7. Canonical result

At the inspected GKB HEAD:
- Total canonical claims: 5,266.
- Strategies and Build Interactions claims: 12.
- New claims created by this closure report: 0.

No schema change was made. Branch `main` was not modified.

**D18 ingestion pass is closed with all ten SDK statements retained as EXTERNAL-UNVERIFIED.** Next roadmap domain: D19 — Game Version History.
