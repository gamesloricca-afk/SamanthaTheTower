# Chain Lightning Decision Pilot — Specification

## 1. Decision question

Evaluate whether a player should:

1. **BUY_NOW** — spend the current positional UW unlock cost to select Chain Lightning from the current offered choices.
2. **SAVE_FOR_FUTURE** — preserve Power Stones for a later UW purchase or another future priority.
3. **DEFER_PENDING_INFORMATION** — make no purchase decision until missing account, offer, cost, or strategic-context information is resolved.

BUY_NOW is valid only when Chain Lightning is not already owned and the player explicitly confirms that Chain Lightning appears in the current offer. The save file does not establish the current offer list; it is a player-declared conversational input.

## 2. Minimal cognitive flow

1. Understand the user's objective and whether they are asking for a purchase decision.
2. Check whether Chain Lightning is currently offered and not already owned.
3. Check SJI account facts: current Power Stones balance, UW ownership, SDK/game-version compatibility, and reader warnings.
4. Check GKB evidence: unlock ordinal, Power Stone cost, applicable game version, source status, and provenance.
5. If a required fact is absent, stale, conflicting, unsupported, or ineligible, ask for clarification or defer. Do not invent a value.
6. Construct Decision Request v3 with the three alternatives.
7. Run the canonical SDE evaluator. Preserve its status and limitations.
8. Explain the comparison, evidence, unknowns, and conditions that could change the result.

## 3. SJI input contract

The staging adapter consumes a normalized SJI envelope. It does not parse raw player JSON.

Required fields:

- `sdkVersion`: pinned SDK identity, currently expected to be `0.14.1` for this pilot baseline.
- `gameVersion`: explicit save/game version.
- `gameVersionCompatibility`: must be `verified`; `UNVERIFIED_GAME_VERSION` blocks a live decision.
- `readerStates.ultimateWeapons.status`: must be `read`.
- `ultimateWeapons.slots`: complete typed slot list with boolean `unlocked` values.
- `ultimateWeapons.warnings`: must be empty for this pilot.
- `accountFacts.stones`: finite nonnegative current Power Stones balance, state `known`, with SJI provenance. The raw save-root field is `stones`; do not use lifetime `totalStonesEarned` as current balance.
- `observedAt`: timestamp of the account snapshot.
- `snapshotRef`: non-empty reference to the source snapshot.

SDK mapping inspected in the pinned 0.14.1 save-format fixture:

- Raw `stones` is the account balance candidate.
- Raw `ultimateWeaponUnlocked[0]` maps to Chain Lightning ownership.
- The SJI typed reader exposes this as `extracts.ultimateWeapons.slots[0].unlocked`.
- The SDK fixture maps slot index 0 to Chain Lightning. SJI must not infer a different index.
- Count owned weapons only from complete, boolean `slots[].unlocked` values. Do not infer count from an undocumented index.

The current offered-UW list is not an SJI fact. It must be explicitly confirmed by the player and kept as player-declared context.

The SDK lifetime reader maps `totalStonesEarned` to a lifetime-earned field, not current balance. The pilot calls SJI `extractMappedFacts()` for raw `stones` using a synthetic version-matched GKB field-map record. That mapping record is test-only; live use requires an eligible canonical GKB field mapping.

## 4. GKB input contract

The adapter requires a cost record with:

- canonical `claimId`;
- `unlockOrdinal` equal to the current owned-UW count plus one;
- finite, nonnegative `costStones`;
- `applicableGameVersion` equal to the SJI game version;
- `evidenceRef`;
- `evidenceStatus` equal to `verified` or `supported`;
- source provenance registered to owner `GKB`.

A community page snapshot or a historical table is not automatically an eligible GKB claim. No live cost is hardcoded into the adapter. If GKB cannot supply an eligible, version-matched claim, the adapter returns a blocked result.

## 5. SDE projection

The adapter creates a Decision Request v3 with:

- account facts for `stones` and `ultimateWeapons.chainLightning.unlocked`;
- three alternatives: BUY_NOW, SAVE_FOR_FUTURE, DEFER_PENDING_INFORMATION;
- one hard constraint: do not spend more Power Stones than the current balance;
- direct Power Stone cost only on BUY_NOW;
- SJI and GKB evidence source references;
- no invented benefit values, scalar score, probability, or numeric weights.

The alternatives remain distinct:

- SAVE_FOR_FUTURE preserves the resource for a future target.
- DEFER_PENDING_INFORMATION preserves the resource while waiting for required information. It is a temporary information-gathering action, not a claim that saving is always strategically superior.

## 6. Expected SDE semantics

- If BUY_NOW exceeds the balance, BUY_NOW is infeasible.
- If more than one alternative remains feasible, the current SDE policy returns `comparative_only`; it must not force a ranking.
- If material account context is partial, stale, conflicting, or unsupported, or evidence confidence is insufficient, SDE may abstain.
- A recommendation is allowed only when the canonical evaluator's own selection conditions are met. The pilot must not weaken those conditions.

## 7. Response contract

Samantha's user-facing explanation must include:

1. Decision status (recommendation, comparative-only, abstained, or blocked before SDE).
2. Current Power Stones balance and the evidence status.
3. Chain Lightning ownership and whether it is in the current offer.
4. Unlock cost and unlock ordinal, with source/version.
5. BUY_NOW affordability and remaining balance, only when calculable.
6. Comparison of save and defer.
7. Missing evidence, risks, and what could change the conclusion.

Do not call an affordable purchase “optimal” solely because it is affordable.

## 8. Test boundaries

Three separate test types are required:

- **Native reasoning:** ChatGPT follows the decision flow and asks for missing inputs.
- **Adapter contract tests:** staging JavaScript maps normalized synthetic SJI/GKB inputs into Decision Request v3 and fails closed.
- **Executable SDE integration:** the canonical SDE source from branch SDE is checked out separately and invoked by Node.js in CI.

Passing one test type does not imply the other two passed.
