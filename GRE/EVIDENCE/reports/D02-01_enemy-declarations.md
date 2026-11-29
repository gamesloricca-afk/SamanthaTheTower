# D02-01 — Enemies: Declaration-Level Evidence Review

- Domain: 02 — Enemies
- Review date: 2026-11-29
- Source branch: `TestAccount`
- Pinned source commit: `8991fb9bcfbe309b4d41ec17b021886cec825e58`
- Metadata binary identity SHA-256 (recorded in GRE manifest): `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c`
- Metadata format: v39 (not a game release version)
- Game version/build: UNKNOWN
- Live-game access/testing: NOT AVAILABLE / NOT TESTED
- GKB target branch: `GKB`

## 1. Objective

Review the staged Domain 02 declaration candidates against their pinned GRE source and audit evidence. Approve only atomic, source-supported declaration statements. Exclude decoded numeric candidates and runtime hypotheses. Avoid duplicating facts already represented in another canonical domain.

## 2. Source and snapshot integrity

The pinned TestAccount snapshot contains the Domain 02 JSON, companion Markdown, content audit, and complete structural inventory. The source binary identity and metadata format were read from `GRE/3/manifest.json`. The TestAccount branch advanced 16 commits after the pinned snapshot; the compare showed no changes to the Domain 02 source JSON, Markdown, manifest, or Domain 02 audit payloads.

The original binary is not present in the checked-in tree. Its SHA-256 is recorded in the manifest; this review does not claim to recompute it.

## 3. Candidate review

| Candidate | Decision | Reason |
|---|---|---|
| EnemyType enum declaration | APPROVE | Exact member names are present in the metadata and audit. |
| FleetType enum declaration | APPROVE | Exact member names are present in the metadata and audit. |
| DamageReductionResult field declarations | DEFER | Same 11-field declaration is already represented by `CLM-D04-DR-006`; avoid a duplicate canonical claim. |
| MiniBossController declarations | APPROVE | Listed fields and method signatures are present in the metadata and audit. |

Three approved records were mapped to Samantha domain `enemies` and published as:
- `CLM-D02-EN-001`
- `CLM-D02-EN-002`
- `CLM-D02-EN-003`

The deferred DamageReductionResult candidate remains in the staging review history and does not create a fourth canonical claim.

## 4. Verification scope

All three published claims are `OBJECTIVE / VERIFIED` only within the scope of the inspected metadata declaration/signature. This status does not establish live-game behavior.

The source is classified as `OTHER` (reverse-engineered metadata export), not OFFICIAL. Metadata format v39 is kept separate from game version. Game version, publication date, and SDK version remain unknown/not applicable.

## 5. Excluded interpretations

The following are not promoted by this review:
- numeric assignments inferred by primitive decoding;
- whether every EnemyType or FleetType member is active in the current live game;
- Fleet spawn eligibility, exclusivity, or contribution to enemy population caps;
- mini-boss chance curves, randomization, wave/tier scaling, and drop values;
- remote-config contents or runtime invocation;
- any causal relationship between EnemyType and FleetType;
- any unverified cross-domain relationship.

The separate community reports about Fleet enemy-cap behavior remain preserved as source-specific claims. This review does not resolve them.

## 6. Cross-domain duplicate handling

The staged Domain 02 candidate for DamageReductionResult lists the same 11 named fields already recorded in `CLM-D04-DR-006` under Combat Mechanics. It was therefore DEFERRED rather than copied into a second canonical domain record. The existing D04 claim remains the canonical record for that declaration.

## 7. GKB publication and validation

- Approved claims: 3
- Deferred candidates: 1
- Canonical publisher: 3 CREATED, 0 SKIPPED, 0 REJECTED
- Canonical search: all three new IDs retrieved under domain `enemies`
- Domain 02 canonical count after publication: 8 claims (5 existing + 3 new)
- Total canonical claim files at publication checkpoint: 26
- Integrity audit: PASSED_WITH_WARNINGS; 0 errors, 42 warnings, 20 information findings

The warnings are preserved for follow-up; this review does not suppress or silently reinterpret them.

## 8. Remaining evidence gaps

- No native method bodies or call graph are available in the GRE package.
- The original binary is not present in the checked-in tree.
- No live-game behavior was tested.
- Numeric enum values remain decoded candidates.
- Mini-boss remote configuration and runtime values remain unavailable.
- Fleet enemy-cap community statements remain conflicting across source snapshots.

## 9. Result

**Domain 02 declaration-level review: COMPLETE for the three approved claims.** This is not a complete behavioral investigation of the Enemies domain. Additional gameplay claims require independent source evidence and should be added as separate records.

Next domain in the established GRE investigation order: Domain 03 — Battle Conditions.
