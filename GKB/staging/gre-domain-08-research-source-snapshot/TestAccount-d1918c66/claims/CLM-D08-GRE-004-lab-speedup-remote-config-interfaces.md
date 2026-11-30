# Claim — LabSpeedUp remote configuration and boost interfaces

- Claim ID: `CLM-D08-GRE-004`
- Domain: 08 — Research
- Subject: LabSpeedUp remote configuration and boost interfaces
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only; decoded candidates remain hypotheses)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D08`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `LabSpeedUp` (type index 534) methods `UpdateSpeedUpCostsFromRemoteConfig`, `BoostDurationSeconds`, `SetBoost`, and `ClearBoost`; `Lab` (type index 525) also declares `BoostHours`, `BoostMultiplier`, and `CalculateLabRushGoldBoxDiscount`.

## Evidence

- Exact source: `GRE/1/08_research.json`, `LabSpeedUp` type index 534 and `Lab` type index 525; JSON blob SHA `945812fbf0e41de7239e1800cd5bef5c765c7c56` as recorded in the structural audit.
- Companion export: `GRE/1/08_research.md`, `Lab` and `LabSpeedUp` sections.
- Audit: `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`, `Lab time, offline progress, and speed-up declarations` section.

## Limitations

- The method names establish declarations only; they do not establish remote-config values, speed-up prices, boost durations, multiplier behavior, stacking, or rush formula.
- The decoded `LAB_RUSH_GOLD_BOX_DISCOUNT` value is handled separately as a candidate and is not promoted here.
- GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
