# AOM → Decision Request v3 Projection Specification

**Task ID:** SDE-AOM-TO-V3-PROJECTION-SPEC-001  
**Version:** 0.1.0-draft  
**Branch:** TestAccount  
**Status:** Staging design only; not an SDE owner contract or runtime adapter.

## 1. Purpose

Define a conservative, deterministic projection from the staging Action & Objective Model (AOM) into the existing SDE Decision Request v3.0.0 contract. The projection must not fabricate values, hide unsupported semantics, or change the owner-branch contract.

This document defines rules and synthetic examples only. It does not implement a mapper, evidence resolver, evaluator, or runtime integration.

## 2. Contract invariants

1. Output must conform to `SDE/contracts/decision-request.v3.schema.json` without adding unknown root or closed-object fields.
2. Keep `schemaVersion: "3.0.0"` and `policyVersion: "2.0.0"`; they are independent version identifiers.
3. Do not change Decision Result v2 or evaluation policy v2 in this task.
4. Preserve the complete original AOM context as an upstream sidecar, keyed by `decisionId` / projected `requestId`. V3 does not have typed fields for every AOM attribute.
5. The sidecar is not an undocumented extension to the v3 request. It must remain a separate artifact with a traceable requestId.
6. Never replace unknown, missing, conflicting, stale, unsupported, or hypothetical values with zero, false, or a positive assessment.
7. Keep native resource units. Do not convert resources or combine costs.
8. A syntactically valid v3 request is not proof that evidence is authentic, current, applicable to the account/game version, or sufficient for a recommendation.

## 3. Projection algorithm

### Step 1 — Identity and time

- `requestId` receives the stable AOM `decisionId`.
- `observedAt` remains in the upstream sidecar and is copied to `accountContext.observedAt` only when it is the observation timestamp for the SJI account snapshot. Do not conflate a planning-context timestamp with an account snapshot timestamp.
- A known AOM time horizon maps to a descriptive string such as `"14 days"`. Unknown horizon maps to null/omission; never infer a duration.
- Preserve the original amount/unit/state in the sidecar.

### Step 2 — Objective selection

V3 supports one `objective.description`, optional `timeHorizon`, and optional `priorityContext[]`.

- Select exactly one player-declared primary objective as the description.
- If there are multiple primary objectives, projection must stop for explicit player selection or a documented player-approved summary. Do not pick the first silently.
- Secondary and long-term objective statements may be summarized as descriptive `priorityContext` strings. Preserve objective IDs, group membership, evidenceRefs, and exact original statements in the sidecar.
- A `priorityLabel` is descriptive only. Never translate it into a numeric weight or policy score.
- Do not mark context complete merely because an objective is present.

### Step 3 — Constraints

- Map `constraintId → constraints[].id`, `statement → description`, and `kind === "hard" → hard: true`; soft maps to false.
- Preserve threshold, unit, subject, and declaration evidenceRefs in the sidecar; v3's closed constraint object has no typed fields for them.
- A player-declared hard constraint is not a verified account condition.
- Create an alternative `constraintChecks[]` entry only when an actual check was performed. Use `unknown` if not established. Use pass/fail only with an eligible registered evidence reference.
- Do not derive a pass/fail status from the player's declaration itself.

### Step 4 — Action eligibility and alternatives

An AOM action may be projected to `alternatives[]` only if it is a genuine candidate choice for the current decision and can honestly satisfy the v3 required fields:
`id`, `label`, `constraintChecks`, `criteria`, `costs`, `benefits`, and `risks`.

- `actionId → id`.
- `label` may be a concise human-readable combination of domain, actionType, and target. This is display text only; typed action metadata remains in the sidecar.
- Preserve currentState, desiredState, duration, completionConditions, reversibility, and exact action metadata in the sidecar.
- If the AOM action is merely illustrative, not yet a real candidate, or cannot be distinguished from a non-action, do not create a v3 alternative.
- If no eligible alternatives remain, do not fabricate a placeholder alternative to satisfy v3's minItems=1. Projection is blocked pending valid candidate input.

### Step 5 — Costs

V3 cost entries require resource, amount, unit, costType, and provenance. costType is only `direct` or `opportunity`.

- Project a cost only when amount is known, non-negative and finite; resource/unit are explicit; direct/opportunity classification is evidenced; and the GKB-owned provenance reference resolves in the top-level evidence manifest.
- Unknown amount stays in the sidecar and is not emitted as a v3 cost record. Do not emit amount 0.
- If amount is known but direct/opportunity classification is unknown, retain it in the sidecar and report a projection blocker; do not guess costType.
- A v3 cost provenance must resolve to owner GKB. An ineligible GKB source may be represented in the manifest, but it cannot support a decision-grade cost.
- A direct coin cost also triggers SDE's additional account-fact checks. Missing reservedCoins is not equivalent to zero reserved coins.

### Step 6 — Effects and benefits

V3 benefit states are `known`, `unknown`, `conflicting`, and `unsupported`.

- AOM `unknown` → v3 `unknown`; omit baseline/expected/formula/provenance.
- AOM `hypothetical` → v3 `unsupported` unless a separate, explicitly defined supported scenario model is approved. Never call a hypothetical effect known.
- AOM `supported` is not by itself enough for v3 `known`. A known benefit requires an evidenced numeric baseline, numeric expected value, unit, formula, and eligible provenance. If any is missing, keep it unknown/unsupported and retain the AOM effect in the sidecar.
- AOM effect value alone is not an expected post-action metric value unless its meaning and formula establish that interpretation.
- For account-specific `coins_per_hour` baseline, use an SJI measured farming-history source through `baselineProvenance`; keep the GKB source supporting the expected effect in `provenance`. Do not reuse one source as both without evidence that it serves both roles.
- Keep target direction, target ranges, and measurement windows in the sidecar; v3 benefit does not fully represent the AOM success metric contract.

### Step 7 — Criteria and risks

- Emit only criteria supported by a defined, evidence-backed assessment. Otherwise use `unknown` or `unsupported`; do not invent positive/neutral/negative.
- Any positive, neutral, or negative criterion requires a resolvable eligible evidence reference under the SDE validator.
- AOM risk text can map to v3 risk description. Severity and likelihood default to `unknown` unless independently evidenced. A known severity requires an eligible evidence reference.
- Do not map reversibility directly to flexibility or risk severity without a separately validated rule.

### Step 8 — Evidence manifest

- Merge SJI and GKB source records by exact stable `ref`, never by display name.
- Each ref must be non-empty, trimmed, unique, and registered exactly once.
- SJI account facts with state known require provenance ref resolving to an eligible source with owner SJI. Provenance owner/status, when supplied, must match the registered source.
- GKB cost refs must resolve to owner GKB. A known benefit's effect provenance may be from a relevant eligible owner, while account-specific baseline provenance must resolve to SJI.
- Keep `owner` and `status` at source-record level. Preserve richer GKB claim status, source attribution, applicableGameVersion, limitations, conflict records, and source payload in the sidecar or a retrievable canonical claim record.
- Do not treat GKB claim verificationStatus as interchangeable with SDE source status. Use the normalization table in `evidence-normalization-matrix.md`.
- If a source ref cannot be resolved, do not use it in a decision-grade field. A source may remain represented as ineligible evidence if the request's evidence status accurately reflects that limitation.

### Step 9 — Context and evidence status

- `accountContext.status` reflects SJI account-context state, not the overall quality of GKB evidence.
- `contextStatus` reflects the completeness/quality of the whole decision input. Use partial when any material field needed for comparison is missing or unresolved.
- `evidence.status` and `evidence.confidence` are qualitative request-level summaries. They must not be upgraded by schema validation alone.
- Confidence is not a probability. Do not calculate it by counting sources.
- Sensitivity is disabled with an empty assumptions array unless explicit, evidenced numeric low/base/high inputs are supplied and all v3 semantic checks can be satisfied. Do not fabricate ranges.

## 4. Projection blockers

Projection must stop or remain explicitly partial when any of these applies:
- No unique player-selected primary objective.
- No genuine candidate alternative.
- A cost is included but direct/opportunity type or GKB provenance is unresolved.
- A known benefit lacks baseline, expected value, unit, formula, or eligible evidence.
- A known SJI fact lacks a resolvable SJI provenance source.
- A pass/fail constraint check lacks eligible evidence.
- An evidence ref is duplicated, unregistered, owner-mismatched, status-mismatched, or ineligible for the intended use.
- A required game-version applicability check is unresolved for a GKB mechanics claim.
- A field would have to be silently dropped to satisfy the closed v3 schema.

## 5. Required sidecar contents

Keep the original AOM payload unchanged and add a projection trace containing:
- projected requestId and source AOM decisionId;
- projection spec version;
- selected primary objective ID and any player-approved summary;
- all secondary/long-term objective IDs and full declarations;
- full success metric definitions, target direction/ranges/windows and evidenceRefs;
- all action fields including domain/type/target/current/desired states, duration, completion conditions and reversibility;
- costs/effects omitted from v3 and the exact reason for omission;
- all constraint thresholds/subjects/evidenceRefs;
- source normalization decisions and original GKB claim status/version/conflict metadata;
- projection warnings/blockers and the exact v3 field paths emitted.

The sidecar must not be placed as an extra property in the v3 request root because the root schema is closed.

## 6. Synthetic fixture interpretation

- `decision-request-v3.synthetic.valid.json` is a schema-shaped, partial-context example. It keeps unknown cost/effect and reservedCoins missing; it is not a recommendation fixture.
- `decision-request-v3.synthetic.ineligible-evidence.json` intentionally uses a source status that is syntactically allowed but semantically ineligible for a known SJI fact. Expected outcome: schema-valid, semantic-validator rejection.
- These fixtures have been checked against the inspected v3 schema fields/enums and the inspected validator's evidence rules by source-level review. They have **not** been executed through Ajv or the actual Node.js validator in this environment. Do not report them as runtime-tested or passing SDE tests.

## 7. Non-goals

No adapter code, schema changes, evaluator changes, policy changes, result changes, source-status conversion implementation, GKB claim edits, SJI output changes, runtime integration, or owner-branch promotion is included.
