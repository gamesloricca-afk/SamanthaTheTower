# Claim — LabClock and LabTimeManager progression interfaces

- Claim ID: `CLM-D08-GRE-003`
- Domain: 08 — Research
- Subject: LabClock and LabTimeManager progression interfaces
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only; decoded candidates remain hypotheses)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D08`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `LabClock` (type index 530) methods `ProgressLabs`, `ProcessLabProgress`, `GetCurrentSpeed`, `ApplyTimeStep`, `HandleEvents`, `HandleBoostExpiration`, and `TryAutoQueueSpeedUp`; it declares `LabTimeManager` (type index 536) methods for lab progress update and restart, `ApplyOfflineProgress`, and `UpdateActiveLabTimesFromSideEffect`.

## Evidence

- Exact source: `GRE/1/08_research.json`, `LabClock` type index 530 and `LabTimeManager` type index 536; JSON blob SHA `945812fbf0e41de7239e1800cd5bef5c765c7c56` as recorded in the structural audit.
- Companion export: `GRE/1/08_research.md`, `LabClock` and `LabTimeManager` sections.
- Audit: `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`, `Lab time, offline progress, and speed-up declarations` section.

## Limitations

- These are method declarations, not implementations.
- The export does not establish the time-step unit, speed multiplier calculation, offline-progress cap, boost stacking, or auto-queue rules.
- Decoded month-length constants remain candidates and are not promoted by this claim.
- GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
