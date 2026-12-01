# Claim — GRE Perks decoded constant candidates

- Claim ID: `CLM-D13-GRE-005`
- Domain: `Perks`
- Subject: GRE Perks decoded constant candidates
- Claim type: `OBJECTIVE`
- Verification status: `HYPOTHESIS (decoded candidate values only; not verified gameplay constants)`
- Game version/build: `UNKNOWN`
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`
- Related records:
  - `CLM-D13-SDK-013`
  - `CLM-D13-SDK-014`
  - `CLM-D13-SDK-015`
  - `CLM-D13-SDK-016`
  - `CLM-D13-SDK-017`
  - `CLM-D13-SDK-018`

## Claim content

The GRE Domain 13 export records six decoded Perks constant candidates:
- `ULTIMATE_CHANCE`: 0.20000000298; raw bytes `cdcc4c3e`; candidate float32 little endian.
- `TRADE_OFF_CHANCE`: 0.15000000596; raw bytes `9a99193e`; candidate float32 little endian.
- `WAVES_TO_PERK`: 200; raw bytes `8190`; candidate compressed signed int32.
- `WAVES_TO_PERK_20`: 250; raw bytes `81f4`; candidate compressed signed int32.
- `WAVES_TO_PERK_30`: 300; raw bytes `8258`; candidate compressed signed int32.
- `WAVES_TO_PERK_40`: 350; raw bytes `82bc`; candidate compressed signed int32.

## Evidence

GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md section 6 transcribes the six field names, decoded candidate values, raw bytes, and decoder labels. The audit explicitly states that it does not decide whether each constant directly controls a live-game rule. The pinned SDK claims listed under Related records contain corresponding pool-rate and wave-bracket model values, but are third-party model evidence rather than independent verification.

## Limitations

- All six values remain decoded candidates; no live-game mechanic is asserted.
- Raw bytes and decoder labels are preserved as reported by the GRE audit; the original native binary was not re-decoded in this ingestion step.
- The SDK cross-reference is third-party model evidence and does not promote these values to VERIFIED.
- Metadata format v39 is not a game release/build version.
