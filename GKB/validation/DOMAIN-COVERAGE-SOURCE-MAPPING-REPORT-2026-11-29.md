# Domain Coverage & Source Mapping Report

- Report date: 2026-11-29
- Repository: `gamesloricca-afk/SamanthaTheTower`
- Target branch: `GKB`
- Inspected GKB head: `03b3d2b1c49f9873a715d4d1355a3a70089f6316`
- Scope: the 16 registry domains that do not yet have populated canonical claim directories
- Status: `COMPLETED — SOURCE CANDIDATES ONLY`

## 1. Objective

Determine whether existing GRE structural metadata, GRE staged claims, and TheTowerSDK staging/catalog data can be organized under the 16 remaining GKB domains before creating or importing canonical claims.

This report is a coverage and navigation aid. It does not approve claims, verify gameplay mechanics, establish semantic identity from matching names, or resolve disagreements between fanmade sources.

## 2. Executive findings

- The canonical registry contains 20 domains. Four domains currently have canonical claim directories: Game Fundamentals, Enemies, Combat Mechanics, and Economy and Progression.
- The remaining 16 domains have source evidence or candidate material that can be organized for review. Coverage strength differs by domain.
- GRE structural inventory contains 1,059 domain-membership records across all 20 domains and 475 unique type indexes. The 16 in-scope domains account for 759 membership records. Memberships can overlap across domains; these are not 759 unique types.
- The GRE inventory contains 1,617 type declarations and 14,641 method declarations.
- The GRE staging snapshot contains 12 claim records and one conflict envelope. Most staged claims are in Combat Mechanics; a small number carry cross-domain tags. It is not a large pool of claim-level content for the 16 domains.
- SDK staging contains 1,618 assertions associated with 320 graph-node envelopes in the reviewed snapshots. All remain `EXTERNAL-UNVERIFIED`; no automatic approval or canonical write occurred.
- Four raw SDK data catalogs were staged: Research (234 records), Workshop (47), Cards and Masteries (32), and Perks (34), totalling 347 records.
- The existing catalog crosswalk found candidate matches but approved zero mappings. Exact text matches are not proof of semantic identity.
- No canonical claims should be generated from the counts in this report alone.

## 3. Domain coverage matrix

GRE counts below are direct metadata membership records from the structural inventory. SDK graph counts are candidate groupings based on source node identifiers/names in the staged graph; they are not approved Samantha domain mappings. Catalog counts refer only to the four raw SDK catalogs inspected.

| Domain | GRE membership records | SDK graph candidate nodes / assertions | Raw SDK catalog records | Coverage note |
|---|---:|---:|---:|---|
| 03 Battle Conditions | 48 | 4 / 11 | — | GRE structure and SDK graph candidates |
| 05 Ultimate Weapons | 70 | 25 / 156 | — | GRE structure and SDK graph candidates |
| 06 Workshop | 35 | Incomplete: named workshop node has 5 assertions | 47 | Catalog is useful; graph grouping is incomplete because individual stats also appear as root-level nodes |
| 07 Workshop Enhancements | 34 | 19 / 104 | — | GRE structure and SDK graph candidates |
| 08 Research | 15 | 6 / 46 | 234 | Research catalog plus graph candidates |
| 09 Modules | 108 | 46 / 307 | — | Includes module and assist-module graph candidates; unique-module catalog comparison remains a separate candidate-only review |
| 10 Cards and Masteries | 49 | 45 / 220 | 32 | Cards/Masteries catalog plus graph candidates |
| 11 Bots | 42 | 11 / 44 | — | GRE structure and SDK graph candidates; SDK graph references include bot upgrade data |
| 12 Guardians | 65 | 6 / 58 | — | GRE structure and SDK graph candidates; graph references include guardian upgrades |
| 13 Perks | 39 | 12 / 57 | 34 | Perks catalog plus graph candidates |
| 14 Relics | 45 | 5 / 34 | — | GRE structure and SDK graph candidates; SDK graph contains a source assertion about a 305-entry relic template catalog, not staged as one of the four raw catalogs in this review |
| 15 Vault | 59 | 4 / 22 | — | GRE structure and SDK graph candidates |
| 17 Formulas and Calculations | 57 | Cross-cutting; no separate domain count assigned | — | Candidate formula references occur in several mechanics/economy nodes |
| 18 Strategies and Build Interactions | 58 | 6 / 23 | — | Build-target and interaction candidates; some assertions are sentiment-class candidates |
| 19 Game Version History | 23 | 4 / 8 | — | Patch-note graph candidates; source assertions remain unverified |
| 20 Experimental and Community Knowledge | 12 | 9 / 30 | — | Community vocabulary/jargon candidates; not a validated community-experiment corpus |

**Counting cautions**

1. GRE membership records are metadata associations, not claims about runtime behavior.
2. SDK node/assertion grouping is a preliminary source-to-domain organization based on identifiers and labels. It is not a canonical mapping decision.
3. The Workshop graph grouping is explicitly incomplete; do not interpret its visible node/assertion count as total Workshop coverage.
4. Formula candidates are cross-cutting. Do not force every formula into one domain or count them as a separate SDK catalog.
5. The 16 sentiment-class candidate assertions are distributed across build-target and jargon/community-related graph material. The rest of the assertion triage's classification candidates are objective; neither classification is a verification result.

## 4. GRE source scope and limitations

Structural inventory source:
- Source branch: `TestAccount`
- Source commit: `62ae508f3473231b81d27903bdf63e899bb739be`
- Source file: `DOC-20261127-WA0002.bin`
- Metadata format version: `39`
- Game release version: unavailable (`null`)

The 1,059 domain-membership records are `DIRECT_METADATA_DECLARATION` records and remain `EXTERNAL-UNVERIFIED`. They help Samantha locate relevant types and methods; they do not establish that a declaration executes in the live game or that a mechanic behaves as its name suggests.

The GRE staging snapshot contains 12 claims and one conflict envelope. Its claims are mostly assigned to Combat Mechanics. Examples of cross-domain tags include:
- DR-006: Combat Mechanics + Enemies
- DR-007: Enemies + Combat Mechanics
- DR-008: Game Fundamentals + Battle Conditions + Combat Mechanics

These tags should be retained as source-provided domain associations. Do not copy the small GRE staging claim count into the 16-domain coverage as if each domain had a complete claim set.

## 5. TheTowerSDK source scope and limitations

SDK package: `thetowersdk@0.14.1`  
SDK game-version marker: `v28.3.0`  
Catalog workflow: [Run 45956527357](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/45956527357)  
Assertion triage/evidence workflow: [Run 46112878262](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46112878262)

The reviewed SDK staging preserves raw assertions, source records, and source-level verification labels. The assertion triage reported:
- 1,618 assertions examined
- 1,550 structurally triaged without a manual exception
- 68 manual-review records
- 797 assertions without assertion-level verification
- 0 mechanics verifications
- 0 canonical claims
- 0 automatic approvals
- 0 canonical writes

A successful structural triage means only that the relevant structure/provenance checks passed. It does not verify the mechanic. Missing assertion-level verification remains missing and is not inherited from a parent graph node.

The four selected raw catalogs contain 347 records. Their catalog structural audit reported 27 INFO findings and no ERROR or WARNING findings. This is a structural result, not a semantic/mechanics validation.

## 6. Mapping policy and conflict handling

Apply the following rules when turning this coverage map into review work:

1. Keep GRE declarations, GRE claims, SDK graph assertions, SDK catalog records, and community observations as distinct source records.
2. Preserve each source's name, source reference/revision, retrieval date, applicable game version, SDK version, raw content, and unknown fields where available.
3. Do not infer that equal names, labels, or strings identify the same mechanic or entity.
4. Do not auto-create relationships such as `GATES`, `SCALES`, `CAPS`, `INDEPENDENT_OF`, `SEPARATE_PURCHASE_FROM`, `DERIVED_FROM`, `MEMBER_OF`, or `APPLIED_BEFORE` from proximity or matching text alone.
5. If fanmade sources disagree, retain the statements side by side with their individual provenance and mark the relationship/conflict as unresolved. Do not rank sources or select a winner.
6. Keep SDK/GRE candidates `EXTERNAL-UNVERIFIED` until reviewed. Structural validation must not promote mechanics verification.
7. Do not promote account-specific observations into universal GKB claims without separate review and approval.

## 7. Recommended review order

The following order is a practical sequencing suggestion based on the available candidate material, not a statement about gameplay importance:

1. **Research, Workshop, Cards and Masteries, Perks** — raw SDK catalogs already exist and can be reviewed alongside their graph candidates.
2. **Modules, Ultimate Weapons, Workshop Enhancements** — substantial graph candidate groups are available; preserve existing catalog/document comparisons as separate evidence.
3. **Battle Conditions, Bots, Guardians, Relics, Vault** — organize the GRE declarations and SDK graph assertions into source-specific review queues.
4. **Game Version History** — inspect patch-note references and preserve each note's own version/date context.
5. **Formulas and Calculations; Strategies and Build Interactions; Experimental and Community Knowledge** — treat these as cross-cutting domains. Require explicit evidence links and keep sentiment distinct from objective assertions.

Before importing any material, generate per-domain review packets with source records, unresolved mappings, missing provenance, and conflicts. Only explicitly approved claims should proceed to controlled canonical publication.

## 8. Branch and repository safety

At inspection time:
- `GKB`: `03b3d2b1c49f9873a715d4d1355a3a70089f6316`
- `main`: `92b822bc16bc290d4158ca420e228848f172e248`
- `TestAccount`: `2050b6d806ae281990d0b06bab1204f63d7e9322`

GitHub compare reported:
- `main...GKB`: diverged; GKB is 719 commits ahead and 52 behind.
- `TestAccount...GKB`: diverged; GKB is 719 commits ahead and 342 behind.

No merge, rebase, branch movement, or change to `main` was performed for this report.

## 9. Implementation and validation status

- Report authored as a documentation artifact on branch `GKB`.
- No canonical domain files, claim records, schemas, adapters, or staging data were modified.
- No SDK/GRE data were imported or promoted.
- No code tests were run; this change is documentation-only.
- Source workflow/test results cited above belong to their respective earlier workflow runs and are not tests of this report.

## 10. Next priority

Build a simple per-domain source review queue from this matrix. Each row should link back to its raw source record and show the source status, game/SDK version, missing provenance, and unresolved conflicts. Keep the workflow read-only until an explicit approval is recorded.
