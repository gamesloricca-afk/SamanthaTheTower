# SJI-STAGING-001

**Status:** IMPLEMENTATION STAGING — NOT PRODUCTION  
**Authorization:** Project Owner, 2026-12-04  
**Branch:** TestAccount  
**Scope:** UAP design, JSON parser, structural validator, manual/hybrid provenance model, and synthetic automated tests.

## Delivered components

- `src/sji.js`: dependency-free Node.js parser, exact-version registry gate, manifest-driven root mapping, structural checks, manual observations, and hybrid conflict preservation.
- `schemas/uap-schema-snapshot.json`: sanitized technical snapshot derived from the TestAccount manifest. No player save fixtures are copied.
- `schemas/version-registry.json`: exact-match registry for the one structurally evidenced save version.
- `fixtures/synthetic-valid.json`: invented synthetic test payload; not copied from a player save.
- `tests/sji.test.js`: Node built-in test suite.

## Run

Requires Node.js 20 or later; no third-party dependencies.

```sh
npm test
```

## Important boundaries

- Only the exact version tuple in the registry is recognized, and only at **STRUCTURAL_ONLY** level.
- The source manifest remains draft and pending runtime validation. A successful parse does not prove the save is semantically correct or that any game mechanic is true.
- The original JSON text is returned separately as `rawSource`; it is never embedded into the UAP object or persisted by this package.
- Unknown root fields are reported and the complete original JSON text is preserved separately. Nested unknown fields remain in `rawSource`; the implementation does not claim exhaustive nested-field classification.
- No authentication, tenant database, file storage, backend, account synchronization, or production runtime is included.
- Manual observations are user-reported, not JSON-validated facts. Hybrid conflicts retain both values and never silently overwrite JSON.
- No real player save or account-specific data is used by the tests.

## Status vocabulary

The parser returns protocol statuses: `VALID`, `VALID_WITH_WARNINGS`, `PARTIALLY_AVAILABLE`, `INVALID`, `PARSE_FAILED`, `UNSUPPORTED_SCHEMA`, `UNSUPPORTED_VERSION`, or `VERSION_UNKNOWN`.

## Source provenance

The schema snapshot was derived from `TestAccount/schemas/Samantha_UAP_Manifest.json` blob `e893bb3cd3ea1084cbd02381154620a88b6a9aa9`, manifest version `1.0.0-draft`. Its evidence status is retained; fixture file names and player save contents are intentionally excluded.

## Validation note (2026-12-04)

A local Node.js v22.16.0 harness reported 12 passed / 0 failed using a reduced manifest projection. Separately, the exact committed parser source was exercised against the complete 437-field committed schema snapshot and synthetic fixture: five grouped checks passed and no present-field structural errors were found. GitHub Actions CI was not run. Run `npm test` from this folder in Node 20+ for a direct repository-folder execution before treating the test suite as independently verified.

## Exact-source validation evidence

On 2026-12-04, 12/12 direct contract assertions passed against the committed parser source, complete 437-field manifest snapshot, exact-match registry and synthetic fixture. The execution used an isolated JavaScript harness, not GitHub Actions CI. Production backend, tenant isolation, live save compatibility and runtime integration remain unverified.
