# XD-01 — Cross-Domain Consistency, Relationship Mapping, and GKB Candidate Validation

- Branch: `TestAccount`
- Review date: 2026-11-29
- Scope: GRE Domains 01–20; selected high-connectivity declarations; GKB schema and governance inspection
- State: REVIEW COMPLETE — CANDIDATES HELD, NO CANONICAL PUBLICATION

## Objective

Convert the existing cross-domain structural audits into a controlled, source-traceable candidate set without counting repeated exports as independent evidence or promoting declaration names into gameplay mechanics.

## 1. Cross-domain consistency

The existing audit `GRE/AUDIT/47_cross_domain_declaration_consistency_audit.md` reports:

- 1,059 domain memberships across 20 domain exports.
- 475 distinct type indices.
- 97 type indices repeated in multiple domains.
- Zero full-record divergences among those repeated type indices.
- 1,299 distinct decoded candidate keys; 121 repeated across domains.
- Zero differing values or raw bytes among the 121 repeated candidate keys.

Decision:
- Type index is the identity key for this comparison; type name alone is insufficient.
- A repeated type index with identical metadata is one source record represented in multiple domain views.
- Same-name types at different indices remain separate unless metadata identity proves equivalence.
- Repeated exports are never counted as independent corroboration.
- Decoded candidate values remain candidates unless their primitive type, raw bytes, units, context, and use site are supported.

## 2. Relationship mapping

The existing declaration map `GRE/AUDIT/48_cross_domain_relationship_declaration_map.md` was rechecked against the project relationship vocabulary.

| Candidate connection | Current classification | Graph edge decision |
|---|---|---|
| Main references Lab, Perks, Bots, Modules, Relics, Tech Tree, and Dissonance | Direct declaration | No mechanical edge asserted |
| PlayerData contains save fields for progression systems | Direct declaration | No GKB mechanics edge; account/save structure remains separated from player-independent mechanics |
| GlobalPresetManager declares ApplyWorkshop/Cards/Bots/Modules/Guardians | Direct declaration | No GATES/APPLIED_BEFORE edge |
| Vault requirements/dependencyStat and group requirements | Direct declaration | GATES = HYPOTHESIS; not asserted |
| Vault respec discount IDs passed to ApplyRespecDiscount | Direct declaration | SCALES = HYPOTHESIS; not asserted |
| ModuleManager benefit accessors and stat categories | Direct declaration | SCALES = HYPOTHESIS; not asserted |
| Enemy damage-reduction calculate/apply declarations | Direct declaration | APPLIED_BEFORE = HYPOTHESIS; not asserted |
| Dissonance research-linked bonus interfaces | Direct declaration | SCALES = HYPOTHESIS; not asserted |
| Research/Lab clock and speed-up interfaces | Direct declaration | No ordering or cap edge asserted |

No `GATES`, `SCALES`, `CAPS`, `INDEPENDENT_OF`, `SEPARATE_PURCHASE_FROM`, `DERIVED_FROM`, `MEMBER_OF`, or `APPLIED_BEFORE` edge is promoted from this declaration-only review.

## 3. Candidate claim validation

Three atomic OBJECTIVE candidates were prepared as Markdown evidence records:

1. `GKB-CANDIDATE-XD-001` — Main subsystem reference declarations.
2. `GKB-CANDIDATE-XD-002` — Global Preset application interfaces.
3. `GKB-CANDIDATE-XD-003` — Module benefit category interfaces.

All three candidates use:
- Verification status: `VERIFIED` limited to the presence of GRE metadata declarations.
- Applicable game version: UNKNOWN.
- Source: `SRC-GRE-METADATA-V39`.
- Source version: TestAccount commit `2050b6d806ae281990d0b06bab1204f63d7e9322`; GRE metadata format v39.
- Publication date: UNKNOWN.
- Retrieval date: 2026-11-29.
- Explicit limitations stating that declarations do not establish runtime behavior, formulas, order, caps, or conditions.
- No asserted graph relationships.

The `PlayerData` (#873) record is not promoted as a universal gameplay claim. It describes account/save data structure and remains a boundary item for SJI/GKB separation. The repeated `Bots` (#145) record is treated as a duplicate view, not a new claim or independent source.

## 4. Source and version handling

The GRE source record `SRC-GRE-METADATA-V39` identifies:
- Binary name: `DOC-20261127-WA0002.bin`.
- Recorded SHA-256: `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c` (not independently recomputed in this review).
- Metadata format: v39.
- Game version/build: UNKNOWN.
- Access date in source record: 2026-11-27.

The current review access date is 2026-11-29. Metadata format v39, SDK package version, game version, and publication date remain separate.

## 5. Canonical GKB schema and publication boundary

The canonical claim schema inspected on branch `GKB` requires claim identity, domain, subject, claim, classification, verification status, and non-empty provenance. It supports the project verification statuses and relationship vocabulary.

The GKB branch is not safely synchronized with `TestAccount`:
- GKB head: `578093e4cd801c134083b7c652311f7a92f56572`.
- TestAccount head at review: `2050b6d806ae281990d0b06bab1204f63d7e9322`.
- Compare result: diverged; TestAccount is 342 commits ahead and 820 commits behind GKB.

Therefore:
- No merge, cherry-pick, or cross-branch file transplant was performed.
- No canonical GKB claim files were written.
- The three candidates remain in GRE Evidence staging on TestAccount.
- No canonical publisher or tests were run.

## 6. Validation result

- Cross-domain duplicate handling: PASS at the reported structural-audit scope.
- Same-index full-record consistency: PASS at the reported structural-audit scope.
- Same-name/different-index separation: REQUIRED.
- Relationship promotion: NONE; semantic evidence remains insufficient.
- Candidate claim scope/provenance/limitations: REVIEWED and recorded.
- Canonical JSON Schema validation: NOT RUN for these Markdown candidates.
- Canonical publication: NOT PERFORMED.
- Runtime mechanics validation: NOT TESTED.

## 7. Remaining gaps and next priority

1. Use the repository's approved GRE review and canonical-publisher workflow only after reconciling the branch divergence through an explicitly reviewed integration plan.
2. Convert each Markdown candidate to canonical JSON only through the current schema-aware review workflow; do not bulk import.
3. Inspect targeted implementations or independent evidence before asserting Vault gates, Module scaling, damage-reduction order, Dissonance scaling, or preset gates.
4. Keep PlayerData save-shape work in the SJI boundary unless a clearly player-independent GKB use case is established.
5. Preserve fanmade-source disagreements as separate source-specific claims; do not select a winner.

## Conclusion

The audit outputs now yield a small, controlled candidate set rather than a bulk claim import. Repeated metadata views are deduplicated, declaration relationships are separated from mechanics, and all candidates retain explicit source/version scope and limitations. Nothing has been published to canonical GKB.
