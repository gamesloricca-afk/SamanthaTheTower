# Claim — SDK enemy type summary catalog

- Claim ID: CLM-D02-SDK-005
- Domain: 02 — Enemies
- Subject: Enemy type catalog names and summaries
- Claim type: OBJECTIVE
- Verification status: VERIFIED (SDK source contents only; gameplay proposition not independently verified)
- Game version/build: UNKNOWN unless stated within the source text
- Source ID(s): SRC-SDK-THETOWERSDK-0141
- Source version/ref: thetowersdk@0.14.1; commit 9a95672578fa064d71ddd54fad2ce5027a310b3a
- Publication/update date: SDK commit date 2026-11-06
- Access date: 2026-11-29

## Claim content

TheTowerSDK 0.14.1 file src/data/enemies/data.ts publishes ENEMY_TYPE_SUMMARIES with twelve names: Basic, Fast, Tank, Ranged, Protector, Boss, Vampire, Ray, Scatter, Saboteur, Commander, and Overcharge. Each entry has a short summary string in the same array.

## Evidence

- Exact location: Pinned SDK commit 9a95672578fa064d71ddd54fad2ce5027a310b3a; src/data/enemies/data.ts; exported constant ENEMY_TYPE_SUMMARIES.
- Evidence form: third-party SDK source constants and documentation comments.

## Limitations

This verifies the SDK catalog content only. The GRE EnemyType enum separately declares ScatterMain and ScatterChild, while the SDK catalog uses Scatter. This difference in naming/granularity is recorded as an unresolved comparison, not assumed to be a contradiction or reconciled automatically. The catalog's list is not proven exhaustive for all internal metadata identifiers.

## Samantha interpretation

This claim preserves what the pinned SDK publishes. It must be shown as an SDK/fanmade source statement, not as an official developer fact. A passing SDK test would verify the SDK implementation against its own expectation, not live-game parity.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: hold

---
Review checkpoint: 2026-11-29. SDK source content checked at the pinned commit. Live-game verification: NOT PERFORMED. GKB promotion: NOT APPROVED.
