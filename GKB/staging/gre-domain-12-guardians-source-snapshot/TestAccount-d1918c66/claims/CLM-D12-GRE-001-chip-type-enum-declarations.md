# Claim — GRE ChipType enum member declarations

- Claim ID: `CLM-D12-GRE-001`
- Domain: Guardians
- Subject: GRE ChipType enum member declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; member labels only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `ChipType` (type #412), an enum-style record deriving from `System.Int32`, with member labels `None`, `Steal`, `Catch`, `Attack`, `Scare`, `Rush`, `Ally`, `Fetch`, `Summon`, `Scout`, and `Repair`. This claim asserts the presence of these member labels only. Numeric assignments remain decoded candidates and are not asserted.

## Evidence

- `GRE/2/12_guardians.json`, type #412 and its field records.
- `GRE/2/12_guardians.md`, ChipType summary.
- `GRE/AUDIT/25_domain_12_guardians_initial_audit.md`, section 2, ChipType.

## Limitations

- All decoded enum values in the GRE JSON are marked `DECODED_CANDIDATE`; they are not verified persistent identifiers or guaranteed UI order.
- The `Repair` label in this metadata does not establish that Repair is released, player-accessible, or included in every SDK/save/import mapping.
- This claim does not equate the GRE `ChipType` declaration with a separately modeled SDK save/import enum.
- GRE metadata format v39 is not a game release/build version.
