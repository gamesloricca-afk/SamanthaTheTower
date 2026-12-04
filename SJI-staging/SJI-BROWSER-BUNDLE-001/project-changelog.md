# SJI Browser Bundle Prototype 001 — Project Changelog

## 2026-12-04 — Authorized prototype opened

- Project Owner explicitly authorized a browser-bundle prototype in the existing SJI-staging area on TestAccount.
- Created this isolated task folder under SJI-staging; no branch was created.
- Pinned the published TowerSDK package to 0.14.1 and recorded upstream source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- Added a browser ESM entry using the public thetowersdk/save API and the seven selected SJI extractors.
- Added a browser-target build script, synthetic-only smoke test, and CI workflow.
- Added a 25 MiB input bound; no upload, network call, persistent storage, or account fixture is part of this prototype.
- Build/test execution is pending the first GitHub Actions run.
- No other branch, SJI owner branch, player-save fixture, or existing parser was changed.


## 2026-12-04 — First browser-target CI success

- GitHub Actions run 47312335500 completed SUCCESS.
- Browser ESM build passed; synthetic smoke test passed.
- The seven selected extractors were invoked without exception against synthetic-only data.
- Malformed JSON, unsupported binary/private-save input, and the configured size limit were rejected by the smoke test.
- Artifact SJI-TowerSDK-browser-bundle-0.14.1 (ID 15829865656; 987,436 bytes; 14-day retention) contains the bundle, build report, LICENSE, and NOTICE.
- Evidence boundary remains unchanged: Node File API smoke test only; no real browser, ChatGPT upload, semantic game-version validation, or Samantha end-to-end execution.
