# SJI-STAGING-001 — Project Changelog

## 2026-12-04 — Initial authorized implementation

- Authorization: Project Owner approved design, parser/validator implementation, and automated tests using synthetic data.
- Created isolated staging scope under `TestAccount/SJI-staging/`.
- Added a sanitized snapshot of the existing UAP manifest and exact-match version registry.
- Added a dependency-free parser and validator with explicit unsupported/unknown outcomes.
- Added field-level JSON provenance and manual-first/hybrid observation handling.
- Preserved hybrid conflicts without silently selecting or overwriting a value.
- Kept original JSON text separate from the UAP; no persistence or backend was introduced.
- Added synthetic fixtures and Node built-in automated tests.
- No changes to other branches, production runtime, canonical GKB data, account save files, or workflows.

## Validation

Pending execution of the staging test suite. Do not mark this work verified until the test command and resulting evidence are recorded.

## 2026-12-04 — Validation and hardening

- Restricted manual/hybrid field paths to canonical UAP data domains; reserved metadata namespaces and prototype-pollution segments are rejected.
- Corrected schema detection so version markers alone cannot qualify as a recognized save schema.
- Added negative tests for unsupported schema and reserved metadata writes.
- Local Node.js v22.16.0 test harness: 12 passed / 0 failed using a reduced manifest projection.
- Exact committed parser source and full 437-field schema snapshot passed five grouped in-memory validation checks; the synthetic fixture had zero structural errors among present fields.
- GitHub Actions CI was not run. No workflow outside this task folder was changed.
- Remaining: execute `npm test` directly from the committed folder in Node 20+; review results before any future runtime handoff.

## 2026-12-04 — Exact committed-source validation

- Executed 12 direct contract assertions against the exact committed parser source, complete 437-root-field schema snapshot, version registry and synthetic fixture.
- Result: **12/12 passed**.
- Parser blob: `62c8d151008b9f58e20bf022e98fa0eda231d81a`; schema snapshot blob: `e53b137814245dea56ff21d250801bd00fbad03d`.
- Execution was an isolated JavaScript validation harness, not GitHub Actions CI. No workflow was changed or added.
- This verifies the tested staging behaviors only; no production backend, tenant isolation, live save compatibility or Samantha runtime integration is established.
