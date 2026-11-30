# Source — Samantha GRE extracted metadata package, Domain 12 Guardians

- Source ID: `SRC-GRE-METADATA-V39`
- Title/name: Samantha GRE extracted metadata package — Domain 12 Guardians
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower/blob/d1918c66c4a2d88656800515ef648124816680ec/GRE/2/12_guardians.json
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/2/12_guardians.json`
  - `GRE/2/12_guardians.md`
  - `GRE/AUDIT/25_domain_12_guardians_initial_audit.md`
  - `GRE/AUDIT/26_domain_12_guardians_ui_and_generated_records.md`
- Version: Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- GRE metadata format: `v39`
- Game version/build: UNKNOWN
- Access date: 2026-11-30
- Authority assessment: Direct evidence of declarations in the inspected metadata export; not developer-official runtime implementation evidence.
- Recency assessment: The exact TestAccount source commit and JSON blob identity are pinned. The complete 65-record JSON was parsed; the audit files document the selected Guardian UI and TowerBuddy signature review.

## What this source supports

- The 65 type records and their field, method, property, token, and offset metadata.
- Exact ChipType member labels.
- Guardian preset, chip manager, UI, TowerBuddy, and TowerBuddyAbility declaration surfaces.
- The selected resolved signatures and limitations recorded in GRE Audits 25 and 26.

## What this source does not support

- Native method-body logic, call order, or current live-game behavior.
- Verified numeric enum assignments or decoded constant values.
- Actual Guardian unlock prices, chip costs, benefit formulas, slot limits, respec rules, drop probabilities, reward caps, or ability effects.
- A verified game release/build number; metadata format v39 is not a game version.
