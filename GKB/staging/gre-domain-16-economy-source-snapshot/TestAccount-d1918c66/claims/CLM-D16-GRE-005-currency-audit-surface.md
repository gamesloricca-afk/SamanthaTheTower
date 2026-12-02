# Claim — CLM-D16-GRE-005

- Claim ID: `CLM-D16-GRE-005`
- Domain: `16 — Economy and Progression`
- Subject: `economy.currencyAuditMetadataSurface`
- Claim type: OBJECTIVE
- Verification status: VERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/16_economy_progression.json`; `GRE/2/16_economy_progression.md`; `GRE/AUDIT/33_domain_16_economy_progression_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares `CurrencyAudit` (#221) with 13 fields, 23 methods, and 1 property, and `CurrencyAuditEntry` (#222) with 7 fields, 15 methods, and 7 properties.

## Evidence

- `CurrencyAudit` declares methods including `Record`, `TryExtendRun`, `ClearRun`, `CheckLoadDivergence`, `Flush`, `BuildCategory`, `Append`, `Serialize`, `ReadPending`, `ParseFields`, and `Discard`.
- `CurrencyAuditEntry` declares its own entry structure and property/method surface.
- The structural audit records the same type indices and member counts.
- JSON blob SHA: `d8aec98a2202730a667668940c1e7f090c016466`.

## Limitations

- VERIFIED applies only to the declared metadata structure and signatures.
- Method names and signatures do not establish audit persistence, server communication, runtime invocation, or exact currency logging behavior.
- The export does not include method bodies or IL.
- Metadata format v39 is not a verified game release/build.
