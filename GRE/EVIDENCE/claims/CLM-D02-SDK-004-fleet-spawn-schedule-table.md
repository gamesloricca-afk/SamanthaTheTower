# Claim — SDK Fleet spawn schedule table

- Claim ID: CLM-D02-SDK-004
- Domain: 02 — Enemies
- Subject: Fleet first-wave and repeat schedule
- Claim type: OBJECTIVE
- Verification status: VERIFIED (SDK source contents only; gameplay proposition not independently verified)
- Game version/build: UNKNOWN unless stated within the source text
- Source ID(s): SRC-SDK-THETOWERSDK-0141
- Source version/ref: thetowersdk@0.14.1; commit 9a95672578fa064d71ddd54fad2ce5027a310b3a
- Publication/update date: SDK commit date 2026-11-06
- Access date: 2026-11-29

## Claim content

TheTowerSDK 0.14.1 file src/data/enemies/data.ts publishes FLEET_SPAWN_ROWS with these rows: Tier 14 firstWave 2495, repeatEveryWaves 1000, fleetsPerSpawn 1; Tier 15: 1495, 750, 1; Tier 16: 995, 500, 1; Tier 17: 495, 250, 1; Tier 18: 95, 100, 1; Tier 19: 45, 50, 1; Tier 20: 5, 10, 1; Tier 21: 5, 10, 2; Tier 22: 5, 10, 2; Tier 23: 5, 10, 3; Tier 24: 5, 10, 3.

## Evidence

- Exact location: Pinned SDK commit 9a95672578fa064d71ddd54fad2ce5027a310b3a; src/data/enemies/data.ts; exported constant FLEET_SPAWN_ROWS.
- Evidence form: third-party SDK source constants and documentation comments.

## Limitations

This claim records the exact SDK table only. It does not establish that the schedule matches a particular current game build, whether battle conditions alter it, or how the SDK table was independently validated. Keep this schedule separate from the GRE declaration that FleetType exists.

## Samantha interpretation

This claim preserves what the pinned SDK publishes. It must be shown as an SDK/fanmade source statement, not as an official developer fact. A passing SDK test would verify the SDK implementation against its own expectation, not live-game parity.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: hold

---
Review checkpoint: 2026-11-29. SDK source content checked at the pinned commit. Live-game verification: NOT PERFORMED. GKB promotion: NOT APPROVED.
