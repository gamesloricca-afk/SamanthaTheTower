# REC-GKB-003 — Cross-Branch Cleanup and Domain 17 Batch Reconciliation

- **Task ID:** `REC-GKB-003-CROSS-BRANCH-README-GKB2-DOMAIN17-2026-12-04`
- **Inspection timestamp:** 2026-12-04 12:47:25 +07:00
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Reference branch:** `AUDIT`
- **Preflight AUDIT HEAD:** `04f1fef8bd2d31049a39c30e514c34d1b996fc84`
- **MasterPrompt blob:** `543aac32dd9230e81cbbd82a262a315026ffa152` (read in full; 816 lines)
- **Status:** branch cleanup partially completed and verified; GKB2 retained; Domain 17 batches 05/06/07 not republished because their canonical claim IDs already exist.

## 1. Scope and method

Owner request:
1. Inspect all repository branches for `GKB2` and case-variant/duplicate root README files; remove only safe duplicates/empty artifacts.
2. Reconcile Domain 17 batches 05, 06, and 07. Publish only genuinely new, unique records not already represented in canonical GKB or another domain. Preserve competing source claims; do not choose a winner.

Read the current AUDIT `MasterPrompt.md` in full and reviewed the current checkpoint, progress, decision log, changelog, and REC-GKB-002 dependency/path report. Re-enumerated all seven branches and fetched recursive Git trees (all returned `truncated=false`). Reviewed the root README variants, GKB2 artifact, three staged batch JSON files, canonical claim inventory, canonical claim schema, evidence/conflict policy, and Domain 17 closure report.

## 2. Branch inventory — before cleanup

| Branch | HEAD before write | Root README state | GKB2 state |
|---|---|---|---|
| AUDIT | `04f1fef8bd2d31049a39c30e514c34d1b996fc84` | `README.md` blob `b63e1d0a...` (21,867 bytes); `readme.md` blob `537bc5ed...` (8,839 bytes); different contents | `GKB2/README.MD`, 4 bytes, blob `90e52763...`, content `tes\n` |
| GKB | `e0edb39b562f510e51ba25f79dde5cca84fbf760` | `README.md` and `readme.md` both blob `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a`, 8,839 bytes | `GKB2/README.MD`, 4 bytes, content `Tes\n` |
| SDE | `5bae96a6a14469669112735ae25f3eb4a6ab1141` | Both casing variants had identical blob `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a` | No GKB2 |
| SJI | `743c73938735d08465c51f4fb20eacb8ca5c842b` | Both casing variants had identical blob `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a` | No GKB2 |
| SOP | `fc7486f07f05e21638c47c100d48b1fa161b307c` | Both casing variants had identical blob `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a` | No GKB2 |
| TestAccount | `93c604eb85684c58aab92b2e3b2c6db842d51a08` | Only `README.md` (14,782 bytes) | No GKB2 |
| main | `fb6cc2392b95709773b274881ea89955a8d184aa` | `README.md` and `readme.md` have different blobs/content, same divergence as AUDIT | `GKB2/README.MD`, 4 bytes, content `tes\n` |

The recursive trees for all seven branches were complete and not truncated.

## 3. Cleanup performed

### 3.1 Exact duplicate README copies removed

Removed only lowercase `readme.md` where its full Git blob was byte-identical to the retained uppercase `README.md`:

| Branch | Deleted path | Deleted blob SHA | Resulting branch HEAD |
|---|---|---|---|
| GKB | `readme.md` | `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a` | `415de816ba6576ff4477ffdc97abfe77b5e3bd97` |
| SDE | `readme.md` | `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a` | `5628d8c901474064938a82d481e4ba6a6716f3cb` |
| SJI | `readme.md` | `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a` | `cfebd473875a680b94a1164e8cd8b40531ae9c58` |
| SOP | `readme.md` | `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a` | `9a95db591c213fa87c9e2903ba6ac4844831fbd5` |

The first grouped delete attempt returned a 409 due to a mistyped SHA. Subsequent branch-tree verification showed GKB, SDE, and SOP deletions had succeeded; SJI was then deleted with its exact blob SHA. All four branches were re-scanned after writes.

### 3.2 README variants deliberately retained

- `main` and `AUDIT`: both `README.md` and `readme.md` remain because their blobs and contents differ. Removing either would discard distinct project documentation; this is a case-collision/content-divergence issue, not an exact duplicate.
- `TestAccount`: only `README.md` exists; no action.
- `GKB`, `SDE`, `SJI`, `SOP`: uppercase `README.md` retained; exact duplicate lowercase copy removed.

### 3.3 GKB2 deliberately retained

`GKB2` exists only on `main`, `AUDIT`, and `GKB`. Each contains one non-empty file, `GKB2/README.MD`, with four bytes of text (`tes\n` on main/AUDIT; `Tes\n` on GKB). It is not an empty folder/file. No inspected consumer was found in the prior REC-GKB-002 package/workflow/architecture-map inventory, but its purpose/ownership is still unknown. Therefore it does **not** meet the user's empty-item deletion condition and was not removed.

## 4. Domain 17 batches 05/06/07 — reconciliation

All three batch files were read from `AUDIT`; the prior cross-branch scan established identical staged copies on `main` and `AUDIT`, and absence at those batch paths on `GKB`.

Shared source provenance:
- Repository: `TmRxJD/TheTowerSDK`
- Package: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Knowledge graph v3 generated 2026-10-15; `readAgainstVersion v28.3.0`
- This is third-party SDK/source-model provenance, not independent live-game verification.

| Batch | Source assertions | Approved-new in that batch | Deferred | Other reconciliation |
|---|---:|---:|---:|---|
| 05 — publish-2 corrected | 25 | 24 | 1 | 1 conflict record |
| 06 — final review | 63 | 55 | 8 | 6 exact duplicates; 1 same-subject review; 1 conflict record; 2 conflicting claims |
| 07 — publish-3 | 14 | 6 | 8 | 6 exact duplicates; 1 same-subject review; 1 conflict record |

These are batch-local counts and must not be added as unique totals. Batch 05's approved IDs are a subset of batch 06's approved IDs; batch 07's approved IDs are also included in batch 06. The union is 55 approved canonical IDs: `CLM-D17-SDK-001`–`031` excluding `032`, plus `CLM-D17-SDK-033`–`056`.

### 4.1 Canonical identity check

The current GKB branch tree at HEAD `e0edb39b562f510e51ba25f79dde5cca84fbf760` already contains canonical files `CLM-D17-SDK-001.json` through `CLM-D17-SDK-079.json` under:

`GKB/domains/formulas-and-calculations/claims/`

Therefore every approved claim ID represented in batches 05/06/07 (001–056, excluding the skipped 032) already has a canonical identity in the same domain. The domain closure report dated 2026-12-02 independently records 79 SDK claims and states that the later correction/publication batches populated these IDs. No new canonical claim ID from batches 05/06/07 remains to publish.

**Disposition:** do not republish these 55 IDs and do not overwrite existing canonical files. The current check establishes identity/path overlap; it did not perform a full field-by-field payload equality comparison for all 55 records. If a future source assertion differs materially from the existing record, preserve it as a separate source-attributed claim with a new identity and explicit relationship/conflict metadata rather than overwriting the existing claim.

### 4.2 Deferred and conflicting material

- Batch 05 deferred the `freeUpgradeChance=0.9075` hard-cap assertion because the SDK node summary and disambiguation conflicted. The later D17 closure report states that batches 12/13 reviewed the pinned `tower.ts` and corrected this internal conflict; canonical `CLM-D17-SDK-032` remains `EXTERNAL-UNVERIFIED`.
- The eight deferred decisions in batches 06/07 are repeated review state, not eight new unique records. They include exact duplicates, a same-subject card-specific Berserker review, and the free-upgrade contradiction noted above.
- The current D17 canonical conflict remains the Thorns Protector penalty:
  - `CLM-D17-SDK-042`: code-origin report of 30%.
  - `CLM-D17-SDK-043`: wiki-origin report of 60%.
  - Both remain `CONFLICTING`; conflict group `GKB-CONFLICT-D17-THORNS-PROTECTOR-PENALTY-001` remains OPEN.
  - Neither source is selected as winner.

This disposition matches the GKB claim schema and evidence/conflict policy: competing claims retain their own provenance/status; Samantha presents the available source reports and does not silently select one. No source claim is promoted to `VERIFIED` solely because it appears in TheTowerSDK.

## 5. Verification after cleanup

A fresh recursive tree scan was performed on all seven branches; all returned `truncated=false`.

| Branch | Post-write HEAD | Root README result | GKB2 result |
|---|---|---|---|
| AUDIT | `04f1fef8bd2d31049a39c30e514c34d1b996fc84` | Both variants retained; different content | Present, non-empty |
| GKB | `415de816ba6576ff4477ffdc97abfe77b5e3bd97` | Only uppercase README remains | Present, non-empty |
| SDE | `5628d8c901474064938a82d481e4ba6a6716f3cb` | Only uppercase README remains | Absent |
| SJI | `cfebd473875a680b94a1164e8cd8b40531ae9c58` | Only uppercase README remains | Absent |
| SOP | `9a95db591c213fa87c9e2903ba6ac4844831fbd5` | Only uppercase README remains | Absent |
| TestAccount | `9fc8583e1ae4983278da80d3bd765f288e448b25` | Only uppercase README remains | Absent |
| main | `fb6cc2392b95709773b274881ea89955a8d184aa` | Both variants retained; different content | Present, non-empty |

The TestAccount HEAD differed from the earlier inventory SHA during the scan; no write was made to TestAccount in this task. Its current tree still shows only the same root `README.md` path and no GKB2. No claim is made about the cause of that external HEAD movement.

## 6. Test and validation status

- Branch inventory: PASS; seven branches enumerated; recursive trees not truncated.
- Duplicate README cleanup: PASS; post-write tree confirms lowercase duplicates absent from the four authorized branches and uppercase copies retained.
- GKB2 emptiness check: PASS; files are non-empty, so no deletion performed.
- Domain 17 identity check: PASS for canonical ID/path existence (55 approved IDs already have canonical files).
- Full payload equality for all 55 batch/canonical pairs: NOT RUN.
- GKB package tests / CI: NOT RUN in this task; no GKB canonical content was changed.
- Canonical integrity audit after this task: NOT RUN.
- No batch claims were newly published, changed, or deleted.
- No branch merge, migration, or broad folder reorganization performed.

## 7. Change ledger and next actions

- **Completed:** removed four exact duplicate lowercase README copies from GKB, SDE, SJI, SOP; verified all seven branch trees; retained non-empty GKB2 artifacts; reconciled Domain 17 batch-local counts and canonical ID overlap.
- **Not performed:** no deletion on main/AUDIT where README contents differ; no GKB2 deletion; no new canonical publication because all approved IDs already exist; no overwrite or conflict resolution.
- **Open:** determine the intended purpose/owner of GKB2 if its non-empty artifact is still to be removed; optionally perform field-by-field payload comparison of the 55 historical batch candidates against canonical records if exact historical equivalence is required.
- **Next:** preserve the current GKB folder structure. Continue REC-GKB-002 final migration register only after the remaining ownership/path decisions; keep REC-GKB-001 separate and pending approval.


## 8. Post-verification branch movement (observed 2026-12-04)

After the post-cleanup scan, a subsequent fresh scan showed additional owner-authored branch movement unrelated to REC-GKB-003:
- `TestAccount` HEAD is `9fc8583e1ae4983278da80d3bd765f288e448b25`, commit message `SJI-STAGING-001: record local validation evidence`; diff adds a validation note to `SJI-staging/README.md`.
- `main` HEAD is `272b183fdf7f40b17d26cf5d089c712dc81b0d0a`, commit message `SJI-STAGING-001: record exact-source contract validation`; diff adds `SJI-staging/README.md`.
- Neither commit is part of REC-GKB-003; no write was issued by this task to main or TestAccount. Their current root README/GKB2 path inventory remains unchanged in the final scan.
- Final AUDIT HEAD after the REC-GKB-003 report and tracking updates: `ab70230f9eeeb678b603e617400bf905afad8496`.


## Current project architecture applicability — 2026-12-04

This document remains a historical/domain-specific audit record. Its original findings, file evidence, branch baselines, test results, limitations, and task authorization remain valid only for the scope and date recorded above; this note does not rewrite those historical facts.

The current controlling project decision is `AUDIT/ARCHITECTURE-DECISION-TWO-ENVIRONMENTS-2026-12-04.md`: Samantha uses **ChatGPT + GitHub only**. ChatGPT is the sole user-facing interaction and analysis environment; GitHub stores and versions official Samantha artifacts. No separate server, hosted backend/API, cloud function, independent runtime host, managed database/object store, deployment/ingress tier, or third environment is permitted.

Any runtime/backend/API/deployment wording in this historical report is descriptive of the implementation or proposal at that time, not an approved target architecture. Future work must use capabilities actually available through ChatGPT and GitHub. GitHub source access does not itself execute repository code. If a capability cannot be performed within the two-environment boundary, report it as unavailable/unsupported; do not add a third environment. This note does not authorize code, schema, canonical-data, account-data, permission, connector, or non-AUDIT branch changes.
