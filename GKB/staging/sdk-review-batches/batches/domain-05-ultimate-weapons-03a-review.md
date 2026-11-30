# Domain 05 — Individual UW catalog review, batch 03A

- Scope: Golden Tower and Chrono Field; SDK graph nodes 000076–000077.
- Assertions: 18; approvals: 18.
- Claims: `CLM-D05-UW-043..060`.
- Evidence: pinned `uwStoneChartData` entries in `src/data/ultimate-weapons/stones.data.ts` lines 388–504 and 505–600; more than 1,400 values/costs are checked against the Effective Paths reference by the SDK test suite.
- All claims are source-scoped catalog facts with `EXTERNAL-UNVERIFIED` status; no live-game parity is inferred.

## Publication and validation

- Publisher workflow: `46443047298` — **SUCCESS**.
- Canonical publisher summary: **18 created, 0 skipped, 0 rejected**.
- All claims `CLM-D05-UW-043..060` are persisted under `GKB/domains/ultimate-weapons/claims/`.
- Full canonical validation completed successfully before the publisher commit.


## Terminology clarification
The `levelCount` assertions count rows in the SDK `levels` arrays, including level 0 (the `Unlock` row). Claim wording in the execution batch has been clarified to say “catalog level rows” rather than “upgrade levels”; no paid-upgrade count is inferred.
