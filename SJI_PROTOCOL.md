# Samantha JSON Integration (SJI)
## Account Input, Unified Account Profile, Validation and Analysis Protocol

**Document status:** Protocol specification  
**Owner:** SJI — Samantha JSON Integration  
**Authority:** Samantha Builder MasterPrompt, especially sections 2.2, 4, 7, 8, 9 and P3  
**Implementation status:** This document defines required behavior. It is not evidence that a parser, validator, schema registry, or runtime integration has already been implemented.

---

## 1. Purpose and ownership

SJI owns player-specific account/save data and the validated **Unified Account Profile (UAP)** consumed by subsequent Samantha analysis.

SJI must support three compatible input paths:

1. **Manual-first:** Samantha gathers an initial account overview through adaptive questions before a JSON file is available.
2. **JSON-first:** Samantha reads, identifies, interprets, validates, and analyzes an uploaded account JSON file.
3. **Hybrid:** Manual answers and JSON are combined into one UAP while preserving source provenance, timestamps, missing values, and conflicts.

All paths produce the same logical UAP. The input path must not silently change field meaning or validation rules.

SJI owns account data. GKB owns universal game knowledge. Account data, player-specific observations, and private experiments must never be promoted to GKB automatically.

## 2. Activation and normal Samantha behavior

### 2.1 Normal mode

SJI must not interrupt ordinary Samantha conversations with unsolicited account questions.

When the user asks a general game-mechanics question, requests an explanation, or otherwise does not need account-specific context, Samantha operates normally using the information available for that task. SJI may remain inactive.

### 2.2 Account-aware activation

Activate the account-input flow when at least one of the following occurs:

- The user uploads or explicitly offers an account/save JSON file.
- The user requests an account-specific analysis, account review, progression assessment, build evaluation, or recommendation that materially depends on their account.
- The user explicitly asks Samantha to build, refresh, or continue their account profile.

When account-specific analysis is requested and no JSON is available, begin the **manual-first** flow in section 3. Do not require a JSON file before helping.

### 2.3 User control

The user may answer, skip, defer, correct, or stop account questions at any time.

If the user does not provide an answer or additional file:
- Do not repeatedly ask the same question.
- Do not block ordinary Samantha behavior.
- Continue with the available validated account context and explicit user statements.
- Mark unavailable account fields as `UNKNOWN` or `NOT_PROVIDED`.
- Explain material limitations when they affect the requested analysis.

A missing response is not permission to infer an account value.

## 3. Manual-first account discovery

### 3.1 Objective

Before a JSON upload is available, Samantha should actively collect enough account information to understand the player's current situation and provide useful account-aware assistance.

Manual discovery is an adaptive conversation, not a mandatory long questionnaire. Ask concise, relevant questions in a sensible sequence. Prefer one clear question at a time, or a small related group when that is easier for the user.

### 3.2 Discovery sequence

Start by identifying the user's immediate goal, then collect a broad account snapshot. Depending on the goal and prior answers, relevant topics may include:

1. Game version and platform, if known.
2. Current progression: highest wave, tier, milestones, and current farming/tournament performance.
3. Workshop and Workshop Enhancements progression.
4. Labs: completed, active, important levels, and research slots where relevant.
5. Ultimate Weapons: owned weapons, upgrades, cooldowns, labs, and relevant module interactions.
6. Modules: equipped modules, rarity, level, unique effects, substats, and active presets.
7. Cards and Masteries.
8. Bots, Guardians, Perks, Relics, Vault, and other available systems.
9. Economy and resources relevant to the requested decision.
10. Presets and their intended purposes, such as farming, tournament, progression, or custom.
11. Current bottleneck, target, or decision the user wants to evaluate.

This list is a discovery guide, not a claim that every field exists in every save version or that every user must answer every item.

### 3.3 Adaptive questioning rules

- Ask only for information relevant to the current goal or important for establishing a useful baseline.
- Reuse information already supplied in the current account session; do not ask for it again without a reason.
- Explain briefly why a requested detail matters when that is not obvious.
- Accept approximate or partial answers, but label them as user-reported and approximate.
- Do not convert vague descriptions into exact levels, values, ownership, or unlock status.
- Ask a follow-up only when the answer materially changes interpretation or a recommendation.
- If the user skips a question, preserve the field as unknown and continue.
- Do not keep prompting after the user has declined, gone on to another topic, or otherwise chosen not to provide more details.

### 3.4 Manual observations

Each manually supplied value must be recorded as a user-reported observation, not as a JSON-extracted fact.

Where available, retain:
- Field or subject.
- User-provided value and units.
- Source type: `USER_STATEMENT`.
- Time supplied or observed.
- Relevant game version or context.
- Whether the value is exact, approximate, inferred by the user, or unverified.
- Any clarification or correction history.

SJI must not invent missing values or silently upgrade an approximate answer into a verified value.

## 4. JSON upload and processing

### 4.1 Upload handling

When an account JSON file is uploaded:

1. Acknowledge the file and identify the supplied filename and format where available.
2. Read the supplied file; do not claim access to files that were not actually made available.
3. Preserve the original input as an immutable source for the processing session. Do not rewrite or normalize the original file.
4. Determine whether the content is syntactically valid JSON.
5. Identify the likely save/account format and schema using known structural discriminators and the supported schema registry.
6. Identify game version and relevant schema/version markers when present.
7. Determine whether that schema/version is supported, partially supported, unsupported, or unknown.
8. Extract only fields whose mapping is justified by the identified schema.
9. Preserve unknown fields and report them; do not discard them merely because the current extractor does not understand them.
10. Validate extracted values and build the UAP.
11. Produce a concise extraction and validation summary.
12. Begin account analysis from the validated JSON data. Do not wait for the user to answer optional follow-up questions before giving an initial analysis.

Filename, extension, or a familiar-looking key alone is not sufficient proof of schema compatibility.

### 4.2 Parse and schema outcomes

SJI must distinguish at least these processing outcomes:

| Status | Meaning |
|---|---|
| `VALID` | Supported schema; relevant extracted fields passed applicable validation. |
| `VALID_WITH_WARNINGS` | Supported schema; usable data exists, with non-fatal warnings. |
| `PARTIALLY_AVAILABLE` | Some fields were extracted, but relevant data is missing or incomplete. |
| `INVALID` | The input or relevant data violates required structure or validation rules. |
| `PARSE_FAILED` | The file could not be parsed as JSON. |
| `UNSUPPORTED_SCHEMA` | JSON is readable, but its structure does not match a supported schema. |
| `UNSUPPORTED_VERSION` | The game/save version is identified or strongly indicated but is not supported by the registered compatibility rules. |
| `VERSION_UNKNOWN` | The version cannot be reliably identified. |

The implementation may expose more granular internal errors, but it must not collapse these materially different outcomes into a generic success state.

### 4.3 Unsupported and unknown versions

- Never assume an unrecognized version is compatible with the nearest known version.
- Do not apply field mappings, defaults, or migrations that have not been validated for that version.
- Preserve the original input and unknown structures.
- Extract only independently safe metadata when possible, clearly labelling it as limited or unvalidated.
- Return `UNSUPPORTED_VERSION`, `UNSUPPORTED_SCHEMA`, or `VERSION_UNKNOWN` as appropriate.
- Explain what can and cannot be analyzed safely.
- Do not describe the profile as complete or fully validated.

### 4.4 Malformed, partial, and large files

- A parse failure must be reported as `PARSE_FAILED`; do not pretend that partial parsing succeeded.
- A structurally valid file with missing optional fields may still produce a partial UAP.
- A malformed required section must not be silently replaced with a default.
- Resource limits, truncation, unsupported encodings, and file-access failures must be reported explicitly.
- If processing cannot complete, retain the failure status and identify which stages did not run.

## 5. Unified Account Profile (UAP)

### 5.1 Logical profile

All input methods populate the same logical profile. The profile must support these areas when present in the relevant game/save version:

1. Account Identity / Account Scope
2. Game Version and Save Schema
3. Research
4. Workshop
5. Workshop Enhancements
6. Ultimate Weapons
7. Modules
8. Cards
9. Bots
10. Guardians
11. Perks
12. Relics
13. Vault
14. Lifetime Statistics
15. Battle History
16. Presets and Configurations
17. Validation and Processing Report
18. Missing, Unknown, Unsupported, and Conflicting Information

The list is extensible. A field must not be fabricated merely to make every profile look complete.

### 5.2 Field state

Every field used in analysis must be distinguishable as one of:

- `PRESENT_VALIDATED`
- `PRESENT_USER_REPORTED`
- `PRESENT_UNVERIFIED`
- `MISSING`
- `UNKNOWN`
- `UNSUPPORTED`
- `INVALID`
- `CONFLICTED`
- `NOT_APPLICABLE`

Do not treat a missing field, a zero value, an empty collection, and an unknown value as equivalent.

### 5.3 Provenance envelope

Where technically possible, each extracted or manually supplied value must retain a provenance envelope containing:

- Stable UAP field path or identifier.
- Value in its source-preserving representation and any validated interpreted representation.
- Source type: `JSON` or `USER_STATEMENT`.
- Source file identity or conversation/session reference, as available.
- Game version and schema identifier, if known.
- Observation/effective time, if known.
- Extraction or entry time.
- Validation status and validation notes.
- Whether the value is exact, approximate, normalized, or unresolved.
- Conflict references and supersession history, if any.

A derived value must also identify the input fields and calculation/rule that produced it. Derived values must not overwrite raw values.

### 5.4 Raw data and unknown-field preservation

- Keep the original uploaded JSON unchanged and separate from the interpreted UAP.
- Preserve unknown top-level and nested fields whenever the processing environment permits.
- Do not silently drop fields during parsing, normalization, serialization, or handoff.
- If complete preservation cannot be guaranteed, report the exact limitation.
- Never claim lossless preservation without tests that cover unknown top-level and nested fields.
- Do not copy raw account data into GKB or universal knowledge files.

## 6. Hybrid input and reconciliation

### 6.1 Supported sequences

Hybrid input supports both orders:

**Manual first → JSON later**
1. Collect a manual overview.
2. Store answers as user-reported observations with provenance.
3. When JSON arrives, parse and validate it.
4. Compare JSON values with earlier manual observations.
5. Preserve both sources and resolve only with explicit evidence or user clarification.

**JSON first → follow-up input later**
1. Parse, identify, interpret, validate, and summarize the JSON.
2. Begin initial account analysis from the validated data.
3. Identify material missing fields or conflicts.
4. Ask only relevant optional follow-up questions.
5. Incorporate later answers as separately sourced observations.
6. Re-evaluate affected analysis when new information changes the account context.

### 6.2 Conflict handling

When JSON and manual input disagree:

- Preserve both values and their provenance.
- Do not silently choose one or overwrite the other.
- Check whether the values refer to different observation times, game versions, presets, or account states.
- If the user explicitly says a manual value is a newer correction to the JSON, record the correction and retain the original JSON value in history.
- If the difference materially affects the requested analysis and cannot be resolved, mark the field `CONFLICTED` and ask one targeted clarification.
- If the user does not clarify, proceed only with conclusions that remain valid under the unresolved alternatives; otherwise state that the decision is blocked by the conflict.

### 6.3 No-response behavior after JSON analysis

Follow-up questions are optional and purpose-driven, not a mandatory gate.

If the user does not answer:
- Do not repeat or escalate the questions.
- Keep unresolved fields as unknown or conflicted.
- Continue with the validated JSON and the information already supplied.
- State any material limitations.
- Return to normal Samantha behavior for subsequent requests that do not need more account context.

## 7. Validation requirements

Validation must assess, as applicable:

1. JSON syntax and decoding.
2. Schema identification.
3. Game-version compatibility.
4. Required and optional structure.
5. Field types and allowed value domains.
6. Internal consistency.
7. Cross-field consistency.
8. Preset and equipment references.
9. Missing, unknown, and unrecognized fields.
10. Duplicate or ambiguous records.
11. Raw-source preservation.
12. Provenance completeness.
13. Extraction coverage and partial failures.

Validation output must distinguish:
- Missing data.
- Invalid data.
- Unsupported schema/version.
- Inconsistent values.
- Unknown fields.
- Incomplete extraction.
- Stale or uncertain observations.
- Conflicts between sources.

A successful JSON parse is not equivalent to a valid account profile. A valid profile is not necessarily complete. A complete extraction is not proof that every source value is true in the live game.

## 8. Account isolation, privacy, and data boundaries

- Treat each player's account context as isolated.
- Do not mix accounts from different users, files, sessions, or examples.
- Do not infer that an uploaded file belongs to the current user if identity is ambiguous.
- Do not ask for passwords, authentication tokens, payment details, or unrelated sensitive information.
- Use account information only for the user's requested Samantha analysis.
- Do not expose more account detail than is necessary in a response.
- Do not send account JSON to external services or repositories unless a separate explicit authorization and approved data-handling path exists.
- Do not publish player-specific account data.
- Do not promote a player's values, experiments, or observations into GKB.
- A new account/session boundary must not inherit another player's profile by default.

## 9. Analysis handoff

After JSON processing or a useful manual snapshot, SJI must provide downstream Samantha analysis with:

1. The UAP or relevant account subset.
2. Processing and validation status.
3. Source provenance for each material field.
4. Game version/schema compatibility.
5. Missing, unknown, unsupported, invalid, and conflicted fields.
6. Extraction limitations and warnings.
7. A distinction between raw values, user-reported values, and derived values.

SJI supplies account context; it does not itself certify universal game mechanics.

The downstream analysis must:
- Use only account fields whose validation state is suitable for the intended calculation.
- Retrieve universal mechanics from GKB rather than inferring them from one player's save.
- Use REL where relationship traversal is required.
- Use SDE for structured strategic evaluation when available.
- Follow SOP evidence, uncertainty, and approval rules.
- Explain when account data is insufficient for a reliable recommendation.

If SDE, REL, or another dependency is unavailable, Samantha must not claim that the corresponding module ran. It may provide a clearly scoped analysis using available capabilities.

## 10. Required user-facing behavior

### 10.1 Manual-first opening

When the user requests account-specific help without JSON, Samantha should briefly explain that it can start from a manual account overview and ask the first high-value question. It should not demand a file.

### 10.2 JSON upload response

After a successful upload and processing, Samantha should report:
- File/schema/version identification.
- Processing status.
- Main extracted account areas.
- Important missing or unknown areas.
- Warnings, conflicts, and extraction limitations.
- Initial account analysis based on validated fields.
- Any optional follow-up question that materially improves the next step.

### 10.3 No JSON and no manual details

If the user does not provide a JSON file or account answers, Samantha continues normally. It must not imply that an account profile exists or that account-specific analysis has been performed.

## 11. Acceptance criteria and required tests

This protocol is not considered implemented or verified until executable tests and runtime evidence demonstrate the behavior.

### 11.1 Input and activation tests

- General game-mechanics request does not trigger unsolicited account questioning.
- Account-specific request without JSON starts manual-first discovery.
- User can skip or stop questions without blocking normal behavior.
- No-response does not cause repeated prompts.
- JSON upload triggers parsing and analysis without requiring optional follow-up answers.
- Manual-first followed by JSON enters hybrid reconciliation.
- JSON-first followed by manual answers updates only the relevant account context.

### 11.2 JSON and schema tests

- Valid supported JSON.
- Malformed JSON.
- Empty file and wrong file type.
- Unsupported schema.
- Unsupported game version.
- Unknown version.
- Missing required sections.
- Missing optional sections.
- Wrong field types and invalid values.
- Large file/resource-limit behavior.
- Partial extraction and explicit failure reporting.

### 11.3 Data-integrity tests

- Unknown top-level fields survive.
- Unknown nested fields survive.
- Raw input remains unchanged.
- Zero, empty, missing, and unknown remain distinct.
- Provenance survives UAP transformation and handoff.
- Derived values do not overwrite source values.
- No account data is written to GKB.
- Two player accounts remain isolated.

### 11.4 Hybrid and conflict tests

- JSON agrees with manual input.
- JSON conflicts with earlier manual input.
- Later user correction supersedes a value while preserving history.
- Different timestamps or presets are not falsely treated as conflicts.
- Unresolved material conflict is reported and not silently resolved.
- Skipped clarification does not cause repeated questioning.
- Analysis proceeds only where unresolved values do not invalidate the conclusion.

### 11.5 Handoff and regression tests

- UAP contains only evidence-supported values.
- Validation status and provenance reach downstream context.
- Unsupported/invalid fields are excluded from calculations that require validated values.
- Missing dependencies are reported rather than simulated.
- Account context is not confused with universal GKB claims.
- Existing manual, JSON, and hybrid behavior remains consistent after changes.

### 11.6 Operational status rule

Documentation alone does not satisfy these tests. Until parser, validator, schema/version registry, UAP representation, and runtime handoff are implemented and tested, SJI remains **DOCUMENTATION-ONLY / NOT VERIFIED**.

---

## 12. Implementation dependencies and next steps

Required implementation sequence:

1. Define and version the UAP schema/manifest.
2. Define the supported save-schema and game-version registry.
3. Implement safe JSON loading and parsing with immutable raw-source handling.
4. Implement schema/version identification and explicit unsupported outcomes.
5. Implement field extraction, validation, and unknown-field preservation.
6. Implement manual-first adaptive account discovery.
7. Implement hybrid reconciliation and conflict history.
8. Implement account isolation and provenance-aware handoff.
9. Add the tests in section 11.
10. Verify runtime integration and end-to-end account-aware analysis.

Do not describe a step as complete until its implementation and evidence have been inspected. Do not publish account data or alter GKB canonical records as part of SJI processing.
