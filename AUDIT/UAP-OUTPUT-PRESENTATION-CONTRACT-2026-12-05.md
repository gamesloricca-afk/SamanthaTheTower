# UAP Output & Presentation Contract

- Contract ID: UAP-OUTPUT-PRESENTATION-001
- Version: 1.0
- Recorded: 2026-12-05 (WIB)
- Repository: gamesloricca-afk/SamanthaTheTower
- Governing branch: AUDIT
- Label reference branch: TestAccount (staging/reference only)
- Authority: AUDIT/MasterPrompt.md section 2.5; detailed JSON-to-UAP design
- Status: APPROVED DOCUMENTATION CONTRACT / IMPLEMENTATION AND END-TO-END ACCEPTANCE NOT VERIFIED

## 1. Purpose and boundary

This contract standardizes how Samantha presents a successfully analyzed player account as a Unified Account Profile (UAP). It governs human-readable labels, numeric notation, units, section organization, field-state display, coverage disclosure, and traceability.

This is a presentation and reporting contract. It does not implement a JSON parser, execute TheTowerSDK, create a runtime, validate undocumented game semantics, or establish operational integration. The only approved environments remain ChatGPT and GitHub.

UAP and its source account data remain SJI/player-owned. Player values, identifiers, or account-specific conclusions must not be copied into canonical GKB or public AUDIT artifacts.

## 2. Governing principles

1. **Truth before readability.** A readable label must never imply stronger semantic certainty than its source supports.
2. **No invented mappings.** Unknown or unmapped identifiers remain explicit; do not guess a label from numeric proximity, naming similarity, or a different version.
3. **Raw value preservation.** Preserve the observed value and type separately from any display-formatted value.
4. **Field-level traceability.** A displayed value must be traceable to its source field and reader method.
5. **Coverage honesty.** Distinguish fields observed, mapped, unknown, unsupported, not inspected, and absent. A count of top-level keys is not a count of semantically validated fields.
6. **No false completeness.** Do not render empty sections or infer that an unreported field is missing from the source.
7. **No silent transformation.** Any normalization, unit conversion, rounding, aggregation, or derived calculation must be identified and reproducible.
8. **Staging is not canonical.** TestAccount GRE is a staging/reference source for labels and decoded declarations; it does not automatically establish GKB canonical truth.

## 3. Label resolution and provenance

### 3.1 Existing GRE documentation is the label reference

Use relevant existing documentation in `TestAccount/GRE` when it contains the applicable declaration. Do not create a duplicate label catalogue solely to improve UAP presentation.

Relevant existing files include:

- `GRE/1/08_research.md` — research categories and related declarations.
- `GRE/1/09_modules.md` — module types and rarity declarations.
- `GRE/1/10_cards_masteries.md` — card/mastery declarations.
- `GRE/2/11_bots.md` — bot declarations.
- `GRE/2/12_guardians.md` — chip declarations.
- `GRE/2/13_perks.md` — perk declarations.
- `GRE/2/14_relics.md` — relic declarations.
- `GRE/2/16_economy_progression.md` — currency and progression declarations.

These files are not interchangeable and do not guarantee that every account identifier has a label. Select the relevant file and exact declaration for each mapping.

### 3.2 Mapping status

Every identifier-to-label mapping must retain one of these statuses:

| Mapping status | Meaning | Display rule |
|---|---|---|
| `VERIFIED` | Exact mapping is supported by an explicitly verified source or validated implementation for the applicable version | Display the label normally and retain its source reference |
| `DECODED_CANDIDATE` | Source explicitly presents the decoded constant/declaration as a candidate, or semantic mapping has not been independently validated | Display the candidate label with a visible candidate qualifier |
| `UNMAPPED` | No applicable label mapping was found | Display the raw identifier and state that the label is unavailable |
| `VERSION_UNCONFIRMED` | A mapping exists but compatibility with the account/export version has not been established | Display the label only with a version warning; do not silently treat it as verified |

A GRE line labelled **Candidate decoded constants** must not be upgraded to `VERIFIED` merely because the name looks plausible or is present in the documentation.

### 3.3 Required mapping provenance

For every applied label mapping, retain:

- Original field path/key.
- Original identifier/value and type.
- Display label.
- Mapping status.
- Source repository and branch.
- Source file path.
- Source commit SHA and file blob SHA, when available.
- Exact declaration/type name or source section.
- Applicable game/export/metadata version, if established.

The source branch and commit must be captured for the actual reading event. Do not assume the current TestAccount HEAD remains the version used by an earlier UAP.

### 3.4 Display rules

- Use the exact documented label spelling and capitalization where available.
- Keep the raw key/identifier available in the field details or audit table.
- For a verified mapping, the concise user-facing line may show the label first.
- For a candidate mapping, show both candidate label and raw identifier, e.g. `Module Rarity: Ancestral2 (candidate; raw ID 11)`.
- For an unmapped value, show `Unmapped identifier: 103`; do not invent a friendly name.
- Do not confuse a type/category label with a runtime behavior claim. GRE metadata names alone are not proof of runtime behavior.

## 4. UAP report structure

The report should use the following order where applicable, but include only sections supported by the actual data and reading coverage:

1. **Account Overview** — export metadata and concise account summary.
2. **Progression & Economy** — tier/wave/progression and currencies.
3. **Workshop & Enhancements**.
4. **Research & Labs**.
5. **Ultimate Weapons**.
6. **Cards & Masteries**.
7. **Modules & Equipment**.
8. **Guardians & Chips**.
9. **Bots**.
10. **Perks**.
11. **Relics**.
12. **Milestones & Unlocks**.
13. **Tournament & Battle Records**.
14. **Data Quality & Coverage**.
15. **Unmapped / Candidate Identifiers**.
16. **Provenance & Reader Metadata**.

Rules:

- Omit a section only when the report explains that the domain was not present in the input, was not read, or is outside reader coverage. Do not silently imply that omitted means zero or absent.
- Do not create placeholder sections populated with guessed defaults.
- Group related records into tables when this improves comparison; preserve individual record identity.
- Keep concise summaries separate from detailed field tables.
- The report may be shorter or longer depending on actual source coverage. This list is an ordering convention, not a completeness claim.

## 5. Numeric notation, units, and precision

### 5.1 Locale

- Default human-readable numeric locale is Indonesian (`id-ID`) unless the user requests another locale.
- For numeric values formatted by Samantha: use dot for thousands grouping and comma for decimal separator (example: `1.234.567,89`).
- Preserve the exact raw value and original JSON type separately.
- Locale formatting is presentation only; it must not alter stored values or calculations.

### 5.2 Game-specific compact notation and suffixes

- If the source already contains a game-formatted string or suffix notation (for example `4.78q`), preserve that exact source string by default.
- Do not guess suffix meanings, convert suffixes, or change magnitude based only on appearance.
- If the source contains a numeric value and a separately documented unit/suffix, format it only when the scale and unit are supported by the source.
- If both a localized display and the original game-formatted string are shown, label the original as raw/source notation. Never make them look like two independent values.
- Do not abbreviate exact integer values to K/M/B/T or other suffixes unless the source uses that representation or the user requests compact display.

### 5.3 Percentages, units, and conversions

- Add a unit only when the source/schema or verified mapping establishes it.
- Do not infer that a numeric value is a percentage merely because it is between 0 and 100.
- Do not multiply/divide by 100 unless the source contract defines the scale.
- Display percentages with `%`; retain the raw numeric value and scale definition.
- Convert durations only when the source unit is known. Show a readable duration while preserving the original value and unit in provenance.
- Do not convert timestamps across time zones unless the source timezone is known; identify the timezone used for any conversion.

### 5.4 Rounding and derived values

- Do not silently round source values.
- Default display precision should preserve source precision where practical.
- If a compact display is necessary, disclose the rounding rule and retain the exact raw value in details.
- Any calculated, aggregated, or normalized value must be marked `DERIVED` and include its formula, input field references, units, and assumptions.
- Never present a derived estimate as a directly observed account value.

## 6. Field states and validation states

The following states must remain distinct and must not be collapsed into a generic blank, dash, zero, or null:

| Field status | User-facing display |
|---|---|
| `ZERO` | `0` (with unit if known) |
| `MISSING` | `Tidak ditemukan pada sumber` |
| `EMPTY` | `Kosong` |
| `UNKNOWN` | `Belum diketahui` |
| `UNSUPPORTED` | `Tidak didukung oleh reader/format` |
| `CONFLICTED` | `Konflik data`, with both observations and sources shown |
| `NOT_INSPECTED` | `Belum diperiksa` |

Field status is separate from validation status and semantic/mapping status. For example, a field may be present with value zero while its semantic interpretation remains provisional.

When two sources disagree, show both values, identify their sources and authority, and preserve the conflict. Do not resolve the discrepancy by formatting or choosing the more convenient value.

## 7. Coverage and data-quality summary

Every UAP must include a concise coverage statement appropriate to the actual reader method.

At minimum, report where available:

- Input file name or safe reference (do not expose sensitive identifiers).
- Export/game/data version observations.
- Reader method: actual SDK execution or native ChatGPT interpretation.
- SDK version/commit only if actually executed.
- Domains/sections inspected.
- Fields or records observed.
- Fields mapped with `VERIFIED` mappings.
- Candidate mappings.
- Unmapped identifiers.
- Unsupported fields/formats.
- Not-inspected areas and known limitations.
- Warnings, conflicts, and partial-read boundaries.

Do not equate:
- Top-level JSON key count with semantic field coverage.
- Number of identifiers with number of validated mappings.
- Number of parsed records with number of correctly interpreted records.
- Successful file opening with successful full UAP analysis.
- Synthetic CI success with actual uploaded-file parsing.

If exact coverage counts were not measured, state that they were not measured. Do not estimate them.

## 8. Provenance and raw/display separation

Each displayed field must be traceable to a field-level record with, where applicable:

- `fieldPath`
- `rawValue` and `rawType`
- `displayLabel`
- `displayValue`
- `unit`
- `fieldStatus`
- `validationStatus`
- `semanticStatus`
- `mappingStatus`
- `readerMethod`
- `sourceReference`
- `transformation` or `DERIVED` formula, if applicable
- `notes`

A concise UAP need not print every metadata attribute inline, but the information must remain available in the detailed output or provenance ledger. If the current reading method cannot retain or expose this level of traceability, disclose that limitation and do not claim full contract compliance.

## 9. Illustrative presentation examples

These are format examples only, not player facts or approved mappings.

**Verified label (generic example; not a claim about a specific GRE mapping)**
- Example Field: Example Label
- Raw field: `example.field = 1`
- Mapping status: `VERIFIED` only when the actual source independently establishes this exact mapping

**Candidate decoded label**
- Module Rarity: Ancestral 2
- Raw identifier: `11`
- Mapping status: `DECODED_CANDIDATE`
- Note: label is a decoded candidate, not a verified runtime semantic mapping

**Unmapped identifier**
- Chip Type: Unmapped identifier `103`
- Mapping status: `UNMAPPED`

**Numeric formatting**
- Localized numeric display: `1.234.567,89`
- Raw JSON value: `1234567.89`
- Source string example: `4.78q` (preserved exactly; no inferred conversion)

**Distinct field states**
- Gems: `0` — ZERO
- Field not present: `Tidak ditemukan pada sumber` — MISSING
- Present empty array: `Kosong` — EMPTY
- Interpretation unavailable: `Belum diketahui` — UNKNOWN

## 10. Acceptance criteria

A UAP output conforms to this contract only when the applicable criteria below are evidenced:

1. Existing TestAccount GRE declarations are reused; no duplicate label catalogue is created.
2. Each applied mapping retains its source reference and mapping status.
3. Candidate decoded constants remain visibly candidate and are not represented as verified.
4. Unknown/unmapped identifiers preserve the raw value without guessed labels.
5. Human-readable display values remain separate from raw values and types.
6. Indonesian numeric locale is applied only to numeric formatting, not by mutating raw values or source-formatted strings.
7. Units, suffixes, percentages, timestamps, and durations are not inferred or silently converted.
8. Zero, missing, empty, unknown, unsupported, conflicted, and not-inspected states remain distinct.
9. Report sections reflect actual inspected coverage; omitted sections are not treated as proof of absence.
10. Coverage counts and reader method are evidence-based; no SDK execution claim is made without actual execution against that file.
11. Derived values disclose formulas, input references, units, and assumptions.
12. UAP data remains SJI/player-owned and is not published to canonical GKB.

Passing documentation review alone does not prove that the current parser, adapter, or ChatGPT workflow implements this contract. Implementation and end-to-end acceptance must be tested separately.

## 11. Current source boundary and limitations

- The referenced GRE documentation is on TestAccount and is used here as a staging/reference label source.
- Several GRE entries explicitly use the heading **Candidate decoded constants**. Those entries are not independently verified semantic mappings by virtue of appearing in GRE.
- The inspected SJI Labs/Workshop adapter accepts caller-supplied, versioned SDK extraction output. It does not parse the uploaded account JSON or generate the complete UAP described here.
- No claim is made that the current JSON-to-UAP reading path consumes every GRE label declaration, applies locale formatting, or retains the complete presentation ledger.
- The current uploaded-file reading and SDK handoff acceptance remains separate from this documentation contract.

## 12. Status

**CONTRACT APPROVED / AUDIT DOCUMENTATION UPDATE ONLY / IMPLEMENTATION AND UAP OUTPUT CONFORMANCE NOT YET VERIFIED.**

Samantha remains **NOT OPERATIONAL** until applicable end-to-end acceptance criteria are demonstrated within the approved ChatGPT + GitHub architecture.
