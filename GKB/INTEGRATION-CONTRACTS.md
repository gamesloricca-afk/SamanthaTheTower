# GKB Integration Contracts — v1.5.0

**Status:** Contract baseline. Connector status is reported separately; documentation does not imply implementation.

## 1. Common rules

GKB is the central hub and system of record for universal game knowledge. Every connected system retains ownership of its native data.

Every connector must document:
1. Owner and purpose.
2. Direction: inbound candidate, outbound read, or both.
3. Input/output formats and schema versions.
4. Source identity, references, and provenance mapping.
5. Game version, source version, SDK version, publication date, and retrieval date as separate values.
6. Unknown-field preservation and unsupported-field reporting.
7. Validation, review, and publication gates.
8. Duplicate/idempotency, failure, and retry behavior.
9. Permission to write canonical data (default: none).
10. Tests and verified implementation status.

### Canonical write boundary

No external system writes directly to `GKB/domains/**/claims/`.

Inbound flow:

```text
External system -> source-specific staging -> structure/provenance checks
 -> human review -> controlled non-writing preview
 -> explicit GKB publisher -> canonical claim
```

Outbound flow:

```text
Caller -> read-only canonical retrieval
 -> claims + provenance + status + version + limitations + conflict context
```

A successful parse, schema validation, triage result, or APPROVE decision is not automatically GKB `VERIFIED`.

## 2. System status matrix

| System | Owner | Direction | Status in inspected branches | Boundary |
|---|---|---|---|---|
| GKB | Samantha | Hub/system of record | IMPLEMENTED | Owns universal claims, taxonomy, provenance, conflicts, review/publish and retrieval |
| TheTowerSDK 0.14.1 | Upstream SDK | Inbound | IMPLEMENTED adapter set | External dependency, not a fork; staged and reviewed before canonical publication |
| GRE | GRE evidence workspace | Inbound | IMPLEMENTED GKB staging/review path; source workspace is on TestAccount | Source snapshots and candidate claims; static metadata is not proof of live behavior |
| Samantha runtime | Samantha | Outbound read | PARTIAL | Canonical CLI/module exists; full application-level caller contract is not established |
| SJI | Samantha | Outbound GKB context; account data stays local | PARTIAL artifacts; no GKB connector | SJI owns JSON parsing and Unified Account Profile |
| PAI | Samantha | Outbound GKB context | PLANNED / no separate implementation verified | Owns player account profile and account-specific facts |
| XLSX Reader | Samantha | Inbound candidate | PARTIAL TestAccount prototype; no GKB adapter | Workbook/sheet/cell/formula provenance required |
| SCII | Samantha | Inbound candidate | PLANNED / no implementation artifact found | Conversation/message provenance and privacy controls required |
| ESER responsibility | Samantha | Shared source governance | PARTIAL / registry-based | Current source registry and provenance tools; no separate service required by default |
| SSD | Samantha | Outbound GKB consumption | PLANNED | Owns higher-level synergy records; GKB remains mechanics source |
| PPI | Samantha | Outbound GKB consumption | PLANNED | Owns player presets/configurations |
| PER | Samantha | Inbound candidate only after review | PLANNED | Owns player-specific experiments; no automatic promotion |
| SDE | Samantha | Outbound knowledge consumption | DESIGN_ONLY | Framework document exists on SDE branch; no runtime implementation verified |
| SBD | Samantha | Outbound knowledge consumption | PLANNED | Owns strategy/build records; link to claim IDs instead of duplicating mechanics |
| SOP | Samantha | Governance | DESIGN_ONLY | Draft SOP exists on SOP branch; not a mechanics source |

## 3. TheTowerSDK contract

**Pinned package:** `thetowersdk@0.14.1`  
**Node requirement:** `>=20`; GKB CI configures Node 20.  
**Direct GKB runtime dependencies:** `thetowersdk@0.14.1`, `ajv@8.17.1`.

The pinned SDK package manifest exposes:
`.`, `./data`, `./save`, `./node`, `./save-decoder`, `./formatting`, `./builders`, `./calculators`, `./mechanics`, `./wiki`, `./charts`, `./contributions`, `./knowledge`, `./knowledge-graph.json`, `./knowledge.schema.json`, `./package.json`, `./sheets`, `./bot`, and `./assets`.

The GKB inspection order is:
1. knowledge
2. data
3. mechanics
4. wiki
5. contributions
6. save
7. node
8. charts

### Inbound mapping and safeguards

- Preserve SDK package/version separately from applicable game version.
- Preserve knowledge-graph schema/version/generated-for metadata separately.
- Stage nodes, assertions, edges, contradictions, and selected catalogs with source-specific envelopes.
- Keep SDK origin labels as source metadata; do not promote them into Samantha verification statuses automatically.
- Preserve source payloads and unknown fields wherever practical.
- Imported SDK claims remain `EXTERNAL-UNVERIFIED` until assessed through GKB review.

### Save and licensing limits

The pinned SDK README documents reading official JSON exports and explicitly excludes private, encrypted, and legacy binary save files. GKB must not claim private-save decryption.

The checked-in SDK snapshot includes a `NOTICE` file. The package manifest declares MIT; the NOTICE records additional attributions including tower-idle-toolkit-derived code (ISC), The Tower Effective Paths community spreadsheet data, and Orphis extraction work (permission noted, licensing formalization noted as pending). Preserve the notice and relevant attribution. The direct tower-idle-toolkit repository was not independently accessible during this inspection; that attribution is based on the SDK NOTICE.

## 4. GRE contract

**GKB boundary:** GRE staging schema and adapter, candidate review, reviewed-claim normalizer, controlled preview, explicit canonical publisher.

Required source context:
- Repository and pinned commit SHA.
- Relative file path and source claim/conflict ID.
- Retrieval date and explicit publication date, if supplied.
- Applicable game version/build, if supplied.
- SDK and metadata versions in separate fields.
- Exact source references, evidence locators, limitations, and original source payload.
- Related source claim IDs and conflict IDs.

Rules:
- Keep competing source statements separate.
- Preserve source conflicts and unresolved references.
- Do not infer live-game behavior from type names, method names, signatures, or static structure alone.
- Keep GRE source-verification labels separate from GKB verification status.
- Keep reviewer decision separate from claim verification status.
- Only the explicit GKB publisher writes canonical claims.

## 5. SJI / PAI contract

SJI owns account JSON processing, extraction, validation, and Unified Account Profile shaping. Its protocol describes JSON, manual, and hybrid input; missing/unknown fields remain explicit; material conflicts are identified; player accounts remain isolated.

A validator and manifest exist on TestAccount, and a protocol draft exists on SJI branch. The inspected GKB branch has no SJI/PAI connector.

### Outbound GKB query

- Request only the universal mechanics needed to interpret an account value or strategic question.
- Pass query intent and optional requested game version.
- Do not send the full raw account JSON to GKB.
- Receive claim IDs, statements, provenance, verification status, applicable game version, limitations, relationships, and conflict context.
- Account-specific values remain in SJI/PAI; they do not become universal claims merely because they appeared in a save export.

Before implementation, define a stable UAP schema version and a minimal read-only GKB retrieval envelope.

## 6. XLSX Reader contract

A temporary TestAccount prototype uses SheetJS CE 0.20.3. The inspected reader extracts workbook name, reader/library version, sheet names, used ranges, row values, cell formulas/results/types, and basic worksheet statistics. It writes its own JSON output and does not currently emit a GKB staging envelope.

Required GKB adapter additions:
- Stable workbook identity or file hash.
- Workbook and sheet names.
- Exact cell address/range for each candidate fact.
- Formula text and cached/result value kept distinct.
- Workbook publication/version context when available.
- Reader/library version.
- Original row/cell payload and unknown-field preservation.
- Explicit canonical domain mapping; do not infer a domain solely from a worksheet name.

Spreadsheet content remains a source report until reviewed. Formula presence does not prove the assumptions or calculation are correct.

## 7. SCII contract

No SCII implementation artifact was found in the inspected GKB, TestAccount, SJI, SDE, or SOP snapshots.

Before building the connector, define:
- Conversation/session reference and message locator.
- Capture date and applicable game version only when explicitly known.
- Whether the content is user-provided, assistant-generated, or externally quoted.
- Exact extracted statement and surrounding context.
- Observation/opinion/hypothesis/calculation/quotation classification.
- Privacy, consent, and redaction controls.
- Duplicate detection and source-dependency tracking.

SCII output is a candidate staging envelope, never an automatic canonical claim. Account-specific information remains in its account system.

## 8. Samantha retrieval contract

Current GKB capability is a read-only Node.js CLI/module. It supports query, domain, subject, source, status, classification, game-version, conflict ID, relationship type, related claim ID, limit, and offset filters. Search returns full provenance objects and grouped conflict context.

Current gaps:
- Search omits some top-level canonical fields, including `sourceRecord`, `legacyEvidenceStatus`, `supersedesClaimIds`, and arbitrary unknown top-level fields.
- Relationship traversal exists only on a separate feature branch, not the inspected GKB branch.
- The relationship prototype is outgoing-only and does not yet meet all REL limits or incoming/outgoing requirements.
- A complete application-level Samantha caller contract is not established.

Required caller envelope:
- Request ID and selected route.
- Applied filters and limits.
- Complete claim records, or a clearly versioned lossless projection.
- Provenance, applicable game version, and limitations.
- Conflict groups and missing references.
- Truncation/partial-result metadata.
- Clear distinction between missing knowledge and no matching records.

Retrieval is read-only and cannot modify canonical data or promote statuses.

## 9. Shared conflict presentation

When two or three fan-made sources disagree:
- Show each source's statement separately.
- Keep source name/reference, game version, source version/date, evidence, and limitations beside it.
- Keep the conflict unresolved unless the source records themselves state otherwise.
- Do not rank, score, or choose a winner.
- Do not average or merge conflicting values.
- If there are more than three reports, group them for readability without discarding individual provenance.

The objective is clarity for Samantha and players, not artificial consensus.

## 10. Connector acceptance checklist

A connector is IMPLEMENTED only when all applicable items are complete:

- [ ] Ownership boundary documented.
- [ ] Input/output schema and format version defined.
- [ ] Game/source/SDK/publication/retrieval version fields remain separate.
- [ ] Raw payload and unknown fields preserved or explicitly reported.
- [ ] Duplicate/idempotency behavior defined.
- [ ] Failure/retry and partial-input behavior defined.
- [ ] Staging, review, preview, and publication permissions enforced.
- [ ] Conflicts remain source-separated.
- [ ] Tests cover valid, invalid, partial, unknown, duplicate, and conflicting inputs.
- [ ] CI executes the tests on the intended branch.
- [ ] Architecture Map and REL register reflect verified status.

Until then, keep the connector marked PARTIAL, DESIGN_ONLY, PLANNED, or NOT_VERIFIED.


## 11. GRE + TheTowerSDK dual-source ingestion pipeline

**Workflow:** `.github/workflows/gkb-gre-sdk-ingestion.yml`  
**Detailed contract:** [GKB/integration/GRE-SDK-INGESTION-PIPELINE.md](integration/GRE-SDK-INGESTION-PIPELINE.md)  
**Domain crosswalk:** [GKB/integration/gre-sdk-domain-crosswalk.json](integration/gre-sdk-domain-crosswalk.json)

### Inputs

- GRE source: `gamesloricca-afk/SamanthaTheTower`, branch `TestAccount`, full commit SHA captured per run.
- SDK source: `TmRxJD/TheTowerSDK`, pinned release commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, package `thetowersdk@0.14.1`.
- GKB integration code and runtime: branch `GKB`, Node 20, lockfile-pinned dependencies.

### Staging behavior

The workflow captures GRE domain export hashes and source-scoped claims/sources/conflicts; indexes the exact SDK source files; runs upstream SDK verification; stages SDK graph nodes/assertions/edges/contradictions, selected catalogs, all array-valued public data exports, and mechanics function inventory; then generates a combined report.

The domain crosswalk is candidate navigation only. It does not automatically join semantically equivalent records or create verified relationships.

### Write boundary and status

- Workflow permission: `contents: read`.
- Canonical writes: **0**.
- Automatic approvals: **0**.
- Automatic verification promotion: **0**.
- Automatic conflict resolution: **0**.
- Review and publication remain separate human-controlled steps through the existing preview and canonical publisher.

**Implementation status:** workflow and adapters are present on `integration/gre-sdk-gkb-pipeline`; not yet merged into `GKB` and not yet executed. Do not report the pipeline as operationally tested until a successful workflow run is available.
