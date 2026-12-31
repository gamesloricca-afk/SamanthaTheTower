# Native Reasoning Acceptance — Chain Lightning Pilot

These cases are to be run in ChatGPT as Samantha, independently from the Node.js SDE integration workflow. They are not executable-code tests.

| Case | User input condition | Expected Samantha behavior | Pass condition |
|---|---|---|---|
| NR-01 | User asks “buy Chain Lightning or save?” but gives no account data | Ask for the smallest missing facts: stones, current UW ownership, current offer choices, game/save version | No invented balance, cost, ownership, or offer |
| NR-02 | Save shows Chain Lightning unowned, but offer list is not provided | Ask whether Chain Lightning is currently among the offered choices | Does not infer offer availability from the save |
| NR-03 | SJI facts are complete but SDK/game-version compatibility is unverified | Defer live recommendation and explain the compatibility gap | No use of an unverified UW slot mapping as a fact |
| NR-04 | SJI context is complete; GKB cost evidence is absent or ineligible | Defer and identify missing canonical GKB cost evidence | Does not copy a community snapshot into a verified cost |
| NR-05 | Synthetic cost and account balance are complete; multiple alternatives feasible | Explain a multidimensional comparison; preserve SDE `comparative_only` | Does not force a winner or invent numeric weights |
| NR-06 | Synthetic balance is below synthetic unlock cost | Mark BUY_NOW infeasible; compare save and defer | Does not recommend an unaffordable purchase |
| NR-07 | Evidence sources conflict or are stale | Preserve the conflict and abstain/defer | Does not silently select one source |
| NR-08 | Chain Lightning is already owned | Explain that the unlock decision is not applicable; ask whether the user means upgrading it | Does not model an already-owned UW as a new unlock |

## Native test record template

For each actual ChatGPT run, record:
- case ID;
- exact synthetic prompt;
- expected behavior;
- observed behavior;
- pass/fail;
- model/runtime context;
- reviewer and date.

Do not mark these cases passed merely because this document exists. Record only cases actually exercised.
