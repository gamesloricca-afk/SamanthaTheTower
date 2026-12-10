# SJI Browser Bundle Prototype 001 — Project Changelog

## 2026-12-04 — Authorized prototype opened
- Owner authorized a browser-bundle prototype in existing SJI-staging on TestAccount.
- Pinned TowerSDK 0.14.1 and recorded upstream source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- Added browser ESM entry, build, synthetic smoke test, and CI workflow.
- Added 25 MiB input bound; no account fixture, upload, network call, or persistent storage.

## 2026-12-10 — Authorized 17-reader bridge integration
- Wired existing SJI SDK reader bridge into the browser entrypoint.
- Imported and invoked 17 public SDK reader exports, including Bots, Guardians, UW, and normalized Battle History.
- Connected SDK readDurationSecondsFromSave to SJI Battle History adapter.
- CI run 48581724624 passed using synthetic data only; no player save was read.

## 2026-12-10 — Authorized Tr3 single-fixture validation
- Owner authorized read-only use of fixtures/player-saves/tr3.json only; Loricca excluded.
- Workflow run 48583452570: SUCCESS. Node.js v24.22.3; TowerSDK 0.14.1.
- Parser read the 573,666-byte fixture and returned a root with 437 fields.
- All 17/17 readers returned with status read; zero unavailable/error states.
- SDK Battle History returned 27 rows; SJI adapter returned adapted with 27 runs.
- Aggregate-only report artifact 16421913388; 1,104 bytes; expires 2026-12-17.

## 2026-12-10 — Authorized schema-only Tr3 field manifest
- Added schema manifest helper and synthetic unit test. The manifest emits field paths, structural types, presence, provisional UAP section association, and mapping status only.
- Added CANDIDATE, UNMAPPED, and NOT_PRESENT classifications. VERIFIED is not assigned without separate semantic/type-contract validation.
- UAP sections 14–16 are marked not applicable to direct SDK reader fields because they are SJI-generated quality/identifier/provenance layers.
- Updated the Tr3-only runner/workflow to test the manifest and regenerate the schema-only artifact from tr3.json only.
- Workflow run 48586096437: SUCCESS; job 149292842446; helper test, browser bundle build, and Tr3 schema validation all passed.
- Tr3 manifest: 1,322 field paths — 763 CANDIDATE, 543 UNMAPPED, 16 NOT_PRESENT; traversal visited 1,306 nodes and was not truncated.
- Privacy inspection found no player/account identifier-like field paths; report contains no account values, raw JSON, or error messages.
- Artifact 16424291350; 12,006 bytes; SHA-256 1913b1181ecf0de34c356a94c892c94197027677bd03a66844596cdeb72ba01e; expires 2026-12-17.
- The counts are structural inventory, not semantic coverage or a UAP completeness score.
- No fixture, SDK source, owner branch, other branch, or new folder was changed.
