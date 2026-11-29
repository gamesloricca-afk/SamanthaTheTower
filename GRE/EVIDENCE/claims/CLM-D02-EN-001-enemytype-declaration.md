# Claim — EnemyType enum declaration

- Claim ID: `CLM-D02-EN-001`
- Domain: 02 — Enemies
- Subject: EnemyType enum declaration
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` — metadata declaration only
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: Assembly-CSharp.dll metadata v39; TestAccount commit `8991fb9bcfbe309b4d41ec17b021886cec825e58`
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The inspected GRE metadata export declares an EnemyType enum with the members None, Basic, Fast, Tank, Boss, Ranged, Protector, Vampire, ScatterMain, ScatterChild, Ray, Saboteur, Commander, and Overcharge.

## Evidence

- Exact location: `GRE/1/02_enemies.json`, type index 317, offset `0x86e928`; `GRE/AUDIT/03_domain_02_enemies.md`, section 2.
- Supporting observation: the audit lists the 14 declared member names. The JSON artifact records the corresponding type metadata.
- Evidence form: extracted metadata declaration and structural audit.

## Limitations

- VERIFIED applies only to the presence of the declaration in this inspected metadata artifact.
- It does not prove that every member is active or used in the current live game.
- Numeric enum assignments remain DECODED_CANDIDATE and are not included in this claim.
- Metadata format v39 is not a game release version; applicable game version is unknown.
- The original binary is not present in the checked-in tree; preserve the recorded binary identity without claiming a fresh hash computation.

## Samantha interpretation

No runtime interpretation is made. The declared names are retained as source terminology.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
- GKB staging decision: APPROVED and published as `CLM-D02-EN-001` on 2026-11-29.
