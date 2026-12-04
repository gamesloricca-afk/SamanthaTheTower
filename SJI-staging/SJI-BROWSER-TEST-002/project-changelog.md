# SJI Browser Test 002 — Project Changelog

## 2026-12-04 — Authorized real-browser test opened

- Project Owner approved a separate real-browser verification task after the browser bundle prototype passed CI.
- Created SJI-staging/SJI-BROWSER-TEST-002 on the existing TestAccount branch.
- Added a local static HTML harness and Playwright-driven Chromium test.
- The harness imports the bundle from a local file URL; no HTTP server or backend is introduced.
- Test data is synthetic only; the page renders sanitized summaries rather than save contents.
- Added checks for valid File input, seven extractors, malformed JSON, unsupported binary input, size limits, and uncaught browser errors.
- Added a dedicated GitHub Actions workflow. First real-browser CI result is pending.
- No other branch, existing SJI implementation, fixture, or player account data was changed.
