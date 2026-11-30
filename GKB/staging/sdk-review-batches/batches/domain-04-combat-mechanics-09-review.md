# Domain 04 — Combat Mechanics: Orbs, Wall, Shockwave, and firing cadence review

- Review date: 2026-11-30
- Canonical branch: `GKB`
- Canonical HEAD before batch: `04b73998ce5f3d06511a0f5b1a14bd009aa94082`
- Canonical claims before batch: 3,926 total; 64 in `combat-mechanics`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`

## Scope

Reviewed tower graph nodes 000097 and 000099–000105, plus the previously deferred tower.hardCap assertions for Free Upgrade Chance, Wall rebuild, and Shockwave frequency. This covers Orbs, Free Upgrades, Tower Health, Attack Speed, Game Speed, Wall, Shockwave, and the SDK firing-loop reference model.

## Reconciliation

| Classification | Count | Disposition |
|---|---:|---|
| EXACT_DUPLICATE | 0 | No exact duplicates published |
| VERSION_VARIANT | 0 | No version-scoped alternatives identified |
| SAME_SUBJECT_REVIEW | 7 | Orb direction sum, Free Upgrade chance-cap predicates, and Wall/Shockwave floor-vs-cap terminology held for semantic reconciliation |
| POTENTIAL_TEXT_MATCH | 0 | No text-only match promoted |
| CONFLICT | 0 | No competing values established |
| NEW_CANDIDATE | 20 | 8 approved; 12 deferred to Workshop or Game Fundamentals |
| INSUFFICIENT_EVIDENCE | 0 | All source statements are identifiable; model-only claims remain EXTERNAL-UNVERIFIED |

## Approved claims

- `CLM-D04-OR-001`–`003`: Orb total maximum 14, clockwise maximum 11, and counter-clockwise maximum 3.
- `CLM-D04-WL-001`: Wall rebuild time improves downward.
- `CLM-D04-SW-001`: Shockwave frequency improves downward.
- `CLM-D04-TF-001`–`003`: SDK firing-loop model burst cap 1000, reciprocal attack-speed interval, and accumulator remainder carry.

All eight claims are `EXTERNAL-UNVERIFIED`. The firing-loop assertions are explicitly SDK reference-model claims; no direct helper or dedicated test for the full loop was found.

## Deferred and held items

- `orb.directionsSumToTotal = true` is a derived arithmetic statement from 11 + 3 = 14; it is not promoted as a separate claim.
- Free Upgrade chance values 0.9075 are held for Workshop/Progression because the SDK uses different predicates (`hardCap` and `chanceCap`) and its own trap note distinguishes a source chance from a true hard cap.
- Tower Health, Attack Speed, and Game Speed ladder assertions are deferred to Workshop or Game Fundamentals.
- Wall rebuild value 150 seconds and Shockwave frequency value 7 seconds are held because the SDK uses both floor and cap terminology for each value. The directional assertions (lower is better) are kept separately.
- The previously deferred node 000095 wall/shockwave/free-upgrade assertions remain in this review record; no value was silently selected.

## Evidence reviewed

- `src/knowledge/compartments/tower.ts` at the pinned SDK commit:
  - Tower hard-cap table and Orbs assertions: lines 133–144, 265–268
  - Free Upgrades: lines 322–334
  - Tower Health: lines 340–360
  - Attack Speed: lines 365–397
  - Game Speed: lines 405–429
  - Wall: lines 434–451
  - Shockwave: lines 456–470
  - Firing-loop burst cap and assertions: lines 190–197, 475–476
- SDK graph records `sdk-graph-node-000097-assertion-001..004`, `000099-assertion-001..002`, `000100-assertion-001..003`, `000101-assertion-001..004`, `000102-assertion-001..004`, `000103-assertion-001..002`, `000104-assertion-001..002`, `000105-assertion-001..003`, plus node 000095 assertions 002, 003, and 007.

## Remaining gaps

- Orbs' immunity and unlock conditions remain outside this assertion batch.
- Free Upgrade chance semantics require Workshop/Progression reconciliation.
- Wall and Shockwave floor/cap terminology needs a source-level resolution.
- The firing-loop model remains unsupported by a matching live-game test or native implementation artifact.

## Next priority

Domain 04 tower-related review is now complete for the 35-node/143-assertion set. Run a consolidated domain audit across all reviewed assertions, verify conflicts and claim counts, then close Domain 04 with remaining gaps documented before starting Domain 05.
