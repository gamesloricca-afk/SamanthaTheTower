# SJI — Simplified SDK-to-UAP Operating Flow

**Status:** Approved operating direction; current-session Data Analyst SDK execution verified; automatic upload trigger pending  
**Branch:** `TestAccount`  
**Folder:** `SJI-staging/SJI-STAGING-002/`  
**Owner function:** SJI

## 1. Objective

Use the player's uploaded Tool Export JSON, read it through the public TowerSDK API, treat the actual SDK output as the player's UAP, and provide that UAP to Samantha for analysis and decision support.

Do not introduce a second parser, a parallel canonical schema, or a field-renaming/mapping layer into this flow.

## 2. The complete flow

```text
Player uploads JSON
        |
        v
TowerSDK public JSON reader
        |
        v
TowerSDK public extractors
        |
        v
Actual TowerSDK return values = UAP
        |
        v
Samantha receives UAP in active conversation context
        |
        v
Samantha analyzes UAP
        |
        v
Findings, reasoning, recommendations, limitations
```

## 3. Component responsibilities

### 3.1 JSON upload

- The player uploads the save JSON directly in the active ChatGPT conversation.
- The uploaded file is the input; do not require the player to upload the SDK package.
- Do not send the personal save to GitHub, CI, repository fixtures, logs, or artifacts.

### 3.2 TowerSDK API

- Use the pinned public TowerSDK API already referenced by `SJI-BROWSER-TEST-003/browser-entry.mjs`.
- Read the uploaded JSON with the SDK's public JSON reader.
- Call the available public extractors: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- Retain the exact SDK version and actual execution result.
- Do not claim execution if the runtime did not invoke the SDK against this uploaded file.

### 3.3 UAP

For this flow, **UAP is the actual output returned by TowerSDK**.

Preserve without alteration:
- exact property/field names;
- values and native types;
- object and array structure;
- `null`, `false`, zero, empty strings, and empty arrays;
- separation between extractor outputs;
- SDK warnings, errors, and partial results.
- SDK-provided catalogs/lookup functions may be used as a separate interpretation layer; this must not rewrite the UAP.

Do not:
- rename or translate SDK fields;
- replace SDK fields with game-feature labels;
- flatten nested objects or arrays;
- invent enum, index, rarity, or ID meanings when the SDK provides no definition; use the SDK's own catalog/lookup functions whenever available;
- fill absent values or reinterpret `null`;
- claim that retained fields are semantically understood merely because the SDK returned them.

No second UAP mapping, Python compatibility parser, legacy SJI parser, or hand-authored crosswalk is part of this simplified path.

### 3.4 Preset-aware account interpretation

Treat each player's preset collection as a set of independent, category-specific configurations. Inspect every saved preset for **Cards, Workshop/Workshop+, Bots, Modules, and Guardian**, including its name, contents, selected state, and unlocked/usable state. Players may maintain multiple configurations for different play conditions such as farming and Tournament; never collapse them into one current build.

- **Cards:** assignments, slots, levels/masteries where present.
- **Workshop/Workshop+:** Attack, Defense, Utility, and Enhancement values per preset. A zero in one preset is not proof that the account has no investment in that category.
- **Bots:** unlocked and active bots plus their upgrade values. Do not invent labels for numeric upgrade positions without authoritative mapping.
- **Modules:** inspect Primary and Assist independently, including module identity, level, rarity, effects, lock state, and empty slots.
- **Guardian:** inspect saved/unlocked/selected state, chip assignments and levels, available slots, and skin. A saved preset is not automatically usable.

Distinguish saved, unlocked/usable, and currently selected/active states. Preset indexes are category-local; the same index across categories does not establish a shared strategy. Inspect Global Presets as cross-category orchestrators, resolve each stored index against its own category, and then describe the combined configuration. A Global Preset does not replace inspection of the underlying category preset contents; empty/default references are not a configured strategy.

Associate configurations with farming, Tournament, or other situations only when supported by explicit labels or player context. Otherwise state the observed configuration and qualify the proposed use as a hypothesis. For a specific run, establish the run's observed category configurations where available, compare them with saved presets, and do not assume today's selected preset proves the setup used in a historical run. If the run-to-preset link is unavailable, say so.

Recommendations must be conditional on actual account unlocks, saved contents, selected configuration, and target play condition. Explain which category preset or Global Preset is involved and preserve trade-offs between different purposes.

### 3.5 Samantha analysis

- Samantha consumes the SDK output as account context.
- Analyze only fields and relationships present in, or authoritatively defined by, the SDK output.
- Base recommendations and decisions on the available UAP.
- Explain when missing, null, partial, or unknown data limits a conclusion. Do not treat unknown game version as a blocker; accept SDK output and SDK-provided catalogs as the best available basis until a specific limitation notice is issued.
- Keep player-specific account information separate from universal GKB knowledge.
- The UAP is working context in the active conversation; this design does not create permanent storage or cross-session persistence.

## 4. Execution statuses

| Status | Use when |
|---|---|
| `SDK_EXECUTED` | TowerSDK actually processed this uploaded file and the returned output is available |
| `SDK_EXTRACTION_PARTIAL` | SDK processed the file but one or more extractors failed or returned partial results |
| `SDK_EXTRACTION_FAILED` | SDK reader or extraction failed |
| `BLOCKED_SDK_RUNTIME_UNAVAILABLE` | No supported runtime can execute TowerSDK against the uploaded file in the current flow |
| `SDK_RESULT_ACCEPTED` | The SDK ran and its output is accepted as the best available result; game-version knowledge is not required |

`UNVERIFIED_GAME_VERSION` may still appear inside SDK metadata. It is not an execution failure, warning that blocks analysis, or a reason to suppress interpretation.

Never use a successful GitHub Actions fixture run as evidence that the current ChatGPT upload was processed. GitHub Actions remains CI only.

## 4A. Account-specific random UW and run activation

Random UW outcomes are **account-specific and run-specific**. Never assume that two players, or two different runs by the same player, receive the same random UW.

- Inspect the perk information for the account and the particular run under analysis.
- Distinguish a perk being available, appearing in an auto-pick order, being banned, and being actually selected. Only claim a temporary UW when the run evidence supports it.
- The **Unlock a Random Ultimate Weapon** perk can grant temporary access to a UW that is not permanently unlocked.
- `ultimateWeaponUnlocked` describes permanent unlock; `ultimateWeaponOn` may describe current-run activation. A false permanent-unlock flag together with true run activation is valid when the random-UW perk granted that UW.
- Keep UW+ unlock as a third, independent status.
- If the exact random UW granted in a run is not established, report it as unknown. Do not infer it from another account, run, or generic perk order.
- Analyze run performance using only the temporary UW/perks actually evidenced for that run, while keeping permanent progression separate.

**Owner-confirmed example:** CF and PS were active in the inspected Loricca run because the random-UW perk granted them. This explains that account/run's state; it is not a universal assumption about other accounts or runs.

## 5. Runtime and architecture constraints

The desired flow does not authorize a backend, REST API, Samantha server, Context Orchestrator, database, object storage, GitHub Actions ingestion, or a third execution environment.

The code and bundle in GitHub are source/test artifacts; their presence does not make them executable automatically. In the current Data Analyst session, Python 3.13.5 can invoke Node.js 22.16.0 as a subprocess, and the existing TowerSDK browser bundle successfully processed the uploaded JSON. This is a verified current-session route, not a guarantee for every future session.

Use the existing browser bundle and its readSjiBrowserExport(Blob) API or the updated runner's --bundle mode. Python may orchestrate Node.js, but native Python JSON parsing must not replace TowerSDK or be labeled SDK output. If Node.js or the bundle is unavailable in a future session, report BLOCKED_SDK_RUNTIME_UNAVAILABLE.

## 6. Existing assets and their role

| Existing asset | Role in this flow |
|---|---|
| `SJI-BROWSER-TEST-003/browser-entry.mjs` | Reference for public TowerSDK reader and extractor imports |
| `SJI-SDK-UPLOADED-JSON-EXTRACTION-001/` | Existing pinned SDK runner and record of a local uploaded-file extraction |
| `SJI-CHATGPT-UPLOAD-RUNTIME-001/` | Evidence of current-session Data Analyst → Node.js → TowerSDK execution; automatic upload trigger remains unestablished |
| `src/sji.js`, manifest, schemas, registry | Legacy/staging parser and validator; not in the direct SDK-to-UAP path |
| `SJI-PYTHON-PARSER-001/` | Partial compatibility reader; not an alternate source of SDK UAP |
| GitHub Actions workflows | CI evidence only |

## 7. Acceptance criteria

The simplified flow is operational only when all criteria are demonstrated:

1. A player uploads a JSON file in ChatGPT.
2. The supported runtime invokes the pinned TowerSDK JSON reader on those exact uploaded bytes.
3. The public extractors run against the SDK reader's returned root.
4. Their actual return values are handed to Samantha as UAP without field renaming or structural rewriting.
5. Samantha can analyze those returned values and identify extraction limitations.
6. The execution report identifies SDK version, input, extractor outcomes, and SDK metadata. The player's game version is not required.
7. No player save is sent to GitHub or persisted outside the authorized active-conversation context.

Synthetic tests, CI runs, and prior local extraction do not alone satisfy this end-to-end acceptance test.

## 8. Current implementation status

**CURRENT-SESSION SDK EXECUTION VERIFIED / AUTOMATIC UPLOAD TRIGGER NOT ESTABLISHED.**

Existing evidence:
- TowerSDK 0.14.1 public API has been exercised in browser/CI tests against synthetic inputs and repository fixtures.
- A prior local execution record documents TowerSDK 0.14.1 extraction against the uploaded `Loricca-3dec2026.JSON`.
- On 2026-12-06, Data Analyst Python 3.13.5 invoked Node.js 22.16.0 and the existing TowerSDK 0.14.1 browser bundle against uploaded Loricca-3dec2026.JSON: 552,610 bytes, 456 SDK root fields, and seven extractors completed without exception. The SDK's `UNVERIFIED_GAME_VERSION` metadata is retained as provenance only; it does not block use of the SDK result or account analysis.
- The UAP object was retained in the active Data Analyst execution context.

The current-session runtime path is verified. An automatic upload-triggered hook, future-session availability, and permanent/cross-session UAP persistence are not established.
