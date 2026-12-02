# Claim — CLM-D15-GRE-001

- Claim ID: `CLM-D15-GRE-001`
- Domain: `15 — Vault`
- Subject: `vault.metadataInventory`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/15_vault.json`; `GRE/2/15_vault.md`; `GRE/AUDIT/32_domain_15_vault_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The pinned GRE Vault export contains 59 type records, 1,446 fields, 829 methods, and 147 properties.

## Evidence

- The `GRE/2/15_vault.json` export declares 59 type indices and contains the corresponding type records.
- The complete structural audit tabulates 59 type records, 1,446 fields, 829 methods, and 147 properties from that JSON.
- JSON blob SHA: `7aaf028a1a0e65569940bc05be53d317b59a09ea`.
- Companion Markdown blob SHA: `bc1baeaf54bd619abcd6a48e29f61b486584ada7`.
- Structural audit blob SHA: `e0a2f194a6821a271509d0a019241b2a6660426f`.
- Inspected TestAccount commit: `d1918c66c4a2d88656800515ef648124816680ec`.

## Limitations

- The canonical status remains EXTERNAL-UNVERIFIED; the count is directly reproducible from the pinned source export but has not been independently verified against the original game binary.
- The export contains declarations, signatures, properties, and decoded constant candidates; it does not include method bodies or IL.
- The 59 records include shared and compiler-generated types; they are not 59 independent Vault gameplay systems.
- Metadata format v39 is not a verified game release/build.
- Decoded constants remain candidates and are not promoted as verified gameplay values.
