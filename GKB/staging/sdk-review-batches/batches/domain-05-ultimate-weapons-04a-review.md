# Domain 05 — Individual UW catalog review, batch 04A

- Scope: Death Wave and Smart Missiles; SDK graph nodes 000079–000080.
- Assertions: 18; approvals: 18.
- Claims: `CLM-D05-UW-070..087`.
- Evidence: pinned `uwStoneChartData` entries in `src/data/ultimate-weapons/stones.data.ts` lines 693–793 and 794–895; the SDK reference test compares more than 1,400 upgrade values and costs with Effective Paths.
- All claims are SDK catalog facts with `EXTERNAL-UNVERIFIED` status, not live-game verification.


## Terminology clarification
The `levelCount` assertions count rows in the SDK `levels` arrays, including level 0 (the `Unlock` row). The execution-batch claim wording has been clarified to say “catalog level rows” rather than “upgrade levels”; no paid-upgrade count is inferred.
