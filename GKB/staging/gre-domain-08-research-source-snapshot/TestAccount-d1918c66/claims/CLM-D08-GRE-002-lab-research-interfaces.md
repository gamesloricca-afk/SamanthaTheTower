# Claim — Lab research fields and workflow declarations

- Claim ID: `CLM-D08-GRE-002`
- Domain: 08 — Research
- Subject: Lab research fields and workflow declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only; decoded candidates remain hypotheses)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D08`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `Lab` (type index 525) with fields for research identity and presentation, current and maximum level, base and current coin cost and time, progress and benefits, tier and milestone requirements, active and unlocked lab state, completion history, favorites, speed-up state, and research queue state. It also declares methods for requirement checks, research assignment, level changes, completion, unlocking, instant completion, lab upgrades, and Gold Box rush discount calculation.

## Evidence

- Exact source: `GRE/1/08_research.json`, `Lab` type index 525; JSON blob SHA `945812fbf0e41de7239e1800cd5bef5c765c7c56` as recorded in the structural audit.
- Companion export: `GRE/1/08_research.md`, `Lab` section, including the listed research and UI methods.
- Audit: `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`, `Lab (#525)` section.

## Limitations

- The field groups and method names are metadata declarations; native method bodies and a complete runtime call graph are not present in the GRE export.
- This does not establish the research catalogue, exact benefits, costs, durations, prerequisites, purchase order, or rush formulas.
- Remote configuration and current game-version behavior are not established by these declarations.
- GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
