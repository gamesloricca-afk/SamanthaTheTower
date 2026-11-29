# Claim — EnemyType enum member declarations

- Claim ID: CLM-D02-EN-001
- Domain: 02 — Enemies
- Subject: Enemy type identifiers
- Claim type: OBJECTIVE
- Verification status: VERIFIED (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): SRC-GRE-METADATA-V39
- Source version/ref: TestAccount at 1a7ca6876e046e8549c10b79218509dda281f4bc; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The GRE Domain 02 metadata export declares the EnemyType record (type index 317) with the member names None, Basic, Fast, Tank, Boss, Ranged, Protector, Vampire, ScatterMain, ScatterChild, Ray, Saboteur, Commander, and Overcharge.

## Evidence

- Exact location: GRE/1/02_enemies.json; type EnemyType, index 317, token 0x0200013e, offset 8841512; member field indices 2884–2897, tokens 0x04000b45–0x04000b52, offsets 7407668–7407798.
- Evidence form: extracted type/field/method declarations.

## Limitations

This establishes only that these member names are present in the extracted metadata. Numeric values remain DECODED_CANDIDATE and are not included as verified values. The export does not establish current live-game usage, spawn eligibility, behavior, or compatibility with a specific game release. Metadata format v39 is not a game version.

## Samantha interpretation

This is a source-scoped structural claim. It can be used as a navigation/indexing anchor for later investigation, but it must not be paraphrased as a verified live-game mechanic.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: published as GKB/domains/enemies/claims/CLM-D02-EN-001.json after explicit approval

---
Review checkpoint: 2026-11-29. Source declaration checked against the current TestAccount Domain 02 JSON export. Runtime behavior: NOT ESTABLISHED. GKB promotion: NOT APPROVED.
