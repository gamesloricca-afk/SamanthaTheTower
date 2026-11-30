# Source — Samantha GRE extracted metadata package, Domain 09 Modules

- Source ID: `SRC-GRE-METADATA-V39`
- Title/name: Samantha GRE extracted metadata package — Domain 09 Modules
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower/blob/d1918c66c4a2d88656800515ef648124816680ec/GRE/1/09_modules.json
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/1/09_modules.json`
  - `GRE/1/09_modules.md`
  - `GRE/AUDIT/39_domain_09_modules_complete_structural_audit.md`
- Version: Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- GRE metadata format: `v39`
- Game version/build: UNKNOWN
- Access date: 2026-11-30
- Authority assessment: Direct evidence of declarations in the inspected metadata export; not developer-official runtime implementation evidence.
- Recency assessment: TestAccount commit inspected 2026-11-30. The older `GRE/AUDIT/09_modules-audit.md` references a different source upload hash and is not used as the current source identity; current claims use structural audit 39 and JSON blob SHA `016cc346`.

## What this source supports

- Exact type indices and declaration counts for module classes, enums, UI, banner, preset, and beta-module types.
- Selected method declarations and decoded-candidate labels recorded in the companion export.
- The structural inventory and limitations described in audit 39.

## What this source does not support

- Native method-body logic, complete call graph, or current live-game behavior.
- Verified values for decoded candidates.
- Current module drop rates, banner odds, merge recipes, reroll probabilities, costs, or module-effect calculations from names alone.
- A verified game release/build number; metadata format v39 is not a game version.
