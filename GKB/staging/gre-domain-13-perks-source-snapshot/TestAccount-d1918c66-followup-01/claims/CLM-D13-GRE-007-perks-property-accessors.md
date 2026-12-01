# Claim — GRE Perks property accessor declarations

- Claim ID: `CLM-D13-GRE-007`
- Domain: `Perks`
- Subject: GRE Perks type #778 property accessor declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata declarations only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE metadata export declares four properties on Perks type #778: `PerkOptionQuantity`, `LastWaveToPick`, `NextWaveToPick`, and `AllPerksMaxed`. Their property records contain getter method indices 6821, 6822, 6823, and 6824 respectively; all four setter method indices are null.

## Evidence

- `GRE/2/13_perks.json`, type record #778, properties array (property tokens `0x1700047d` through `0x17000480`).
- `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md`, section “Perks class declaration”.

## Limitations

- The export does not provide a direct resolved property type for these property records.
- Getter method indices and property names do not reveal getter implementation or runtime semantics.
- No wave calculation, cap, unlock condition, or gameplay behavior is inferred.
- Metadata format v39 is not a game release/build version.
