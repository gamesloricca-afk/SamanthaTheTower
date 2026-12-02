# Claim — CLM-D14-GRE-002

- Claim ID: `CLM-D14-GRE-002`
- Domain: `14 Relics`
- Subject: `relic.identifierEnum`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/14_relics.json`; `GRE/2/14_relics.md`; `GRE/AUDIT/31_domain_14_relics_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE Relics export declares an enum-like `Relic` type (#837) with 352 fields: one backing field and 351 named entries. The companion index records `None = -1` and 350 non-None relic identifier values as decoded candidates spanning 0–349.

## Evidence

- Type #837 is named `Relic` and has 352 field records in `GRE/2/14_relics.json`.
- The companion index lists the named entries and candidate values, including `None = -1` through `CosmicSingularity = 349`.
- The structural audit distinguishes the enum identifiers from unlock requirements, release order, bonuses, and version availability.
- JSON blob SHA: `7f802e1525793c7fd4b418c5505d4dce9ffa132c`.

## Limitations

- The numeric assignments are marked `DECODED_CANDIDATE`; this claim preserves the decoded source representation and does not promote those values to verified live-game behavior.
- Identifier count is not proof of the number of currently released, obtainable, or published relic templates.
- The metadata export does not establish unlock requirements, release order, bonus values, or availability for a particular game version.
- Metadata format v39 is not a verified game release/build.
