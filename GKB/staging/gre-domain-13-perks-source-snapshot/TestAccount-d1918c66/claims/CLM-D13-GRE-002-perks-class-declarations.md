# Claim — GRE Perks class declaration and selected signatures

- Claim ID: `CLM-D13-GRE-002`
- Domain: `Perks`
- Subject: GRE Perks type #778 declaration surface
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped declarations and signatures only)`
- Game version/build: `UNKNOWN`
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE export declares Perks type #778 with 72 fields, 39 methods, and 4 properties. Selected method signatures are:
- `PerkBenefitUp(index: System.Int32, onlyOneLevel: unresolved type reference): System.Double`
- `PerkBenefitDown(index: System.Int32): System.Double`
- `ApplyWaveBenefit(wave: System.Int32): System.Int32`
- `GetTotalWavesUntil(pickedCount: System.Int32): System.Int32`

## Evidence

GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md sections 3–4 records the Perks type #778 counts, selected field/method names, and the four signatures above. GRE/2/13_perks.md is the companion declaration index.

## Limitations

- The type of `onlyOneLevel` remains unresolved in this export.
- Method names, signatures, and return types do not reveal method implementation or runtime behavior.
- No formula, execution order, cap, or game mechanic is inferred from these declarations.
- Metadata format v39 is not a game release/build version.
