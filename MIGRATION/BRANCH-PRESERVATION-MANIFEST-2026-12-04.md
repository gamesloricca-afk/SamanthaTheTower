# Branch Preservation Manifest

- Task ID: `BRANCH-CONSOLIDATION-TESTACCOUNT-2026-12-04`
- Repository: `gamesloricca-afk/SamanthaTheTower`
- Target branch: `TestAccount`
- Pre-migration TestAccount HEAD: `d8a47aa0cbe39e172fdf9e4894370e867ac71782`
- Pre-migration TestAccount tree: `c190668ac0680f6eb7a2797067249caa1b0e8701`
- AUDIT HEAD inspected: `4fe60b1fdce04cac5f8b9cad927bab267dd82acf`
- Branch inventory verified immediately before write: 36 branches; 7 retained; 29 source branches.
- Preservation mechanism: archive-anchor commit with the current TestAccount commit as first parent and each source branch HEAD below as an additional parent.
- Tree policy: retain the current TestAccount tree and add only this manifest. Source trees are not merged into the active working tree by this preservation step.
- Meaning: preserves the source commits and their ancestors as reachable Git history. It does not prove their code is integrated, tested, or production-ready.
- No source branch is deleted by this operation. User will manually delete non-target branch refs after reviewing this manifest and later migration verification.
- Selective migration of required active files is a separate pending step.

## Retained branches

- `main`
- `GKB`
- `AUDIT`
- `SDE`
- `SJI`
- `SOP`
- `TestAccount`

## Preserved source branch tips

| Source branch | Preserved HEAD SHA |
|---|---|
| `TestAccount-GRE-audit` | `5400d8aeb965e619f0f8951997f36638c8fe9238` |
| `gkb/architecture-map-2026-11-29` | `b0996f6e926df12a41156db2771eaf9afa4b708a` |
| `gkb/audit-validation-20261202` | `b8f35ecab21d7e4e0f3fa792f7ca38bdc25fa7a6` |
| `gkb/canonical-integrity-audit` | `99de062253c8ce69807f232fecaf93509a4da681` |
| `gkb/canonical-relationship-traversal` | `ce3a07e68ae98cf4dd59937bca9777549a25143a` |
| `gkb/canonical-search-enhancements` | `b8f94b704192e8441cf4f00bb32e2d7ea599200a` |
| `gkb/canonical-source-provenance-management` | `6e00b37a04c2a45cf0a6b86524088d2f268d5713` |
| `gkb/duplicate-subject-audit` | `340c42c1e78d37616abfc069925b87e8a4e84d7b` |
| `gkb/enemy-subject-duplicate-review` | `1a71c532b30e5aed6d5a7af1d481fcb654348f8b` |
| `gkb/evidence-link-checker` | `1908df6c490abb5505c63413ec73ba6cd721f43d` |
| `gkb/evidence-navigator-improvements` | `b0a567904b2e5db6767619f3a361a60196d279a9` |
| `gkb/full-gre-source-import-2026-11-29` | `7b1e152f5442f90baf8cbd2bc8d9e0904b7d9559` |
| `gkb/game-fundamentals-coin-bonus-provenance` | `613770880ac9f251f0f5dff9808330b39b9fed23` |
| `gkb/gre-candidate-ci` | `346ce5ac9184c0d03bedee6fcbaf85ea965fc60f` |
| `gkb/gre-review-provenance` | `efdddeafb8a97798bd3545c76ac3fa578f5f855a` |
| `gkb/hybrid-review-automation` | `9ebaac34842fe0881194cb86424a0c874ce856f4` |
| `gkb/initial-knowledge-seed-2026-11-29` | `c783acc9dda466bfa9210b3bdc45c4e504b1ece3` |
| `gkb/knowledge-coverage-report` | `c4806f5cb0e38f05221edbdbb4e4ad6022d94531` |
| `gkb/pre-ingestion-duplicate-guard` | `75fad7b14d51b9927d693740f3ccd9fe192c43a8` |
| `gkb/review-batch1-followups-2026-11-29` | `e7baa8a7a6821859fa87a8c42a56c1dd675e1f42` |
| `gkb/run-candidate-triage-in-ci-2` | `98e09e54c35f31c02d775376605517f4122f6a78` |
| `gkb/run-canonical-integrity-audit` | `7af33dd5ed88b6d632b438a0afb5a87e75192ccd` |
| `gkb/xd-01-cross-domain-candidates` | `d47d0f95d567c51ce813c162caccd94ed3a8152d` |
| `gre-gkb-integration-design` | `d1cbead5f82135abbda5ce83d5f6c2e3f96c7daf` |
| `gre-gkb-reconciled` | `1188fc3a3fd843840e6c06b5c6247408d13c0d91` |
| `gre-xd-candidate-integration-2026-11-29` | `2b87722b0cd38a392616baca4ed3d60e40006b41` |
| `integration/gre-sdk-gkb-pipeline` | `09e89afa41dce0aae2fe470df2ddd1dbcebff10d` |
| `phase3-completion` | `8ee5dcfb54460905563c99f56ade0df2a857ff8c` |
| `sdk-catalog-ingestion-extension` | `e025c8c5861e4967fd9cf66fc6bb50ca16aaba56` |

## Manual retirement gate

1. Verify this manifest is present on TestAccount.
2. Verify the archive-anchor commit has all 29 source commits as parents and each source SHA is reachable.
3. Review PR and automation references. Repository PR search returned no matches, but that search is not conclusive proof that no PR references exist.
4. Complete and verify selective migration of active files before deleting refs.
5. Preserve ownership boundaries: GKB canonical data remains owned by GKB; SJI account data remains owned by SJI.
6. Do not interpret preserved ancestry as merged implementation.
## Selective content review — 2026-12-04

- `TestAccount-GRE-audit`: source tree contains 1,939 blobs; pre-anchor TestAccount tree contains 1,975 blobs. Tree comparison found **0 source-only paths** and 2 differing blobs: `GRE/EVIDENCE/README.md` and `GRE/EVIDENCE/sources/SRC-GRE-METADATA-V39.md`. Line-level comparison found no source-only lines; TestAccount contains additional revalidation notes in both files. **Disposition: do not copy; TestAccount already contains the fuller versions.**
- 22 `gkb/*` branches: tree comparisons show their unique content is under the GKB ownership area (canonical data, adapters, governance, reports, schemas, tests, and GKB workflows). **Disposition: preserve history only; do not copy canonical GKB content into TestAccount.**
- 6 GKB/SDK integration and phase branches (`gre-gkb-integration-design`, `gre-gkb-reconciled`, `gre-xd-candidate-integration-2026-11-29`, `integration/gre-sdk-gkb-pipeline`, `phase3-completion`, `sdk-catalog-ingestion-extension`) likewise contain GKB-owned implementation and/or GKB-specific workflows. Their active-tree content remains under GKB ownership; no blind copy into TestAccount.
- Current TestAccount already contains the REL GKB read-only provider and module-level integration tests. Its tested code parent `d8a47aa0cbe39e172fdf9e4894370e867ac71782` passed CI run `47244929842` (10 unit tests + 3 GKB integration tests). The archive-anchor itself changes only the manifest; this does not claim a new CI run on the anchor.
- **Selective migration result: no additional source files selected for copying into TestAccount.** This is deliberate, not an omission: the only TestAccount-oriented source branch is older/subset content; other branches are GKB-owned or GKB/SDK pipeline work. All 29 source branch tips remain reachable through the archive-anchor ancestry and are indexed above.
- Active TestAccount tree remains based on the pre-anchor tree plus the preservation manifest. No GKB canonical records or SJI account data were copied, rewritten, or published.