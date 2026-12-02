# Domain 20 — Experimental and Community Knowledge: ingestion closure

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph: v3, generated 2026-10-15; readAgainstVersion v28.3.0
- GKB HEAD inspected: `3513019d320621b8ea017dfcf9ec33c436cc2192`

## 1. Closure decision

**D20 — Experimental and Community Knowledge: CLOSED FOR THIS INGESTION PASS WITH TWO INTERNAL WORDING MISMATCHES PRESERVED.**

The domain contains Dissonance metadata declarations and SDK/community-source assertions. This is not independent proof of live-game Dissonance unlocks, boost curves, or tier calculations.

## 2. Sources inspected

### GRE — TestAccount

Reviewed the pinned Experimental and Community export, companion index, structural audit, source snapshot, controlled staging preview, and publisher report.

The five GRE claims are:
- `CLM-D20-GRE-001`: 12 type records, 63 fields, 81 methods, and 24 properties.
- `CLM-D20-GRE-002`: `DissonanceManager` declaration with 12 fields, 30 methods, and 13 properties.
- `CLM-D20-GRE-003`: `DissonanceBoost` declaration with 7 fields, 15 methods, and 2 properties.
- `CLM-D20-GRE-004`: `DissonanceRemoteData` declared five-field shape: maxWave, attackBonus, defenseBonus, utilityBonus, and ultimateBonus.
- `CLM-D20-GRE-005`: `DissonanceType` enum decoded candidates None=0, Attack=1, Defense=2, Utility=3, and UltimateWeapon=4.

The GRE publisher report records 5 created, 0 skipped, and 0 rejected. The first four GRE claims are VERIFIED only for the recorded metadata declaration/shape; decoded enum assignments in GRE-005 remain EXTERNAL-UNVERIFIED.

### TheTowerSDK

Reviewed `domain-20-experimental-community-01-2026-12-01.json`:
- Source assertions: 20.
- APPROVE: 20.
- DEFER: 0.
- REJECT: 0.
- Exact duplicates: 0.
- Conflicts: 0.
- Internal wording mismatches: 2.

All 20 SDK IDs, `CLM-D20-SDK-001`–`020`, are present in canonical storage and remain EXTERNAL-UNVERIFIED.

## 3. Reconciled findings

1. The pinned SDK Dissonance model represents four selectable types: Attack, Defense, Utility, and Ultimate Weapon. The None enum member is counted separately.
2. The SDK enum assigns 0 to None before the four selectable types.
3. The pinned SDK lab catalog contains four Dissonant Echo lab entries.
4. The SDK community-guide source records Dissonance unlocking at Tier 4 and Wave 90.
5. The SDK Dissonance boost curve uses exponent 1.75.
6. The SDK lookup uses 25 as a maximum accepted tier-index boundary. This is an index boundary, not a statement that the game has 25 Dissonance tiers.
7. The SDK boost model caps wave progress at Wave 5,000; its source notes a Dissonance v28.0.3 sheet comparison.
8. The SDK maps Attack to damage, Defense to health, Utility to coins, and Ultimate Weapon to Ultimate Weapon damage.
9. The SDK maps Dissonant Echo research indexes: Utility 238, Attack 239, Defense 240, and Ultimate Weapon 241.
10. The SDK Dissonant Echo model records 0.005 (0.5%) benefit per lab level and a maximum benefit of 0.105 (10.5%).
11. The SDK tier-range model records that progress from tiers other than the current tier contributes to the current Echo calculation.

These statements are preserved as SDK catalog, community-guide, or code-model assertions; they are not promoted to VERIFIED game mechanics.

## 4. Internal wording mismatches retained

The SDK's `dissonance.echo` summary says lower tiers, while its tier-range disambiguation and code model say all other tiers, including higher tiers.

- `CLM-D20-SDK-019` records inclusion of progress from tiers above the currently evaluated tier.
- `CLM-D20-SDK-020` records exclusion of the current tier from its own Echo calculation.

The two claims remain separate and retain the wording discrepancy. The evidence does not support silently converting the model into a lower-tier-only rule.

## 5. Canonical persistence

The canonical Experimental and Community Knowledge directory contains **25 claim files**:
- 5 GRE claims: `CLM-D20-GRE-001`–`005`.
- 20 SDK claims: `CLM-D20-SDK-001`–`020`.

GRE verification distribution:
- 4 VERIFIED for metadata declarations/shapes.
- 1 EXTERNAL-UNVERIFIED decoded enum candidate.

All 20 SDK claims are EXTERNAL-UNVERIFIED. No D20 conflict record was created; the two internal wording mismatches remain documented as limitations rather than being falsely represented as competing verified facts.

## 6. Evidence boundaries and remaining gaps

1. The Dissonance unlock tier and wave are community-guide-derived SDK context, not independent in-game verification.
2. The 1.75 boost exponent, Wave 5,000 cap, and 0.5% / 10.5% Dissonant Echo values are SDK model/catalog statements; game-version applicability remains unknown.
3. The maximum tier index 25 is an SDK lookup boundary, not proof of 25 game tiers.
4. GRE declarations do not reveal the complete Dissonance runtime formula, remote configuration values, or server-side behavior.
5. GRE decoded enum values remain candidates.
6. The lower-tier versus all-other-tiers wording mismatch remains visible in claims 019 and 020.
7. The SDK's cited Dissonance v28.0.3 sheet context is preserved as source provenance, not automatically assigned as the canonical claim's applicable game version.

## 7. Validation

The saved D20 integrity audit reports `PASSED_WITH_WARNINGS`, 0 errors, 7,427 warnings, and 4,999 informational findings, but its `sourceCount` is 5,256. The current canonical tree contains 5,266 claim files. The saved D20 audit is therefore historical and is **not** represented as a fresh audit of the current tree.

The complete `npm run validate:gkb` suite previously passed in the D11 controlled SDK publisher workflow after D11 claims were generated in the publisher working tree. No fresh post-D20 validation run is currently recorded for this closure report commit; the stale audit and this gap are retained explicitly.

## 8. Canonical result

At the inspected GKB HEAD:
- Total canonical claims: 5,266.
- Experimental and Community Knowledge claims: 25.
- New claims created by this closure report: 0.

No schema change was made. Branch `main` was not modified.

**D20 ingestion pass is closed.** The D02–D20 roadmap has now been reviewed through D20 in this pass; D15 remains the outstanding publication blocker documented separately. D03–D09 closure status must be verified from their canonical reports before the overall roadmap can be marked complete.
