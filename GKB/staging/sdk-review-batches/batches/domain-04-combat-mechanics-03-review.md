# Domain 04 — Combat Mechanics: Damage Reduction assertion review

- Review date: 2026-11-30
- Canonical branch: `GKB`
- Canonical HEAD before this batch: `e3090b79664b8b45df85248f2ba7ce0a562eac1b`
- Canonical claims before batch: 3,884 total; 22 in `combat-mechanics`
- SDK: `thetowersdk@0.14.1`
- SDK source commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`

## Scope and method

Reviewed all 24 assertions in SDK graph nodes 000084, 000085, 000091, 000095, and 000096 that touch Defense %, Defense Absolute, or adjacent hard-cap/eHP material. Compared them with the current 22 canonical Combat Mechanics claims, including DR-001 through DR-008, Land Mine claims, and SDK CM claims 001–004 and 006–011. Checked the pinned SDK source implementation and knowledge compartment. SDK assertions remain source evidence, not automatic proof of live-game behavior.

## Reconciliation

| Classification | Count | Disposition |
|---|---:|---|
| EXACT_DUPLICATE | 3 | Keep repeated 98% cap occurrences as corroborating source locations; do not create duplicate claims |
| VERSION_VARIANT | 0 | No version-scoped alternative value identified in this sub-batch |
| SAME_SUBJECT_REVIEW | 3 | Defer count/order statements already covered by the existing open Damage Reduction ordering review |
| POTENTIAL_TEXT_MATCH | 0 | No separate text-only match promoted |
| CONFLICT | 0 | No new conflicting value found; existing CNF-D04-DR-001 remains open |
| NEW_CANDIDATE | 18 | 2 approved in Combat Mechanics; 16 deferred to the correct domain or a later subtopic |
| INSUFFICIENT_EVIDENCE | 0 | No candidate was silently promoted from insufficient source evidence |

## Approved source-scoped claims

- `CLM-D04-DR-009`: The pinned SDK defines a 98% Defense Percent cap and clamps its helper input to 0–98. Status: `EXTERNAL-UNVERIFIED`.
- `CLM-D04-DR-010`: The SDK knowledge compartment records the wiki-cited statement that Defense Absolute applies per hit. Status: `EXTERNAL-UNVERIFIED`.

Neither claim establishes current live-game parity. No applicable game version is assigned.

## Deferred items

- Critical Factor base and maximum, Berserker maximum, and Defense Percent workshop maximum: defer to Attack / Workshop / Cards and Masteries domain review as appropriate.
- Enemy heat-up: defer to Enemies.
- Three assertions about reductions outside the cap and their order: retain as source positions already represented by `CLM-D04-DR-003` and `CLM-D04-DR-005`; preserve the disagreement with `CLM-D04-DR-004` and keep `CNF-D04-DR-001` OPEN.
- Defense Absolute workshop level count: defer to Workshop.
- Wall, Shockwave, Thorns, Orbs, Free Upgrade Chance, and Game Speed: defer to their own later domain/subtopic reviews.
- eHP formula assertion: defer to Domain 17, Formulas and Calculations.

## Evidence reviewed

- `src/mechanics/combat/damage-reduction.ts` at the pinned SDK commit, lines 31–37: `DEFENSE_PERCENT_MAX = 98` and the clamped Defense % helper.
- `src/knowledge/compartments/combat.ts` at the pinned SDK commit, lines 487–491: Defense Absolute workshop metadata and wiki-cited per-hit/order assertions.
- SDK graph source assertions `sdk-graph-node-000084-assertion-001..006`, `000085-assertion-001..003`, `000091-assertion-001..003`, `000095-assertion-001..010`, and `000096-assertion-001..002`.
- Existing canonical claims `CLM-D04-DR-001` through `CLM-D04-DR-008`.

## Validation and publication

This file records the review disposition. Canonical publication and validators are delegated to the existing generic SDK controlled-publisher workflow after the current decisions file is updated. No claim is counted as persisted until the workflow report and canonical files are verified on `GKB`.

## Remaining active gap

The exact live-game order of mitigation layers remains unresolved. `CNF-D04-DR-001` stays OPEN; no winning source is selected.
