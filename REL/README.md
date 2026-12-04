# REL — Relationship & Retrieval Recommendation Register

> **Architecture alignment (2026-12-04):** REL is a logical relationship/retrieval capability, not a seventh function, separate branch, hosted service, or API runtime. This register is staged on `TestAccount`. The accepted ChatGPT + GitHub architecture supersedes any earlier proposal that assumes a standalone REL service. PAI responsibilities are consolidated into SJI.


**Repository:** `gamesloricca-afk/SamanthaTheTower`  
**Branch:** `TestAccount`  
**Status:** Recorded design recommendations; implementation is not implied.  
**Register policy:** Append new recommendations here. Do not silently rewrite or remove earlier decisions; supersede them with a dated note if a later decision changes direction.

REL is the lightweight design register for relationship retrieval, request routing, and retrieval integration. It is intended to keep Samantha's retrieval behavior simple, predictable, and traceable.

## Operating rules

1. Keep recommendations small and understandable for Samantha and players.
2. Preserve source attribution and applicable game-version information.
3. Fan-made sources may disagree. Display their claims and sources side by side; do not rank sources or select a winner.
4. A recorded recommendation is not proof that the feature exists or has been implemented.
5. Keep universal GKB knowledge separate from account-specific SJI information and player experiments. PAI/PPI labels are legacy responsibilities consolidated into SJI.

## Current controlling traversal contract

The accepted MasterPrompt contract takes precedence over historical register entries:

- 1–10 unique seed claim IDs.
- Directions: `incoming`, `outgoing`, and `both`; never synthesize reverse edges.
- Default traversal depth 3, maximum depth 3.
- Default maximum 50 claims, including seeds.
- Deterministic deduplication and cycle protection.
- Preserve complete canonical records, provenance, conflicts, and unknown fields.
- Read canonical GKB records only; no writes or verification-status changes.

The older REL-02 depth-1 recommendation is retained above as history and is superseded by this controlling contract. This contract is a specification, not proof that a ChatGPT-callable REL runtime exists.

## Recommendation register

### Relationship retrieval

| ID | Recommendation | State |
|---|---|---|
| REL-01 | Use bounded breadth-first search (BFS) to retrieve claims connected to seed claims. | SPECIFIED |
| REL-02 | Historical baseline: relationship depth 1 by default; configurable maximum depth 3. | SUPERSEDED by the controlling MasterPrompt contract (2026-12-04) |
| REL-03 | Limit one retrieval result to 50 claims total, including seed claims. | SPECIFIED |
| REL-04 | Limit one request to 10 seed claims. | SPECIFIED |
| REL-05 | Support outgoing and incoming relationship lookup. | SPECIFIED |
| REL-06 | Never infer a reverse relationship unless that reverse edge is explicitly stored. | SPECIFIED |
| REL-07 | Deduplicate results by `claimId`. | SPECIFIED |
| REL-08 | Detect cycles and avoid revisiting claims. | SPECIFIED |
| REL-09 | Present claims in the same conflict group together when they are relevant to the retrieval. | SPECIFIED |
| REL-10 | Report relationship targets that cannot be found; do not silently discard missing references. | SPECIFIED |
| REL-11 | Preserve the complete canonical claim record, including all provenance, limitations, conflict data, relationships, source payloads, and unknown fields. | SPECIFIED |
| REL-12 | Retain `SUPERSEDED` claims in retrieval results when relevant; do not erase historical context. | SPECIFIED |
| REL-13 | Never select a source or claim as the winner merely because of source popularity, ranking, or retrieval order. | SPECIFIED |
| REL-14 | Read canonical GKB claims only. Do not treat staging, review queues, previews, or reports as canonical claims. | SPECIFIED |

### Hybrid routing and context reuse

| ID | Recommendation | State |
|---|---|---|
| REL-15 | Use a small router with four routes: `ALWAYS_GKB`, `CONDITIONAL_GKB`, `ACCOUNT_ONLY`, and `NO_GKB`. | SPECIFIED |
| REL-16 | Route mechanics, formulas, game systems, and game-version questions to GKB. | SPECIFIED |
| REL-17 | Route account inspection to SJI (including consolidated PAI responsibilities); consult GKB only when universal game mechanics are needed to interpret account data. | SPECIFIED |
| REL-18 | For mixed questions, retrieve from each relevant system independently and keep the source lanes distinguishable. | SPECIFIED |
| REL-19 | Reuse conversation context only when it contains the complete claim, claim ID, provenance, verification status, applicable game version, and relevant limitations/relationships. | SPECIFIED |
| REL-20 | Re-run canonical retrieval when context contains only a summary, partial quote, conclusion, or lacks traceable provenance. | SPECIFIED |
| REL-21 | Keep game version, SDK version, source version, and publication/retrieval dates as separate fields. | SPECIFIED |
| REL-22 | When fan-made sources conflict, show each source's claim and context side by side; do not rank or choose a winner. | SPECIFIED |
| REL-23 | Do not assume an unversioned claim is the latest claim. Preserve historical and superseded information. | SPECIFIED |
| REL-24 | Mark information obtained through external research as `EXTERNAL-UNVERIFIED` until it is reviewed through the GKB process. | SPECIFIED |
| REL-25 | When knowledge is missing, state the gap explicitly; do not fill it with an unsupported mechanic or formula. | SPECIFIED |

### Retrieval integration

| ID | Recommendation | State |
|---|---|---|
| REL-26 | Use one retrieval-context envelope that reports the selected route, retrieval action, returned claims, source provenance, conflicts, missing references, and applied limits. | SPECIFIED |
| REL-27 | Retrieval must be read-only: it must not edit canonical claims, promote staging data, or change verification statuses. | SPECIFIED |
| REL-28 | Make retrieval bounded and explain truncation or partial results with explicit limit/error metadata. | SPECIFIED |
| REL-29 | Prioritize maturation of the GKB Architecture Map as the primary system reference, documenting ownership, components, data lifecycle, storage, schemas, adapters, validation, retrieval, and boundaries with SJI (including consolidated PAI/PPI responsibilities), GRE, and other systems. | RECORDED |

### Central integration architecture

| ID | Recommendation | State |
|---|---|---|
| REL-30 | Make GKB the central integration hub for universal game knowledge. External systems use explicit GKB contracts/adapters; each system retains ownership of its own data, and inbound material passes through staging, provenance checks, review, and controlled publication before becoming canonical. Distinguish implemented integrations from planned ones in the Architecture Map. | RECORDED |
| REL-31 | Maintain the GKB Architecture Map as the development reference: document storage classes, data lifecycle gates, component responsibilities, canonical write boundary, retrieval contract/limitations, integration contract requirements, and phased exit criteria. Clearly separate inspected implementation from planned design and record new recommendations here. | RECORDED |
| REL-32 | Complete the GKB Architecture Map through v1.5.0 with a verified repository inventory, operational lifecycle, retrieval limitations, external system ownership/contracts, SDK attribution, branch isolation, and a human-readable reference. Treat this as documentation completion only; connector implementation and canonical knowledge expansion remain separate roadmap work. | RECORDED |

### GKB population and readiness

See [REL-33 — GKB Population and Usability Priority](REL-33-GKB-POPULATION-AND-USABILITY.md).

See [REL-34 — SDK Package Provenance and Controlled Metadata Correction](REL-34-GKB-SDK-PROVENANCE-METADATA.md).

See [REL-35 — Canonical GRE Preview Limitation Correction](REL-35-CANONICAL-GRE-PREVIEW-LIMITATION-CORRECTION.md).


| REL-33 | Prioritize filling canonical GKB from GRE-reviewed, source-backed claims, beginning with the Domain 04 pilot. Follow Map v1.5.0 lifecycle through staging, human review, preview, explicit publication, integrity audit, and retrieval. Treat GRE HOLD as a real gate; preserve source-scoped verification and all source conflicts. | RECORDED |

## Status definitions

- **RECORDED** — captured in this register as a design recommendation.
- **SPECIFIED** — described in a technical specification.
- **IMPLEMENTED** — code exists and has been inspected.
- **TESTED** — relevant automated tests were executed and passed.
- **SUPERSEDED** — replaced by a later recorded decision; the historical entry remains visible.

A recommendation may move through these states only when the corresponding work is actually completed and verified.

## Change log

| Date | Change |
|---|---|
| 2026-11-29 | Created the REL register and recorded REL-01 through REL-28 from the relationship retrieval, hybrid routing, and retrieval integration design work. |\n| 2026-11-29 | Marked REL-01 through REL-28 as SPECIFIED after publishing Technical Specification 04. Implementation and tests remain pending. |\n| 2026-11-29 | Added REL-29: prioritize GKB Architecture Map maturation as the primary system reference. |
| 2026-11-29 | Added REL-30: establish GKB as the central integration hub while preserving ownership boundaries and controlled ingestion. |
| 2026-11-29 | Added REL-31: use the Architecture Map as the operational development reference and keep implementation evidence distinct from planned design. |
| 2026-11-29 | Added REL-32: complete the Architecture Map through v1.5.0 while keeping connector implementation and knowledge expansion as separate roadmap work. |
| 2026-11-29 | Added REL-33: prioritize canonical GKB population from GRE-reviewed claims and define usability exit criteria using Map v1.5.0. |
| 2026-11-29 | Added REL-34: correct future SDK package provenance mapping and require a reviewed, auditable path for any existing canonical metadata correction. |
| 2026-11-29 | Added REL-35: correct misleading preview-only limitation wording in future GRE imports and define a controlled correction path for existing published claims. |
