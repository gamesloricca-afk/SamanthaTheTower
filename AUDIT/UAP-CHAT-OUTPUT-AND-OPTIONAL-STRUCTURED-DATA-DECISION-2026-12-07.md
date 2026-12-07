# UAP Chat Output and Optional Structured Data Decision

- **Task ID:** `SJI-UAP-CHAT-OUTPUT-001`
- **Date/time:** 2026-12-07 (WIB; exact operation time not exposed by GitHub connector)
- **Repository:** gamesloricca-afk/SamanthaTheTower
- **Reporting branch:** `AUDIT`
- **Pre-write AUDIT HEAD:** `1679f821813725823894723acfc854991290685d`
- **MasterPrompt blob SHA read:** `de1bce65266864127f454c1c0badcb497d985dc9`
- **Related design blob SHA read:** `441a26942d45170904a3a9af2f931adb9632bfca`
- **Related presentation-contract blob SHA read:** `257408902ffd6f720715f1b91cc17fbb488ba23c`
- **Status:** OWNER-DIRECTED DESIGN DECISION RECORDED; IMPLEMENTATION AND END-TO-END ACCEPTANCE NOT VERIFIED.

## 1. Objective

Record the Project Owner's clarified UAP delivery flow so that Samantha presents the interpreted player profile in the most usable form, avoids unnecessary document handling, and offers a reusable structured file only when the user wants one.

## 2. Owner-confirmed decisions

### 2.1 Primary output — Unified-Account-Profile.md

- The complete UAP is displayed directly in the ChatGPT conversation as readable Markdown.
- `Unified-Account-Profile.md` is the logical name/format designation for this Markdown presentation; it is **not** a default downloadable document and must not require the user to open a separate document.
- The output must be copy-friendly, like a prompt: clear headings, readable tables/lists where useful, and no unnecessary parser commentary.
- All 16 UAP sections are mandatory in every UAP output:
  1. Account Overview
  2. Progression & Economy
  3. Workshop & Enhancements
  4. Research & Labs
  5. Ultimate Weapons
  6. Cards & Masteries
  7. Modules & Equipment
  8. Guardians & Chips
  9. Bots
  10. Perks
  11. Relics
  12. Milestones & Unlocks
  13. Tournament & Battle Records
  14. Data Quality & Coverage
  15. Unmapped / Candidate Identifiers
  16. Provenance & Reader Metadata
- No section may be silently omitted. If a section has no usable content, show the section and state its actual section-level condition (for example: empty in source, not present in source, not inspected, unsupported by the reader, unavailable, or partial).
- Section-level coverage state must not be conflated with field-level state. Preserve the established distinctions among ZERO, MISSING, EMPTY, UNKNOWN, UNSUPPORTED, CONFLICTED, and NOT_INSPECTED.
- A missing/unsupported section is not evidence that the account has zero values in that domain. Do not fill gaps with guessed defaults or invented labels.

### 2.2 Optional secondary output — UAP-Structured-Data.json

- After displaying the UAP, Samantha must ask whether the user wants a `UAP-Structured-Data.json` file for saving and later reuse.
- This file is **optional**. Do not create it automatically and do not make it a prerequisite for completing or displaying the UAP.
- If the user agrees, create the JSON file and provide it in the chat for the user to save.
- If the user declines, do not create the file; the chat-displayed UAP remains the primary result.
- The JSON must be straightforward for ChatGPT to read: descriptive and stable field names, predictable nesting, readable formatting, explicit section structure, and no opaque/minified-only representation.
- Preserve raw values and types, display labels/values, field and mapping states, reader/validation status, provenance/source references, and derived-value formulas/inputs where applicable.
- The JSON must represent the same interpreted profile as the chat UAP. It must not become a second, independently interpreted source with conflicting values.
- Do not include fabricated values, guessed semantic mappings, or implicit zero/default substitutions.

### 2.3 Reuse and persistence

- A ChatGPT conversation's retained context is not a guaranteed durable account database.
- If the user accepted and saved the structured JSON, it can be supplied again in a later conversation as the reusable account profile input.
- If the user declined the JSON file, a copied UAP text can still be supplied to a later conversation. If neither the structured file nor UAP text is available, ask for the UAP/profile material first; ask for the original player JSON only when a new export or source-level re-reading/revalidation is actually required.
- Do not claim automatic cross-session persistence, automatic synchronization, or permanent storage.
- Storage remains user-controlled within the approved ChatGPT + GitHub architecture. Do not introduce a server, external database, object store, or third runtime.

## 3. Interpretation and data-integrity requirements retained

- SDK extraction and validation remain distinct from SJI semantic mapping and interpretation.
- SDK execution may be claimed only when the SDK was actually executed against the supplied file and the output is available.
- Native ChatGPT interpretation must be identified as native/provisional and must not be represented as SDK validation.
- Preserve raw source observations separately from mapped labels, display values, derived calculations, and strategic interpretation.
- Mapping states remain explicit; candidate labels are not upgraded to verified without evidence.
- Derived values must disclose formula, inputs, units, assumptions, and rounding.
- Keep UAP/player account data within SJI/player context; do not publish player-specific data to canonical GKB or public AUDIT artifacts.

## 4. Relationship to existing report specifications

This decision governs the 16-section **Unified Account Profile (UAP)**. The separately documented SJI Player Report v1.1.0 ten-section standard is not silently redefined by this decision. The exact relationship between that ten-section report and the 16-section UAP must be reconciled before any implementation claims that they are the same deliverable.

## 5. Documentation conflict and supersession

The previous UAP presentation contract allowed unsupported sections to be omitted and described section ordering as conditional. That rule conflicts with the Owner's latest explicit instruction. This decision supersedes that section-omission rule for UAP: all 16 sections must be rendered, with truthful section-level status instead of fabricated content.

The existing raw/display, mapping, numeric, provenance, coverage, privacy, and fail-safe requirements remain in force.

## 6. Scope and evidence boundary

- This task authorizes documentation and audit-tracking updates on `AUDIT` only.
- No SJI owner-branch or TestAccount implementation, parser, schema implementation, fixture, test, workflow, player JSON, GKB canonical data, SDE, SOP, PR, merge, publishing, deployment, or runtime change is authorized or performed.
- No fresh player JSON read, SDK execution, UAP generation, optional JSON file generation, or end-to-end acceptance was performed as part of this documentation task.
- The latest SJI parser test-coverage report was read. It records targeted TestAccount changes and says final combined CI verification was pending at the time of that report; this UAP design decision does not change that test status.
- Documentation updates do not establish that current SJI implementation or ChatGPT file handoff conforms to this decision.

## 7. Required future acceptance checks

1. A successful full or partial UAP appears directly in chat in copy-friendly Markdown.
2. All 16 section headings always appear in the required order.
3. Each section accurately reports data/coverage state without inventing values.
4. The UAP is not automatically emitted as a downloadable Markdown file.
5. The optional JSON offer appears only after the chat UAP is shown.
6. Declining the offer results in no JSON file creation.
7. Accepting the offer produces a valid, readable JSON file with the same interpreted content as the chat UAP.
8. JSON can be re-uploaded/read by ChatGPT in a later session without requiring the original player JSON, unless new source validation is needed.
9. No cross-session persistence or synchronization is claimed unless separately demonstrated.
10. Existing privacy, provenance, raw/display separation, mapping confidence, and fail-safe criteria remain satisfied.

## 8. Status

**DESIGN DECISION RECORDED / AUDIT DOCUMENTATION UPDATE ONLY / IMPLEMENTATION AND END-TO-END ACCEPTANCE NOT VERIFIED.**

Samantha remains **NOT OPERATIONAL** until all applicable MasterPrompt acceptance criteria are demonstrated with reproducible evidence.


## Post-write verification — SJI-UAP-CHAT-OUTPUT-001

- **Verification date:** 2026-12-07.
- **Branch:** `AUDIT`.
- **Baseline HEAD:** `1679f821813725823894723acfc854991290685d`.
- **Verified final HEAD:** `4cd3f9f7450ad8d35879f5017495db68d2dcc586`.
- **Git comparison:** 9 commits ahead, 0 behind; 9 changed files; no additional files outside the documented AUDIT scope.
- **Changed files:** `AUDIT/MasterPrompt.md`; `AUDIT/UAP-OUTPUT-PRESENTATION-CONTRACT-2026-12-05.md`; `AUDIT/SAMANTHA-USER-OPERATING-MODES-AND-JSON-TO-UAP-DESIGN-2026-12-05.md`; `AUDIT/PROJECT-CHECKPOINT.md`; `AUDIT/PROJECT-PROGRESS.md`; `AUDIT/PROJECT-DECISION-LOG.md`; `AUDIT/PROJECT-CHANGELOG.md`; `AUDIT/PROJECT-RECOMMENDATION-BACKLOG.md`; `AUDIT/UAP-CHAT-OUTPUT-AND-OPTIONAL-STRUCTURED-DATA-DECISION-2026-12-07.md`.
- **Content checks:** all nine files re-fetched from `AUDIT`; the five project-tracking/report files contain task `SJI-UAP-CHAT-OUTPUT-001`; the MasterPrompt, UAP contract, design addendum, and decision report contain the fixed 16-section rule, optional `UAP-Structured-Data.json` behavior, and implementation/acceptance boundary.
- **Conflict scan:** checked the four controlling UAP documents for the prior section-omission wording. No active rule permitting omission of UAP sections was found. The separate ten-section SJI Player Report v1.1.0 is explicitly retained as a distinct specification pending reconciliation.
- **Scope validation:** compare result lists only the nine AUDIT paths above. No non-AUDIT branch or implementation file was changed by this task.
- **Tests:** no CI, runtime, SDK, parser, fixture, player JSON, UAP generation, or end-to-end test was run. Documentation checks are not implementation acceptance.
- **Status:** AUDIT DOCUMENTATION WRITE AND POST-WRITE CONTENT/SCOPE VERIFICATION COMPLETE. IMPLEMENTATION AND END-TO-END ACCEPTANCE NOT VERIFIED. Samantha remains NOT OPERATIONAL.
