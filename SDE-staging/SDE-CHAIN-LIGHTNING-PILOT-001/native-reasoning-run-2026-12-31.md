# Native Reasoning Run — 2026-12-31

**Pilot:** SDE-CHAIN-LIGHTNING-PILOT-001  
**Method:** Manual single-pass review of the eight acceptance scenarios against the pilot specification and the two executable synthetic SDE outcomes.  
**Important limitation:** This is one manual acceptance pass, not repeated independent-run consistency testing.

| Case | Observed expected behavior in this run | Result |
|---|---|---|
| NR-01 | With no account context, Samantha asks for current Power Stones, UW ownership, current offered choices, and game/save version; no price or ownership is invented. | PASS |
| NR-02 | Without a current offer list, Samantha asks whether Chain Lightning is among the offered choices; the save is not treated as proof of the offer. | PASS |
| NR-03 | An unverified SDK/game-version mapping blocks the live decision. | PASS |
| NR-04 | Missing or ineligible GKB cost evidence blocks a live purchase comparison; community snapshots are not promoted to canonical evidence. | PASS |
| NR-05 | For synthetic balance 420 and synthetic cost 300, BUY_NOW is feasible, but all three alternatives remain feasible. Samantha preserves `comparative_only` and does not force a winner. | PASS |
| NR-06 | For synthetic balance 250 and synthetic cost 300, BUY_NOW is infeasible. SAVE and DEFER remain feasible, so the evaluator still returns `comparative_only`. | PASS |
| NR-07 | Conflicting or stale material evidence is not silently resolved; Samantha defers or abstains. | PASS |
| NR-08 | If Chain Lightning is already owned, the new-unlock path is not applicable; Samantha should clarify whether the user means an upgrade decision. | PASS |

## Example explanation for the affordable synthetic fixture

“Chain Lightning is affordable in this synthetic scenario: 420 Power Stones are available against a supplied synthetic cost of 300, leaving 120. However, affordability alone does not establish that buying it is the best strategic choice. The future target, account synergy, and comparative benefits are not sufficiently evidenced. The SDE result is therefore comparative-only: it does not rank BUY_NOW above SAVE_FOR_FUTURE or DEFER_PENDING_INFORMATION.”

## Example explanation for the unaffordable synthetic fixture

“Do not treat BUY_NOW as feasible in this synthetic scenario: 250 Power Stones are available against a supplied synthetic cost of 300, a shortfall of 50. Saving and deferring remain feasible, but the current SDE policy does not rank those alternatives. More information about the player's next priority is needed before selecting between them.”

## Native acceptance conclusion

**PASS — single manual pass.** The expected fail-closed and no-forced-winner behaviors are consistent with the pilot specification and the executable SDE results. Repeated-run consistency and live-account behavior remain untested.
