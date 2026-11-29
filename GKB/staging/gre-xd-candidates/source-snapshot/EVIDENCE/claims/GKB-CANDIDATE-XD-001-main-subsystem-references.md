# GKB Candidate — Main subsystem reference declarations

- Claim ID: `GKB-CANDIDATE-XD-001`
- Domain: 01 — Game Fundamentals
- Subject: Main subsystem reference declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` commit `2050b6d806ae281990d0b06bab1204f63d7e9322`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The GRE metadata export declares the shared `Main` type (type index 618) with references named `lab`, `perks`, `bots`, `modules`, `relics`, `milestoneManager`, `techTreeManager`, and `dissonanceManager`.

## Evidence

- Exact location: `GRE/1/01_game_fundamentals.json` and overlapping domain exports; shared type index 618.
- Cross-domain review: `GRE/AUDIT/48_cross_domain_relationship_declaration_map.md`, section “Cross-domain relationship map”.
- Consistency review: `GRE/AUDIT/47_cross_domain_declaration_consistency_audit.md`; type index 618 occurs in 15 domain exports and its repeated full records are identical.
- Evidence form: extracted type and field declarations.

## Limitations

This establishes only that the extracted metadata declares these references. It does not prove that every subsystem is active, that Main owns its behavior, or that any reference creates a gameplay prerequisite, scaling rule, cap, or execution order. Repeated domain appearances are not independent corroboration. GRE metadata v39 is not a game release version.

## Samantha interpretation

Treat the fields as direct subsystem references. Do not create `GATES`, `SCALES`, or other mechanical relationships from co-location alone.

## Related records

- Related claim IDs: UNKNOWN
- Conflict ID(s): NONE IDENTIFIED IN THIS SOURCE REVIEW
- Relationship(s): NONE ASSERTED
- GKB staging decision: hold — candidate requires canonical schema mapping and reviewer approval
