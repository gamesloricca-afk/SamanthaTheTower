# SJI-SDK-TO-UAP-TRACEABILITY-001

**Status:** SDK INVENTORY COMPLETE; 17-READER BRIDGE IMPLEMENTED AND BROWSER-INTEGRATED; FULL UAP ACCEPTANCE OPEN  
**Branch:** TestAccount  
**Owner domain:** SJI  
**Authorization:** Project Owner approved SDK inventory, bridge code/tests in this folder, and subsequent browser entrypoint integration in the existing SJI-BROWSER-BUNDLE-001 folder.  
**Execution boundary:** All changes remain on TestAccount. No official owner branch, SDK source, player fixture, or other module branch was modified.

## Purpose

Trace the 16 presentation sections in the AUDIT UAP contract to the pinned TowerSDK 0.14.1 save readers, raw root fields, catalog/crosswalk work, and Samantha-derived or manually supplied information.

This folder contains the source trace, the SDK reader inventory, and the SJI bridge used by the existing browser bundle.

## Main finding

The original browser entrypoint called seven typed domains. The new entrypoint now calls the 17 reader bindings declared in the bridge:

1. Workshop
2. Modules
3. Cards
4. Labs
5. Perks
6. Relics
7. Bots
8. Guardians
9. Ultimate Weapons
10. Lifetime
11. Purchases
12. Vault
13. Themes
14. Current Run
15. Runtime Controls
16. Dissonance Cycle Waves
17. Battle History

Battle History uses SDK-normalized importable rows and the SDK readDurationSecondsFromSave helper. The browser output preserves sdkRoot and adds per-reader state/coverage. The SJI Battle History adapter requires an explicit caller-supplied snapshotRef.

## CI evidence — 2026-12-10

- Browser bundle integration commit: bfae81d2ee20773b6882cd4e4f4dd5d94ec042ed.
- GitHub Actions run 48581724624: SUCCESS.
- Actual pinned TowerSDK 0.14.1 package installed and used.
- All 17 reader exports were available and invoked against synthetic export data: 13 read, 2 no_data, 2 empty; zero unavailable or error states.
- Bots, Guardians, Ultimate Weapons, Battle History normalization, and duration helper checks passed.
- This is synthetic SDK-backed integration evidence only; no player account file was read.

## Deliverables

- SDK-TO-UAP-MAPPING.md — mapping for all 16 UAP sections.
- PROVENANCE-COVERAGE-GAPS.md — evidence classes, boundaries, gaps, and acceptance conditions.
- SDK-READER-INVENTORY.md — inventory of 17 pinned public reader/helper exports.
- sji-sdk-reader-bridge.mjs — SDK reader orchestration and Battle History adaptation.
- sji-sdk-reader-bridge.test.mjs — isolated synthetic bridge unit tests.
- project-changelog.md, project-checkpoint.md, project-progress.md.

## Remaining limitations

- SDK game-version compatibility remains UNVERIFIED_GAME_VERSION.
- Source authority remains SUPPORTING_ONLY.
- Tournament rank/result semantics remain open.
- The 16-section UAP also requires Samantha validation, provenance, mapping, and interpretation; 17 SDK readers do not imply semantic completion of all 16 sections.
- Real-browser execution, ChatGPT upload execution, representative account validation, downstream SJI→SDE contract tests, and full UAP acceptance remain open.
- Samantha remains NOT OPERATIONAL pending full end-to-end acceptance.
