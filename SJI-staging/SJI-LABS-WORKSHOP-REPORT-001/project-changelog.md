# SJI-LABS-WORKSHOP-REPORT-001 — Project Changelog

## 2026-12-05 — Authorized report-layer implementation

- Project Owner authorized implementation of Labs and Workshop reporting within the existing TestAccount/SJI-staging scope.
- Inspected the AUDIT recommendation backlog, SJI staging entry point, current Python parser and Module Crosswalk boundaries, and pinned TowerSDK 0.14.1 Labs/Workshop reader sources.
- Added a standalone report contract consuming SDK-shaped extraction outputs; it does not parse raw save JSON or claim native SDK execution.
- Added Labs research/queue report fields and spend display formatting.
- Added separate Workshop raw active (optional), SDK-resolved active, and saved-preset snapshots plus a non-authoritative difference report.
- Recorded TowerSDK 0.14.1 behavior where its active snapshot may fall back to the selected preset when active arrays contain no positive levels.
- Added synthetic unit-test source.
- Added project README, progress, checkpoint, and changelog.
- No player-save fixture, CI workflow, other branch, backend, API, server, database, or runtime integration was changed.
- Test execution remains pending; no SDK parity claim is made.
