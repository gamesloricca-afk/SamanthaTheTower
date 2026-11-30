# Source — Samantha GRE extracted metadata package (format v39), Domain 08 Research

- Source ID: `SRC-GRE-METADATA-V39-D08`
- Title/name: Samantha GRE extracted metadata package — Domain 08 Research
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower/blob/d1918c66c4a2d88656800515ef648124816680ec/GRE/1/08_research.json
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/1/08_research.json`
  - `GRE/1/08_research.md`
  - `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`
- Version: GRE metadata format v39 (metadata format, not a game release version)
- GRE metadata format: `v39` (not a game release version)
- Game version/build: UNKNOWN
- Access date: 2026-11-30
- Authority assessment: Direct evidence of what the extracted metadata package declares; not developer-official runtime implementation evidence.
- Recency assessment: TestAccount commit inspected 2026-11-30; do not infer game build from export date or metadata format.

## What this source supports

- Exact type, field, method, property, parameter, token, and offset declarations present in the Domain 08 JSON export.
- The structural inventory and declaration details described in the Domain 08 audit.
- ResearchCategory enum labels, Lab/LabClock/LabSpeedUp/LabTimeManager interface declarations, and shared PlayerData research-state fields.

## What this source does not support

- Native method-body logic or exact call graph.
- Complete current research catalog, exact benefits, coin costs, research durations, prerequisites, speed-up prices, or boost stacking from names alone.
- Current remote-config values or live-game behavior.
- Treating decoded candidate constants as verified current gameplay values.
- Treating PlayerData declarations as universal research mechanics or player-specific account values.
- A verified game release/build number; metadata format v39 is not a game version.

## Related records

- Claims: `CLM-D08-GRE-001` through `CLM-D08-GRE-006`
- Audit: `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`
- SDK comparison: TheTowerSDK `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
