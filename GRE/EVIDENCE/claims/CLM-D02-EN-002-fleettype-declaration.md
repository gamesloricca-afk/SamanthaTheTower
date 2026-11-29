# Claim — FleetType enum declaration

- Claim ID: `CLM-D02-EN-002`
- Domain: 02 — Enemies
- Subject: FleetType enum declaration
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` — metadata declaration only
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: Assembly-CSharp.dll metadata v39; TestAccount commit `8991fb9bcfbe309b4d41ec17b021886cec825e58`
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The inspected GRE metadata export declares a FleetType enum with the members Saboteur, Commander, and Overcharge.

## Evidence

- Exact location: `GRE/1/02_enemies.json`, type index 318, offset `0x86e974`; `GRE/AUDIT/03_domain_02_enemies.md`, section 2.
- Supporting observation: the audit lists the three declared member names. The JSON artifact records the corresponding type metadata.
- Evidence form: extracted metadata declaration and structural audit.

## Limitations

- VERIFIED applies only to the presence of the declaration in this inspected metadata artifact.
- It does not establish runtime spawn behavior, wave eligibility, or exclusivity with other enemy categories.
- Numeric enum assignments remain DECODED_CANDIDATE and are not included in this claim.
- It does not resolve the separate community-source disagreement about Fleet contribution to the Normal enemy cap.
- Metadata format v39 is not a game release version; applicable game version is unknown.

## Samantha interpretation

No spawn, wave, or cap rule is inferred from this declaration.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none. Existing Fleet enemy-cap reports remain separate canonical source claims.
- Relationship(s): none asserted.
- GKB staging decision: APPROVED and published as `CLM-D02-EN-002` on 2026-11-29.
