# Claim — CLM-D19-GRE-002

- Claim ID: `CLM-D19-GRE-002`
- Domain: `19 — Version History`
- Subject: `saveLoad.versionDataDeclarations`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/3/19_version_history.json`; `GRE/3/19_version_history.md`; `GRE/AUDIT/36_domain_19_version_history_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares SaveLoad (#881) with decoded constant candidates VERSION_NUMBER=1301, VERSION_UPDATE_NOTES=642, CURRENT_DATA_VERSION=35, and BETA_BOT_PRESET_INDEX=3, alongside save/load, migration, and sanitization method declarations.

## Evidence

- Type #881 is named SaveLoad and the structural audit records 41 fields, 38 methods, and 2 properties. The audit records the four decoded constant candidates and lists save lifecycle, load lifecycle, migration, sanitization, and diagnostics method names. JSON blob SHA 7a3617f564b7a7e4b301b1bc61fbb5da95aec8a3; audit blob SHA cb8e46413e61f2b236fa1d197cd0e112e59b0482.

## Limitations

- The decoded constants remain candidates; they are not mapped to a player-facing game release or independently verified runtime values.
- CURRENT_DATA_VERSION is a data-schema candidate, not a public game version.
- Method declarations do not establish save serialization, cloud merge, migration transformations, or runtime behavior.
- Metadata format v39 is not a verified game release/build.
