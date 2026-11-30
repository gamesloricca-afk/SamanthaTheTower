# Source — Samantha GRE extracted metadata package, Domain 10 Cards and Masteries

- Source ID: `SRC-GRE-METADATA-V39`
- Title/name: Samantha GRE extracted metadata package — Domain 10 Cards and Masteries
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower/blob/d1918c66c4a2d88656800515ef648124816680ec/GRE/1/10_cards_masteries.json
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/1/10_cards_masteries.json`
  - `GRE/1/10_cards_masteries.md`
  - `GRE/AUDIT/22_domain_10_cards_masteries_full_json_metadata.md`
- Version: Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- GRE metadata format: `v39`
- Game version/build: UNKNOWN
- JSON blob SHA: `705c4d4b6d3fe8ecb6e82e158bb20fb8e371ca2d`
- Companion Markdown SHA: `6dfdaf8698ae6270ab7c293ce4f85ed74f1c2ac2`
- Full JSON audit SHA: `39664a15e94e0a1409faf66d9c240c5c9fa40996`
- Access date: 2026-11-30
- Authority assessment: Direct evidence of declarations in the inspected metadata export; not developer-official runtime implementation evidence.
- Recency assessment: TestAccount commit inspected 2026-11-30. The complete JSON was read through the Git database blob endpoint and parsed from the exact blob SHA.

## What this source supports

- Exact type indices, field/method/property counts, selected member names, and enum declarations in the Domain 10 JSON export.
- Card save-state field names and card/mastery interface declarations.
- Decoded candidate labels as explicitly marked by the export.

## What this source does not support

- Native method-body logic, live-game behavior, or current game release/build.
- Verified numeric enum assignments, save-index mappings, or decoded constants.
- Actual card draw probabilities or mastery progression rules from declarations alone.
- Treating metadata format v39 as a game version.
