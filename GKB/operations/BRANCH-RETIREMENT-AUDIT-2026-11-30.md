# Branch Retirement Audit — 2026-11-30

Repository: `gamesloricca-afk/SamanthaTheTower`  
Canonical comparison base: `GKB`  
Default branch: `main`  
Audit scope: all 27 branches returned by the repository branch listing.  
Policy: retain exactly `main`, `GKB`, `TestAccount`, `SDE`, `SJI`, `SOP`. Never modify `main`; `GKB` is canonical; `TestAccount` remains development.

## 1. Target branch set (6)

- `main` — stable; untouched.
- `GKB` — canonical base.
- `TestAccount` — development.
- `SDE`
- `SJI`
- `SOP`

## 2. Temporary branch inventory (21)

### A. Diverged from GKB — unique commit ranges must be preserved/documented

The exact range is identified by the branch tip SHA and merge-base SHA. The `ahead` value is the number of commits on that branch not contained in GKB at audit time. Commit links are reproducible from the recorded tip SHA.

| Branch | Ahead | Behind | Merge base | Branch tip SHA | Unique work observed in diff |
|---|---:|---:|---|---|---|
| `TestAccount-GRE-audit` | 348 | 843 | `bc9240b70a3d5763dbff05bf85694d16cc09e058` | `5400d8aeb965e619f0f8951997f36638c8fe9238` | Large GRE source corpus (20 domain metadata files), assembly/type/default/string indexes, audits/evidence, SDK 0.14.1 snapshot, workbook, CI workflows. Preserve; do not retire until source/artifact coverage is checked against GKB. |
| `gkb/canonical-integrity-audit` | 11 | 199 | `56cf0ce32c697074be62e4151b3a0cab69d81b8b` | `99de062253c8ce69807f232fecaf93509a4da681` | Canonical integrity audit adapter, tests, README/runtime changes. |
| `gkb/canonical-relationship-traversal` | 7 | 216 | `63587c37ef31e250ec5532c25177a39691c9f565` | `ce3a07e68ae98cf4dd59937bca9777549a25143a` | Canonical relationship traversal adapter and tests. Open PR #8 head. |
| `gkb/canonical-search-enhancements` | 7 | 197 | `a0ddfff3bc0125804d6e02ebf4d0715630e0d2ea` | `b8f94b704192e8441cf4f00bb32e2d7ea599200a` | Canonical search adapter and tests. |
| `gkb/evidence-navigator-improvements` | 12 | 198 | `646dd65973464aac9a6426f4f37e9b11d8bf66d6` | `b0a567904b2e5db6767619f3a361a60196d279a9` | GRE evidence navigator/source comparison adapter and tests. |
| `gkb/full-gre-source-import-2026-11-29` | 21 | 124 | `03b3d2b1c49f9873a715d4d1355a3a70089f6316` | `7b1e152f5442f90baf8cbd2bc8d9e0904b7d9559` | Full 20-domain GRE metadata snapshot and manifest under GKB staging. |
| `gkb/gre-candidate-ci` | 1 | 267 | `db31832ab171ad397702b68efa85bcc08d716cc0` | `346ce5ac9184c0d03bedee6fcbaf85ea965fc60f` | GKB PR regression workflow change. |
| `gkb/gre-review-provenance` | 3 | 200 | `cf06488c8bc46cccb3ee0a79e2422c394970dfb9` | `efdddeafb8a97798bd3545c76ac3fa578f5f855a` | GRE review packet provenance fields and tests. |
| `gkb/hybrid-review-automation` | 5 | 268 | `c7efbaeb640a6ca061d647fd48fffe364a109e35` | `9ebaac34842fe0881194cb86424a0c874ce856f4` | GRE candidate review/triage adapter, tests, workflow/runtime/README changes. |
| `gkb/knowledge-coverage-report` | 6 | 210 | `cb57dc765b5b8eb262c125977ade9a78e9de38fd` | `c4806f5cb0e38f05221edbdbb4e4ad6022d94531` | Canonical coverage report adapter and tests. Open PR #9 head. |
| `gkb/xd-01-cross-domain-candidates` | 4 | 23 | `578093e4cd801c134083b7c652311f7a92f56572` | `d47d0f95d567c51ce813c162caccd94ed3a8152d` | XD-01 candidate staging data and manifest. Open PR #18 head. |
| `gre-xd-candidate-integration-2026-11-29` | 15 | 23 | `578093e4cd801c134083b7c652311f7a92f56572` | `2b87722b0cd38a392616baca4ed3d60e40006b41` | XD candidate staging, three cross-domain evidence candidates, source/audit/report material, review adapter and tests. Open PR #19 head. |
| `phase3-completion` | 23 | 506 | `ab76ccaf0c409f49f1986ff213a1bb207989a577` | `8ee5dcfb54460905563c99f56ade0df2a857ff8c` | Phase-3 pipeline, controlled import, persistent staging, review queue, domain/review schemas, staging objects/snapshots, tests and completion report. Preserve until its staging/schema artifacts are checked against GKB. |

### B. Behind GKB only — no unique commits relative to GKB at audit time

These branches had `ahead=0`; they contain no branch-only commits compared with GKB. They are retirement candidates, subject to the open-PR dependency below.

- `gkb/architecture-map-2026-11-29` — behind 178.
- `gkb/canonical-source-provenance-management` — behind 188.
- `gkb/evidence-link-checker` — behind 201; **must remain while PR #8 and #9 use it as their base**.
- `gkb/initial-knowledge-seed-2026-11-29` — behind 181.
- `gkb/review-batch1-followups-2026-11-29` — behind 174.
- `gkb/run-candidate-triage-in-ci-2` — behind 261.
- `gre-gkb-integration-design` — behind 354.
- `gre-gkb-reconciled` — behind 340.

## 3. Open pull-request dependencies

The repository had four open draft PRs at inspection:

- PR #8: head `gkb/canonical-relationship-traversal`, base `gkb/evidence-link-checker`.
- PR #9: head `gkb/knowledge-coverage-report`, base `gkb/evidence-link-checker`.
- PR #18: head `gkb/xd-01-cross-domain-candidates`, base `GKB`.
- PR #19: head `gre-xd-candidate-integration-2026-11-29`, base `GKB`.

Do not retire any of these five referenced branch names until the corresponding PRs are merged or closed and their work is dispositioned.

## 4. Recommended retirement order

1. Resolve PRs #8, #9, #18 and #19. Review each diff and merge only after normal GKB validation; otherwise close with a documented disposition.
2. Compare the large source-bearing branches `TestAccount-GRE-audit`, `gkb/full-gre-source-import-2026-11-29`, and `phase3-completion` with the artifacts already retained on GKB. Do not discard unique source snapshots or staging objects.
3. Review and disposition the remaining diverged branches using the recorded tip and merge-base SHAs. A branch's unique range is addressable as the commits reachable from its tip but not from its recorded merge base.
4. Retire the eight behind-only branches after PR dependency #8/#9 is resolved.
5. Re-list branches and verify exactly the six target branches remain.

## 5. Safety and execution status

- All 27 branch names were inspected; the six target branches are identified.
- No branch was deleted, force-updated, merged, or renamed during this audit.
- `main` was not modified.
- Branch deletion is not exposed by the currently available GitHub connector actions. Its GitHub fetch action is read-only; the available `delete_file` action deletes repository files, not branches. Therefore branch retirement itself must be performed through GitHub's branch UI or a Git client with branch-delete permission.
- This report preserves the branch tips, merge bases, ahead/behind counts, observed unique work summaries, and open-PR dependencies before retirement. It is not a substitute for reviewing/validating the content before merging it into canonical GKB.

## 6. Validation still required

After manual retirement, verify:
- branch listing contains exactly `main`, `GKB`, `TestAccount`, `SDE`, `SJI`, `SOP`;
- default branch remains `main`;
- `GKB` and `TestAccount` still exist;
- no open PR references a retired head or base;
- the recorded unique work needed from diverged branches has been merged or otherwise archived.

