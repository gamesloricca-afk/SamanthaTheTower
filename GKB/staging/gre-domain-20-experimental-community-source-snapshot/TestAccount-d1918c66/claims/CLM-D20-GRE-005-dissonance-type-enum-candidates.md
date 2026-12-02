# Claim — CLM-D20-GRE-005

- Claim ID: `CLM-D20-GRE-005`
- Domain: `20 — Experimental and Community`
- Subject: `dissonance.typeEnum.metadataCandidate`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/3/20_experimental_community.json`; `GRE/3/20_experimental_community.md`; `GRE/AUDIT/37_domain_20_experimental_community_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares DissonanceType (#286) with decoded enum candidates None=0, Attack=1, Defense=2, Utility=3, and UltimateWeapon=4.

## Evidence

- Type #286 is named DissonanceType and the complete structural audit records six fields including the enum backing field and five named members. The audit preserves decoded candidate values 0–4. JSON blob SHA ec73023f67a120de1dddc55daf09aa2b798c074c; audit blob SHA 84020ba777b8ec9b329cbec4203d76debeb34d7c.

## Limitations

- The numeric assignments are decoded candidates and remain EXTERNAL-UNVERIFIED.
- The SDK model separately records four selectable types and None=0; this is preserved as a source-scoped cross-reference, not independent proof of live-game behavior.
- Metadata format v39 is not a verified game release/build.
