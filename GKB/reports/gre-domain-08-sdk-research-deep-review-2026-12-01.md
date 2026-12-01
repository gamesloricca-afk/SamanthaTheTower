# Domain 08 — Research SDK deep review (catalog, save reader, formulas)

- Review date: 2026-12-01
- Canonical destination: `GKB`
- GKB HEAD inspected before report: `4adb2d9ffd60a096646bb7ef9ce2d01f20c9d9c7`
- GRE branch: `TestAccount`
- GRE commit: `d1918c66c4a2d88656800515ef648124816680ec`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Objective

Continue Domain 08 Research review by cross-referencing the existing GRE declarations and canonical Research claims against the pinned SDK's generated Research index, manual lab catalog, save reader, unlock data, and formula implementations. Do not advance to Domain 09.

## SDK files inspected

All paths below are pinned to SDK commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

| File | Blob SHA | Review |
|---|---|---|
| `package.json` | `6956cab352e6af0b08932f753f83273186faa50a` | Confirms package version 0.14.1 |
| `src/data/generated/labs-research.generated.ts` | `7b47834ff1badf085c27930107a57f7f489f3a65` | Generated research index declares count 260 and carries index, name, description, slug, level cap, base coin/time and unlock fields |
| `src/data/labs/research.ts` | `ab35e9f224ab861b05ddb6398eff2a1e062a8db0` | Index/slug/name resolution and category enrichment |
| `src/data/labs/catalog.data.ts` | `e4ad660f77b45991eeb42a5167eeb43dda044ed6` | Hand-maintained level-by-level lab cost/time tables; source comments say values are checked against the community Effective Paths sheet and there is no upstream lab API |
| `src/data/labs/display-overrides.ts` | `67fd8c7b10a278229d0248bff0b5c2027b496551` | Save-index name/slug/category resolution and import-row lookup |
| `src/save/labs/read.ts` | `42adb79106c096099114f764070f7a454bd754c3` | Reads researchLevel, progress, active queue, speed-up, completion counters and favorites; warns when researchLevel length differs from import catalog count |
| `src/save/labs/types.ts` | `886e53de313e0b3b88cf9353537c1a874897534e` | Save extraction interfaces |
| `src/save/labs/remaining.ts` | `de6566e7096ef309d884f133f62981010ae2a71d` | Remaining-time estimate from next level duration, progress and lab-speed level |
| `src/data/labs/unlocks.ts` | `42fb70e05611ee388054d8a361f7560773a9922f` | Unlock requirements attributed in comments to Effective Paths spreadsheet |
| `src/mechanics/labs/research.ts` | `7cffe179e977b1933115d9295783e2586fb70f4c` | UW lab research multiplier and Swamp duration scaling helpers |
| `src/mechanics/labs/constants.ts` | `f77c7a64ae0dbc1468727d29927ad55dd70c82aa` | Dissonant Echo step and lab caps/constants |
| `src/mechanics/labs/compute.ts` | `451d0eed881dfc39b3c7209e19cf75aacfaab993` | Dissonant Echo benefit formula and research max-level resolution |
| `src/mechanics/effective-paths/lab-costs.ts` | `01ac1d62b00d7cb96878af28023be168ecfa3de4` | Effective Paths cost/time lookup and modifiers |
| `src/builders/lab-research.ts` | `913fb8d9117588d44bee3871d35d3e87467eebaa` | Calculator aggregates catalog costs and duration |
| `fixtures/data/save-format/lab_save_format.json` | `ca86a3d21106533d64cc18ea6a39c6a241466807` | Save-format fixture describes a 250-slot labOrder |
| `fixtures/save/labs-keys.sample.json` | `1ba10032f466a6dacb93c730f51320c315bbdda2` | Synthetic save keys and example arrays; explicitly not a real save |

Tests reviewed:
- `tests/save/lab-research-index-resolution.test.ts`
- `tests/data/lab-catalog-coverage.test.ts`
- `tests/data/lab-catalog-covers-the-game.test.ts`
- `tests/data/labs-research-split.test.ts`

## Findings and reconciliation

### 1. Research index count: unresolved internal discrepancy

Three source-level observations must remain distinct:

1. GRE Domain 08 decoded `Lab.RESEARCH_LIMIT = 260` as a candidate. Existing canonical claim `CLM-D08-GRE-006` correctly retains this as `HYPOTHESIS`.
2. SDK generated Research data declares `LAB_RESEARCH_COUNT = 260`; the pinned SDK test asserts both the constant and array length are 260. The generated rows include unnamed/reserved positions, so 260 is not a count of 260 named research entries.
3. Existing canonical claim `GKB-RESEARCH-0001` transcribes an SDK Knowledge Graph assertion `lab.research.slotCount = 250`. Separately, the SDK save-format fixture says `labOrder` documents a full 250-slot save array, while the SDK save reader compares the save's `researchLevel` length against the 260-row import catalog and warns when they differ.

This is a source-level discrepancy between the 250-slot save-format documentation/graph assertion and the 260-row generated research index/save-reader expectation. The current files do not establish whether this is stale save documentation, a later asset expansion, different game/save versions, or another indexing distinction. No value is selected as the correct live-game count.

Classification:
- Existing 250 and 260 assertions: `CONFLICT` for follow-up review, with a possible version/definition distinction still open.
- New independent canonical claim: none; the 260 candidate is already represented in `CLM-D08-GRE-006`, and the 250 SDK graph assertion is already represented in `GKB-RESEARCH-0001`.
- No claim was promoted to `VERIFIED`.

### 2. Catalog identity, levels, costs and times

The SDK has two separate data layers:
- Generated research-index data contains identity/description, index, level cap, base cost/time and unlock fields.
- `LAB_CATALOG` is a separate hand-maintained catalog with per-level coin costs and durations. Its own source comments state that it is front-end-owned, has no live lab API/upstream refresh, and is checked against the community Effective Paths sheet.

Therefore:
- The raw records are useful source-attributed catalog data, not direct proof of current game behavior.
- Per-level costs/times and unlock requirements retain community-sheet provenance/limitations; they must not be relabeled as official or VERIFIED.
- Generated base fields and manual level tables are not interchangeable.
- The save reader's remaining-time estimate is an SDK calculation using the manual catalog, the next working level, progress fraction and a linear lab-speed multiplier. It is an SDK implementation, not independently established in-game timing behavior.

### 3. Save-reader behavior

The reader maps `researchLevel[i]` by explicit save index, preserves unreadable positions as unknown, resolves names/slugs/categories through an import catalog and overrides, and reads optional queue/speed-up/favorite fields. It emits warnings for absent or unexpected research array lengths and for missing queue data.

The SDK tests specifically guard index-to-name alignment, reserved slots, Dissonant Echo indices 238–241, and category coverage. These are implementation/test assertions about the SDK reader; they do not independently establish every game-side save invariant.

### 4. Formula and unlock data

Reviewed formula helpers include:
- `getLabResearchMult`: returns 1 for level 0 or missing base entries; otherwise uses base benefit and, where enabled, benefit-increase curve.
- `scaleSwampDuration`: uses floored CC rating (minimum 1), the lab multiplier and input multiplier.
- Dissonant Echo: SDK formula uses `(floor(level) + 1) * 0.005`; the source comments say it matches the SDK catalog for four labs and 21 levels.
- Effective Paths cost/time functions use the hand-maintained catalog and apply coin discount and lab-speed modifiers as described in their source comments.

The reviewed source/test set does not supply GRE native method bodies or independent live-game tests for these formulas. Retain them as SDK implementation assertions, not VERIFIED game mechanics.

## Canonical comparison

- `CLM-D08-GRE-006` already records the GRE constants and explicitly notes that 260 is not assumed equivalent to the SDK graph's 250 slotCount.
- `GKB-RESEARCH-0001` already records the SDK graph's 250 slotCount as EXTERNAL-UNVERIFIED.
- `GKB-RESEARCH-0038` records the SDK graph's Gold Box rush efficiency step 0.015; this review did not establish semantic equivalence to GRE's differently named `LAB_RUSH_GOLD_BOX_DISCOUNT`.
- No exact duplicate, version variant, or new independently supportable game-mechanic claim was added in this pass.
- The 250/260 discrepancy is documented here for follow-up and should be formally linked in the canonical conflict register only after the existing conflict record schema and publisher path are applied.

## Existing ingestion workflow assessment

The repository already contains:
- `GKB/adapter/sdk-domain-catalog-staging.mjs`, which explicitly stages the SDK `LAB_CATALOG` export under Research while preserving raw records and source indices.
- `GKB/adapter/sdk-domain-catalog-audit.mjs`, a read-only structural audit.
- `GKB/adapter/controlled-import.mjs` and `reviewed-assertion-normalizer.mjs`, which support explicitly approved SDK data-catalog records.
- `gkb-d01-sdk-controlled-publish.yml`, which publishes the current reviewed SDK assertion batch from `sdk-assertions.json`.
- `sdk-catalog-ingestion-test.yml`, which stages and validates selected domain catalogs but does not publish them.
- A specialized SDK catalog publishing workflow for Perks, not Research.

The generic catalog normalizer supports Research records, but the currently inspected automated publication workflows do not provide a Research LAB_CATALOG batch path. The Perks-only publisher must not be repurposed to publish Research. This pass therefore did not bypass the existing pipeline with direct canonical writes, nor did it create a new publishing workflow or alter schema/infrastructure.

## Result

- Domain remains 08 — Research.
- Existing canonical Research count remains 56; net new persisted claims in this pass: 0.
- No canonical claim files were changed.
- No unsupported claim was promoted or silently resolved.
- No GKB staging snapshot was generated in this pass because the existing staging command runs inside the pinned GitHub Actions runtime; its workflow is read-only with respect to canonical publication.
- `main` was not modified.

## Remaining gaps / next priority

1. Determine the provenance/date/game-build for the 250-slot save-format fixture and SDK graph node versus the generated 260-row asset table.
2. Check whether the SDK's `LAB_RESEARCH_IMPORT_CATALOG` and `LAB_RESEARCH_BY_INDEX` are derived from the same asset snapshot and compare their index ranges.
3. Run the existing SDK domain-catalog staging and structural-audit jobs for Research, then review raw catalog records in bounded batches (maximum 25 approvals per controlled import).
4. Add a Research-specific reviewed-catalog publication route only if an existing workflow is extended through its established generic adapter; do not bypass explicit review or use the Perks-only publisher.
5. Seek game-version-specific save evidence before resolving 250 versus 260 or promoting any Research behavior to VERIFIED.

Domain 09 remains blocked until Domain 08's active gaps and eligible catalog batch have been processed and validated.
