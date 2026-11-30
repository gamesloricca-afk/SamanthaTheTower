# GRE + TheTowerSDK → Samantha GKB Ingestion Pipeline

**Pipeline:** `gkb-gre-sdk-ingestion.yml`  
**Target branch:** `GKB`  
**GRE source branch:** `TestAccount`  
**SDK package:** `thetowersdk@0.14.1`  
**SDK source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Mode:** dual-source capture and staging only; canonical publication remains separately authorized.

## 1. Objective

Connect Samantha's 20-domain GRE exports and evidence workspace to the exact TheTowerSDK release implementation, then stage source-attributed evidence for controlled review and canonical GKB publication.

The pipeline is an orchestrator over the existing GRE and SDK adapters. It does not create a second canonical database, replace GRE exports, fork TheTowerSDK, or bypass the canonical publisher.

## 2. Source identity and version boundaries

| Dimension | Required value | Meaning |
|---|---|---|
| Samantha integration branch | `GKB` | Owns adapters, schemas, review and canonical storage |
| GRE source branch | `TestAccount` | Source of GRE domains and evidence records |
| GRE source identity | Full Git commit SHA captured per run | Exact GRE source snapshot |
| GRE metadata format | `v39` where applicable | Metadata format, not a game version |
| SDK package | `thetowersdk@0.14.1` | Pinned package installed by GKB runtime |
| SDK source identity | `9a95672578fa064d71ddd54fad2ce5027a310b3a` | Exact upstream source commit for release 0.14.1 |
| SDK graph metadata | schema/graph/generatedFor fields | Preserved separately; not automatically the live game version |
| Game release/build | Unknown unless explicit evidence supplies it | Never inferred from metadata format, package version, or graph generation date |
| Retrieval date | UTC date for each run | Provenance timestamp |

The upstream README install snippet says `0.13.0`, while the pinned commit's `package.json` says `0.14.1`. The workflow checks the package manifest and commit identity, and preserves the README mismatch in the source index rather than silently changing the version.

## 3. Pipeline lifecycle

```text
GRE TestAccount ──┐
                  ├─> 01 Capture exact source identities
SDK 0.14.1 ───────┘
                         |
                         v
                 02 Build immutable snapshots
                         |
                         v
                 03 Stage GRE claims/sources/conflicts
                    Stage SDK graph/data/mechanics
                         |
                         v
                 04 Validate structure, provenance,
                    source hashes, versions, duplicates
                         |
                         v
                 05 Build 20-domain candidate crosswalk
                    and combined ingestion report
                         |
                         v
                 06 Human claim-by-claim review
                         |
                         v
                 07 Source-specific controlled previews
                         |
                         v
                 08 Explicit canonical publisher
                         |
                         v
                 09 Canonical integrity audit + retrieval
```

Steps 01–05 are performed by the new workflow. Steps 06–09 remain controlled GKB operations and are not triggered automatically by the staging workflow.

## 4. Input coverage

### GRE

The workflow captures:

- `GRE/1`, `GRE/2`, and `GRE/3`: all 20 domain Markdown/JSON/text exports and supporting mechanism/constant indexes.
- `GRE/AUDIT/`: structural audits, cross-domain reviews, source gaps, and integration readiness reports.
- `GRE/EVIDENCE/reports/`: previous source-scoped review reports and handoff documents.
- `GRE/EVIDENCE/claims/`: source-scoped atomic claim records.
- `GRE/EVIDENCE/sources/`: source identity and provenance records.
- `GRE/EVIDENCE/conflicts/`: source disagreement records.

The evidence snapshot includes a manifest with source repository, branch, full commit SHA, retrieval date, file inventory, and Git blob SHA-1 for each copied claim/source/conflict file. The separate domain-export index records path, byte length, and SHA-256 for the structural exports. The source commit makes the original files independently retrievable.

Only claim/source/conflict Markdown records are parsed into GRE evidence envelopes. The structural exports remain indexed source material; they are not automatically converted into gameplay claims.

### TheTowerSDK

The workflow checks out the exact upstream source commit and checks that `package.json` identifies `thetowersdk@0.14.1`. It runs the upstream `npm run verify` suite and indexes relevant source files and hashes.

The pinned GKB npm runtime is separately installed from `GKB/runtime/package-lock.json`. Its adapters stage:

- Knowledge graph nodes.
- Atomic SDK assertions.
- Graph edges as relationship candidates.
- SDK contradictions without selecting a winner.
- Existing curated data catalogs (Research, Workshop, Cards/Masteries, Perks).
- Every array-valued export exposed by the public `thetowersdk/data` entrypoint, preserving raw values and export names.
- Mechanics function inventory.
- SDK import manifest/drift report.
- SDK catalog shape, crosswalk, and Research/Workshop/Cards comparison reports.

The source index includes implementation files under `src/data`, `src/mechanics`, `src/builders`, `src/knowledge`, `src/calculators`, `src/wiki`, `src/contributions`, `src/charts`, `facts`, and `tests` where present. Reviewers use the exact indexed source path and commit to inspect the actual method body, data definition, and relevant tests.

The public data-export inventory covers array-valued exports only. It does not claim to include non-array exports or private internal constants. The source index covers files, not semantic review of every function.

## 5. GRE ↔ SDK domain crosswalk

See [gre-sdk-domain-crosswalk.json](gre-sdk-domain-crosswalk.json).

The crosswalk covers all 20 GRE domains and points reviewers toward candidate SDK data, mechanics, builders, knowledge, history, wiki, contribution, and chart areas.

Every mapping is labelled `CANDIDATE_SCOPE_ONLY`. It is a navigation aid, not proof that:
- a GRE method and an SDK function are semantically identical;
- an SDK catalog is complete for a GRE domain;
- two similarly named values use the same unit or version;
- an SDK relationship is a verified Samantha relationship.

No semantic join is performed solely by matching names, labels, or numeric values.

## 6. Evidence and review rules

Every candidate retains source identity, exact source path/reference, source/package version, applicable game version if known, retrieval date, raw source payload, evidence, and limitations.

Keep these evidence classes distinct:

1. GRE declarations and metadata.
2. SDK source implementation and control flow.
3. SDK data/catalog values.
4. SDK knowledge graph assertions and relationships.
5. SDK tests and empirical fitting.
6. Official game statements.
7. Community reports and player observations.
8. Live runtime measurements.

An SDK test passing proves that the SDK implementation satisfies that test. It does not prove the live game uses the same behavior. A source implementation supports a statement about the pinned SDK commit only unless game-version parity is separately established.

Specific safeguards:

- GRE source verification labels are preserved verbatim; they are not copied into Samantha `verificationStatus`.
- SDK origin labels remain source metadata. The known SDK graph/schema origin mismatch (`game`) remains unresolved and is not auto-mapped.
- SDK `likelyValue`, source ranking, and contradiction hints never select a factual winner.
- Numeric claims require units, range, conditions, rounding, and game-version context where available.
- Method-body claims require exact file/symbol/line or test references.
- Keep separate claims when sources disagree. Use a conflict record only when the statements address the same proposition and compatible version/context.
- Player/account data and individual experiments are not universal GKB knowledge.

## 7. Staging outputs

The workflow uploads a 30-day artifact containing:

- GRE evidence snapshot and domain-export index.
- GRE staging envelope, review queue, and import report.
- SDK node, assertion, edge, contradiction, and catalog staging.
- SDK public data export staging.
- SDK source index and mechanics function inventory.
- SDK import drift and staging integrity reports.
- SDK knowledge-graph schema/origin compatibility report (including unresolved origin vocabulary conflicts).
- SDK catalog audit and comparison reports.
- Combined GRE + SDK ingestion report.
- Exact GRE and SDK source trees needed to inspect the captured code/data.

The combined report is `GKB/reports/gre-sdk-ingestion-report.json`. It records source identities, staged counts, domain coverage, validation findings, and publication safeguards. It also records the live SDK graph/schema compatibility result from `GKB/reports/sdk-knowledge-graph-validation-report.json`.

## 8. Controlled canonical publication

The new workflow has `contents: read` permission. It cannot write canonical claims.

After review:

1. Review GRE claims and conflicts using the GRE review packet and append-only decision log.
2. Review SDK assertions, data records, mechanics source bodies, graph edges, and contradiction envelopes separately.
3. Record explicit `APPROVE`, `REJECT`, or `DEFER` decisions with reviewer, date, and canonical mapping.
4. Generate source-specific controlled previews.
5. Run duplicate guard and canonical schema/domain validation.
6. Publish only reviewed previews through `GKB/adapter/canonical-publisher.mjs` with the explicit `--publish` flag.
7. Keep each batch at or below the publisher's 25-claim limit.
8. Run canonical integrity audit and read-only canonical search after publication.

Example GRE preview command (after decisions are complete):

```sh
npm run preview:gre-import -- \
  ../staging/gre-import/gre-staging.json \
  ../staging/gre-import/decisions.jsonl \
  ../staging/gre-import/gre-controlled-import-preview.json
```

Example explicit publisher command:

```sh
npm run publish:canonical -- \
  --publish ../staging/gre-import/gre-controlled-import-preview.json \
  --report ../reports/gre-sdk-canonical-publish-report.json
```

SDK previews use the SDK controlled-import format. GRE previews use the GRE controlled-import format. The publisher accepts both, but each preview must carry an explicit reviewer decision and preserved source staging record.

If an incoming fact is already represented by a canonical claim, do not create a duplicate. Review whether the new source is additional provenance for the existing claim or a distinct version/context claim. Do not silently overwrite canonical files.

Approval is permission to publish a reviewed record; it does not automatically make the claim `VERIFIED`. The verification status must reflect what the evidence actually establishes.

## 9. Failure and retry behavior

- Source commit mismatch, SDK package/commit mismatch, missing required source folders, missing manifest, invalid file hash, non-origin schema errors, or failed tests stop the run.
- The pinned SDK 0.14.1 knowledge graph currently contains 70 `game` origin occurrences that are not accepted by its own JSON Schema/TypeScript origin vocabulary. The validator classifies this as an expected origin-only conflict (`COMPLETED_WITH_CONFLICTS` / execution passed, schema validation failed); the original values are preserved and bulk import remains disabled. Do not normalize `game` to `in-game` or `game-files` without an explicit evidence-backed decision.
- A changed SDK package version or graph/schema checksum is a drift candidate; it does not replace the approved baseline automatically.
- Unmapped domains, missing source references, unknown metadata fields, duplicate IDs, and unresolved conflicts remain visible in reports and review queues.
- Re-running staging creates a new run snapshot. It does not overwrite canonical claims or prior human decisions.
- Never retry a failed publication by bypassing validation or forcing a write.

## 10. Operational status

The workflow and adapters are committed on the integration development branch for review. The PR regression run has passed the GKB validation suite (49/49 checks) and the three new GRE/SDK adapter tests. The end-to-end dual-source workflow itself remains **NOT RUN** until it is dispatched from branch `GKB`. A successful staging run still means only that the source material was captured and structurally staged; it does not mean the claims have been reviewed or published. A successful staging run still means only that the source material was captured and structurally staged; it does not mean the claims have been reviewed or published.
