# Claim — FleetType enum member declarations

- Claim ID: CLM-D02-EN-002
- Domain: 02 — Enemies
- Subject: Fleet type identifiers
- Claim type: OBJECTIVE
- Verification status: VERIFIED (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): SRC-GRE-METADATA-V39
- Source version/ref: TestAccount at 1a7ca6876e046e8549c10b79218509dda281f4bc; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The GRE Domain 02 metadata export declares the FleetType record (type index 318) with the member names Saboteur, Commander, and Overcharge.

## Evidence

- Exact location: GRE/1/02_enemies.json; type FleetType, index 318, token 0x0200013f, offset 8841588; member field indices 2899–2901, tokens 0x04000b54–0x04000b56, offsets 7407818–7407838.
- Evidence form: extracted type/field/method declarations.

## Limitations

This establishes only the presence of a separate FleetType declaration and its member names. It does not establish how FleetType relates to EnemyType, whether the categories are mutually exclusive, spawn rules, or runtime behavior. Numeric values remain DECODED_CANDIDATE.

## Samantha interpretation

This is a source-scoped structural claim. It can be used as a navigation/indexing anchor for later investigation, but it must not be paraphrased as a verified live-game mechanic.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: published as GKB/domains/enemies/claims/CLM-D02-EN-002.json after explicit approval

---
Review checkpoint: 2026-11-29. Source declaration checked against the current TestAccount Domain 02 JSON export. Runtime behavior: NOT ESTABLISHED. GKB promotion: NOT APPROVED.
