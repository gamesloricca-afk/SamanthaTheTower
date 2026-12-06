# P6 — SJI Account Reconstruction & Data Readiness Audit

- Task ID: P6-SJI-ACCOUNT-RECONSTRUCTION-READINESS-AUDIT-2026-12-06
- Date: 2026-12-06
- Repository: gamesloricca-afk/SamanthaTheTower
- Report branch: AUDIT
- Owner area: SJI
- Status: Requirements reconciliation based on previously inspected SJI artifacts and P3 report; new implementation execution not performed in this task.

## 1. Executive finding

The intended client workflow requires SJI to do more than accept a save file or mark an account context as validated. SJI must provide traceable observations that support account reconstruction: readable source data, structural and version validation, field mapping, unknown-field preservation, provenance, and reconciliation with Player declarations.

The prior P3 audit recorded that the SJI protocol had been updated but no executable parser, validator, UAP schema/manifest, tests, or verified runtime handoff were found in the inspected scope. This report translates the account-understanding requirements into SJI readiness criteria. It does not claim those gaps have since been fixed.

## 2. Evidence and scope boundary

Primary references:
- AUDIT/P3-SJI-AUDIT-2026-12-03.md (existing report; blob SHA c3515315e9fefc33a50883d512a4b045bc421725).
- AUDIT/MasterPrompt.md (architecture and SJI ownership requirements; blob SHA de1bce65266864127f454c1c0badcb497d985dc9).
- Updated main/SamanthaClientPrompt.md (commit 4dca3d58284c37ddebd7dd18ed6066112c54c152).

Recorded P3 findings:
- SJI has a ChatGPT-native account-context protocol.
- SJI owns player-specific account context, not GKB canonical knowledge.
- The inspected artifacts did not establish a complete executable parser/validator, UAP schema/manifest, test suite, or runtime handoff.
- A manual/native acceptance exercise was bounded and synthetic; it did not prove full JSON ingestion or end-to-end integration.
- JSON observations and Player declarations must remain distinct.
- No separate backend/API/database/runtime is permitted by the controlling architecture decision.

This is a requirements/readiness audit, not a fresh exhaustive reinspection of every current SJI branch file. Implementation status must be rechecked before closure.

## 3. SJI responsibility boundary

SJI owns player-specific account observation and provenance. It must not promote raw account data into GKB, silently alter raw values, discard unknown fields, treat unsupported save versions as compatible without evidence, turn missing values into zero, replace the latest Player declaration with JSON, or claim module execution when only source/documentation was inspected.

Responsibilities:
- SJI: ingestion, source integrity, extraction/mapping, validation, provenance, unknowns, declaration/observation separation.
- Account analysis: reconstruction, interpretation, economy, progression, Farming, Tournament, candidate preparation.
- SDE: evaluation of prepared decision alternatives and feasibility.

## 4. Required SJI processing pipeline

### 4.1 Intake and file integrity
Required outputs:
- File identity and availability.
- Readability and parse outcome.
- Format and version information where available.
- Structural validation result.
- Parse/validation errors and warnings.
- Source preservation or a clear limitation if raw preservation is not possible.

### 4.2 Recursive structure mapping
Required outputs:
- Root and nested object inventory.
- Array and primitive field inventory.
- Full JSON paths.
- Original names and raw values.
- Data types and units where known.
- Unknown and unmapped fields.
- Duplicate, null, empty, or malformed values.
- Unsupported or version-sensitive structures.

### 4.3 SDK/reference interpretation
Use TheTowerSDK source, documentation, interfaces, extractors, catalogs, and calculators as available references.

For each interpretation, record SDK reference/source location, interpretation method (SDK-EXECUTED, DOCUMENTATION-BASED, STRUCTURE-BASED, or UNKNOWN), confidence and limitations, and whether the value is raw, extracted, derived, or inferred.

If an extractor yields null, distinguish absent feature data from unsupported extraction or a field available elsewhere in parsed root. Null is not automatically zero.

### 4.4 Validation and provenance
Every value used downstream must retain:
- Original field path.
- Raw or observed value.
- Source identity.
- Version/freshness where available.
- Validation status.
- Extraction/interpretation method.
- Units and semantics where known.
- Warnings and limitations.

Validation of syntax or schema is not proof of complete account understanding.

### 4.5 Player declaration reconciliation
Keep separate records for Player-Declared Data, JSON-Observed Data, External Reference Data, and Samantha-derived values/interpretations.

Where sources conflict:
- Preserve both values and provenance.
- Respect the latest explicit Player declaration as decision authority for declared state/preferences.
- Do not silently rewrite JSON observations.
- Request clarification only when the conflict materially affects a decision.

## 5. Decision-ready account context

SJI output must be sufficiently structured for downstream reconstruction and analysis. At minimum it should expose:
- Account context without unnecessary personal identifiers.
- Save format/version and validation state.
- Domain coverage and completeness indicators.
- Field-level provenance.
- Unknown/unmapped fields.
- Conflicts and reconciliation status.
- Raw versus derived value distinction.
- Relevant resource balances and observed progression fields.
- Explicit missing-data list.
- Warnings and unsupported features.

A single status such as validated is insufficient. Completeness must be domain-aware and field-aware. A partial account can be validly parsed while remaining insufficient for a particular recommendation.

## 6. Mandatory domain coverage

SJI must report relevant available data across:
- Progression, tier, wave, and run history.
- Coins and economy.
- Cells.
- Gems, Keys, Stones, Medals, and other resources.
- Labs and research.
- Workshop and Enhancements.
- UW and UW+.
- Modules, effects, and sub-effects.
- Cards and Masteries.
- Bots.
- Guardians.
- Vault.
- Relics.
- Perks.
- Tournament history and relevant performance observations.
- Other fields present in the save format that materially affect analysis.

Unsupported or absent domains must be reported rather than implied to be fully analyzed.

## 7. Economy measurement is not a balance snapshot

A save may provide balances or historical observations but not necessarily reliable rates such as CPH, Cells per Hour, or Stones per Tournament.

Distinguish:
- Snapshot balances.
- Historical totals.
- Time-stamped observations.
- Rates calculated from multiple observations.
- Rates inferred from external or manually supplied data.

Every rate requires a measurement window, inputs, units, formula, and confidence. If the save lacks sufficient information, report the measurement gap and request a valid observation protocol. Do not fabricate CPH, Cells/hour, or Tournament Stone income.

## 8. SJI-to-analysis-to-SDE handoff

Required logical flow:

JSON intake
→ SJI structural validation and field mapping
→ declaration/observation reconciliation
→ Account Reconstruction
→ Economy and Progression Analysis
→ Farming Analysis
→ Tournament Analysis
→ Candidate Alternatives
→ SDE evaluation

SJI must not hand a superficially validated account directly to SDE as if all analysis were complete. The upstream account-analysis stage must produce decision-ready alternatives and evidence.

## 9. Risks if gaps remain

| Gap | Risk |
|---|---|
| No complete parser/field inventory | Relevant account fields may be missed |
| Unknown fields discarded | Future or unsupported data is silently lost |
| No version policy | New save formats may be misinterpreted |
| No field-level provenance | Recommendations cannot be traced |
| Declaration/JSON conflation | Player authority is violated |
| Snapshot treated as rate | CPH, Cells/hour, and Stone income become unreliable |
| Validated flag treated as completeness | SDE receives incomplete context |
| No tests for conflicts and unknowns | Silent data corruption may go undetected |

## 10. Required acceptance tests

1. Valid and malformed JSON.
2. Known and unsupported save versions.
3. Nested objects, arrays, nulls, empty values, and unknown fields.
4. Extractor null versus genuinely absent feature.
5. Raw field preservation.
6. Field-level provenance and units.
7. Player declaration conflicting with JSON.
8. Hybrid input followed by JSON update.
9. Partial account data and domain completeness.
10. Snapshot balance versus rate calculation.
11. Unsupported or missing CPH, Cells/hour, and Stone income.
12. Handoff payload to account analysis and SDE preparation.
13. No hidden network/backend/runtime assumptions.
14. No false claims of SDK or module execution.

## 11. Recommendations

- Keep SJI as owner of player-specific observed account context.
- Define an explicit UAP contract with field-level provenance, validation, unknowns, and domain coverage.
- Separate ingestion validation from account understanding and strategic readiness.
- Add explicit Player Declaration / JSON Observation reconciliation.
- Preserve raw save content and unknown fields subject to approved user-managed storage boundaries.
- Add tests for rate measurement and missing data.
- Require an upstream analysis artifact before SDE evaluation.
- Keep implementation and storage proposals within the approved ChatGPT + GitHub boundary; do not introduce a separate backend or database.

## 12. Closure criteria

SJI is ready for this workflow only when supported saves can be read and validated reproducibly; field mapping covers the available structure or reports uncovered portions; unknown fields are preserved; declarations and observations remain distinct; provenance/version/units/validation are available downstream; resource rates use adequate evidence; domain completeness is explicit; handoff is tested; and failures produce transparent limitations.

Final assessment: SJI's required role is explicit and testable. Based on the recorded P3 inspection, operational readiness was not established. Reinspection and executable acceptance evidence are required before closure.
