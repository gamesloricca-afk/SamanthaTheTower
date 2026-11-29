# Technical Specification 04 — Retrieval Integration Contract

**Status:** DESIGN SPECIFICATION  
**Version:** 1.0  
**Date:** 2026-11-29  
**Target branch for this document:** `TestAccount`  
**Related register:** [REL/README.md](README.md)

## 1. Objective

Define one simple contract for coordinating:

1. Hybrid request routing.
2. Reusable conversation-context assessment.
3. Canonical GKB search.
4. Relationship retrieval.
5. SJI/PAI account-data retrieval.
6. Optional external research.
7. A traceable retrieval-context result for Samantha's answer generation.

This specification defines interfaces and behavior. It does not claim that these interfaces or adapters have already been implemented.

## 2. Inspection baseline

The following repository state was inspected before writing this specification:

- `GKB` branch head: `a42ddc6ecbd8dcd55b003841d6df07e59bacf098`.
- `TestAccount` branch head: `8991fb9bcfbe309b4d41ec17b021886cec825e58`.
- `GKB/adapter/canonical-search.mjs` exists on `GKB` and performs read-only searches over canonical claim files. Its search scope excludes staging, review queues, previews, and reports.
- The current canonical search result projection returns selected claim fields. It does not include every unknown top-level field or `sourceRecord`; therefore it does not yet satisfy REL-11's complete-record preservation requirement.
- No relationship-retrieval adapter or hybrid retrieval router was found in the inspected `GKB` branch tree at that head.
- `TestAccount` contains the account/SJI-related project structure and GRE data, but no `GKB/` directory at the inspected head.
- The two branches are highly divergent: comparison reports 673 commits present in `GKB` but not `TestAccount`, and 262 commits present in `TestAccount` but not `GKB`.

**Consequence:** this document is written on `TestAccount` as requested, but it does not copy or merge the GKB implementation. A branch reconciliation decision is required before code integration. Do not merge either branch automatically.

## 3. Design principles

- Keep the integration read-only.
- Keep GKB, SJI/PAI, and external research as separate source lanes.
- Retrieve only what the request needs.
- Preserve complete claim records and provenance.
- Do not silently discard malformed records, missing references, or unknown fields.
- Do not rank fan-made sources or choose a winner when they disagree.
- Do not infer that a claim is current merely because it has no game-version value.
- Never promote external research or staged data automatically into canonical GKB.
- Return a useful partial result when one optional source is unavailable, while clearly reporting the limitation.

## 4. High-level flow

```text
User request
    |
    v
Request classifier / hybrid router
    |
    +--> NO_GKB ------------------------------+
    |                                         |
    +--> ACCOUNT_ONLY --> SJI/PAI adapter ----+
    |                                         |
    +--> ALWAYS_GKB / CONDITIONAL_GKB          |
              |                               |
              v                               |
       Context assessment                     |
              |                               |
       Reusable complete context?              |
          | yes         | no                  |
          |             v                     |
          |       Canonical GKB search         |
          |             |                     |
          |       Relationship retrieval       |
          |             |                     |
          +-------------+---------------------+
                        |
             Optional external research
               only when needed/allowed
                        |
                        v
             Retrieval-context assembler
                        |
                        v
              Answer with source trace
```

This flow describes logical responsibilities, not a requirement to create separate services or databases.

## 5. Request contract

The orchestrator accepts one request object:

| Field | Required | Meaning |
|---|---:|---|
| `requestId` | Yes | Stable identifier for this retrieval operation. |
| `query` | Yes | The user's actual question or retrieval intent. |
| `intent` | No | Optional pre-classified intent; the router may classify it when absent. |
| `requestedGameVersion` | No | Explicit game version requested by the user. |
| `accountContextAvailable` | No | Indicates whether relevant account data is available through the account system. |
| `conversationContext` | No | Candidate claim/context references for reuse assessment. |
| `allowExternalResearch` | No | Whether external research may be used to address a knowledge gap. Defaults to false unless the calling workflow explicitly enables it. |

Do not place raw account JSON inside a GKB query or canonical claim.

## 6. Routing contract

The router returns:

| Field | Meaning |
|---|---|
| `route` | One of the four route values below. |
| `reason` | Short explanation for the route. |
| `requiredSystems` | The systems needed for this request. |
| `optionalSystems` | Systems that may be consulted if a gap remains. |

Allowed route values:

- `ALWAYS_GKB` — game mechanics, formulas, universal systems, or game-version knowledge.
- `CONDITIONAL_GKB` — builds, strategy, and optimization questions; use GKB when universal mechanics are needed to support the answer.
- `ACCOUNT_ONLY` — account inspection or account JSON questions that do not require universal mechanic interpretation.
- `NO_GKB` — unrelated requests that do not need game knowledge.

Routing rules:

1. A request may use more than one system when it genuinely combines universal mechanics and account-specific information.
2. Account-only questions must not trigger a broad GKB retrieval by default.
3. The router selects systems, not winning claims or sources.
4. A route decision must not change claim verification status.

## 7. Context reuse contract

Conversation context is reusable only when each reused claim provides:

- `claimId`.
- Complete claim content and domain/subject.
- Classification and verification status.
- Applicable game version, including an explicit unknown/null value when unavailable.
- Full provenance, including source references and evidence where available.
- Limitations.
- Relevant conflict and relationship information.

A summary, conclusion, partial quote, or unattributed statement is not a reusable canonical claim. In those cases, perform canonical retrieval again when the route requires GKB.

The context assessor returns:

- `reusableClaimIds`.
- `rejectedItems`, each with a short reason.
- `requiresCanonicalSearch`.

Do not silently upgrade a conversation summary into a canonical claim.

## 8. GKB retrieval contract

### 8.1 Canonical search

Use the existing canonical search capability where available. Search must remain read-only and limited to canonical claim storage.

The search integration must return complete canonical records. The current search projection on the inspected GKB branch omits unknown top-level fields and `sourceRecord`. Before integration is considered complete, either:

- update the search result projection to preserve the complete record, or
- provide a safe canonical-record loader and join its complete records to the search matches.

Do not solve this by dropping unknown fields from the canonical schema.

### 8.2 Relationship retrieval

Relationship retrieval accepts:

| Field | Default | Constraint |
|---|---:|---|
| `seedClaimIds` | — | 1–10 unique claim IDs. |
| `direction` | `both` | `outgoing`, `incoming`, or `both`. |
| `maxDepth` | 1 | 1–3. |
| `maxClaims` | 50 | Includes seed claims. |

Behavior:

- Use bounded BFS.
- Deduplicate by `claimId` and protect against cycles.
- Never invent a reverse edge.
- Preserve each relationship's stored direction and type.
- Include relevant conflict-group members within the same total claim limit.
- Report missing target IDs.
- Report truncation when a depth or claim limit prevents further traversal.
- Preserve complete records, including unknown fields and source payloads.

Relationship retrieval is optional when no seed claim or relationship is relevant.

### 8.3 Search and relationship result identity

Use `claimId` as the canonical identity key. If the same claim is returned by search and relationship traversal, include it once in the final claims collection and retain all retrieval reasons, for example `SEARCH_MATCH`, `SEED`, `INCOMING_RELATIONSHIP`, or `OUTGOING_RELATIONSHIP`.

Do not deduplicate distinct claims merely because their text is similar. Distinct source reports must remain distinct records.

## 9. Account-data contract

SJI/PAI remains the owner of account JSON processing and account-specific information.

The retrieval orchestrator may request account information through an established account-system interface, but this specification does not invent or redefine that interface.

Rules:

- Preserve the account source and account context.
- Do not write account-specific values into universal GKB claims.
- Do not send raw account data to external research by default.
- If universal mechanics are needed to interpret account values, retrieve the relevant GKB claims as a separate lane.
- Clearly distinguish account facts from universal game claims and from calculated/inferred conclusions.

## 10. External research contract

External research is an optional gap-filling lane, not a replacement for canonical GKB.

Use it only when:
- the user requests outside research, or
- the calling workflow explicitly allows it and a relevant knowledge gap remains.

Every external result must retain its source name/reference, date when available, relevant game version when available, and limitations. Treat newly retrieved external information as `EXTERNAL-UNVERIFIED` until reviewed through the GKB process.

External research must not:
- modify canonical GKB files,
- assign `VERIFIED` automatically,
- resolve a fan-made source conflict by ranking sources,
- silently replace a historical claim.

## 11. Unified retrieval-context envelope

The orchestrator returns one envelope. This is a retrieval result, not a new canonical claim schema.

| Field | Meaning |
|---|---|
| `contractVersion` | Retrieval contract version, initially `1.0`. |
| `requestId` | Original request identifier. |
| `status` | `COMPLETE`, `PARTIAL`, `NO_RESULTS`, or `FAILED`. |
| `route` | Router result and reason. |
| `contextAssessment` | Reused and rejected context references. |
| `claims` | Complete canonical claim records, where retrieved. |
| `accountResults` | Account-system results, kept separate from GKB claims. |
| `externalResults` | External results, kept separate and labelled unverified. |
| `retrievalReasons` | Claim ID to one or more retrieval reasons. |
| `conflicts` | Conflict groups and their member claim IDs; no winner field. |
| `missingReferences` | Missing relationship targets or unavailable source references. |
| `limits` | Applied seed/depth/claim limits and whether output was truncated. |
| `warnings` | Non-fatal integrity, version, source, or adapter limitations. |
| `errors` | Fatal errors, if any. |

The envelope must not flatten account or external results into the canonical `claims` array.

## 12. Version and conflict behavior

1. If the user requests a specific game version, expose the version attached to each returned claim.
2. Do not silently substitute a different game version when an exact match is unavailable.
3. Do not assume an unversioned claim is current.
4. Keep game version, SDK version, source version, publication date, and retrieval date distinct.
5. Keep `SUPERSEDED` claims when they help explain history or a version change.
6. When sources disagree, show the source-attributed reports side by side, including their conditions and limitations.
7. Do not add a source score, winner, or automatic truth ranking.

## 13. Failure and partial-result behavior

| Condition | Required behavior |
|---|---|
| Canonical GKB directory is unavailable | Report GKB unavailable; do not report an empty successful search. |
| No canonical matches | Return `NO_RESULTS` with the search scope and filters. |
| A canonical record is malformed | Report the file/claim and validation issue; do not silently omit it. |
| A relationship target is missing | Return the missing ID in `missingReferences`. |
| Retrieval reaches a configured limit | Return available results and set truncation/limit metadata. |
| Account adapter is unavailable | Continue only if the request can be answered without account data; otherwise return `PARTIAL` or `FAILED` with the limitation. |
| External research is disabled | Do not call it; state the remaining knowledge gap if relevant. |
| Provenance is incomplete | Preserve what exists and report the missing provenance; do not invent it. |

## 14. Implementation sequence

Implement incrementally after the branch target is resolved:

1. **Preservation prerequisite:** make canonical search expose complete canonical records, including unknown fields and `sourceRecord`, and add regression tests.
2. **Relationship retrieval:** implement bounded incoming/outgoing BFS, conflict expansion, cycle protection, and missing-reference reporting.
3. **Context assessment:** implement strict reusable-context checks.
4. **Hybrid router:** implement the four route values and mixed-system routing.
5. **Context assembler:** produce the unified retrieval envelope without mixing source lanes.
6. **Integration tests:** verify end-to-end routing, preservation, conflicts, version handling, account separation, and partial failures.

Do not begin bulk claim import or automatic claim promotion as part of this work.

## 15. Acceptance criteria

The integration is not complete until tests demonstrate that:

- Each route selects only the required systems.
- Account-only questions do not trigger unnecessary GKB retrieval.
- Mixed requests preserve separate GKB and account result lanes.
- Canonical search results preserve unknown fields and `sourceRecord`.
- Relationship traversal respects depth, seed, and total-claim limits.
- Incoming traversal does not invent reverse relationships.
- Cycles and duplicate claim IDs are handled safely.
- Missing relationship targets and truncation are visible.
- Conflict members remain side by side with no source winner.
- `SUPERSEDED` and version metadata are preserved.
- External results remain separate and `EXTERNAL-UNVERIFIED`.
- Retrieval does not mutate canonical files or verification statuses.
- Unavailable systems and malformed records are reported accurately.

## 16. Remaining gaps and next priority

**BLOCKED — branch integration:** `TestAccount` does not currently contain the GKB implementation, and `TestAccount` and `GKB` have diverged substantially. Before implementing the adapters, decide how the GKB work will be brought into the designated development branch without losing either branch's commits.

**NOT IMPLEMENTED:** relationship retrieval, hybrid router, context assessor, unified retrieval envelope, and end-to-end integration tests are specified here but were not created by this document-only task.

**Next priority:** resolve the development-branch integration strategy, then implement the complete-record preservation prerequisite before relationship traversal.
