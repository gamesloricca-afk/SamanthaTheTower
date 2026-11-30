# Domain 04 — Combat Mechanics: Damage Formula and Critical Stats review

- Review date: 2026-11-30
- Canonical branch before batch: `GKB`
- Canonical HEAD before batch: `d2d46b42b3b27df787c8e284b6c20737876440b6`
- Canonical claims before batch: 3,886 total; 24 in `combat-mechanics`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`

## Scope

Reviewed all 20 assertions in graph nodes 000086–000090: Berserker, Super Tower, Critical Chance, Critical Factor, and Super Critical Multiplier. Compared them with current canonical Combat Mechanics coverage and the existing Cards and Masteries records. The review keeps the SDK's raw source origins and upstream verification labels as provenance only.

## Reconciliation

| Classification | Count | Disposition |
|---|---:|---|
| EXACT_DUPLICATE | 0 | No exact duplicate assertion identified |
| VERSION_VARIANT | 0 | No version-scoped alternative value identified |
| SAME_SUBJECT_REVIEW | 3 | Berserker bonus increment vs total multiplier; Critical Chance 100% and over-100% scope |
| POTENTIAL_TEXT_MATCH | 0 | No text-only similarity promoted |
| CONFLICT | 0 | The Critical Chance assertions are ambiguous, not proven contradictory |
| NEW_CANDIDATE | 16 | 2 approved in Combat Mechanics; 14 deferred to Cards and Masteries or Workshop |
| INSUFFICIENT_EVIDENCE | 1 | Internal catalog-description boolean retained as validation metadata, not a mechanic claim |

## Approved claims

- `CLM-D04-DMG-001`: The SDK knowledge entry records Berserker as additive outside the multiplicative damage product. Status: `EXTERNAL-UNVERIFIED`.
- `CLM-D04-DMG-002`: The SDK knowledge entry records Berserker's total multiple at cap as ×8. Status: `EXTERNAL-UNVERIFIED`.

The source graph records the +7 bonus multiple separately from the ×8 total multiple. Those are distinct quantities and were not merged. Neither claim is promoted to live-game VERIFIED.

## Deferred work

- Berserker catalog cap and mastery cap/gate: Cards and Masteries.
- Super Tower card/mastery scope and its 0.35 Ultimate Weapon factor: Cards and Masteries.
- Critical Chance workshop maximum and level count, Critical Factor curve and level count, Super Critical Multiplier values: Workshop.
- Critical Chance's 100% maximum versus the claim that values above 100% matter: held as SAME_SUBJECT_REVIEW pending clarification of the two source quantities.

## Evidence reviewed

- `src/knowledge/compartments/combat.ts` at the pinned SDK commit: DAMAGE_FORMULA and Berserker assertions (lines 95–105, 126–127, 339–355).
- SDK graph records `sdk-graph-node-000086-assertion-001..006`, `000087-assertion-001..003`, `000088-assertion-001..004`, `000089-assertion-001..004`, and `000090-assertion-001..003`.
- Existing canonical claims in `combat-mechanics` and the two current `cards-and-masteries` claims.

## Validation and publication

This is the review disposition. The existing generic SDK controlled-publisher workflow will publish only the two explicitly approved source-scoped claims, then run all canonical validators and verify the persisted files. No claim is counted as persisted before that verification.

## Next priority

Continue Domain 04 with the remaining Attack/projectile assertions (nodes 000296–000301), then review the remaining relevant combat/survival nodes. Domain 04 remains active.
