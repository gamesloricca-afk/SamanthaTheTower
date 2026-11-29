# Claim — SDK enemy category and spawn-cap statements

- Claim ID: CLM-D02-SDK-001
- Domain: 02 — Enemies
- Subject: Enemy categories and simultaneous spawn caps
- Claim type: OBJECTIVE
- Verification status: VERIFIED (SDK source contents only; gameplay proposition not independently verified)
- Game version/build: UNKNOWN unless stated within the source text
- Source ID(s): SRC-SDK-THETOWERSDK-0141
- Source version/ref: thetowersdk@0.14.1; commit 9a95672578fa064d71ddd54fad2ce5027a310b3a
- Publication/update date: SDK commit date 2026-11-06
- Access date: 2026-11-29

## Claim content

TheTowerSDK 0.14.1 file src/data/enemies/data.ts publishes ENEMIES_OVERVIEW_FACTS stating that enemy categories are Normal, Elite, Fleet, and Boss; the simultaneous caps are 150 total, comprising 120 normal, 20 elite, and 10 boss slots; and Fleet enemies use normal spawn-cap slots. The same constant block states shared mechanics of 4% damage heat-up per hit, 50% coin decay after more than 3 waves alive, and 4% mass growth per wave survived.

## Evidence

- Exact location: Pinned SDK commit 9a95672578fa064d71ddd54fad2ce5027a310b3a; src/data/enemies/data.ts; exported constant ENEMIES_OVERVIEW_FACTS.
- Evidence form: third-party SDK source constants and documentation comments.

## Limitations

This verifies what the SDK source states, not live-game behavior. The SDK is a third-party fanmade reference model. The file does not provide per-claim game-version provenance for every statement in this array. No independent game test or official source was inspected for these values in this step.

## Samantha interpretation

This claim preserves what the pinned SDK publishes. It must be shown as an SDK/fanmade source statement, not as an official developer fact. A passing SDK test would verify the SDK implementation against its own expectation, not live-game parity.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: hold

---
Review checkpoint: 2026-11-29. SDK source content checked at the pinned commit. Live-game verification: NOT PERFORMED. GKB promotion: NOT APPROVED.
