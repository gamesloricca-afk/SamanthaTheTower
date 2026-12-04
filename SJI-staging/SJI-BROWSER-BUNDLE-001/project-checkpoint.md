# SJI Browser Bundle Prototype 001 — Project Checkpoint

- **Task:** SJI-BROWSER-BUNDLE-001
- **Status:** BROWSER-TARGET BUILD + SYNTHETIC SMOKE TEST VERIFIED — REAL BROWSER / CHATGPT RUNTIME UNVERIFIED
- **Branch:** TestAccount
- **Folder:** SJI-staging/SJI-BROWSER-BUNDLE-001
- **Authorization:** Project Owner approval received on 2026-12-04
- **Base TestAccount HEAD:** 88d476fbaff6559c2e3240cf0482af7c1eeb9d7e
- **TowerSDK:** 0.14.1
- **Upstream source commit:** 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Scope

Build a minimal browser-targeted ESM bundle for local official JSON export parsing and the seven SJI-selected extractors. Test only with a synthetic export. Do not change SJI decision authority, existing parser, fixtures, or other branches.

## Included

- Browser File/Blob arrayBuffer input.
- 25 MiB default file-size limit.
- Public SDK save entry point only.
- Seven extractors: Workshop, Modules, Cards, Labs, Perks, Relics, Battle History.
- SDK/game-version compatibility remains explicitly unverified.
- SDK-derived output is supporting-only and does not replace Player-Declared Authority.
- Browser-target esbuild configuration, build report, upstream LICENSE/NOTICE copying, and synthetic smoke tests.

## Explicitly excluded

- ChatGPT file-upload execution or AppBlock integration.
- A production runtime, backend, API, server, database, object storage, or persistent account context.
- Personal player-save fixtures, raw account data, and live game-semantic validation.
- SDK fork or changes to upstream source.
- Changes to main, AUDIT, GKB, SDE, SJI, or SOP.

## Known technical finding

The inspected TowerSDK 0.14.1 package manifest does not expose the documented save-decoder subpath in its exports map. The prototype therefore imports the public readToolExportJson function from the save entry point. No package-internal path is used.

## CI verification — 2026-12-04

- Run: [47312335500](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47312335500) — SUCCESS.
- Browser ESM build: passed.
- Synthetic File API smoke test: passed.
- Seven extractors invoked without exception.
- Invalid JSON, unsupported binary input, and oversize input rejected.
- Artifact ID: 15829865656; name SJI-TowerSDK-browser-bundle-0.14.1; size 987,436 bytes; 14-day retention.

## Validation gate

1. Build the browser ESM bundle with Node built-ins excluded by the browser platform.
2. Execute the generated bundle against a synthetic File object.
3. Verify all seven extractors return a supported value shape without throwing.
4. Verify malformed JSON, unsupported binary input, and size-limit rejection.
5. Inspect the aggregate build report and ensure no player values are logged or uploaded.

A successful CI run proves only browser-target bundling and the synthetic Node File API smoke test. It does not prove a real browser, ChatGPT upload, or Samantha end-to-end runtime.
