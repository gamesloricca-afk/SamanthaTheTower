# GKB Candidate — Module benefit category interfaces

- Claim ID: `GKB-CANDIDATE-XD-003`
- Domain: 09 — Modules
- Subject: Module benefit category interfaces
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` commit `2050b6d806ae281990d0b06bab1204f63d7e9322`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The GRE metadata declares `ModuleManager` (type index 703) with benefit-accessor interfaces covering Attack, Defense, Utility, and Ultimate Weapon stat categories.

## Evidence

- Exact location: GRE Domain 09 Modules structural inventory and overlapping Domain 16–19 exports for shared type index 703.
- Cross-domain review: `GRE/AUDIT/48_cross_domain_relationship_declaration_map.md`, row “Modules ↔ combat/stat domains”.
- Consistency review: `GRE/AUDIT/47_cross_domain_declaration_consistency_audit.md`; `ModuleManager` occurs in five domain exports as the same type record.
- Evidence form: extracted type, field, and method declarations.

## Limitations

This does not establish the numerical effect of any module, which stat is changed in a particular runtime condition, stacking order, units, caps, or formula. Repeated appearances of type index 703 are overlapping views of one metadata record, not independent corroboration. The declaration alone does not justify a `SCALES` edge. GRE metadata v39 is not a game release version.

## Samantha interpretation

Keep the four named stat categories as declared interface groupings. Do not infer a specific module bonus or its magnitude from these declarations.

## Related records

- Related claim IDs: UNKNOWN
- Conflict ID(s): NONE IDENTIFIED IN THIS SOURCE REVIEW
- Relationship(s): NONE ASSERTED
- GKB staging decision: hold — candidate requires canonical schema mapping and reviewer approval
