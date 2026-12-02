# Claim — CLM-D19-GRE-004

- Claim ID: `CLM-D19-GRE-004`
- Domain: `19 — Version History`
- Subject: `saveType.enumMetadataCandidates`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/3/19_version_history.json`; `GRE/3/19_version_history.md`; `GRE/AUDIT/36_domain_19_version_history_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares SaveType (#872) with decoded enum candidates Normal=0, IgnoreCloud=1, IgnoreCloudIfTimer=2, ForceLocalToCloud=3, and LastSave=4.

## Evidence

- Type #872 is named SaveType and the structural audit records six fields including the enum backing field and five named members. The audit preserves the decoded candidate values 0–4. JSON blob SHA 7a3617f564b7a7e4b301b1bc61fbb5da95aec8a3; audit blob SHA cb8e46413e61f2b236fa1d197cd0e112e59b0482.

## Limitations

- The numeric assignments are decoded candidates and remain EXTERNAL-UNVERIFIED.
- Enum labels do not establish the exact save branching behavior or cloud synchronization semantics.
- Metadata format v39 is not a verified game release/build.
