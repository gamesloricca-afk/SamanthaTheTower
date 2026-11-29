# D02-01 — Enemies: GRE, SDK, and Community Evidence

- Report ID: D02-01
- Date: 2026-11-29
- Repository branch: TestAccount
- GRE source snapshot used for canonical review: TestAccount commit 8991fb9bcfbe309b4d41ec17b021886cec825e58
- GRE metadata format: v39 (not a game version)
- SDK source: thetowersdk@0.14.1, commit 9a95672578fa064d71ddd54fad2ce5027a310b3a
- Scope: initial source-scoped evidence expansion; runtime behavior remains partially unverified

## Objective

Build the first usable Enemies evidence set, publish only approved GRE declaration claims, inspect the pinned SDK, and preserve fanmade source differences without choosing a winner.

## GRE inspection

The Domain 02 export contains 31 type records (21 named and 10 compiler-generated/helper records). The structural inventory records 387 fields, 244 methods, and 37 properties. The source labels itself DIRECT_METADATA_DECLARATIONS; behavioral meaning unverified. Method bodies, call graph, assets, and remote configuration are absent from this GRE package.

The manifest records binary SHA-256 8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c. The original binary is not present in the checked-in tree and this hash was not independently recomputed in this task. Metadata format v39 does not identify a public game release/build.

## Canonical GRE declaration publication

Three claims were explicitly approved and published through the controlled publisher:

1. CLM-D02-EN-001 — EnemyType enum member declarations.
2. CLM-D02-EN-002 — FleetType enum member declarations.
3. CLM-D02-EN-003 — MiniBossController field and method declarations.

Publisher result: 3 created, 0 skipped, 0 rejected. Canonical verification status is VERIFIED only within the GRE metadata declaration scope. The claims do not establish live-game behavior.

DEFER decision:
- DamageReductionResult declaration was not duplicated because it is already represented by CLM-D04-DR-006 in combat-mechanics.

Unpublished GRE evidence candidates:
- CLM-D02-EN-004 — DamageSource enum member declarations.
- CLM-D02-EN-005 — Enemy.ApplyStun method signature.

These candidates remain on hold. The ApplyStun declaration does not establish duration units, eligibility, immunity, or effect behavior.

## Canonical validation

- Publisher report: 3 created, 0 skipped, 0 rejected.
- Integrity audit: PASSED_WITH_WARNINGS; 0 errors, 42 warnings, 20 informational findings (62 total).
- Canonical search: all three new claim IDs returned by the Enemies domain search.
- Workflow: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46227256291 (completed successfully).
- No later SDK/community claims were published to canonical GKB.

## TheTowerSDK 0.14.1 inspection

Package manifest confirms package version 0.14.1, MIT license, Node.js >=20, and public package subpaths including data, mechanics, and knowledge. The data and mechanics barrels re-export enemy modules; the knowledge entry point exports the enemy knowledge compartment and graph APIs.

The package README install example still says 0.13.0 while package.json says 0.14.1. This is retained as a documentation mismatch; the exact package manifest and pinned commit establish the SDK version used here.

Six source-scoped SDK claims are recorded:
1. CLM-D02-SDK-001 — enemy categories, spawn caps, and shared-mechanic statements.
2. CLM-D02-SDK-002 — Fleet spawn, immunity, and targetability statements.
3. CLM-D02-SDK-003 — Saboteur, Commander, and Overcharge statements.
4. CLM-D02-SDK-004 — Fleet spawn schedule table.
5. CLM-D02-SDK-005 — SDK enemy type summary catalog.
6. CLM-D02-SDK-006 — SDK statement of 85% Fleet Thorns resistance.

These are VERIFIED only as contents of the pinned SDK source. They are not automatically verified live-game mechanics.

GRE-versus-SDK catalog difference: GRE EnemyType declares ScatterMain and ScatterChild separately, while the SDK summary catalog uses Scatter. This is recorded as a naming/granularity difference, not automatically as a contradiction.

## Fanmade source comparison — Fleet Thorns resistance

Source-specific claims:
- CLM-D02-FAN-001 — Fandom Enemies page states 90% Fleet Thorns resistance. The direct page open returned HTTP 402; indexed page content was used. Its Fleet section includes a V27-era disclaimer.
- CLM-D02-REDDIT-001 — Reddit commenter in a 2025-09 discussion states 90% Fleet Thorns resistance. Direct page open failed; indexed comment content was used.
- CLM-D02-TOWERHUB-001 — Tower Hub states 85% Fleet Thorns resistance; page says last verified 2026-07-29 and attributes content to community testing plus V28.3 patch notes.
- CLM-D02-SDK-006 — TheTowerSDK 0.14.1 states 85% Fleet Thorns resistance.

Conflict CNF-D02-EN-001-THORNS-RESISTANCE remains OPEN. The 90% and 85% statements are preserved side by side; no value is averaged or selected.

Additional context source:
- CLM-D02-DEV-001 — Tech Tree Games V28.3 patch notes, dated 2026-06-29, state that Thorns effectiveness against Fleets changed from 10% effective to 15% effective and that Thorns now use a percentage of remaining health rather than absolute health. This is a developer patch-note statement, not a resistance percentage; no conversion is made in the claim.

The dates suggest possible version context: the Fandom section warns about V27 behavior, the Reddit comment predates V28.3, and Tower Hub's verification date follows V28.3. This is context only, not a forced resolution.

## Implementation

- Added five initial GRE declaration claim records; aligned their IDs with the already-published canonical claims and kept DamageSource/ApplyStun as unpublished candidates.
- Added six SDK source claims.
- Registered Fandom, Reddit, Tower Hub, and official V28.3 patch-note source records.
- Added Fleet Thorns conflict record and source links.
- Updated Domain 02 evidence index and source registry.
- Original GRE JSON exports were not modified.

## Testing and verification

- GRE JSON parsed and selected declarations inspected: PASS.
- Pinned SDK package metadata and source files inspected: PASS.
- Existing Domain 02 canonical publisher workflow: PASS (see linked workflow).
- Canonical integrity audit from that workflow: 0 errors; 42 warnings; 20 info.
- New GRE/SDK/community Markdown evidence records: paths and commits verified.
- No new automated validation workflow was run for the latest source expansion.
- No canonical preview, publisher, or integrity audit was run for the later SDK/community claims.

## Current disposition

- Canonical Domain 02 claims: 3 published.
- Unpublished GRE candidates: 2.
- SDK source-scoped claims: 6, all GKB HOLD.
- Community claims: 3, all EXTERNAL-UNVERIFIED and GKB HOLD.
- Developer patch-note context claim: 1, source-scoped and not promoted.
- Open source conflict: 1 (Fleet Thorns resistance).
- Total Domain 02 evidence claim records: 15.
- Runtime-tested Domain 02 claims: 0.

## Next priority

Proceed to Domain 03 — Battle Conditions. Keep Domain 02 open for additional source evidence and later review of the Fleet Thorns conflict. Do not turn declaration records or SDK/community statements into unqualified live-game facts.
