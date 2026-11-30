# Domain 04 — Combat Mechanics: Attack and Projectile assertion review

- Review date: 2026-11-30
- Canonical branch before batch: `GKB`
- Canonical HEAD before batch: `5d18b7c24ca552c64ef310fa66e091dc1b1d5723`
- Canonical claims before batch: 3,888 total; 26 in `combat-mechanics`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`

## Scope

Reviewed all 26 assertions in SDK graph nodes 000296–000301: Rend Armor, Rapid Fire, Bounce Shot, Damage per Meter, Slow Aura, and Multishot. Cross-checked the SDK attack knowledge compartment, normalized projectile constants, and current canonical Combat Mechanics coverage.

## Reconciliation

| Classification | Count | Disposition |
|---|---:|---|
| EXACT_DUPLICATE | 7 | Node 000301 repeats Bounce Shot, Rapid Fire, and Rend Armor assertions already represented in nodes 000296–000298; preserve the repeated code/data provenance without creating duplicate claims |
| VERSION_VARIANT | 0 | No alternate version-scoped values identified |
| SAME_SUBJECT_REVIEW | 1 | Bounce Shot perk-ceiling boolean is derived from the separate 8 and 14 target assertions; retain but do not create a redundant claim |
| POTENTIAL_TEXT_MATCH | 0 | No text-only match promoted |
| CONFLICT | 0 | No competing values identified in this sub-batch |
| NEW_CANDIDATE | 18 | 16 approved; 2 deferred (Rapid Fire workshop-stat inventory and SDK data-normalization metadata) |
| INSUFFICIENT_EVIDENCE | 0 | All retained source assertions are source-identifiable; their live-game status remains unverified |

## Approved source-scoped claims

- `CLM-D04-AT-001`–`004`: Rend Armor workshop chance, multiplier-per-stack value, max stack, and multiplicative-stacking statement.
- `CLM-D04-AT-005`–`007`: Rapid Fire chance, duration, and rate multiplier.
- `CLM-D04-AT-008`–`011`: Bounce Shot chance, base target ceiling, perk target ceiling, and range.
- `CLM-D04-AT-012`: Damage per Meter scales with distance (SDK reference model only).
- `CLM-D04-AT-013`: Slow Aura reduces enemy attack speed (wiki-cited source statement).
- `CLM-D04-AT-014`–`016`: Multishot normalized chance, maximum targets, and minimum targets.

All new claims are `EXTERNAL-UNVERIFIED`. No SDK graph verification label was mapped to Samantha `VERIFIED`.

## Duplicate and deferred handling

- Seven repeated values in node 000301 are retained as source occurrences and deferred from separate publication; they do not create additional canonical claim IDs.
- Bounce Shot's perkRaisesTheTargetCeiling boolean is retained as a derived summary of the 8-target and 14-target assertions; no redundant boolean claim is created.
- Rapid Fire's three separate Workshop stats count is deferred to Workshop.
- The oracle-fraction versus WORKSHOP_DATA-percent convention is SDK normalization metadata, not a game mechanic; it is not published as canonical game knowledge.

## Evidence reviewed

- `src/knowledge/compartments/attack.ts` at the pinned SDK commit:
  - Rend Armor: lines 90–130
  - Rapid Fire: lines 134–149
  - Bounce Shot: lines 153–196
  - Damage per Meter: lines 205–218
  - Slow Aura: lines 220–230
  - Multishot: lines 235–270
  - Chance unit convention and normalized maxima: lines 62–86
- SDK graph records `sdk-graph-node-000296-assertion-001..004`, `000297-assertion-001..004`, `000298-assertion-001..005`, `000299-assertion-001`, `000300-assertion-001`, and `000301-assertion-001..011`.

## Remaining gaps

- No controlled live-game testing was performed for any of these assertions.
- Rend Armor stack semantics, target eligibility, and damage application remain source-reported only.
- Rapid Fire duration/rate and Bounce Shot target/range limits remain source-reported only.
- Multishot's normalized fraction values must not be confused with raw percentage storage in WORKSHOP_DATA.

## Next priority

Continue Domain 04 with the remaining relevant Combat and Survival nodes. Domain 04 remains active.

## Post-publish duplicate-guard reconciliation

The canonical publisher returned one `POTENTIAL_TEXT_MATCH` for `CLM-D04-AT-011` against `CLM-D04-AT-009` (score 0.931). Manual review confirms these are not semantic duplicates: one records `bounceShot.rangeMetres = 8`, while the other records `bounceShot.workshopMaxTargets = 8`. The numeric value is shared, but the predicates, units, and meanings differ. Both claims were retained. No exact semantic duplicate was rejected.

Final classification counts therefore include **1 POTENTIAL_TEXT_MATCH** (manually retained as distinct), **18 NEW_CANDIDATE** (16 approved and 2 deferred), **7 EXACT_DUPLICATE**, and **1 SAME_SUBJECT_REVIEW**.
