# Claim — SDK fleet enemy behavior statements

- Claim ID: CLM-D02-SDK-002
- Domain: 02 — Enemies
- Subject: Fleet enemy resistances and targeting
- Claim type: OBJECTIVE
- Verification status: VERIFIED (SDK source contents only; gameplay proposition not independently verified)
- Game version/build: UNKNOWN unless stated within the source text
- Source ID(s): SRC-SDK-THETOWERSDK-0141
- Source version/ref: thetowersdk@0.14.1; commit 9a95672578fa064d71ddd54fad2ce5027a310b3a
- Publication/update date: SDK commit date 2026-11-06
- Access date: 2026-11-29

## Claim content

TheTowerSDK 0.14.1 file src/data/enemies/data.ts publishes FLEET_ENEMY_FACTS stating that Fleet enemies appear naturally at Tier 14 and above and at very high waves on lower tiers; are immune to orbs, death ray, shockwave, knockback, Black Hole damage, and Black Hole pull; have 85% thorns resistance and 50% resistance to several stun and slow effects; and can be targeted by tower attacks (v28.3+).

## Evidence

- Exact location: Pinned SDK commit 9a95672578fa064d71ddd54fad2ce5027a310b3a; src/data/enemies/data.ts; exported constant FLEET_ENEMY_FACTS.
- Evidence form: third-party SDK source constants and documentation comments.

## Limitations

This claim records the SDK's published text only. The phrase 'several stun and slow effects' does not identify each effect. The version qualifier v28.3+ is attached only to tower-targetability in the source text; do not extend it to all statements. No independent live-game validation was performed.

## Samantha interpretation

This claim preserves what the pinned SDK publishes. It must be shown as an SDK/fanmade source statement, not as an official developer fact. A passing SDK test would verify the SDK implementation against its own expectation, not live-game parity.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: hold

---
Review checkpoint: 2026-11-29. SDK source content checked at the pinned commit. Live-game verification: NOT PERFORMED. GKB promotion: NOT APPROVED.
