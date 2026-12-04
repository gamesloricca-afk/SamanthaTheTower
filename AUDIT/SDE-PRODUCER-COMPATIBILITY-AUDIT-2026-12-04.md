# SDE Request-Producer Compatibility Audit — 2026-12-04

- **Task ID:** SDE-PRODUCER-COMPAT-003
- **Timestamp:** 2026-12-04 (WIB; exact operation time not exposed by GitHub connector)
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Mode:** READ-ONLY investigation; AUDIT-only reporting authorized by Project Owner.
- **Scope:** compare the current SDE Decision Request contract and validator against the existing REC-INT-001 CTEST-002 pinned schema, synthetic adapter fixture, and test assertions. Identify producer migration and versioning gates.
- **Explicit exclusions:** no SDE, TestAccount, GKB, SJI, REL, SOP or other non-AUDIT writes; no code/schema/test/fixture/workflow changes; no canonical/player data changes; no PR, merge, publishing, or operational claim.

## 1. Executive result

**Finding: CONTRACT DRIFT CONFIRMED.** The current SDE request schema and validator impose stricter provenance requirements than the pinned SDE v2 schema used by REC-INT-001 CTEST-002. The adapter fixture contains an account-fact provenance reference that is not registered in its evidence manifest. CTEST-002 validates that fixture against its historical schema snapshot, not against the current SDE validator. Therefore, the prior CTEST-002 success does not establish compatibility with current SDE.

The current SDE schema retains `schemaVersion: 2.0.0` and `policyVersion: 2.0.0`, despite the decision-bearing provenance changes. This is a backward-compatibility/versioning risk for any producer that emits the former v2 shape.

**Disposition:** producer compatibility is **BLOCKED / NOT VERIFIED** pending a versioning decision, producer inventory, fixture migration and regression validation against current SDE. No live producer or live SJI/GKB/REL → SDE handoff was established by this audit. Samantha remains **NOT OPERATIONAL**.

## 2. Repository and branch baseline

AUDIT HEAD at report preparation: `e4ab9517474868fda6d0553f2a55c1bc2d7f5b8f`. Other branch HEADs freshly checked during this investigation:

| Branch | HEAD SHA |
|---|---|
| SDE | `edfeb45c28de36082b3754ba147184590dc8f587` |
| TestAccount | `2f3d80df51574f0ca5341dd2901216c6c80aa528` |
| GKB | `71790b472e5865f2a81cb91318d3296202613d2b` |
| SJI | `cc87bc078dc250b456cddef898664c8b34db5eb0` |
| SOP | `10101e2b041911bd3d596ef672d089a33089f54d` |

MasterPrompt was re-read in full from `AUDIT/MasterPrompt.md`, blob `13baf42d6679127b06f9f94e4ccd41e96bb5fae7` (851 lines). Controlling constraints applied: ChatGPT + GitHub only; no third environment/server; SDE source access is not code execution in ChatGPT; module ownership stays separate; do not claim integration without end-to-end evidence; only explicitly authorized AUDIT reporting writes are in scope.

### Changes since the previous SDE/CTEST baseline

- SDE advanced from `1840e38282fa4b1a1fc40048fcf4156b75917d75` by 2 commits. Compare shows only `README.md` and `SDE/README.md` changed. The current request schema blob remains `bc0897664f9c99163b7ec5f87482e4b0f9697c08`; validator blob remains `7f454d7cc491d6f6f53ddd80f64c752af194d2e4`.
- TestAccount advanced from the CTEST-002 completion HEAD `925595db2b4974c7aa9d8978b1ebc19bbb4b28e9`. Its latest commit aligns the REC-INT-001 README with ChatGPT-native coordination. The fixture, pinned schema snapshot, source snapshot manifest and CTEST-002 test file were re-fetched at current TestAccount HEAD and retain the same blob SHAs reported below.
- GKB and SJI HEADs also moved since the older CTEST-002 report. This audit did not inspect or modify their implementation because the specific compatibility failure is established by the current SDE validator and the unchanged TestAccount fixture/snapshot. The latest branch SHAs are recorded above; no assumption is made that those branches were integrated.

## 3. Evidence inspected

| Artifact | Branch | Blob SHA |
|---|---|---|
| `SDE/contracts/decision-request.v2.schema.json` | SDE | `bc0897664f9c99163b7ec5f87482e4b0f9697c08` |
| `SDE/src/validation/validate-request.mjs` | SDE | `7f454d7cc491d6f6f53ddd80f64c752af194d2e4` |
| `SDE/src/validation/evidence-manifest.mjs` | SDE | `c811bdfa95fdc25e55f0b699a95b1beb81ce9065` |
| `runtime-context-staging/REC-INT-001/fixtures/valid-fixtures.json` | TestAccount | `25d2cc99a0633f159ba8bb8aaa4f2536fdbf2877` |
| `runtime-context-staging/REC-INT-001/references/sde-decision-request.v2.schema.snapshot.json` | TestAccount | `b3fc40ff117c2dc4044dc6a0cbcf71732c33774c` |
| `runtime-context-staging/REC-INT-001/references/source-snapshots.json` | TestAccount | `40e431bd940ed28367b033afa46ee17dbdf0ae2d` |
| `runtime-context-staging/REC-INT-001/tests/contracts.test.mjs` | TestAccount | `9ef07983812569a43cef8b7f8ad30e5099ef99a8` |
| `AUDIT/REC-INT-001-CTEST-002-CORRECTION-REPORT-2026-12-04.md` | AUDIT | `9133a6763c324dd3b51d9783dbb0b38e7629e6dd` |

## 4. Verified facts

### 4.1 Current SDE schema is stricter while retaining v2 identifiers

The current schema has the same schema ID as the snapshot:
`https://samantha.invalid/sde/contracts/decision-request.v2.schema.json`.

Both declare `schemaVersion = 2.0.0` and `policyVersion = 2.0.0`. The current schema adds conditional requirements:

- Known account facts require a provenance object and provenance reference.
- Positive, neutral or negative criteria assessments require `evidenceRef`.
- Hard-constraint `pass` or `fail` requires `evidenceRef`.
- Known benefits require `baseline`, `expected`, `unit`, `formula` and `provenance`.
- Asserted risks with low/moderate/high severity require `evidenceRef`.
- Costs require provenance.

The prior pinned schema snapshot's known-benefit condition required only baseline, expected and unit. The prior snapshot does not encode the complete new set of provenance requirements.

### 4.2 Current validator requires manifest resolution for the fixture's unknown SJI fact

The current validator builds an evidence index from `evidence.sources` and validates any account fact that is `known` **or has a provenance reference**. For account facts, the validator restricts the evidence owner to `SJI`; when the fact is not known, it does not require an eligible evidence status, but the reference must still resolve and any supplied provenance owner/status metadata must match the registered source.

The synthetic adapter request in `valid-fixtures.json` includes:
- account fact `research.Damage`;
- state `unknown`;
- provenance ref `fixture:sji:001`;
- provenance status `unverified`.

Its request-level evidence manifest registers only `claim:synthetic-bh-a`, owner `GKB`, status `conflicting`. It does not register `fixture:sji:001`.

Therefore the current validator will reject this request for a dangling/unregistered SJI provenance reference. The unknown fact must remain unknown; adding a matching manifest record would only make its provenance traceable and must not promote it to verified/supported.

### 4.3 CTEST-002 validates against the old snapshot, not current SDE

The CTEST-002 test imports `sde-decision-request.v2.schema.snapshot.json`, compiles that snapshot with AJV in compatibility mode, and validates `fx.adapter.request` using that compiled validator. It does not import or execute the current SDE validator or current schema from the SDE branch.

The snapshot manifest records:
- captured TestAccount HEAD: `9431621897bfed3cef2c516f6aeff1ce534821bc`;
- SDE source branch HEAD at capture: `5bae96a6a14469669112735ae25f3eb4a6ab1141`;
- old SDE request schema blob: `b3fc40ff117c2dc4044dc6a0cbcf71732c33774c`.

The current schema blob is `bc0897664f9c99163b7ec5f87482e4b0f9697c08`, so the pinned snapshot is stale for current compatibility validation.

### 4.4 CI evidence boundary

- CTEST-002 final CI run: `47229614306`, 24/24 passed, against TestAccount commit `925595db2b4974c7aa9d8978b1ebc19bbb4b28e9`. It proves the tests passed against the pinned snapshot and synthetic contracts used in that commit.
- Current SDE HEAD `edfeb45c28de36082b3754ba147184590dc8f587` has a successful workflow run `47358699283`. SDE's two commits since the provenance implementation changed only documentation paths; the current schema/validator blobs remain the same as the hardened implementation. This confirms the current SDE branch's reported CI run is successful, but does not validate the TestAccount adapter fixture against the current validator.
- No Node.js/AJV execution was performed by ChatGPT during this audit. The compatibility failure is a static source/fixture analysis, not a newly executed failing test.

## 5. Evidence classification

- **Verified Fact:** current schema/validator and TestAccount fixture/snapshot/test contents and blob SHAs listed above; current branch HEADs; the CTEST-002 test's use of the pinned snapshot; current validator's exact manifest-reference check.
- **Source Claim:** MasterPrompt requires provenance preservation, fail-safe handling, explicit module ownership, and end-to-end evidence before operational status.
- **Inference:** the existing CTEST-002 compatibility result is insufficient for current SDE compatibility because its oracle is a historical snapshot rather than current schema/validator.
- **Assumption:** none is used to assert that a live producer exists or has been executed.
- **Unknown:** whether any future or uninspected producer outside the reviewed REC-INT-001 staging fixture builds requests with the new provenance requirements; whether any live SJI/GKB/REL caller currently emits such requests.
- **Conflict:** SDE request contract semantics have become stricter without changing `schemaVersion` or `policyVersion`; the TestAccount pinned schema snapshot remains at the older SDE blob.
- **Unsupported:** live producer compatibility, live module handoff, SJI/GKB/REL → SDE integration, E2E recommendation flow, and Samantha operational readiness.

## 6. Required next gates (recommendations, not authorized implementation)

1. **Owner decision — contract versioning:** decide whether the breaking provenance changes require a new major contract/schema identity (for example a v3 request contract) or another explicit, backward-compatible versioning strategy. Do not silently redefine v2.0.0.
2. **Producer inventory:** identify each real producer by path, owner branch, implementation status and test evidence. Keep fixture builders distinct from production/ChatGPT-native workflows. If no live producer exists, record that explicitly as a gap rather than treating the fixture as one.
3. **Synthetic fixture migration:** update the synthetic unknown SJI fact so its reference resolves to a registered SJI-owned evidence source with matching `unverified` status, while preserving state `unknown`. Add negative tests for missing, duplicate, wrong-owner, mismatched-status and ineligible decision-bearing refs.
4. **Current-contract regression:** validate migrated requests against the current SDE schema and semantic validator, not only a copied historical snapshot. If snapshot pinning is retained, refresh the manifest and snapshot deliberately and record the exact source HEAD/blob.
5. **CI split:** retain snapshot compatibility tests as historical/reproducibility tests, and add a distinct compatibility gate for the current SDE contract. A passing schema-shape test is not proof of live adapter execution.
6. **ChatGPT-native acceptance:** continue ACT-01..ACT-10 with synthetic or private anonymized context, explicitly distinguishing ChatGPT reasoning from execution of SDE Node.js/AJV source.

All implementation, TestAccount fixture/schema/workflow updates, SDE changes, and non-AUDIT writes require separate explicit authorization. The current authorization covers only this AUDIT report and its project tracking records.

## 7. Final status

- SDE: **STANDALONE IMPLEMENTED / CI VERIFIED**; current schema/validator artifacts unchanged since the provenance-hardening implementation.
- REC-INT-001 CTEST-002: **HISTORICAL SNAPSHOT CONTRACT TESTS CI VERIFIED**; current-SDE compatibility not verified.
- Request producer migration: **BLOCKED / NOT VERIFIED**.
- Live SJI/GKB/REL → SDE integration: **NOT VERIFIED**.
- Samantha: **NOT OPERATIONAL**.

No non-AUDIT path, branch, schema, fixture, test, workflow, canonical record, player data, PR or merge was changed by this task.
