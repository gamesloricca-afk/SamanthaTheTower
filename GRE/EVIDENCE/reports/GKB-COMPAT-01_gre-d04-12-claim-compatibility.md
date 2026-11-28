# GKB Compatibility Review — GRE D04 Claims (12)

- Report ID: `GKB-COMPAT-D04-12`
- Date: 2026-11-28
- Review branch: `TestAccount`
- GRE source branch: `TestAccount`
- GKB schema branch: `GKB`
- Review type: read-only compatibility audit
- Canonical imports/promotions: none

## 1. Objective

Check whether the twelve source-linked claims in `GRE/EVIDENCE/claims/` can be represented safely by the current Samantha GKB schema and review workflow. This review checks structure and migration requirements only. It does not re-verify the underlying game mechanics, resolve source disagreements, approve claims, or write canonical GKB records.

## 2. Branch and source inspection

Observed branch heads at review time:

| Branch | HEAD |
|---|---|
| `TestAccount` | `ea2a7a768cd0e108be50665805f071e3157850e1` |
| `GKB` | `70598235b4ac2fc8783d1a051736fdd17e3aaf53` |

GitHub compare result for `GKB...TestAccount`: **diverged**; TestAccount is 260 commits ahead and 350 commits behind, with merge base `bc9240b70a3d5763dbff05bf85694d16cc09e058`.

The current `TestAccount` tree contains the twelve GRE claims and their source/conflict records, but does not contain a `GKB/` directory or the canonical GKB schema. The GKB implementation and schemas inspected for this review are on the separate `GKB` branch. No merge, rebase, cherry-pick, or cross-branch copy was performed.

### GKB schema references inspected

- `GKB/schema/claim.schema.json` — blob `f8d78d76d3ba70cd301c774f239b27b65c91277d`
- `GKB/schema/source-origin.schema.json` — blob `790a52b53695c99eee3d0dc1dce240234b0564c1`
- `GKB/schema/review-decision.schema.json` — blob `48407fa3b99b6928a4dd50ce1e05753426eda298`
- `GKB/schema/sdk-claim-staging.schema.json` — blob `4f2e2fd67056e5f233c2a3a12b37e6530e8c4c63`
- `GKB/domains/canonical-domain-registry.json` — blob `796720c98dedab8ef4875ee8743897a412dbda69`
- `GKB/adapter/reviewed-assertion-normalizer.mjs`
- `GKB/adapter/controlled-import.mjs`
- `GKB/GOVERNANCE/EVIDENCE_CONFLICT_POLICY.md`

## 3. Overall result

**STRUCTURALLY COMPATIBLE WITH A CONTROLLED TRANSFORM — NOT DIRECTLY IMPORTABLE.**

The canonical claim schema can represent the important content in all twelve claims: classification, verification status, source provenance, SDK package/version, source revision/reference, publication and retrieval dates, evidence, limitations, related claims, relationships, conflicts, and unknown source fields.

However, the GRE records are Markdown claim documents, not canonical JSON claim records and not SDK staging envelopes. The current SDK staging schema is specifically for SDK graph-node envelopes. The controlled importer and reviewed-assertion normalizer expect SDK assertion staging records and an explicit APPROVE decision. They cannot consume these GRE Markdown files directly.

A small GRE-to-review transform or manually prepared review decision is required. It must preserve the original Markdown/source record and must not infer missing fields.

## 4. Claim-by-claim compatibility

All twelve records are classified `OBJECTIVE`. None is a `SENTIMENT` record. This is compatible with the canonical enum.

| GRE claim | Source scope | Existing GRE status | GKB mapping assessment |
|---|---|---|---|
| `CLM-D04-DR-001` | TheTowerSDK 0.14.1 layer-stack helper and test | `VERIFIED` — SDK implementation/test only | Representable. Keep the claim narrowly about the SDK helper; retain the live-game limitation. Link to the open Defense Absolute conflict. |
| `CLM-D04-DR-002` | Separate TheTowerSDK damage-reduction helper and input type | `VERIFIED` — SDK helper only | Representable. Keep separate from DR-001; do not combine their inputs into one pipeline. |
| `CLM-D04-DR-003` | Fandom Defense Percent page statement | `EXTERNAL-UNVERIFIED` | Representable as a community source report. Link to the open conflict; do not present as established game behavior. |
| `CLM-D04-DR-004` | Reddit damage-order post, says updated with v28.3 | `EXTERNAL-UNVERIFIED` | Representable as a version-contextual community report. Preserve publication date and v28.3 statement separately; link to the same open conflict. |
| `CLM-D04-DR-005` | TheTowerSDK combat knowledge prose | `VERIFIED` — source prose only | Representable. Preserve that it conflicts with the SDK helper; do not treat the prose as native implementation evidence. |
| `CLM-D04-DR-006` | GRE metadata format v39 type/field declarations | `VERIFIED` — declaration only | Representable. Record v39 as metadata format/source version, not game version. Field names/order do not establish mechanics. |
| `CLM-D04-DR-007` | GRE metadata method signatures and fields | `VERIFIED` — declaration only | Representable. Preserve method signatures and field names as metadata evidence; data flow and call relationships remain unknown. |
| `CLM-D04-DR-008` | GRE Main and BattleHistory declarations | `VERIFIED` — declaration only | Representable. This spans three GRE domains; canonical claim has one primary domain field, so retain secondary domain labels in preserved source metadata or a documented extension. |
| `CLM-D04-LM-001` | TheTowerSDK module catalog/calculator and TowerLoop community guide | `VERIFIED` — catalog/model only | Representable with separate provenance entries for SDK and community guide. Keep game build unknown and native behavior unverified. |
| `CLM-D04-LM-002` | Two Reddit discussions about Workshop LMS and ILM stun | `EXTERNAL-UNVERIFIED` | Representable with two COMMUNITY provenance entries. Preserve that both reports lack a reproducible test and game build. |
| `CLM-D04-LM-003` | TheTowerSDK ILM charge helper, builder, constants, and test | `VERIFIED` — SDK helper/test only | Representable. Keep the 25-second lifetime and 37-second cooldown floor scoped to the SDK model; do not fill the unknown game version. |
| `CLM-D04-LM-004` | TheTowerSDK dropped Land Mine damage helpers and cap test | `VERIFIED` — SDK code/test only | Representable. Preserve unknown input units and the fact that the test does not validate every formula term or the separate helper. |

### Status interpretation

The nine GRE records currently marked `VERIFIED` are explicitly source-scoped (SDK implementation/prose/catalog or GRE metadata declarations). That wording must remain attached to any canonical representation. It must not be shortened to imply live-game verification or developer confirmation.

The three `EXTERNAL-UNVERIFIED` records (DR-003, DR-004, LM-002) already align with the canonical status vocabulary.

This review does not automatically change any status. A reviewer must decide whether the canonical claim is specifically “the source says/implements X” or is instead a proposition about live gameplay. Those are different claim scopes and should not be merged.

## 5. Field mapping and gaps

| GRE field/content | Canonical GKB field | Compatibility |
|---|---|---|
| Claim ID | `claimId` | Requires an explicit canonical ID decision. Preserve the GRE ID in `sourceRecord`; do not generate or rewrite IDs automatically. |
| Domain label(s) | `domain` | Registry provides 20 canonical domain IDs. Convert labels only through an explicit mapping. Multi-domain GRE claims need one primary domain; retain other domain labels in `sourceRecord` or an approved extension. |
| Subject | `subject` | Direct mapping after review. |
| Claim content | `claim` | Direct mapping only if it remains one atomic, source-scoped proposition. |
| Claim type | `classification` | Direct enum mapping: `OBJECTIVE` / `SENTIMENT`. |
| Verification status | `verificationStatus` | Enum-compatible, but no automatic promotion or status rewrite. Preserve scope and rationale. |
| Game version/build | `applicableGameVersion` | Unknown values must remain null/unknown. Do not substitute SDK version or GRE format version. |
| Source ID/name/type | `provenance[]` | Map each distinct source to its own provenance entry. SDK is not an official developer source; use an explicitly reviewed non-official source type (likely `OTHER`) rather than `OFFICIAL`. Fandom/Reddit/TowerLoop are community sources. |
| Source URL, path, commit, or revision | `provenance[].sourceReference` / `sourceVersion` | Supported. Keep commit/revision and source URL/path distinct where both exist. |
| SDK package/version | `provenance[].sdkPackage` / `sdkVersion` | Supported for SDK-derived records; not a game version. |
| Publication/source date | `provenance[].publicationDate` | Supported; leave null when unknown. |
| Access date | `provenance[].retrievedAt` | Supported; preserve the recorded access date. |
| Evidence location/excerpt | `provenance[].evidence` | Supported as text; preserve exact file/function/type/index/URL locations. |
| Limitations | `provenance[].limitations` and/or top-level `limitations` | Supported. Keep source-specific limitations with their provenance entry; claim-wide limits may also be retained at top level. |
| Related claims | `relatedClaims` | Supported; use canonical IDs only after mapping is explicit. |
| Conflict record | `conflict` | Supported. Conflict ID, related claim IDs, OPEN state, and note can be represented. |
| Relationship declarations | `relationships` | Supported, but only add a typed relationship when evidence supports it. Existing “UNKNOWN” is not a relationship to import. |
| Full GRE Markdown record and unmodeled fields | `sourceRecord` | Supported; preserve the original record without lossy conversion. |
| Original non-canonical status text | `legacyEvidenceStatus` | Available for legacy labels; do not use it as a substitute for a reviewed canonical status. |

### Important schema/workflow limitations

1. The canonical `claim.schema.json` has a single string `domain`, not a multi-domain array. DR-006, DR-007, and DR-008 currently name more than one domain.
2. The canonical schema permits additional properties and a free-form `sourceRecord`, which allows source preservation. This flexibility does not mean arbitrary fields are already normalized or searchable.
3. The SDK staging schema has `additionalProperties: false` and is designed for a different record kind. Do not force GRE claims into that schema.
4. The normalizer requires an SDK assertion staging envelope and an explicit review object with `decision: APPROVE`. It is not a generic Markdown importer.
5. The review-decision schema supports explicit canonical mapping. Approval is a separate human action; compatibility is not approval.
6. Source origin mapping schema is for preserving and assessing upstream origin values. It should not be used to infer that a source is official or to rank fanmade sources.

## 6. Open conflict compatibility

The existing `CNF-D04-DR-001` is compatible with the canonical conflict object.

The conflict involves four source positions:
- DR-001 — SDK layer-stack helper: CF / Primordial Collapse / Flame Bot before Defense Absolute.
- DR-005 — SDK knowledge prose: those effects after Defense Absolute.
- DR-003 — Fandom: those effects after Defense Absolute.
- DR-004 — Reddit v28.3-context post: those effects before Defense Absolute.

The conflict should remain **OPEN** and be linked from all four corresponding canonical claims if/when they are approved. DR-002 is a separate, narrower SDK helper scope; it should not be inserted into this conflict as if it described the same complete pipeline. DR-006 through DR-008 provide metadata declarations but do not resolve ordering.

No source winner is selected. Preserve the four statements and their individual provenance. This follows the GKB rule to show differing fanmade/community reports rather than ranking or silently reconciling them.

## 7. Recommended controlled migration

1. Keep the twelve Markdown records unchanged as the evidence source.
2. Create a small GRE-to-review mapping (not a bulk importer) that extracts only known fields and preserves the full original record in `sourceRecord`.
3. Use the canonical domain registry for explicit domain mapping. For multi-domain records, choose a primary domain only after review and retain all original domain labels.
4. Create one provenance entry per source. Keep SDK version, source revision, game version, publication date, and retrieval date separate.
5. Keep DR-001/003/004/005 linked to `CNF-D04-DR-001` with status `OPEN`; preserve all four source positions.
6. Require a human review decision for every canonical claim. No automatic status promotion and no automatic selection of a conflict winner.
7. Validate the resulting canonical JSON against the exact GKB claim schema on the GKB integration branch only after branch integration is separately authorized and divergence is reconciled.

## 8. Testing and implementation status

- **VERIFIED:** inspected all twelve GRE claim records and the open conflict record on `TestAccount`.
- **VERIFIED:** inspected canonical claim, source-origin, review-decision, SDK staging schemas, domain registry, and current review/import adapter on `GKB`.
- **VERIFIED:** GitHub reports the two branches are diverged (260 ahead / 350 behind).
- **NOT TESTED:** no generated canonical JSON records were validated; no GRE-to-GKB converter was implemented or run.
- **NOT PERFORMED:** no claims imported, no statuses changed, no conflict resolved, no branch merged, and no `main` change made.

## 9. Conclusion and next priority

The current GKB schema is sufficiently flexible for these twelve claims without adding new schema fields immediately. The main gap is not the canonical claim schema; it is the absence of a small, explicit GRE-to-review transform and the branch integration boundary.

**Next priority:** resolve the branch strategy for `GKB` and `TestAccount` before implementing the transform. Because the branches are substantially diverged, do not merge or copy files until their missing commits and intended ownership are reviewed. After that, implement a read-only converter that produces review-ready canonical claim previews, not canonical writes.
