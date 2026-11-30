# Global Metadata v39 — Revalidation and AI Handoff

- Package: Samantha GRE recheck
- Review date: 2026-11-30
- Repository: `gamesloricca-afk/SamanthaTheTower`
- Branch: `TestAccount`
- Input: user-uploaded `global-metadata.dat`
- GRE evidence level: **Level 1 — declarations and metadata**
- Live runtime validation: **NOT TESTED**
- GKB promotion: **NONE — staging/reporting only**

## Purpose

This folder records the revalidation of the uploaded Global Metadata binary and provides an AI-readable cross-domain index. It supplements the existing GRE exports; it does not replace, rewrite, or duplicate the original exports in `GRE/1`, `GRE/2`, and `GRE/3`.

## Read this folder in order

1. [01_source_identity.md](01_source_identity.md) — binary identity, hash, format version, provenance, and limits.
2. [02_domain_catalog.md](02_domain_catalog.md) — all 20 GRE domains and their structural coverage.
3. [03_labs_workshop_costs.md](03_labs_workshop_costs.md) — Research/Labs, Workshop, Enhancements, cost interfaces, and unresolved prices.
4. [04_enemies_growth_behavior.md](04_enemies_growth_behavior.md) — enemy taxonomy, behavior declarations, candidate constants, and growth gaps.
5. [05_ultimate_weapons_interactions.md](05_ultimate_weapons_interactions.md) — UW identifiers, getter interfaces, enemy handlers, and interaction limits.
6. [06_modules_and_other_systems.md](06_modules_and_other_systems.md) — modules, rarity/type taxonomy, Bots, Guardians, economy, and adjacent systems.
7. [07_candidate_constants.json](07_candidate_constants.json) — machine-readable decoded candidates with raw offsets and bytes.
8. [08_ai_handoff.json](08_ai_handoff.json) — concise machine-readable source identity, findings, limitations, and next actions.

## Evidence rules for the next AI

- Treat this folder as a navigation and revalidation layer over the existing GRE extraction.
- Read the linked original domain `.md` and `.json` files before making a detailed claim.
- Do not interpret metadata format v39 as a game version.
- Do not infer runtime behavior from class, field, property, method, enum, or string names alone.
- Every numeric item in `07_candidate_constants.json` is a decoded candidate, not a verified gameplay value. Its unit and use site remain unknown unless another source establishes them.
- Do not invent Lab prices, research durations, Workshop costs, enemy growth curves, UW multipliers, module names, or execution order.
- Keep GRE declarations, SDK statements, community statements, player observations, calculations, and runtime measurements as separate evidence classes.
- Preserve conflicts and source provenance. Do not silently select a winning source.
- Do not automatically promote findings into GKB. Follow the explicit claim review and Project Owner approval process.
- Do not mix universal knowledge with player account data or player experiments.

## Main navigation to existing GRE exports

| Subject | Existing source |
|---|---|
| Fundamentals | `GRE/1/01_game_fundamentals.md` and `.json` |
| Enemies | `GRE/1/02_enemies.md` and `.json` |
| Battle Conditions | `GRE/1/03_battle_conditions.md` and `.json` |
| Combat Mechanics | `GRE/1/04_combat_mechanics.md` and `.json` |
| Ultimate Weapons | `GRE/1/05_ultimate_weapons.md` and `.json` |
| Workshop | `GRE/1/06_workshop.md` and `.json` |
| Workshop Enhancements | `GRE/1/07_workshop_enhancements.md` and `.json` |
| Research | `GRE/1/08_research.md` and `.json` |
| Modules | `GRE/1/09_modules.md` and `.json` |
| Cards and Masteries | `GRE/1/10_cards_masteries.md` and `.json` |
| Bots through Vault | `GRE/2/11_*.md` and `.json` through `GRE/2/15_*.md` and `.json` |
| Economy and Progression | `GRE/2/16_economy_progression.md` and `.json` |
| Formulas and Calculations | `GRE/2/17_formulas_calculations.md` and `.json` |
| Strategy Interactions | `GRE/3/18_strategy_interactions.md` and `.json` |
| Version / Experimental markers | `GRE/3/19_*.md` and `GRE/3/20_*.md` |

## Review outcome

The uploaded binary SHA-256 independently matches the hash already recorded by GRE Audit 51. Therefore, this is a revalidation of the same source binary identity, not evidence of a new game build. The game release/build remains unknown.
