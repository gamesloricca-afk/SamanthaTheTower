# Domain 01 — Game Fundamentals: revalidation checkpoint

- Review date: 2026-12-03
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GKB HEAD inspected before this checkpoint: `410ac233c2544dd731d1adab0ae123c0536ccaf6`
- GRE source branch: `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format; not a game release version)
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## 1. Status

**D01 remains OPEN FOR REVALIDATION. Do not mark this domain closed based on this checkpoint.**

The canonical domain is populated, and its original GRE and SDK publisher reports are present. However, no consolidated D01 closure report was found in the current GKB tree. The existing D01 integrity audit is historical and predates the current 5,266-claim tree. The source-level review queue therefore needs an explicit final disposition before D01 can be called complete.

This checkpoint does not select a source winner, merge claims, modify verification statuses, or infer that an earlier similarity classification is a semantic duplicate.

## 2. Current canonical inventory

The current GKB tree contains 2,362 files under `GKB/domains/game-fundamentals/claims/`:

- 2 GRE claims: `CLM-D01-GF-001` and `CLM-D01-GF-002`.
- 20 SDK claims: `CLM-D01-SDK-GF-001` through `CLM-D01-SDK-GF-020`.
- 2,340 legacy canonical records with `GKB-GAME-FUNDAMENTALS-` identifiers.

The two GRE claims record `StatType` and `UpgradeType` enum member declarations. Their VERIFIED scope is limited to declaration presence in the inspected metadata artifact; decoded numeric assignments and live-game use are not thereby verified.

The 20 SDK claims remain `EXTERNAL-UNVERIFIED`. Claims 001–016 were already present and the publisher skipped them without overwriting; claims 017–020 were newly created by the SDK publisher and record Attack Speed workshop starting value 1.00, increment 0.05, maximum 5.95, and 99 levels.

The 2,340 legacy records were counted from the current tree but were not all individually reopened in this checkpoint. Their presence is not represented as a fresh semantic or provenance audit.

## 3. GRE publication evidence

`GKB/reports/gre-domain-01-publish-report.json` records:

- Created: 2.
- Skipped: 0.
- Rejected: 0.

The source is `GRE/1/01_game_fundamentals.json` and its companion Markdown/audit material at TestAccount commit `d1918c66c4a2d88656800515ef648124816680ec`.

The metadata source uses format v39. It does not provide a public game release identifier, and declaration metadata is not treated as method-body or runtime evidence.

## 4. SDK reconciliation records re-opened

### Assertion-level pre-ingestion report

`GKB/reports/sdk-domain-01-duplicate-review.json` records 42 incoming assertions:

| Classification | Count |
|---|---:|
| `NEW_CANDIDATE` | 12 |
| `SAME_SUBJECT_REVIEW` | 30 |
| `EXACT_DUPLICATE` | 0 |
| `VERSION_VARIANT` | 0 |
| `POTENTIAL_TEXT_MATCH` | 0 |

The matching report is read-only. It records zero automatic merges, zero automatic approvals, and zero canonical writes. Its `SAME_SUBJECT_REVIEW` entries are review prompts, not proof of duplication or conflict. The report's matches include incoming-batch comparisons and must not be misrepresented as confirmed matches to existing canonical claims.

### Whole-node pre-ingestion report

`GKB/reports/sdk-domain-01-node-duplicate-review.json` records 10 incoming SDK graph nodes:

- 10 `NEW_CANDIDATE`.
- 0 `EXACT_DUPLICATE`.
- 0 `VERSION_VARIANT`.
- 0 `SAME_SUBJECT_REVIEW`.
- 0 `POTENTIAL_TEXT_MATCH`.

It also records zero automatic merges, zero automatic approvals, and zero canonical writes. These are node-level pre-ingestion classifications, not final claim approvals.

### SDK publisher report

`GKB/reports/sdk-domain-01-publish-report.json` records:

- Created: 4 — `CLM-D01-SDK-GF-017` through `020`.
- Skipped as existing claim IDs: 16 — `CLM-D01-SDK-GF-001` through `016`.
- Rejected: 0.

The publisher report confirms that existing files were not overwritten. It does not by itself disposition every one of the 42 assertion-level or 10 node-level review entries.

## 5. Source statements retained

The 20 persisted SDK claims include distinct source assertions about:

- Defense % hard cap: 98%.
- Wall rebuild-time floor: 150 seconds.
- Shockwave frequency floor: 7 seconds.
- Nominal maximum game-speed multiplier: 6.25x, alongside the SDK note that measured timer speed is closer to 5x.
- Thorns general cap: 99% and boss-target cap: 49.5%.
- Orb total: 14, with 11 clockwise and 3 counter-clockwise.
- Free-upgrade aggregate chance ceiling: 90.75%.
- Separate Attack, Defense, and Utility free-upgrade chances.
- Displayed game-speed rounding and base ladder top multiplier 5.
- Wall and Shockwave values improving downward.
- Thorns damage basis recorded by the SDK as enemy maximum health.
- Attack Speed workshop values recorded in claims 017–020.

These are separate source-scoped statements. A shared subject does not make them duplicates. In particular, a summary assertion and its component values can coexist when their scopes differ. Any apparent terminology mismatch (for example, floor versus cap) must remain visible and be reviewed against the exact source text rather than silently normalized.

## 6. Cross-domain routing and open review work

The D01 pre-ingestion reports include subjects also represented in other roadmap domains, including Combat Mechanics, Workshop, Formulas and Calculations, and Enemies. The later domain reports document several of these source assertions in their respective domains. That later review does not authorize an automatic merge into D01 or erase the original D01 source occurrence.

Remaining work before D01 closure:

1. Build a row-by-row disposition map for all 42 assertion-level entries, linking each to its source assertion, current canonical claim(s), and final classification.
2. Build a separate disposition map for all 10 whole-node entries; do not conflate node-level and assertion-level classifications.
3. For every `SAME_SUBJECT_REVIEW`, distinguish same subject from exact duplicate, version variant, scope difference, or genuine conflict. Keep both claims when they express different assertions.
4. Reopen the 2,340 legacy records in controlled batches for source/provenance and duplicate review; the current count is an inventory, not a completed audit.
5. Inspect the complete current GRE structural inventory and historical publication/review records for additional D01 evidence not represented by the two current GRE claim files.
6. Only publish genuinely new, supported claims through the existing reviewed publisher. Do not create duplicates merely to increase counts.

No claim is newly approved by this checkpoint. No verification status, schema, validator, or canonical claim file is changed by this report.

## 7. Validation and current repository state

At the inspected GKB HEAD:

- Total canonical claim files: 5,266.
- D01 Game Fundamentals claim files: 2,362.
- Saved D01 integrity audit sourceCount: 3,724; it is historical, not a fresh audit of the current tree.

The current GKB HEAD `410ac233c2544dd731d1adab0ae123c0536ccaf6` has successful GitHub Actions runs:

- GKB PR Regression: run `46929573422` — SUCCESS. The consolidated GKB validation, canonical integrity audit, GRE candidate triage/review packet generation, origin compatibility tests, TypeScript origin parser tests, source origin mapping tests, SDK JSON Schema inspection, and actual SDK knowledge-graph validation all succeeded.
- GKB Origin and SDK Compatibility: run `46929573983` — SUCCESS.
- GRE Structural Metadata Inventory: run `46929573765` — SUCCESS.

These are fresh repository-wide checks for the inspected HEAD. They do not replace the missing D01 row-by-row semantic review, and they do not mean the saved D01 audit itself is current.

## 8. Canonical result

- D01 claim files before/after this checkpoint: 2,362 / 2,362.
- New canonical claims from this checkpoint: 0.
- Existing claims overwritten, deleted, or merged: 0.
- Schema/validator changes: none.
- Branch `main`: not modified.

**Next priority remains D01: finish the assertion/node disposition maps and legacy provenance review before declaring the first roadmap domain closed.**
