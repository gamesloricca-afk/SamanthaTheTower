# GRE–GKB Branch Reconciliation Plan

- Prepared: 2026-11-27
- Working branch: `gre-gkb-integration-design`
- Base: `GKB` at `f34f5ce93c6396126ab3e9d40045415ebc03b2de`
- Scope: read-only branch analysis and proposed reconciliation; no history rewrite or cross-branch merge
- Status at preparation: PLAN ONLY — reconciliation had not yet been executed

## Objective

Make GRE evidence available to GKB without blindly merging two heavily diverged development branches, modifying `main`, or losing either branch's work.

## Observed branch heads

| Branch | Observed HEAD |
|---|---|
| `GKB` | `f34f5ce93c6396126ab3e9d40045415ebc03b2de` |
| `TestAccount` | `62ae508f3473231b81d27903bdf63e899bb739be` |
| `main` | `a0a92971e846a219d2b514d0c52411c205718269` |
| `phase3-completion` | `8ee5dcfb54460905563c99f56ade0df2a857ff8c` |

These are the exact refs inspected for this plan. Re-check branch heads immediately before any future reconciliation operation.

## Current compare results

GitHub compare `GKB...TestAccount`:

- Status: `diverged`.
- TestAccount-only commits (`ahead_by`): 257.
- GKB-only commits (`behind_by`): 339.
- Merge base: `bc9240b70a3d5763dbff05bf85694d16cc09e058`.

GitHub compare `main...GKB`:

- Status: `diverged`.
- GKB-only commits: 339.
- main-only commits: 50.

GitHub compare `main...TestAccount`:

- Status: `diverged`.
- TestAccount-only commits: 256.
- main-only commits: 49.

PR #1 (Phase 3A–3E) is merged into GKB. Its merge commit is `a8c03c6f822c4e22695a94a21f46390b48abb283`. The earlier Phase 3 completion report contains pre-merge wording and should not be treated as current PR state.

## Reconciliation decision

**Do not merge, rebase, reset, force-push, or cherry-pick either entire branch at this stage.**

Reason: the branches have hundreds of unique commits and contain different subsystems. A whole-branch merge has a broad, poorly bounded change surface and risks bringing unrelated account/SJI/XLSX work into GKB or disturbing GKB runtime history.

Recommended approach:

1. Keep `main` untouched.
2. Keep `GKB` as the canonical GKB development base.
3. Treat `TestAccount` as the source branch for GRE artifacts.
4. Integrate only explicitly selected GRE files into a dedicated integration branch based on the current GKB head.
5. Preserve the exact source branch and commit SHA for every imported GRE snapshot.
6. Review path collisions and generated/binary artifacts before copying anything.
7. Do not import account-specific saves, credentials, or unrelated project systems into GKB.
8. Submit a draft PR targeting `GKB`; merge only after owner review and CI.

## File-selection policy for a future GRE snapshot

Potentially relevant, subject to a file-by-file review:

- `GRE/EVIDENCE/**`: source/claim/conflict/report records and templates.
- `GRE/AUDIT/**`: audit notes required to interpret those records.
- Selected `GRE/1/*.md`, `GRE/2/*.md`, `GRE/3/*.md`: readable structural context.
- JSON exports only when a concrete adapter/test needs the exact source record and the file size is acceptable.

Do not copy the entire `TestAccount` branch or unrelated top-level directories. Do not assume every GRE JSON export is a gameplay fact. The original GRE binary is not present in the inspected tree; the manifest's recorded SHA-256 has not been independently recomputed here. Its licensing/redistribution status remains unknown.

## Known stale audit metadata

The existing `GRE/AUDIT/52_gkb_gre_sdk_integration_readiness.md` records an older TestAccount HEAD (`2328df...`) and older compare counts. The current inspected TestAccount HEAD is `62ae508...`. Keep the old audit as historical evidence; update the reconciliation record rather than silently rewriting its historical observation.

## Acceptance criteria before any branch reconciliation

- [ ] Re-fetch all four branch heads and compare results.
- [ ] Produce complete path inventory for selected GRE files and detect collisions.
- [ ] Confirm exact source commit and immutable source snapshot identity.
- [ ] Review license/attribution and binary handling.
- [ ] Confirm no unrelated TestAccount subsystem is included.
- [ ] Run GKB tests against the proposed integration branch.
- [ ] Obtain explicit approval before merging the PR into GKB.
- [ ] No operation targets `main` without separate explicit authorization.

## Current result

**VERIFIED:** a dedicated working branch has been created from the inspected GKB head for integration design.

**NOT PERFORMED:** branch merge/rebase, GRE file import, canonical claim creation, canonical claim promotion, or modification of `main`, `GKB`, and `TestAccount`.

## Executed integration reconciliation — 2026-11-28

**Status: RECONCILED ON AN ISOLATED BRANCH; NOT MERGED INTO GKB.**

- Integration base: GKB commit 70598235b4ac2fc8783d1a051736fdd17e3aaf53.
- GRE source head: gre-gkb-integration-design commit d1cbead5f82135abbda5ce83d5f6c2e3f96c7daf.
- Both histories are retained as parents of the integration commit.
- The integration tree is based on the current GKB tree and overlays the 47 paths changed on the GRE branch.
- GKB/runtime/package.json: retained all GKB scripts, including test:sdk-assertion-triage, and all five GRE scripts.
- GKB/schema/review-decision.schema.json: retained both sourceType and GRE's sourceTypeOverrides.
- GRE staging, evidence, structural inventory, lookup, explorer, review adapters, tests, and validation documents are retained.
- Added GKB/validation/GRE-GKB-INTEGRATION-ARCHITECTURE.md to document the subsystem boundary and evidence lifecycle.
- No canonical claims were approved or promoted; no fanmade conflict was resolved or ranked.
- main, GKB, and TestAccount refs are not moved by this reconciliation.

**Verification still required:** CI on the integration branch, review of the resulting PR, and owner approval before any merge into GKB.

## Post-merge verification — 2026-11-28

**VERIFIED: PR #3 was merged into `GKB`.** The earlier section above records the state before merge; its “not merged” wording is historical and is superseded by this section.

- PR: [#3 — Reconcile GRE evidence pipeline with GKB](https://github.com/gamesloricca-afk/SamanthaTheTower/pull/3).
- Merge commit: `d5e70929d37d495ad1272bac49f0e98dd0b79899`.
- PR head: `1188fc3a3fd843840e6c06b5c6247408d13c0d91`.
- Post-merge GKB Origin and SDK Compatibility workflow: PASS ([run 46161148864](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46161148864)). Its steps included SDK exports/catalogs/mechanics, domain staging and comparisons, canonical claim schema, provenance/source comparison, SDK assertions/edges/contradictions, and origin compatibility checks.
- Post-merge SDK Assertion Auto Triage workflow: PASS ([run 46161148910](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46161148910)). Staging, triage tests, and report generation completed.
- The triage implementation explicitly reports zero canonical claims created, zero automatic approvals, and zero canonical writes. Imported assertions remain `EXTERNAL-UNVERIFIED`; triage is structural/provenance review, not gameplay-mechanics verification.
- `main` and `TestAccount` were not changed by the merge. GKB moved from `70598235b4ac2fc8783d1a051736fdd17e3aaf53` to the merge commit above.

### CI trigger maintenance

- GKB PR regression workflow now also runs on pushes to `GKB`, covering every `test:*` script plus the origin and SDK knowledge-graph checks.
- GRE staging adapter workflow now runs on relevant pushes to `GKB`, in addition to PR checks and manual dispatch.
- GRE structural inventory workflow now runs on `GKB` pushes affecting GKB content, in addition to integration-branch pushes and PR checks.

**VERIFIED:** the newly added push-triggered workflows completed successfully after the merge.

- GKB PR Regression on final validation commit `2aa5569603925b6c52e661eec2f2d0ff35297022`: PASS ([run 46161684887](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46161684887)). The job ran every package `test:*` script and completed the SDK knowledge-graph validation.
- GRE Structural Metadata Inventory on the same commit: PASS ([run 46161684917](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46161684917)).
- GKB Origin and SDK Compatibility on the same commit: PASS ([run 46161684933](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46161684933)).
- GRE Staging Adapter after enabling the GKB push trigger: PASS ([run 46161676699](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46161676699), commit `266e33c13b1623edbed7a05e83620019150cb33c`). The GRE staging code and source snapshot were unchanged by later CI/documentation-only commits.

All four workflow results are successful. These checks validate code structure, schemas, staging, and compatibility; they do not establish the truth of any game-mechanics assertion.
