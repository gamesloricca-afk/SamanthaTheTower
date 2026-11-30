# Claim — Decoded Lab constant candidates

- Claim ID: `CLM-D08-GRE-006`
- Domain: 08 — Research
- Subject: Decoded Lab constant candidates
- Claim type: `OBJECTIVE`
- Verification status: `HYPOTHESIS` (GRE metadata declaration only; decoded candidates remain hypotheses)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D08`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE export records decoded candidates `RESEARCH_LIMIT = 260` and `LAB_RUSH_GOLD_BOX_DISCOUNT ≈ 0.015` on `Lab`, plus `EIGHTEEN_MONTHS_IN_SECONDS = 47,088,000` and `ONE_MONTH_IN_SECONDS = 2,592,000` on `LabClock`.

## Evidence

- Companion export: `GRE/1/08_research.md`, `Lab` and `LabClock` candidate decoded constants.
- Audit: `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`, `Decoded constant inventory` section.
- Structural audit records 15 fields as `DECODED_CANDIDATE` across Lab, ResearchCategory, and LabClock.

## Limitations

- All four values are decoded candidates, not verified live-game values.
- `RESEARCH_LIMIT = 260` does not establish 260 active or named research entries and is not assumed to equal the SDK graph's `slotCount = 250`.
- `LAB_RUSH_GOLD_BOX_DISCOUNT ≈ 0.015` is not assumed to be semantically identical to the SDK's `LAB_GOLD_BOX_RUSH_EFFICIENCY_STEP = 0.015`; the source names and calculation context differ.
- The month-length constants do not establish runtime time limits or edge-case behavior without method bodies.
- GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
