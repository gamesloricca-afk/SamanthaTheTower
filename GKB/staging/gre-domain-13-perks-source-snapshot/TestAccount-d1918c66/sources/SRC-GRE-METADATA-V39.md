# Source — Samantha GRE extracted metadata package, Domain 13 Perks

- Source ID: `SRC-GRE-METADATA-V39`
- Title/name: Samantha GRE extracted metadata package — Domain 13 Perks
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower/blob/d1918c66c4a2d88656800515ef648124816680ec/GRE/2/13_perks.json
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/2/13_perks.json` (blob SHA `0dfbc592dec429c7ef46371d9c9a5e451a4fe5bc`)
  - `GRE/2/13_perks.md` (blob SHA `45e6e7731c436015bfe7236637732654e89da8f9`)
  - `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md` (blob SHA `4d21176b864f4c448c77d3de2fdfbf0ef6302b69`)
- Version: Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- GRE metadata format: `v39`
- Game version/build: UNKNOWN
- Access date: 2026-12-01
- Authority assessment: Direct evidence of declarations and decoded candidate records in the inspected metadata export; not developer-official runtime implementation evidence.
- Recency assessment: Exact TestAccount commit and source blob identities are pinned. The Domain 13 structural audit records the inventory and explicitly limits decoded constants to candidate status.

## What this source supports

- Presence of 39 type records and their field, method, and property metadata in the Domain 13 export.
- Exact declared type and member names, metadata indices, and the selected method signatures transcribed in the audit.
- The exact decoded candidate values, raw bytes, and decoder labels recorded in the audit.

## What this source does not support

- Native method-body logic, IL, or a complete runtime call graph.
- Runtime execution order, numeric formulas, caps, unlock conditions, or behavior from names alone.
- A verified game release/build number; metadata format v39 is not a game version.
- Treating decoded candidate defaults as verified gameplay values.
- Treating shared Main and PlayerData declarations as Perks-exclusive or independent corroboration.
