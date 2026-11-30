# Source — Samantha GRE metadata export (format v39)

- Source ID: `SRC-GRE-METADATA-V39`
- Title/name: Samantha GRE extracted metadata package — Domain 05 Ultimate Weapons
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/1/05_ultimate_weapons.json`
  - `GRE/1/05_ultimate_weapons.md`
  - `GRE/AUDIT/06_domain_05_ultimate_weapons.md`
  - `GRE/AUDIT/44_domain_05_ultimate_weapons_complete_structural_inventory.md`
  - `GRE/EVIDENCE/reports/GMV39-RECHECK-2026-11-30/05_ultimate_weapons_interactions.md`
- GRE metadata format: `v39` (not a game release version)
- Game version/build: UNKNOWN
- Access date: 2026-11-30
- Authority assessment: Direct evidence of what the extracted metadata package declares; not developer-official runtime implementation evidence.
- Recency assessment: TestAccount commit inspected 2026-11-30; do not infer game build from export date or metadata format.

## What this source supports

- Exact type, field, method, property, parameter, token, and offset declarations present in the Domain 05 JSON export.
- Cross-domain declaration references explicitly encoded in the export.
- Structural inventory counts and the exact named declarations described in the Domain 05 audit.

## What this source does not support

- Native method-body logic or exact call graph.
- Runtime execution order, formulas, caps, stacking, or conditions from names alone.
- A verified game release/build number.
- Treating decoded candidate defaults as verified gameplay values.

## Related records

- Claims: `CLM-D05-GRE-001`, `CLM-D05-GRE-002`, `CLM-D05-GRE-003`, `CLM-D05-GRE-004`
- Audit: `GRE/AUDIT/06_domain_05_ultimate_weapons.md`
- Structural inventory: `GRE/AUDIT/44_domain_05_ultimate_weapons_complete_structural_inventory.md`
