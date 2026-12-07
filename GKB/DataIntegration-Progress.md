# Data Integration Progress

## Current state
- Status: **NOT STARTED — planning baseline recorded**
- Last checked: 2026-12-07
- Canonical target: `GKB` branch only
- No claims have been extracted, staged, approved, published, or counted as persisted by this integration task.
- Completed domains: 0/20
- Current domain: Game Fundamentals (not yet processed)
- Current publishing batch: 0/100 claims

## Inspected repository baseline
- `TestAccount` HEAD: `ec648d4ebbb9f24de01d656df867b4360f0736ff`
- `GKB` baseline HEAD before planning files: `71790b472e5865f2a81cb91318d3296202613d2b`
- Planning commits: Progress created at `4eeaca586f6b92940a0d2c86bf33e0ef68715699`; Plan created and compacted at `47d678b7d2c5e1b1967d32d8faa110d35ec141d2`.
- MyTower.App README blob: `cfbcbd24daa126da0bd9bec39b659943bb518f30`
- GRE Audit README blob: `559ceb9f8812d910abb9e4099260867acf6ffe75`
- GKB domain registry: 20 registered canonical domains.
- GKB README reports 5,283 canonical claim files. This is a file count, not a count of VERIFIED or evidence-complete claims.
- Pinned SDK reference: `thetowersdk@0.14.1`; MyTower notes identify release commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. Reconfirm SDK provenance before using it in a batch.

## Existing pipeline findings
- GKB already has GRE staging/review, GRE reviewed-claim normalization, controlled preview, reviewed external-source normalization, canonical publisher, schemas, source registry, and validators.
- Canonical publisher limit: 100 claims per publishing batch.
- GRE controlled-import preview limit: 25 approved claims per preview.
- `reviewed-external-source-batch-preview.mjs` is a fixed seven-record Domain 02 Fleet example, not a reusable general MyTower batch importer.
- MyTower is not currently listed in the inspected GKB source registry. Register/identify it through the existing source-governance workflow before canonical use; do not silently assign an invented source identity.
- MyTower README documents 66/66 Workshop and Enhancement reference routes, but its direct 2026-12-07 recheck yielded zero usable numeric tables for those 66 routes. Reference crosswalk coverage is not direct MyTower capture or proof of in-game behavior.
- GRE Audit README reports structural inventories across all 20 domains; structural completeness does not establish runtime mechanics or mean claims are already imported.

## Known cautions
- Reconcile stale or inconsistent source-status wording against the latest owner disposition and existing records. An owner-closed route/check is not evidence that its data was captured; do not reopen an explicitly closed check.
- Preserve MyTower attribution and page-level provenance.
- Keep GRE metadata format, SDK version, source version, and applicable game version distinct.
- Do not promote source assertions or reviewer approval automatically to `VERIFIED`.

## Per-domain ledger
| Domain | Extracted | Staged | Reviewed | Validated | Published | Persisted | Status / gaps |
|---|---:|---:|---:|---:|---:|---:|---|
| 01 Game Fundamentals | 0 | 0 | 0 | 0 | 0 | 0 | NOT STARTED |

Add rows for the remaining registered domains by editing this existing file only.

## Batch log
No integration batches executed yet.

For each batch, record: batch ID; domain(s); source and commit/version; candidate counts by reconciliation class; review decisions; validation commands and actual results; published claim IDs; commit SHA; canonical before/after counts; remaining conflicts and gaps.

## Planning artifact status
- `DataIntegration-Plan.md`: created on GKB; 4,876 characters (within the 5,000-character instruction limit).
- `DataIntegration-Progress.md`: created on GKB and updated with this baseline. No other files were created by this task.

## Next action
Start Domain 01 only after re-reading this file and `DataIntegration-Plan.md`. Inspect current GRE Domain 01 evidence, relevant MyTower.App files, pinned SDK 0.14.1 provenance, and all canonical Game Fundamentals claims. Reconcile before staging; do not assume any candidate is new.