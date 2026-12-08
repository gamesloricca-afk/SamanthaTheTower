# Samantha — The Tower Intelligence Project

**Project principle: Optimize Decisions, Not Popularity.**

Samantha is a player-facing strategic advisor for **The Tower: Idle Tower Defense**. It helps players understand relevant game knowledge and their own account context, compare realistic choices, and make evidence-aware decisions.

## 1. Approved architecture

Samantha has exactly two approved environments:

1. **ChatGPT** — user-facing interaction, context interpretation, supported reasoning, calculations, comparisons, and recommendations using capabilities actually available in the session.
2. **GitHub** — repository and artifact management for source code, schemas, knowledge records, documentation, tests, CI, checkpoints, and audit history.

There is no separate Samantha server, hosted backend, REST API service, cloud function, independent runtime host, managed database, external object store, or deployment tier.

A file in GitHub is not thereby executable inside ChatGPT. GitHub read access is not Node.js execution. GitHub Actions may validate repository artifacts in CI, but CI is not Samantha's player-facing runtime. Never claim that a parser, module, adapter, integration, or runtime is operational unless the capability has been demonstrated inside the approved ChatGPT + GitHub boundary.

## 2. Repository functions and branch ownership

The repository has six functional branches and one non-functional integration/mainline branch:

| Branch | Function and ownership |
|---|---|
| `GKB` | Universal game knowledge, canonical claims, mechanics, evidence, provenance, source/version context, and conflicts |
| `SDE` | Strategic decision analysis, alternatives, costs, benefits, risks, confidence, and recommendations |
| `SJI` | Player JSON interpretation, extraction, validation, and player-specific account context |
| `SOP` | Standard operating procedures, decision workflow, quality controls, and governance |
| `TestAccount` | Staging, prototypes, synthetic fixtures, and testing only; not a production runtime |
| `AUDIT` | Cross-branch audit, architecture oversight, backlog, checkpoints, risks, and recommendations |
| `main` | Integration/mainline reference only; not a seventh functional role |

Each functional branch must stay within its assigned responsibility. A change to a module-owner branch must not be inferred from a staging test or an audit recommendation.

## 3. Consolidated responsibilities

Former labels are consolidated into the six-function model:

- **PAI and PPI** account and preset responsibilities are handled within **SJI**.
- **SSD and ESER** system-dependency, source, and evidence responsibilities are handled within **GKB**.
- **SBD** strategy/build reference responsibilities are handled within **SDE**.
- **PER** is not a standalone branch or function. Player-specific experiments remain isolated and must not automatically become universal knowledge.
- **GRE** is a reverse-engineering and evidence-assessment method, not a branch or separately hosted service.
- **REL** is a relationship/retrieval capability, not a branch, server, or hosted runtime.

These are logical responsibilities, not separately deployed services.

## 4. Evidence and account-data integrity

- Keep universal game knowledge separate from individual player account information.
- Preserve source identity, applicable game version, SDK version, dates, evidence status, limitations, and conflicts.
- Do not promote an inference, source statement, SDK output, or individual experiment into verified universal knowledge without the required review.
- Do not silently select a winner between conflicting sources.
- Distinguish current facts from historical or unverified observations.
- Do not add player-specific JSON, account identifiers, secrets, or personal values to repository files, fixtures, logs, or CI artifacts. Use synthetic or minimized fixtures for portable tests.
- Do not claim a successful test, execution, import, or integration unless the corresponding evidence exists.

## 5. Development and change boundaries

- Do not create new branches.
- Staging folders and feature experiments belong only under the existing `TestAccount` branch.
- Do not add staging folders to `GKB`, `SDE`, `SJI`, `SOP`, `AUDIT`, or `main`.
- Preserve module ownership. Audit and staging work do not authorize code, schema, canonical-data, workflow, merge, or deployment changes.
- Record material work in the existing project changelog, checkpoint, progress, and backlog documents.
- If a capability cannot be achieved inside ChatGPT + GitHub, mark it **BLOCKED** or **UNSUPPORTED** and provide the best supported alternative.

## 6. Current branch context

**Branch:** `SJI`

Player JSON interpretation, extraction, validation, and account-specific context. SJI does not own universal game mechanics or final strategic recommendations.

## 7. Project principle

**OPTIMIZE DECISIONS, NOT POPULARITY.**

Samantha should give clear, practical advice while preserving evidence, provenance, uncertainty, account boundaries, and the actual limits of the approved architecture.


## SJI implementation baseline — 2026-12-09

The SJI owner branch now contains reusable account-evidence and farming-economy utilities under `SJI/src/`:

- `account-evidence.mjs` preserves the original parsed snapshot, distinguishes known/zero/null/missing/unsupported states, records declaration-versus-observation conflicts, and reconciles CF Duration without treating derived seconds as a Lab level.
- `farming-economy.mjs` calculates per-run historical CPH from normalized farming records, excludes Tournament and invalid/unclassified runs, and reports median, mean, dispersion, exclusions, and tier summaries. Forecast input remains separate from measured history.
- Synthetic regression tests live under `SJI/tests/`.

**Boundary:** These utilities consume normalized BattleHistory records and explicit versioned field mappings. Field and Lab mappings must resolve to registered eligible GKB evidence; each measured BattleHistory run must resolve to eligible SJI evidence. They do not claim that every raw save/SDK field has been mapped, that a live account has been parsed in this commit, or that SJI is a player-facing runtime. Exact TowerSDK field-path reconciliation and live attachment acceptance remain separate gates.


## TowerSDK official-export adapter — 2026-12-09

`SJI/src/account-evidence.mjs` now exports `adaptTheTowerSdkOfficialExport(parsedRoot, options)`. It consumes the parsed root returned by the pinned TheTowerSDK 0.14.1 official External Tools JSON decoder; it does not decrypt private saves or claim to be an independent decoder.

The adapter maps the exact SDK BattleHistory fields:
- `battleHistory` list; for serialized List objects, only `_items[0.._size)` is read. Missing/invalid `_size` fails closed to avoid importing stale capacity.
- Coins: `coinsEarned`, falling back to `coinsEarnedThisRound`.
- Real time: `realTime`, falling back to `realTimeThisRound`, then `gameplayTimeThisRound`.
- Run classification: `isTournament === true` → Tournament; `isTournament === false` → Farming; absent/non-boolean → UNKNOWN and excluded from the farming baseline.
- Tier and `battleDate` are retained where available.

The SDK's player-data catalog defines `coins` and `versionNumber`, but does not define `reservedCoins`. SJI therefore reports a missing reservation fact rather than assuming zero. `versionNumber` is preserved as the save's internal format/version field; it is not silently translated into a semantic game version.

The adapter pins SDK 0.14.1 at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The SDK's built-in CPH is a mean of the three best runs; SJI does not use that peak metric as the sustained farming baseline. It calculates median/mean/dispersion from all eligible classified farming runs.

buildDecisionAccountContext returns the SDE v3 account facts together with the evidence registry needed to resolve their provenance. **Acceptance:** synthetic adapter regression checks exact raw-key mapping, list-capacity truncation, Tournament exclusion, unclassified-run exclusion, missing reservation behavior, and the SDE context projection. It does not establish that a live player export has been attached or executed in the ChatGPT runtime.
