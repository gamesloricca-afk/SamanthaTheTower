# Domain 05 — Individual UW catalog review, batch 04A

- Scope: Death Wave and Smart Missiles; SDK graph nodes 000079–000080.
- Assertions: 18; approvals: 18.
- Claims: `CLM-D05-UW-070..087`.
- Evidence: pinned `uwStoneChartData` entries in `src/data/ultimate-weapons/stones.data.ts` lines 693–793 and 794–895; the SDK reference test compares more than 1,400 upgrade values and costs with Effective Paths.
- All claims are SDK catalog facts with `EXTERNAL-UNVERIFIED` status, not live-game verification.


## Terminology clarification
The `levelCount` assertions count rows in the SDK `levels` arrays, including level 0 (the `Unlock` row). The execution-batch claim wording has been clarified to say “catalog level rows” rather than “upgrade levels”; no paid-upgrade count is inferred.


## Publication and validation
- Publisher workflow: `46443755654` — **SUCCESS**.
- Publisher summary: **18 created, 0 skipped, 0 rejected**.
- All claims `CLM-D05-UW-070..087` are persisted in `GKB/domains/ultimate-weapons/claims/`.
- Complete canonical validation step passed; repository audit reported 0 errors and warning/info findings only.
