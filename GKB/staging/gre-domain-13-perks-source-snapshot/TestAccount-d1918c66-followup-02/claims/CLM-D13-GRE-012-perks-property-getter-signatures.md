# Claim — GRE Perks property getter signatures

- Claim ID: `CLM-D13-GRE-012`
- Domain: `Perks`
- Subject: GRE Perks type #778 property getter return signatures
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata signatures only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE metadata records the following getter signatures for properties on Perks type #778: `get_PerkOptionQuantity():System.Int32` (method index 6821), `get_LastWaveToPick():System.Int32` (6822), `get_NextWaveToPick():System.Int32` (6823), and `get_AllPerksMaxed():System.Boolean` (6824).

## Evidence

- `GRE/2/13_perks.json`, type record #778 methods array, method indices 6821–6824, and properties array linking each property to its getter method index.
- `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md`, Perks class declaration section.

## Limitations

- These are metadata signatures and getter references; method bodies are not present in the export.
- Return types do not establish the calculations, thresholds, or runtime conditions used by the getters.
- Metadata format v39 is not a game release/build version.
