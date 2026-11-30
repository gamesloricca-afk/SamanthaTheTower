# Domain 04 — Final Tower assertion reconciliation

- Date: 2026-11-30
- Branch: `GKB`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Final node 000095 reconciliation

The earlier node 000095 decisions are reconciled with later focused reviews:

- Assertion 006: `orb.maxTotal = 14`; exact duplicate of `CLM-D04-OR-001` from node 000097 assertion 001.
- Assertion 007: `freeUpgradeChance.hardCap = 0.9075`; same-subject review with node 000099 assertion 001 `freeUpgrades.chanceCap = 0.9075`, deferred to Workshop/Progression.
- Assertion 008: `orb.maxClockwise = 11`; exact duplicate of `CLM-D04-OR-002` from node 000097 assertion 002.
- Assertion 009: `orb.maxCounterClockwise = 3`; exact duplicate of `CLM-D04-OR-003` from node 000097 assertion 003.
- Assertion 010: `gameSpeed.maxGameSpeed = 6.25`; same-subject review with node 000102 assertion 001 `gameSpeed.maxMultiplier = 6.25`, deferred to Game Fundamentals.

This correction preserves each original predicate and source location. No additional canonical claims are created for these repeated/overlapping assertions.
