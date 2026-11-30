# 02 — GRE Domain Catalog

## Package coverage

The matching GRE extraction package contains 20 numbered domain exports. Audit 51 reports 1,059 domain memberships and 475 distinct type indices. Memberships overlap; repeated type indices are not independent evidence.

| # | Domain | Type records |
|---:|---|---:|
| 01 | Game Fundamentals | 53 |
| 02 | Enemies | 31 |
| 03 | Battle Conditions | 48 |
| 04 | Combat Mechanics | 79 |
| 05 | Ultimate Weapons | 70 |
| 06 | Workshop | 35 |
| 07 | Workshop Enhancements | 34 |
| 08 | Research | 15 |
| 09 | Modules | 108 |
| 10 | Cards and Masteries | 49 |
| 11 | Bots | 42 |
| 12 | Guardians | 65 |
| 13 | Perks | 39 |
| 14 | Relics | 45 |
| 15 | Vault | 59 |
| 16 | Economy and Progression | 137 |
| 17 | Formulas and Calculations | 57 |
| 18 | Strategy Interactions | 58 |
| 19 | Version History / Save and Migration | 23 |
| 20 | Experimental In-client Features | 12 |
| | **Total domain memberships** | **1,059** |
| | **Distinct type indices** | **475** |

## Interpretation

- Domain assignment is a topical projection, not a class boundary.
- Shared types such as `Main`, `PlayerData`, `Enemy`, and `ModuleManager` can appear in multiple domains.
- Do not count repeated appearances as separate classes or independent corroboration.
- The package's domain groupings are useful navigation and coverage indexes; they do not prove that every item is active in a live build.

## Domain-to-file map

| # | Source file pair |
|---:|---|
| 01–10 | `GRE/1/01_game_fundamentals` through `GRE/1/10_cards_masteries` |
| 11–17 | `GRE/2/11_bots` through `GRE/2/17_formulas_calculations` |
| 18–20 | `GRE/3/18_strategy_interactions` through `GRE/3/20_experimental_community` |

Each domain has a Markdown overview and a JSON structural export. For detailed field/method/token/offset records, consult the JSON file; for an initial human-readable map, consult the Markdown file.

## Structural closure limitations

Audit 51 explicitly records these open gaps:
- Metadata v39 is not mapped to a public game release/build.
- Domain grouping is heuristic and overlapping.
- Primitive default decoding is inferred.
- String-literal ownership may be unknown.
- Native method bodies and call graph are absent.
- The version-history domain is not a complete patch history.
- Experimental/Community is an in-client feature-marker domain, not proof of external community evidence.
- Serialized assets and remote configuration are absent.
- Package-wide fanmade-source comparison was not performed.

## How the next AI should use the catalog

Start with the relevant domain Markdown file, then inspect the matching JSON records for exact declaration names, indices, tokens, offsets, signatures, and raw bytes. Cross-reference shared type indices before describing relationships. Record a relationship as a hypothesis unless the inspected source supports more than co-occurrence.
