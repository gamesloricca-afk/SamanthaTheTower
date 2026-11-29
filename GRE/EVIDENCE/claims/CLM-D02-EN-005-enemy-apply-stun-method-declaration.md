# Claim — Enemy ApplyStun method declaration

- Claim ID: CLM-D02-EN-005
- Domain: 02 — Enemies
- Subject: Enemy stun method signature
- Claim type: OBJECTIVE
- Verification status: VERIFIED (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): SRC-GRE-METADATA-V39
- Source version/ref: TestAccount at 1a7ca6876e046e8549c10b79218509dda281f4bc; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The GRE Domain 02 metadata export declares an Enemy.ApplyStun method with the signature ApplyStun(System.Single stunDuration) -> System.Void.

## Evidence

- Exact location: GRE/1/02_enemies.json; type Enemy, index 314; method ApplyStun, method index 2368, token 0x06000941, offset 3153124; parameter stunDuration has resolved type System.Single.
- Evidence form: extracted type/field/method declarations.

## Limitations

The declaration proves only that the method signature is present in the extracted metadata. It does not establish how stun is applied, duration units, eligible enemy types, diminishing returns, immunities, source attribution, or whether the method is called in live gameplay. Method body and call graph are absent.

## Samantha interpretation

This is a source-scoped structural claim. It can be used as a navigation/indexing anchor for later investigation, but it must not be paraphrased as a verified live-game mechanic.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: candidate only; no canonical approval or publication

---
Review checkpoint: 2026-11-29. Source declaration checked against the current TestAccount Domain 02 JSON export. Runtime behavior: NOT ESTABLISHED. GKB promotion: NOT APPROVED.
