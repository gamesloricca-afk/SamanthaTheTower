# Source — Samantha GRE extracted metadata package, Domain 11 Bots

- Source ID: `SRC-GRE-METADATA-V39`
- Title/name: Samantha GRE extracted metadata package — Domain 11 Bots
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower/blob/d1918c66c4a2d88656800515ef648124816680ec/GRE/2/11_bots.json
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/2/11_bots.json`
  - `GRE/2/11_bots.md`
  - `GRE/AUDIT/23_domain_11_bots_initial_audit.md`
  - `GRE/AUDIT/24_domain_11_bots_complete_type_inventory.md`
- Version: Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- GRE metadata format: `v39`
- Game version/build: UNKNOWN
- Access date: 2026-11-30
- Authority assessment: Direct evidence of declarations in the inspected metadata export; not developer-official runtime implementation evidence.
- Recency assessment: The exact TestAccount source commit and JSON blob identity are pinned. The complete 42-record JSON was read through the Git database blob endpoint and parsed.

## What this source supports

- The 42 type records and their field, method, and property declarations in Domain 11.
- Exact BotType and AiState member labels.
- Selected Bot and Bots method signatures, property types, and data-model members.
- The structural inventory and limitations recorded in GRE Audit 24.

## What this source does not support

- Native method-body logic, call order, or current live-game behavior.
- Verified numeric enum assignments or decoded constant values.
- Actual Bot/Bot+ costs, benefits, cooldowns, synchronization rules, or preset restrictions from declarations alone.
- A verified game release/build number; metadata format v39 is not a game version.
