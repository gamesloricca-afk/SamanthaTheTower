# GKB Candidate — Global Preset application interfaces

- Claim ID: `GKB-CANDIDATE-XD-002`
- Domain: 18 — Strategies and Build Interactions
- Subject: Global Preset application interfaces
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` commit `2050b6d806ae281990d0b06bab1204f63d7e9322`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The GRE metadata declares `GlobalPresetManager` (type index 392) with context state for Tier, Tournament, and Dissonant contexts, and application methods named `ApplyWorkshop`, `ApplyCards`, `ApplyBots`, `ApplyModules`, and `ApplyGuardians`.

## Evidence

- Exact location: GRE Domain 18 structural inventory and the corresponding domain JSON type record for `GlobalPresetManager` (type index 392).
- Cross-domain review: `GRE/AUDIT/48_cross_domain_relationship_declaration_map.md`, row “Global Presets ↔ Workshop/Cards/Bots/Modules/Guardians”.
- Evidence form: extracted type, field, and method declarations.

## Limitations

The declarations do not establish the method bodies, application order, whether all presets are applied atomically, compatibility rules, system availability, lock conditions, or runtime success. The names do not establish a `GATES` or `APPLIED_BEFORE` relationship. GRE metadata v39 is not a game release version.

## Samantha interpretation

This is a source-supported statement about the declared preset interfaces, not a claim that a particular preset combination is valid or optimal.

## Related records

- Related claim IDs: UNKNOWN
- Conflict ID(s): NONE IDENTIFIED IN THIS SOURCE REVIEW
- Relationship(s): NONE ASSERTED
- GKB staging decision: hold — candidate requires canonical schema mapping and reviewer approval
