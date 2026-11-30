# Domain 05 — Individual UW catalog review, batch 04B

- Scope: Chain Lightning; SDK graph node 000081.
- Assertions: 9; approvals: 9.
- Claims: `CLM-D05-UW-088..096`.
- Evidence: pinned `uwStoneChartData` entry in `src/data/ultimate-weapons/stones.data.ts` lines 896–982; the SDK reference test compares more than 1,400 upgrade values and costs with Effective Paths.
- All claims are SDK catalog facts with `EXTERNAL-UNVERIFIED` status, not live-game verification.
- Chain Lightning is one of the two base UW catalogs with no Cooldown upgrade stat; this per-weapon assertion is distinct from the aggregate count claim `CLM-D05-UW-007`.


## Terminology clarification
The `levelCount` assertions count rows in the SDK `levels` arrays, including level 0 (the `Unlock` row). The execution-batch claim wording has been clarified to say “catalog level rows” rather than “upgrade levels”; no paid-upgrade count is inferred.


## Publication and validation
- Publisher workflow: `46443919269` — **SUCCESS**.
- Publisher summary: **9 created, 0 skipped, 0 rejected**.
- All claims `CLM-D05-UW-088..096` are persisted in `GKB/domains/ultimate-weapons/claims/`.
- Complete canonical validation step passed; repository audit reported 0 errors and warning/info findings only.
