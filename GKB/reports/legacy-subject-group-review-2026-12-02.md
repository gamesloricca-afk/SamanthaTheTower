# Legacy canonical subject-group review — 2026-12-02

## Scope and baseline

- Repository: `gamesloricca-afk/SamanthaTheTower`
- Target branch: `GKB`
- Reviewed snapshot: `a32450ad9618dfe8c11a1a4f55acb62a576e33a4`
- Baseline canonical claims: 5,256
- Scope: the 26 legacy subject groups identified by the canonical integrity audit, spanning Enemies and Game Fundamentals.
- Review method: direct inspection of each referenced canonical JSON claim's subject, claim text, verification status, applicable game version, provenance, and existing relationships.
- This is a review disposition, not an automated semantic-duplicate verdict.

## Group dispositions

| # | Subject | Claim IDs | Disposition | Rationale |
|---:|---|---|---|---|
| 1 | Fleet contribution to Normal enemy population cap | GKB-ENEMIES-0003, 0004, 0005 | CONFLICT | Tower Hub indexed snapshot says Fleets do not count; opened Tower Hub copy and Towerstats say they do. Preserve all source-specific reports. |
| 2 | Boss reroll proc | GKB-ENEMIES-0119, 0699 | POTENTIAL_TEXT_MATCH | Same SDK 0.14.1 source file and 15% value, expressed as 15% and 0.15. |
| 3 | Fetch reroll count | GKB-ENEMIES-0124, 0711 | SAME_SUBJECT_REVIEW | Both describe a shared tier-plus-rounded-lab helper; wording and scope differ. |
| 4 | Fleet reroll branch | GKB-ENEMIES-0130, 0718 | POTENTIAL_TEXT_MATCH | Both report the SDK's 80% Fleet reward reroll-shard branch. |
| 5 | Fleet module branch | GKB-ENEMIES-0131, 0719 | POTENTIAL_TEXT_MATCH | Both report the SDK's 20% Fleet reward module-shard branch. |
| 6 | Wave Skip mastery interpolation | GKB-ENEMIES-0143, 0450, 0763 | POTENTIAL_TEXT_MATCH | Same linear interpolation model and endpoint values; descriptions vary in precision. |
| 7 | Wave Skip burst correction | GKB-ENEMIES-0152, 0336, 0920 | POTENTIAL_TEXT_MATCH | Same SDK correction structure and denominator; source-context wording varies. |
| 8 | Cells card defaults | GKB-ENEMIES-0161, 0910 | POTENTIAL_TEXT_MATCH | Same defaults: omitted flat bonus = 0 and omitted mastery multiplier = 1. |
| 9 | Fetch expected proc formula | GKB-ENEMIES-0190, 0338 | SAME_SUBJECT_REVIEW | One states the expected-proc expression; the other expands it into the simulation's wave-time/cooldown calculation. |
| 10 | Elite chart tier column | GKB-ENEMIES-0206, 0780 | POTENTIAL_TEXT_MATCH | Same chart-column index formula. |
| 11 | Coin mix scaled share cap | GKB-ENEMIES-0258, 0434 | SAME_SUBJECT_REVIEW | One includes rounding after tier weighting and the cap; the other states only the cap. |
| 12 | Coin mix Basic residual | GKB-ENEMIES-0259, 0435 | POTENTIAL_TEXT_MATCH | Same Basic residual formula. |
| 13 | More Enemies complement gate | GKB-ENEMIES-0276, 0395 | POTENTIAL_TEXT_MATCH | Same clamped complement probability; one explicitly labels the v29 third gate. |
| 14 | Vault Coinskill multiplier | GKB-ENEMIES-0282, 0945 | POTENTIAL_TEXT_MATCH | Same level-flooring, clamp, and 5% multiplier formula. |
| 15 | Wave Skip spawn fraction formula | GKB-ENEMIES-0332, 0912 | POTENTIAL_TEXT_MATCH | Same expected spawned-wave fraction formula. |
| 16 | Fetch coin CPM fraction | GKB-ENEMIES-0341, 0475, 0966 | POTENTIAL_TEXT_MATCH | Same 0.002 / 0.2% run-coins-per-minute factor, with varying explanatory detail. |
| 17 | Starter Pack coin multiplier | GKB-ENEMIES-0361, 0932 | POTENTIAL_TEXT_MATCH | Both report fixed SDK multiplier ×2. |
| 18 | Epic Pack coin multiplier | GKB-ENEMIES-0362, 0933 | POTENTIAL_TEXT_MATCH | Both report fixed SDK multiplier ×3. |
| 19 | Disable Ads coin multiplier | GKB-ENEMIES-0363, 0934 | POTENTIAL_TEXT_MATCH | Both report fixed SDK multiplier ×1.5. |
| 20 | Wave Skip chance clamp | GKB-ENEMIES-0454, 0771 | POTENTIAL_TEXT_MATCH | Same clamp to [0, 1]. |
| 21 | Boss interval clamp | GKB-ENEMIES-0458, 0777 | POTENTIAL_TEXT_MATCH | Same supplied waves-per-boss interval clamp to 1–10. |
| 22 | Intro Sprint kill coin suppression | GKB-ENEMIES-0463, 0796 | POTENTIAL_TEXT_MATCH | Same zero raw kill-coin behavior at or below the Intro Sprint cap. |
| 23 | Fetch run duration formula | GKB-ENEMIES-0481, 0970 | POTENTIAL_TEXT_MATCH | Same floored nonnegative target-wave × minimum-one-second average-wave-time formula. |
| 24 | Legacy damage input normalization | GKB-ENEMIES-1014, 1081 | SAME_SUBJECT_REVIEW | Related legacy public-wave formula helpers, but one describes tier normalization and the other floors wave and tier independently. |
| 25 | economy.coins.earning-sources | GKB-GAME-FUNDAMENTALS-0026, 0061 | SAME_SUBJECT_REVIEW | Different Tower Hub pages list overlapping but non-identical earning-source sets. Preserve source-specific page claims; do not infer completeness or force a conflict. |
| 26 | milestone.tier-5.wave-60.standard-reward | GKB-GAME-FUNDAMENTALS-0230, 0231 | EXACT_DUPLICATE | Claim text, subject, and Tower Hub source reference are identical. No version distinction is recorded. |

## Summary

- POTENTIAL_TEXT_MATCH: 19 groups
- SAME_SUBJECT_REVIEW: 5 groups
- CONFLICT: 1 group
- EXACT_DUPLICATE: 1 group
- Total: 26 groups

## Recommended handling

1. Do not delete or merge any records based solely on this report.
2. Preserve all three Fleet population-cap claims and their conflicting source statements.
3. Preserve both Coin earning-source claims because they refer to different Tower Hub pages and non-identical enumerations.
4. Preserve both legacy damage normalization claims pending inspection of their exact source methods and intended input contracts.
5. For SDK potential text matches, retain each record's SDK package/version, commit, source file, evidence, and limitations. If later consolidated, provenance must be combined without upgrading verification status or changing the claim's scope.
6. Review the exact duplicate pair GKB-GAME-FUNDAMENTALS-0230/0231 for a non-destructive canonical duplicate disposition. Do not mark either SUPERSEDED unless a reviewer-approved replacement relationship is justified; exact duplication alone is not evidence of supersession.

## Implementation status

- EXTRACTED: 26 subject groups from the integrity audit.
- REVIEWED: all referenced claim records listed above were inspected from branch GKB.
- STAGED: this review disposition is recorded in this report.
- VALIDATED: pending repository regression workflow after report commit.
- PUBLISHED/PERSISTED: no canonical claim record was modified in this review batch. This report is a persisted audit artifact only if its commit and subsequent branch state are verified.

## Limitations

This review is scoped to the 26 legacy groups surfaced by the current audit. It is not a full semantic comparison of all 5,256 claims. The classification POTENTIAL_TEXT_MATCH is a human review queue, not proof that claims are interchangeable. No live-game behavior is inferred from SDK declarations.
