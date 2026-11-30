# Domain 05 — Individual UW catalog review, batch 02

- Review date: 2026-11-30
- Scope: SDK graph nodes 000073–000075
- Ultimate Weapons reviewed: Spotlight, Black Hole, Poison Swamp
- Assertions reviewed: **27**
- Decisions: **27 APPROVE**
- Canonical domain: `ultimate-weapons`
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Evidence

The three node records each contain nine assertions: catalog stat count, base stat count, cooldown-stat presence, total Stones to max all cataloged stat ladders, UW+ stat label, and level counts for the four cataloged stat ladders.

Source data:
- Spotlight: `src/data/ultimate-weapons/stones.data.ts` lines 50–187.
- Black Hole: same file, lines 188–284.
- Poison Swamp: same file, lines 285–387.

Cross-checks:
- `tests/data/ultimate-weapon-reference.test.ts` lines 45–94 compares more than 1,400 upgrade values and costs with the Effective Paths reference.
- `tests/data/uw-catalog-vs-knowledge.test.ts` lines 24–57 checks all nine weapons, three base stats plus one UW+ stat, and unique UW+ assignments.

These tests establish SDK catalog/reference consistency, not live-game parity. Every approved claim is `EXTERNAL-UNVERIFIED`.

## Canonical claims approved

- Spotlight: `CLM-D05-UW-016..024`
- Black Hole: `CLM-D05-UW-025..033`
- Poison Swamp: `CLM-D05-UW-034..042`

All 27 claims describe the pinned SDK catalog's own entries. No game-version value or runtime verification was inferred.

## Remaining scope

- Continue with Golden Tower, Chrono Field, and Inner Land Mines (nodes 000076–000078).
- Preserve the SDK catalog's UW+ stat labels verbatim; reconcile any naming differences against the separate UW+ compartment and the pending-approval GKB draft.

## Execution split

The initial attempt to execute all 27 approvals together was rejected by the existing controlled-import adapter before preview generation because its maximum is 25 approved claims per batch. **No canonical claims were created by that failed attempt.** The reviewed 27 assertions are now split into:
- Batch 02A: 18 approvals, claims `CLM-D05-UW-016..033`.
- Batch 02B: 9 approvals, claims `CLM-D05-UW-034..042`.

Both execution batches are within the existing limit; no pipeline or schema changes were made.
