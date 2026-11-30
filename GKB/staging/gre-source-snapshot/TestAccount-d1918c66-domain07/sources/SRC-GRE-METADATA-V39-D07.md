# Source — Samantha GRE metadata export (format v39), Domain 07 Workshop Enhancements

- Source ID: `SRC-GRE-METADATA-V39-D07`
- Title/name: Samantha GRE extracted metadata package — Domain 07 Workshop Enhancements
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/1/07_workshop_enhancements.json`
  - `GRE/1/07_workshop_enhancements.md`
  - `GRE/AUDIT/08_domain_07_workshop_enhancements.md`
  - `GRE/AUDIT/46_domain_07_workshop_enhancements_complete_structural_inventory.md`
- Version: GRE metadata format v39 (metadata format, not a game release version)
- GRE metadata format: `v39` (not a game release version)
- Game version/build: UNKNOWN
- Access date: 2026-11-30
- Authority assessment: Direct evidence of what the extracted metadata package declares; not developer-official runtime implementation evidence.
- Recency assessment: TestAccount commit inspected 2026-11-30; do not infer game build from export date or metadata format.

## What this source supports

- Exact type, field, method, property, parameter, token, and offset declarations present in the Domain 07 JSON export.
- Structural inventory counts and the enhancement-specific declarations described in the Domain 07 audit.

## What this source does not support

- Native method-body logic or exact call graph.
- Runtime enhancement effects, unlock conditions, cost formulas, rounding, caps, stacking, or purchase order from names alone.
- A verified game release/build number.
- Treating decoded candidate constants as verified enhancement counts or current game values.
- Treating PlayerData declarations as universal enhancement mechanics or actual player account values.
- A separate runtime class boundary for Workshop Enhancements; the audited declarations reuse Main and PlayerData types.

## Related records

- Claims: `CLM-D07-GRE-001` through `CLM-D07-GRE-003`
- Audit: `GRE/AUDIT/08_domain_07_workshop_enhancements.md`
- Structural inventory: `GRE/AUDIT/46_domain_07_workshop_enhancements_complete_structural_inventory.md`
