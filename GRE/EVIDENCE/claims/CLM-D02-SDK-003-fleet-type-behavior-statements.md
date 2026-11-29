# Claim — SDK Saboteur Commander and Overcharge statements

- Claim ID: CLM-D02-SDK-003
- Domain: 02 — Enemies
- Subject: Fleet enemy type descriptions
- Claim type: OBJECTIVE
- Verification status: VERIFIED (SDK source contents only; gameplay proposition not independently verified)
- Game version/build: UNKNOWN unless stated within the source text
- Source ID(s): SRC-SDK-THETOWERSDK-0141
- Source version/ref: thetowersdk@0.14.1; commit 9a95672578fa064d71ddd54fad2ce5027a310b3a
- Publication/update date: SDK commit date 2026-11-06
- Access date: 2026-11-29

## Claim content

TheTowerSDK 0.14.1 file src/data/enemies/data.ts publishes FLEET_ENEMY_TYPE_FACTS. It states: Saboteur has 2x speed and 20x health and each attack lowers one Ultimate Weapon main-stat level, restored when the Saboteur dies, while the wall can block the debuff; Commander has 0.2x Basic enemy speed and 20x health and each pulse increases nearby enemy health, mass, and speed by 15%, with mass and speed capped at eight boosts; Overcharge has 0.2x Basic enemy speed and 20x health, starts at tier wave-one damage, gains 1.4x damage per successful hit, and fires a parting shot on death after entering tower range.

## Evidence

- Exact location: Pinned SDK commit 9a95672578fa064d71ddd54fad2ce5027a310b3a; src/data/enemies/data.ts; exported constant FLEET_ENEMY_TYPE_FACTS.
- Evidence form: third-party SDK source constants and documentation comments.

## Limitations

This is a fanmade SDK source statement, not a verified live-game mechanic. The source comment says Fleet behavior was updated in official v28.3 and links to the Tech Tree Games patch notes; that citation is a provenance lead and has not been independently opened/checked in this step. The SDK does not state a game version scope for every sentence in the array.

## Samantha interpretation

This claim preserves what the pinned SDK publishes. It must be shown as an SDK/fanmade source statement, not as an official developer fact. A passing SDK test would verify the SDK implementation against its own expectation, not live-game parity.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: hold

---
Review checkpoint: 2026-11-29. SDK source content checked at the pinned commit. Live-game verification: NOT PERFORMED. GKB promotion: NOT APPROVED.
