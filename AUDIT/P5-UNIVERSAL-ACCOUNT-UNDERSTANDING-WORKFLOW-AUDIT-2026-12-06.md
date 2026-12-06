# P5 — Universal Account Understanding & Client Workflow Audit

- Task ID: P5-UNIVERSAL-ACCOUNT-UNDERSTANDING-WORKFLOW-AUDIT-2026-12-06
- Date: 2026-12-06
- Repository: gamesloricca-afk/SamanthaTheTower
- Report branch: AUDIT
- Client artifact updated: main/SamanthaClientPrompt.md
- Status: Client prompt updated; runtime behavior and end-to-end acceptance remain unverified.

## 1. Executive finding

The previous client prompt established source links, Git/Native operation, continuity when Git capabilities are incomplete, Player-Declared Authority, and detailed JSON field interpretation. It did not sufficiently enforce a complete account-understanding stage before optimization, did not define the three input paths as an explicit matrix across both operating modes, and did not require the complete economic comparison of saving versus immediate spending.

A replacement client prompt has now been committed to main. It defines the universal workflow for manual-only, hybrid, and JSON-first inputs in both Git Mode and Native Mode. It requires account reconstruction, economy analysis, separate Farming and Tournament reports, integrated analysis, and downstream SDE evaluation only after upstream account analysis.

This is a prompt/specification improvement. It is not evidence that SJI/SDE implementations or integrations now perform these operations.

## 2. Scope and evidence

Reviewed or relied upon:
- main/SamanthaClientPrompt.md, prior blob SHA 52f9e5e07bcc4e975aa5f26fd3236f3c0d1cd39e.
- AUDIT/MasterPrompt.md, blob SHA de1bce65266864127f454c1c0badcb497d985dc9.
- AUDIT/P3-SJI-AUDIT-2026-12-03.md, blob SHA c3515315e9fefc33a50883d512a4b045bc421725.
- AUDIT/P4-SDE-AUDIT-2026-12-03.md, blob SHA a0bbf08cff4d44641f6799e705b40339534666ec.
- Samantha Git: https://github.com/gamesloricca-afk/SamanthaTheTower
- TheTowerSDK: https://github.com/TmRxJD/TheTowerSDK
- Tower-Hub: https://www.tower-hub.com/

Evidence boundary:
- The previous prompt content was read directly from main.
- P3/P4 are existing audit artifacts and are used as recorded findings; this report does not claim to rerun every underlying source inspection.
- The updated prompt was committed to main as commit 4dca3d58284c37ddebd7dd18ed6066112c54c152.
- No client runtime or end-to-end session acceptance test was executed as part of this prompt update.

## 3. Required input and mode matrix

| Player input | Git Mode | Native Mode |
|---|---|---|
| Manual only | Build structured context from declarations and accessible references; do not invent JSON/SJI processing | Same logical analysis using native capabilities |
| Hybrid: manual then JSON | Preserve declarations; SJI maps observations; reconcile without silent overwrite | Interpret JSON through SDK/source references and native file analysis; reconcile without silent overwrite |
| JSON first | Readability/integrity, SJI mapping and validation, reconstruction, then analysis | Readability/integrity, SDK/reference interpretation, reconstruction, then analysis |

The workflow must not assume that Git access implies access to the Player's save file, that Git source visibility implies execution, that successful JSON parsing means the account is understood, that a validated flag proves complete analysis, or that missing fields are zero.

## 4. Mandatory account-understanding sequence

The revised prompt requires:
1. Input recognition.
2. File readability and integrity, when a file is supplied.
3. JSON field mapping and interpretation, when JSON is supplied.
4. Player declaration / JSON reconciliation.
5. Account reconstruction across all relevant domains.
6. Account Understanding Report before recommendations.
7. Full Economy Analysis.
8. Farming analysis.
9. Tournament analysis.
10. Candidate construction and resource-allocation comparison.
11. SDE strategic evaluation only after upstream context is decision-ready.
12. Integrated optimization plan and limitations.

Account reconstruction covers progression, Coins, CPH, Cells, Gems, Keys, Tournament and Stones, Labs, Workshop, Enhancements, UW/UW+, Modules, Cards/Mastery, Bots, Guardians, Vault, Relics, Perks, combat configuration, and other relevant available fields.

## 5. Account Understanding Report

The Player must first understand current inventory and unlocks, development level of major systems, strengths and weaknesses, relationships and dependencies, progression bottlenecks, missing/conflicting/stale/uncertain data, and implications of the current account condition.

This is a prerequisite for trustworthy recommendations, not a decorative summary. The workflow must not jump from JSON extraction directly to upgrade suggestions.

## 6. Farming and Tournament are both mandatory

Both modes must be analyzed, even when the Player asks about only one.

Farming must cover measurable run performance, CPH, Cells per Hour, tier/wave, duration, relevant build configuration, survival/damage constraints, and the Labs/Workshop/UW/Modules/Cards and other systems that affect it.

Tournament must cover tier, wave and placement trends, Stone income, performance constraints, build fit, and the relevant Labs/Workshop/UW/Modules/Cards and other systems.

An upgrade may improve both modes, primarily one mode, or create a trade-off. That impact must be explicit.

## 7. Resource decision requirement

The revised prompt requires Saving, Immediate Spending, and Partial Saving alternatives for relevant Coins, Keys, and Stones decisions.

Maximum saving evaluation horizons:
- Coins: 7 days.
- Keys: 10 Tournament runs.
- Stones: 10 Tournament runs.

These are maximum evaluation horizons, not forced spending deadlines. Any proposal beyond the limits requires explicit Player approval.

Decision outcomes:
- SAVE
- SPEND NOW
- PARTIAL SAVE
- DEFER
- PLAYER CHOICE
- INDETERMINATE

Every comparison must include current balance, verified income, target cost, affordable immediate alternative, shortfall, acquisition estimate, prerequisites, expected incremental benefit, Farming/Tournament effects, opportunity costs, risk, and confidence.

## 8. Authority and evidence governance

The revised prompt preserves Player-Declared Authority:
- Latest explicit Player declaration governs declared state, intent, preference, and decision.
- JSON remains an observation source.
- Conflicts must be surfaced, not silently reconciled.
- Samantha interpretation must not be represented as original data.

Evidence classes: VERIFIED, CALCULATED, INFERRED, HYPOTHESIS, UNKNOWN.

SDK method labels distinguish actual execution from documentation-based or structure-based interpretation.

## 9. Prompt change record

| Item | Result |
|---|---|
| File | main/SamanthaClientPrompt.md |
| Previous blob SHA | 52f9e5e07bcc4e975aa5f26fd3236f3c0d1cd39e |
| New commit | 4dca3d58284c37ddebd7dd18ed6066112c54c152 |
| New blob SHA | 4f8fed43391dd3ae615f3ed6bd380a0550b77067 |
| Scope | Complete replacement of client prompt |
| Other branches | Not changed by this operation |

## 10. Remaining gaps and risks

1. Prompt text cannot guarantee that all JSON fields are parsed or mapped.
2. Prompt text cannot supply a missing SJI runtime or prove SDK execution.
3. Prompt text cannot supply missing SDE contracts or calculations.
4. CPH, Cells/hour, and Stone income estimates depend on sufficient observations and valid measurement periods.
5. The domain list must remain compatible with evolving game versions and save formats.
6. Git and Native modes require separate acceptance tests because Native analysis is not evidence of Git module execution.
7. The prompt does not authorize Samantha to write Player account data into the official repository.

## 11. Recommendations

- Treat the revised client prompt as the current client-facing behavioral specification.
- Map every mandatory stage to an explicit SJI/SDE input or output contract.
- Build acceptance fixtures for all six input/mode combinations.
- Require complete account reconstruction and both mode reports before decision evaluation.
- Test Player-Declared Authority with contradictory manual and JSON values.
- Test saving, immediate spending, and partial saving with realistic resource constraints.
- Record unsupported fields and unavailable calculations rather than manufacturing defaults.

## 12. Acceptance criteria

The workflow may be called operational only after evidence demonstrates:
- All six input/mode combinations complete the appropriate flow.
- JSON mapping retains raw paths and unknown fields.
- Player declarations remain separate from JSON observations.
- Account Understanding Report precedes recommendations.
- Economy, Farming, and Tournament reports are produced from traceable inputs.
- Resource allocation compares saving, spending, and partial saving.
- SDE receives decision-ready context only after upstream analysis.
- Missing evidence triggers a clear limitation or abstention.
- No Git/SDK/SJI/SDE execution is claimed without actual execution evidence.

Final assessment: The client prompt specification is materially strengthened and updated on main. Operational compliance remains to be demonstrated by SJI/SDE implementation and end-to-end acceptance evidence.
