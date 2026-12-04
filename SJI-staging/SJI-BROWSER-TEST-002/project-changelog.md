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


## 2026-12-04 — Real Chromium verification passed

- GitHub Actions run 47316096324 completed SUCCESS.
- Playwright launched Chromium and loaded the browser ESM bundle from the local static HTML test page using a file URL.
- Browser file input successfully invoked all seven SDK extractors with no uncaught browser page errors.
- Synthetic return kinds: Workshop object; Modules null (expected: no module inventory records in the minimal synthetic input); Cards object; Labs object; Perks object; Relics object; Battle History array.
- Malformed JSON, unsupported binary/private-save input, and configured size-limit rejection all passed.
- Artifact SJI-real-browser-test-002 (ID 15829714674; 989,048 bytes; 14-day retention) contains the browser bundle, build report, upstream LICENSE/NOTICE, and sanitized synthetic-only test report.
- Evidence boundary: actual Chromium execution is verified. ChatGPT upload/runtime, Samantha end-to-end operation, and semantic game-version compatibility remain unverified.
