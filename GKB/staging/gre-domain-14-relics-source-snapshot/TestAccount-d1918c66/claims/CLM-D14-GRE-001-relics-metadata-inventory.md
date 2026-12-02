# Claim — CLM-D14-GRE-001

- Claim ID: `CLM-D14-GRE-001`
- Domain: `14 Relics`
- Subject: `relic.metadataInventory`
- Claim type: OBJECTIVE
- Verification status: VERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/14_relics.json`; `GRE/2/14_relics.md`; `GRE/AUDIT/31_domain_14_relics_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The pinned GRE Relics export contains 45 type records, 1,534 fields, 673 methods, and 104 properties.

## Evidence

- The `GRE/2/14_relics.json` export declares 45 type indices and contains the corresponding type records.
- The complete structural audit independently tabulates 45 type records, 1,534 fields, 673 methods, and 104 properties from that JSON.
- JSON blob SHA: `7f802e1525793c7fd4b418c5505d4dce9ffa132c`.
- Inspected TestAccount commit: `d1918c66c4a2d88656800515ef648124816680ec`.

## Limitations

- VERIFIED applies only to the stated inventory of the pinned metadata export, not to in-game behavior.
- The export does not include method bodies or IL.
- The 45 records include shared and compiler-generated types; they are not 45 independent Relics gameplay systems.
- Metadata format v39 is not a verified game release/build.
