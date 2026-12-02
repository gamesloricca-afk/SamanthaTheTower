# Source — Samantha GRE extracted metadata package, Domain 15 Vault

- Source ID: `SRC-GRE-METADATA-V39`
- Title/name: Samantha GRE extracted metadata package — Domain 15 Vault
- Author/maintainer: Samantha project repository; original extractor/source attribution not fully established
- Source type: Reverse-engineered metadata export / structural extraction
- Repository: https://github.com/gamesloricca-afk/SamanthaTheTower/blob/d1918c66c4a2d88656800515ef648124816680ec/GRE/2/15_vault.json
- Branch/ref inspected: `TestAccount`
- Inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Source files:
  - `GRE/2/15_vault.json` (blob SHA `7aaf028a1a0e65569940bc05be53d317b59a09ea`)
  - `GRE/2/15_vault.md` (blob SHA `bc1baeaf54bd619abcd6a48e29f61b486584ada7`)
  - `GRE/AUDIT/32_domain_15_vault_complete_structural_audit.md` (blob SHA `e0a2f194a6821a271509d0a019241b2a6660426f`)
  - `GRE/AUDIT/50_domain_15_vault_sdk_v29_crosswalk.md` (blob SHA `e5ba2099988ef0933097f87a792f5ddcacb2ddea`)
- Version: Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- GRE metadata format: `v39`
- Game version/build: UNKNOWN
- Access date: `2026-12-02`
- Authority assessment: Direct evidence of declarations in the inspected metadata export; not developer-official runtime implementation evidence.
- Recency assessment: Exact TestAccount commit and source blob identities are pinned.

## What this source supports

- Exact type, field, method, property, metadata-index, token, and available signature declarations in the pinned Vault JSON export.
- The structural inventory counts recorded by the JSON and its complete structural audit.
- Decoded candidate labels and raw values recorded in the export and companion index.
- Structural relationships explicitly encoded in the export.

## What this source does not support

- Native method-body logic, IL, or a complete runtime call graph.
- Runtime execution order, Vault unlock rules, purchase eligibility, respec/refund behavior, benefit calculations, or effects inferred from names alone.
- A verified game release/build number; metadata format v39 is not a game version.
- Treating decoded candidate values as verified gameplay values.
- Treating overlapping shared types in the Vault export as independent corroboration.
