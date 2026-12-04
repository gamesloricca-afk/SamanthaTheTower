# SJI-STAGING-001 — Project Checkpoint

- **Task:** SJI-STAGING-001
- **Status:** IMPLEMENTATION STAGING — VALIDATION PENDING
- **Branch:** TestAccount
- **Folder:** `SJI-staging/`
- **Authorization:** Explicit Project Owner approval on 2026-12-04
- **Baseline TestAccount HEAD:** `0d884be1f02536ebfd01dbf5d3093fb734335526`
- **Source SJI HEAD (read-only):** `743c73938735d08465c51f4fb20eacb8ca5c842b`
- **Source manifest blob:** `e893bb3cd3ea1084cbd02381154620a88b6a9aa9`

## Scope

Design, parser, structural validator, field provenance, manual/hybrid handling, and synthetic automated tests only.

## Completed in this increment

- Manifest-driven UAP root-field mapping design.
- Exact-match registry for save tuple (ExportVersion 1, VersionNumber 1262, DataVersion 32), limited to structural-only support.
- Explicit parse, schema, version, invalid, partial, and warning outcomes.
- Manual observations and hybrid conflict preservation.
- Synthetic test fixtures and test suite authored.

## Not included

Production backend, authentication, tenant isolation enforcement, storage, live account data, GKB/REL/SDE adapters, runtime integration, owner-branch changes, workflow edits, PR, merge, or deployment.

## Validation gate

Run `npm test` from this folder. Record actual pass/fail counts and runtime version before changing status to VERIFIED. Tests with synthetic inputs do not establish live integration or operational readiness.

## Next

1. Execute automated tests.
2. Fix only failures within the authorized folder.
3. Re-fetch every created file and verify branch/path integrity.
4. Record final commit SHA and exact changed paths.

## Validation update

- Local Node.js v22.16.0 harness: 12 passed / 0 failed using a reduced manifest projection.
- Exact committed parser source + complete 437-field manifest snapshot + synthetic fixture: five grouped validation checks passed; zero structural errors among present synthetic fields.
- No GitHub Actions workflow was added or modified; CI is not claimed.
- **Disposition:** implementation and synthetic validation prototype complete; external CI, runtime integration, production security, and semantic game-version compatibility remain unverified.

## 2026-12-04 — Current operational checkpoint

- **Current direction:** approved design target is player JSON upload → TowerSDK ingestion/extraction → Samantha active-conversation working context → validation/reconciliation → analysis.
- **Detailed design:** `SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md`.
- **Root entry point:** `SJI-staging/README.md` now summarizes current direction and links directly to the detailed design, progress, checkpoint, and changelog.
- **Authority:** Player-Declared Authority remains the decision source whenever the player has declared a value; SDK/JSON are observations.
- **Storage boundary:** active ChatGPT conversation context only; no permanent database or guaranteed cross-session persistence.
- **Execution gate:** SDK runtime is not yet proven in ChatGPT upload flow. Use `BLOCKED_SDK_RUNTIME_UNAVAILABLE` unless actual SDK execution is demonstrated.
- **Privacy:** no personal player JSON or account-specific values in GitHub, fixtures, logs, artifacts, or GKB.
- **Disposition:** documentation updated only. Runtime, parser, adapter, workflow, and other branches unchanged.
