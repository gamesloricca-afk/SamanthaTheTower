# Domain 04 — Combat Mechanics: Survival and Knockback assertion review

- Review date: 2026-11-30
- Canonical branch: `GKB`
- Canonical HEAD before batch: `26d55aa2b18a39560190809a854a0086abf40801`
- Canonical claims before batch: 3,904 total; 42 in `combat-mechanics`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`

## Scope

Reviewed all 22 assertions in graph nodes 000122–000126: Death Prevention, Death Defy, Energy Shield, Recovery Package, and Knockback. Cross-checked the pinned SDK survival knowledge compartment, its priority list, and extracted WORKSHOP_DATA references. No SDK upstream verification label was promoted to Samantha VERIFIED.

## Reconciliation

| Classification | Count | Disposition |
|---|---:|---|
| EXACT_DUPLICATE | 2 | Death Defy workshop chance and Recovery Package max-health multiple repeated in separate nodes |
| VERSION_VARIANT | 0 | No version-scoped alternative values identified |
| SAME_SUBJECT_REVIEW | 5 | Death-prevention chain count/first position and Recovery Package total chance predicates require scope-preserving reconciliation; derived comparison retained but not separately claimed |
| POTENTIAL_TEXT_MATCH | 0 | No text-only candidate promoted |
| CONFLICT | 0 | No competing values established |
| NEW_CANDIDATE | 15 | 9 approved in Combat Mechanics; 6 deferred to Workshop or Cards and Masteries |
| INSUFFICIENT_EVIDENCE | 0 | Source statements were identifiable; all remain externally unverified |

## Approved claims

- `CLM-D04-SV-001`: Death-prevention chain length without Vault is recorded as 3.
- `CLM-D04-SV-002`: Death Defy workshop maximum chance is recorded as 0.3 (30%) in the SDK's WORKSHOP_DATA-backed model.
- `CLM-D04-SV-003`: Death Defy is position 1 in the SDK's modeled priority list.
- `CLM-D04-SV-004`: The SDK's modeled priority list has five entries, with Demon Mode and Nuke conditional on Smart Automation Vault nodes.
- `CLM-D04-SV-005`: Energy Shield is recorded at death-prevention position 2.
- `CLM-D04-SV-006`: Recovery Package Max Recovery is recorded as a 16.5 health multiple.
- `CLM-D04-SV-007`: The Recovery Package knowledge entry records that it can exceed maximum health.
- `CLM-D04-SV-008`: The Knockback knowledge entry records that Knockback weakens as enemy mass rises.
- `CLM-D04-SV-009`: The Knockback knowledge entry records that Knockback is not damage.

All nine claims are `EXTERNAL-UNVERIFIED`. The priority list, catalog values, and wiki-cited statements are source-specific; none is live-game VERIFIED.

## Deferred items

- Duplicate occurrences of Death Defy workshop chance and Recovery Package max health multiple are retained as source records without duplicate canonical claims.
- Chain length 5 and Death Defy first-link statements are held as same-subject review against the SDK's explicit priority count and position assertions.
- Recovery Package's `maxChance` and `maxChanceAllSources` both record 0.82, but their predicate scopes are not silently merged.
- Energy Shield mastery repel percentage belongs to Cards and Masteries.
- Recovery Package workshop chance and Knockback workshop chance/force levels belong to Workshop.
- No unit or distance formula is inferred for Knockback force.

## Evidence reviewed

- `src/knowledge/compartments/survival.ts` at the pinned SDK commit:
  - Death-prevention list and constants: lines 63–84
  - Death-prevention and Death Defy assertions: lines 112–143
  - Energy Shield: lines 149–173
  - Recovery Package: lines 192–222
  - Knockback: lines 225–249
- SDK graph records `sdk-graph-node-000122-assertion-001..006`, `000123-assertion-001..003`, `000124-assertion-001..002`, `000125-assertion-001..005`, and `000126-assertion-001..006`.

## Remaining gaps

- The death-prevention order and conditional Vault steps are SDK/wiki statements, not a controlled test of the current game build.
- Recovery Package chance cap 0.82 and the predicates `maxChance` / `maxChanceAllSources` remain scope-unresolved.
- Knockback mass dependence is qualitative; the SDK source itself warns that force has no documented unit and exact interaction is unknown.
- The Workshop-specific catalog values remain deferred to the Workshop domain.

## Next priority

Continue Domain 04 with remaining relevant combat nodes and then revalidate the entire active domain before moving to Domain 05.
