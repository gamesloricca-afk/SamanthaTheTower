# Domain 04 — Combat Mechanics: Enemy Heat-up, Health Regen, and Lifesteal review

- Review date: 2026-11-30
- Canonical branch: `GKB`
- Canonical HEAD before batch: `fb43e97c7d62692a2843ee4e74b062e4028eb777`
- Canonical claims before batch: 3,913 total; 51 in `combat-mechanics`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`

## Scope

Reviewed all eight assertions in graph nodes 000092–000094: Enemy heat-up, Health Regen, and Lifesteal. Compared the heat-up factor with the earlier Enemy heat-up assertion in node 000084, and checked the pinned SDK combat knowledge compartment.

## Reconciliation

| Classification | Count | Disposition |
|---|---:|---|
| EXACT_DUPLICATE | 0 | No exact duplicate promoted |
| VERSION_VARIANT | 0 | No version-scoped alternative value identified |
| SAME_SUBJECT_REVIEW | 1 | Enemy heat-up factor 1.04 repeats the same subject/value with a different predicate from node 000084; deferred to Enemies |
| POTENTIAL_TEXT_MATCH | 0 | No text-only match promoted |
| CONFLICT | 0 | No competing values identified |
| NEW_CANDIDATE | 7 | 4 approved; 3 deferred to Enemies or Workshop |
| INSUFFICIENT_EVIDENCE | 0 | Source assertions are identifiable; all remain externally unverified |

## Approved claims

- `CLM-D04-SV-010`: Health Regen applies per second.
- `CLM-D04-SV-011`: Health Regen cannot exceed maximum health.
- `CLM-D04-SV-012`: Lifesteal scales with damage dealt.
- `CLM-D04-SV-013`: Lifesteal is independent of maximum health.

All four are `EXTERNAL-UNVERIFIED`; they record the SDK's wiki-cited statements, not controlled live-game results.

## Deferred items

- Enemy heat-up's 1.04 per-hit factor and compounding statement are deferred to Enemies. The factor overlaps node 000084's 1.04 assertion; preserve both source predicates and do not duplicate the claim.
- Health Regen and Lifesteal workshop level counts are deferred to Workshop.

## Evidence reviewed

- `src/knowledge/compartments/combat.ts` at the pinned SDK commit:
  - Enemy heat-up: lines 498–523
  - Health Regen: lines 528–546
  - Lifesteal: lines 553–571
- SDK graph records `sdk-graph-node-000092-assertion-001..002`, `000093-assertion-001..003`, and `000094-assertion-001..003`.

## Remaining gaps

- Enemy heat-up is not independently runtime-tested and remains assigned to Enemies for domain review.
- Health Regen and Lifesteal statements are wiki-sourced; their exact current-game behavior remains unverified.
- Workshop maxima and level counts remain deferred.

## Next priority

Continue Domain 04 with Tower nodes 000097–000105, preserving the unresolved Protector Thorns 30% versus 60% source disagreement.
