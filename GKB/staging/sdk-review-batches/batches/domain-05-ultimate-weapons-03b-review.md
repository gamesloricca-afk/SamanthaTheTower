# Domain 05 — Individual UW catalog review, batch 03B

- Scope: Inner Land Mines; SDK graph node 000078.
- Assertions: 9; approvals: 9.
- Claims: `CLM-D05-UW-061..069`.
- Evidence: pinned `uwStoneChartData` entry in `src/data/ultimate-weapons/stones.data.ts` lines 601–692; catalog/reference tests compare more than 1,400 values/costs and check UW+ assignment correspondence.
- All claims are source-scoped catalog facts with `EXTERNAL-UNVERIFIED` status; no live-game parity is inferred.
- The SDK catalog label is `Charged Mines` (plural). The pending-approval GKB draft uses `Charged Mine` (singular); preserve both terms until UW+ review establishes whether this is only a naming variant.

## Publication and validation

- Publisher workflow: `46443216865` — **SUCCESS**.
- Canonical publisher summary: **9 created, 0 skipped, 0 rejected**.
- All claims `CLM-D05-UW-061..069` are persisted under `GKB/domains/ultimate-weapons/claims/`.
- Full canonical validation completed successfully before the publisher commit.


## Terminology clarification
The `levelCount` assertions count rows in the SDK `levels` arrays, including level 0 (the `Unlock` row). Claim wording in the execution batch has been clarified to say “catalog level rows” rather than “upgrade levels”; no paid-upgrade count is inferred.
