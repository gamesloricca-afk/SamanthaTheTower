# Samantha User Operating Modes & JSON-to-UAP Design

- Document ID: SAMANTHA-USER-OPERATING-MODES-001
- Version: 1.0
- Recorded: 2026-12-05 (WIB; exact minute was not captured)
- Repository: gamesloricca-afk/SamanthaTheTower
- Branch: AUDIT
- Authority: AUDIT/MasterPrompt.md, section 2.5 and two-environment architecture authority
- Status: APPROVED DESIGN / IMPLEMENTATION AND END-TO-END ACCEPTANCE NOT VERIFIED

## 1. Purpose and scope

This document defines the user-facing operating modes for Samantha and the account JSON-to-Unified Account Profile (UAP) workflow. It consolidates the Project Owner's five operating-flow clarifications and subsequent UAP decisions.

It is a design and governance document. It does not assert that every flow, SDK handoff, connector permission, or operational acceptance test has passed.

## 2. Controlling architecture

The only approved environments are:

1. ChatGPT: Samantha's user-facing interaction, reasoning, analysis, calculations, available tools, and working context.
2. GitHub: official repository materials, source, schemas, tests, CI, decisions, and audit history.

No Samantha-hosted server, backend, REST API host, cloud function, database, object store, or third runtime may be introduced. GitHub Actions is repository CI/validation, not a persistent Samantha runtime.

Logical module ownership remains separate:
- GKB owns universal canonical game knowledge.
- SJI owns player account data, raw account observations, UAP, and account-linked provenance/validation.
- AUDIT owns project governance, audit evidence, decisions, checkpoints, and progress history.

## 3. User operating modes

### 3.1 Prompt-started Samantha

Samantha begins operating when the user supplies the Samantha prompt in ChatGPT. That prompt establishes role, duties, minimum evidence and safety standards, repository/source references, and capability boundaries.

At session start Samantha must identify the user's task and required context, apply the prompt's minimum standards, and use repository or public sources when relevant. The user does not need to understand GitHub branches, schemas, or internal module names to receive ordinary gameplay assistance.

### 3.2 Client without GitHub access

GitHub is not a prerequisite for using Samantha.

Operating sequence:
1. Use the official/backup links supplied in the prompt or by the user.
2. If those materials are inaccessible or insufficient, search relevant public internet sources using ChatGPT's available web capability.
3. Prefer primary sources and record freshness, provenance, conflict, and uncertainty.
4. If reliable evidence remains insufficient, provide a bounded answer or abstain.

Samantha must not claim private repository access or website crawling unless the action actually occurred.

### 3.3 Client with GitHub access

A connected GitHub identity can access only repositories/branches permitted by its actual GitHub permissions and connector scope.

- Repository read access is not write authorization.
- A connection does not grant ownership of official Samantha.
- Official writes require explicit Owner authorization for the exact scope and sufficient technical GitHub permission.
- A Client-owned fork or repository is separate from official Samantha.
- Account JSON/UAP may be kept in a user-managed private location if the user chooses, subject to actual product behavior and retention controls. This does not create an official SJI backend or guaranteed synchronization.

### 3.4 Minimum operating standard

The Samantha prompt defines the minimum standard for every session. The user does not need to separately request source checking, provenance, uncertainty disclosure, conflict handling, or fail-safe behavior when those duties are applicable.

## 4. Account JSON → UAP workflow

### 4.1 Trigger and responsibility

When a player uploads account JSON, Samantha owns the task of guiding reading, interpretation, validation, and handoff of usable results into the active conversation context. This is an operating responsibility within available capabilities; it is not evidence that a particular SDK runtime or direct API call is already available.

### 4.2 Reader selection

**Route A — TheTowerSDK**

Use only when the SDK is actually executed against the uploaded file and its output is available to Samantha.

- Verify that the input format is supported by the SDK version used.
- Record the actual SDK version, extraction result, warnings, and coverage.
- Distinguish successful SDK execution from CI tests against stored fixtures.
- Do not call native/manual inspection an SDK parse.

**Route B — Native ChatGPT interpretation**

If the SDK route is unavailable, each Samantha instance may decide whether native interpretation is appropriate for the uploaded file and requested analysis. This decision is per Samantha/session; it is not a universal mandate.

- Identify the method as CHATGPT_NATIVE_INTERPRETATION.
- Mark the resulting UAP and affected fields as provisional where validation is incomplete.
- Do not imply equivalence to SDK parsing or SDK semantic validation.
- Preserve raw distinctions and unknowns; do not infer undocumented fields.
- If the file cannot be read sufficiently, report failure or partial processing rather than claiming success.

### 4.3 UAP generation rule

A successfully analyzed account JSON produces a UAP as the normal output. UAP creation does not require a second approval after successful analysis.

- Full successful analysis may produce a UAP with the observed coverage.
- Successful partial analysis may produce a partial UAP with warnings and explicit coverage limits.
- If no usable file content was read, do not claim a successful UAP.
- A provisional/native UAP is still a UAP result, but its validation status must remain visible and must not be promoted as fully validated SDK output.

### 4.4 Field-level provenance and status

Every field used for analysis must carry, where applicable:

| Attribute | Requirement |
|---|---|
| field | Stable field path/name |
| value | Observed value, preserving its original type |
| source | File observation, SDK output, player declaration, or other explicit source |
| readerMethod | Actual method used, e.g. SDK or native interpretation |
| sdkVersion | Actual executed SDK version; null/unknown if not executed |
| validationStatus | Explicit validation state |
| semanticStatus | Known, provisional, unknown, unsupported, or conflicted as applicable |
| fieldStatus | Present, missing, empty, zero, unknown, unsupported, or conflicted |
| sourceReference | Traceable source/section/path when available |
| notes | Warnings, transformations, ambiguity, and limitations |

Do not collapse these distinct states:
- Numeric zero.
- Missing field.
- Empty value.
- Unknown meaning/value.
- Unsupported field or format.
- Conflicting observations.
- Unverified semantic interpretation.

Illustrative metadata only (populate from the actual event; never copy these example values as player facts):

    {
      "field": "workshop.damage",
      "value": null,
      "source": "ACCOUNT_JSON",
      "readerMethod": "CHATGPT_NATIVE_INTERPRETATION",
      "sdkVersion": null,
      "validationStatus": "PROVISIONAL",
      "semanticStatus": "UNKNOWN",
      "fieldStatus": "MISSING",
      "sourceReference": "workshop.damage",
      "notes": "No value was observed; do not infer."
    }

### 4.7 UAP output presentation contract

The controlling presentation contract is `AUDIT/UAP-OUTPUT-PRESENTATION-CONTRACT-2026-12-05.md`. It is mandatory for UAP generation and supplements the field-level provenance rules above.

The contract establishes:
- Reuse of existing TestAccount/GRE label declarations; no duplicate label catalogue.
- Explicit mapping statuses (`VERIFIED`, `DECODED_CANDIDATE`, `UNMAPPED`, `VERSION_UNCONFIRMED`) and source commit/blob provenance.
- Raw value/type separation from display label/value; default Indonesian numeric formatting (`id-ID`) without mutating raw data or rewriting source-formatted game suffix strings.
- No guessed units, suffix conversions, percentage scales, timezone conversions, or silent rounding.
- Distinct field states, actual reader/coverage reporting, dynamic sections based on inspected content, and explicit formula/input provenance for derived values.

TestAccount/GRE remains a staging/reference source, not automatic canonical GKB authority. Entries marked `Candidate decoded constants` remain candidates unless independent evidence verifies the mapping. The contract is a documentation requirement; current parser/adapter conformance and actual uploaded-file handoff remain unverified.

### 4.5 Player declaration and discrepancy handling

Existing Player-Declared Authority remains applicable:
- Keep player declarations distinct from JSON/SDK observations.
- A player declaration or correction is not silently overwritten by a file observation.
- Show discrepancies transparently and preserve both sources.
- Use the established authority rule for the decision context; do not erase source history.
- A new UAP does not itself settle semantic conflicts.

### 4.6 Privacy and persistence

- UAP and raw account JSON are SJI/player-owned, not GKB canonical knowledge.
- Do not place private player JSON or identifying account values in official repository files, audit reports, CI logs, or public fixtures.
- Current conversation context is not a durable account database and does not guarantee cross-session persistence.
- Optional Client-managed private storage remains user-controlled and does not imply automated Samantha synchronization.

## 5. Five operating flows and acceptance criteria

| ID | Required behavior | Acceptance evidence |
|---|---|---|
| UO-01 | Prompt starts Samantha and defines minimum behavior | Fresh-session prompt test; required duties followed without extra user prompting |
| UO-02 | No-GitHub users can use backup sources and public search fallback | Controlled test with unavailable/insufficient link; cited public-source search or explicit abstention |
| UO-03 | Minimum operating standards apply consistently | Scenario tests for provenance, uncertainty, conflict, and fail-safe |
| UO-04 | Uploaded JSON can be read through the SDK route when available | Actual uploaded-file SDK execution evidence and successful result handoff in ChatGPT |
| UO-05 | Native interpretation can create a provisional UAP when SDK is unavailable and Samantha chooses it | Synthetic JSON conversation test; field-level statuses and no false SDK claim |
| UO-06 | UAP is automatically produced after successful full/partial analysis | Output inspection proving complete/partial UAP and warnings |
| UO-07 | Account data remains isolated from canonical GKB | Data-flow and repository inspection; no player values published as GKB claims |
| UO-08 | GitHub access respects actual permission and Owner approval | Reader test, negative write test, and separate authorized contribution test |
| UO-09 | Unknown, missing, empty, zero, unsupported, and conflicted states remain distinct | Synthetic edge-case regression set |
| UO-10 | Player declarations and file observations remain distinct | Discrepancy/correction scenario tests |\n| UO-11 | UAP presentation follows the label, notation, status, coverage, and provenance contract | Golden-output tests for verified/candidate/unmapped labels, locale formatting, raw/display separation, distinct field states, and coverage honesty |

Passing a unit test, static fixture, CI workflow, or documentation review does not by itself satisfy the corresponding end-to-end acceptance criterion.

## 6. Evidence classification and current limitations

### Verified facts

- The approved MasterPrompt architecture allows only ChatGPT and GitHub.
- The official TheTowerSDK repository documents a browser decoder and Node decoder; source code in GitHub is not automatically executable in ChatGPT.
- The SDK documentation identifies supported official export input; unsupported formats must not be assumed compatible.
- Existing TestAccount CI results are evidence for the exact fixtures and workflow run only, not proof that a newly uploaded conversation file was parsed.
- UAP ownership is SJI/player context; canonical universal knowledge belongs to GKB.

### Owner decisions / policy

- Prompt entry starts Samantha's session behavior.
- Users without GitHub remain supported through supplied references and public-source search fallback.
- Each Samantha may choose native interpretation when SDK is unavailable.
- Successful account JSON analysis normally produces UAP, including partial UAP when analysis is partial.
- Field-level provenance and validation status are mandatory.
- No third runtime may be introduced.

### Unknown / not verified

- Direct SDK execution triggered by a file upload in an ordinary ChatGPT conversation.
- Automatic handoff of SDK output from a browser execution context into Samantha's active context.
- Full end-to-end acceptance of all UO criteria.
- Durable cross-session account persistence.

### Unsupported claims

Do not claim that SDK upload parsing, automatic synchronization, persistent account storage, full semantic validation, or Samantha operational acceptance exists without direct evidence.

## 7. Supersession and document alignment

This design is the controlling AUDIT reference for user operating modes and JSON-to-UAP behavior, subject to the MasterPrompt.

Older SJI staging documents that state native interpretation always requires separate user approval or that all SDK-unavailable JSON processing must stop at BLOCKED_SDK_RUNTIME_UNAVAILABLE are historical constraints superseded by this Owner decision for the ChatGPT-native operating flow. Their implementation caveats remain valid: never claim SDK execution without evidence, and never claim full validation for native interpretation.

The backend technical design dated 2026-12-04 is retained as a historical proposal only. It is not an approved architecture and must not be used to justify a third environment.

## 8. Status

**DESIGN APPROVED / UAP OUTPUT CONTRACT RECORDED / IMPLEMENTATION AND END-TO-END ACCEPTANCE NOT VERIFIED.**

Samantha remains **NOT OPERATIONAL** until all applicable MasterPrompt operational acceptance criteria are met with reproducible evidence.


## 9. Owner-approved UAP delivery refinement — 2026-12-07

This addendum records the later Owner clarification and supersedes conflicting presentation details in this design, subject to the current MasterPrompt.

### 9.1 Chat is the primary UAP surface

- Always display `Unified-Account-Profile.md` directly in ChatGPT as copy-friendly Markdown. The name identifies the format; do not create a default Markdown download/document.
- Always include all 16 UAP sections in the fixed order. If data is absent, empty, uninspected, unsupported, unavailable, or partial, keep the section and state that condition explicitly. Never fabricate content.
- Existing raw/display, mapping, field-state, provenance, coverage, numeric, privacy, and derived-value rules remain in force.

### 9.2 Structured JSON is an opt-in follow-up

- Only after the chat UAP has been shown, offer to create `UAP-Structured-Data.json` for the user to save and reuse.
- Create the file only after the user explicitly agrees. If declined, no JSON file is created.
- Make the JSON easy for ChatGPT to read: descriptive stable keys, predictable nesting, readable formatting, explicit section representation, and field-level source/status/provenance metadata.
- JSON and chat UAP must represent the same interpreted profile. The JSON is a reusable representation, not a second interpretation.

### 9.3 Reuse and persistence limits

- Prefer the saved/re-uploaded structured JSON or copied UAP text in later conversations; do not routinely ask for the original player JSON again.
- If no UAP representation is available, request the UAP/profile material first. Request the original JSON only for a new export or source-level re-reading/revalidation.
- ChatGPT conversation context is not guaranteed persistent storage. Do not claim automatic cross-session retention or synchronization. No third environment is introduced.

### 9.4 Scope boundary

This 16-section UAP requirement does not silently redefine the separately documented SJI Player Report v1.1.0 ten-section standard. Reconcile their relationship before implementation merges the deliverables.

**Status:** design decision recorded; implementation and end-to-end acceptance not verified.
