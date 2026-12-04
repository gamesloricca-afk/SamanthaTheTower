# SJI-PYTHON-PARSER-001 — Project Changelog

## 2026-12-04 — Authorized initial implementation

- Project Owner authorized this folder under existing TestAccount/SJI-staging.
- Added an independently written Python reader for the public TowerSDK Tool Export JSON contract, pinned to behavior reference 0.14.1 / source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- Implemented UTF-8/JSON ingestion, canonicalization, root schema checks, unsafe-key/collision guards, size/depth limits, numeric coercion, Unity List live-size handling, and Battle History lookup.
- Added seven raw domain-observation groups. These are not the SDK's typed extractor outputs.
- Added synthetic-only tests and a pinned SDK oracle parity workflow.
- Updated SJI-staging root README, changelog, checkpoint, and progress.
- No personal player save data used; personal-looking repository fixtures were not read.
- No backend, API, MCP, server, database, object storage, third environment, new branch, or other-branch changes.

Initial CI and SDK oracle parity: pending.
Full seven typed-extractor parity and ChatGPT upload runtime: not implemented/unverified.
