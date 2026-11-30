# GRE Evidence Expansion & Mechanism Review

- Workspace: `GRE/EVIDENCE/`
- Repository branch: `TestAccount`
- Parent source: `GRE/`
- Purpose: expand the completed GRE structural audit into source-traceable, version-aware mechanism evidence.
- Current phase: **Evidence Expansion**
- GKB import: **CONTROLLED — explicit claim-level review and approval required**

## Mission

The GRE structural audit describes extracted metadata declarations. This workspace investigates what can and cannot be established about game mechanics using available implementation artifacts, SDK material, community sources, spreadsheets, player tests, and other traceable evidence.

Keep source statements separate. Community/fanmade sources are not official developer releases. If two or more sources disagree, preserve each source's claim and evidence side by side. Do not automatically select a winner.

## Work plan

### Phase E0 — Workspace and evidence rules
- Maintain source, claim, conflict, domain, and report indexes.
- Keep the original GRE exports and audit reports unchanged.
- Use stable IDs for sources, claims, and conflicts.
- Preserve unknown and unsupported information.

**Status: STARTED.**

### Phase E1 — Source registry
- Register each source with title/name, author or maintainer, URL/repository path, source type, publication/update date, access date, game-version scope, SDK version (if relevant), license/attribution, and limitations.
- Separate game version, SDK package version, metadata format version, and publication date.
- Never infer a game version from GRE metadata format v39.

**Status: SCAFFOLDED.**

### Phase E2 — Domain mechanism investigations
- Begin with Domain 04 — Combat Mechanics.
- Then investigate Domain 02 — Enemies and cross-reference relevant Combat Mechanics evidence.
- Continue domain by domain only after the evidence workflow is usable.
- Investigate declarations individually; do not treat a class or method name as proof of behavior.

**Status: D04-01 / D04-02 evidence recorded; Domain 02 initial declaration claims recorded (D02-01); live-game details remain partially unresolved.**

### Phase E3 — Claim extraction and evidence linking
- Create small, atomic claims.
- Classify each claim as `OBJECTIVE` or `SENTIMENT`.
- Assign a verification status: `VERIFIED`, `USER-PROVIDED`, `EXTERNAL-UNVERIFIED`, `HYPOTHESIS`, `CONFLICTING`, or `SUPERSEDED`.
- Link every claim to one or more source records and exact evidence locations.
- Preserve quotes/observations and limitations without silently rewriting the source.

**Status: 27 source-linked claims registered (12 D04; 15 D02). Three D02 GRE declaration claims are canonical; remaining D02 SDK/community/context claims are source-scoped and held from GKB publication.**

### Phase E4 — Values, formulas, and relationships
- Validate numeric values, units, ranges, caps, conditions, and formula inputs.
- Keep decoded GRE defaults as candidates until type, encoding, unit, and use-site evidence are established.
- Add relationships only when supported. Uncertain links remain hypotheses.
- Keep contradictory values as separate source-specific claims.

**Status: D04-01 conflict record and D04-02 source comparison recorded; runtime validation pending.**

### Phase E5 — Conflict review and reports
- Group claims that address the same subject without merging their source statements.
- Record where sources agree, differ, or do not address the same version/context.
- Report missing, inaccessible, unsupported, and inconsistent information.
- Assess source authority separately from recency.

**Status: D04-01 and initial D04-02 reports published; further domain reports pending.**

### Phase E6 — GKB staging review
- Map reviewed claims into the Samantha GKB schema.
- Preserve provenance, game version, source version, dates, evidence, relationships, and limitations.
- Produce a validation report and unresolved-conflict list.
- Keep unreviewed information in GRE Evidence staging.
- Promote nothing to GKB automatically; promotion requires a separate review/approval.

**Status: 12 D04 claims and 3 D02 declaration claims have been published to canonical GKB through the controlled GRE review/publisher path. No branch merge was used. New claims still require explicit review and approval.**

## Workspace layout

| Path | Purpose |
|---|---|
| `sources/` | Source registry and source-specific records |
| `domains/` | Per-domain investigation notes and findings |
| `claims/` | Atomic source-linked claims |
| `conflicts/` | Source disagreements and version/context differences |
| `templates/` | Reusable claim and source templates |
| `reports/` | Domain, source, and validation reports |

Each directory has its own README explaining its contents. A directory is created by committing a file into it.

## Evidence rules

1. **GRE declarations are not runtime behavior.** A field/method/property name proves only that the declaration is present in the extracted metadata.
2. **Decoded constants remain candidates** until their primitive type, raw bytes, units, context, and use site are supported.
3. **No fabricated mechanics or formulas.** If evidence is missing, write `UNKNOWN`, `NOT ESTABLISHED`, or `NOT AVAILABLE`.
4. **Preserve source differences.** Do not average, normalize away, or silently resolve conflicting community values.
5. **Keep version dimensions separate:** game release/build, SDK version, GRE metadata format, source publication date, and access date.
6. **Preserve source wording and context.** Clearly distinguish source-derived statements from Samantha's inference.
7. **Account data is not universal game knowledge.** Player saves/tests are user-provided or sample-specific evidence unless independently validated and explicitly approved.
8. **No bulk import to GKB.** This workspace is an evidence staging area.

## Claim classification and status

- Claim type: `OBJECTIVE` or `SENTIMENT`.
- Verification status: `VERIFIED`, `USER-PROVIDED`, `EXTERNAL-UNVERIFIED`, `HYPOTHESIS`, `CONFLICTING`, `SUPERSEDED`.

A VERIFIED status must describe what was verified and within which source/version/context. It must not imply developer-official status unless the source is genuinely official.

## First investigation

Start here: [Domain 04 — Combat Mechanics](domains/04-combat-mechanics/README.md).

Latest reports: [D02-01 — Enemies: Initial GRE Declaration Claims and SDK Comparison](reports/D02-01_gre-enemy-declaration-claims.md), [D04-01 — Damage Reduction Pipeline](reports/D04-01_damage-reduction-pipeline.md), [D04-02 — Land Mine Behavior](reports/D04-02_land-mine-behavior.md), [D04-03 — GRE Rubric Review of the Twelve Existing Claims](reports/D04-03_gre_rubric_review_12_claims.md), and [GKB-COMPAT-01 — GKB Compatibility Review of the Twelve Claims](reports/GKB-COMPAT-01_gre-d04-12-claim-compatibility.md). The D02 declarations and D04 source-scoped claims have been published to GKB; none of these records establishes untested live-game behavior.

Existing structural/content references:
- [GRE Domain 04 JSON](../1/04_combat_mechanics.json)
- [GRE Domain 04 text export](../1/04_combat_mechanics.md)
- [GRE Audit 05 — Domain 04 content review](../AUDIT/05_domain_04_combat_mechanics.md)
- [GRE Audit 43 — Domain 04 complete structural inventory](../AUDIT/43_domain_04_combat_mechanics_complete_structural_inventory.md)
- [GRE mechanism evidence map](../3/MECHANISMS.md)
- [GRE mechanism evidence JSON](../3/mechanism_evidence.json)
- [GRE package closure](../AUDIT/51_gre_package_structural_audit_closure.md)

## Completion criteria

A domain investigation is not complete merely because all declarations have been listed. It is ready for review only when:
- relevant sources are registered;
- each claim is atomic and source-linked;
- versions and dates are explicit or marked unknown;
- disagreements are recorded without forced resolution;
- numerical claims include units/context or explicitly lack them;
- hypotheses and unknowns are visible;
- unsupported conclusions are excluded;
- a report summarizes findings and remaining gaps.

## Change policy

- Work on `TestAccount`.
- Do not modify `main` without explicit authorization.
- Keep original GRE exports unchanged.
- Make small, reversible changes and verify each committed file.

## Current review checkpoint — 2026-11-28

- Registered claims: **12**.
- Source-audit review: **12/12 complete** (D04-01: 8; D04-02: 4).
- Updated GRE rubric review: **12/12 assessed** (D04-03).
- GRE outcomes: **10 SOURCE-SUPPORTED source records; 2 claims in the open cross-source CONFLICTING group** (DR-003 and DR-004).
- Live runtime testing: **0/12**; live behavior remains NOT TESTED where noted.
- Open source conflict: **1** (CNF-D04-DR-001, Damage Reduction order).
- GKB promotion: **none**.
- Existing claim verification statuses changed: **none**.

“Review complete” means the source statement, SDK implementation, or metadata declaration was assessed within its stated scope. It does not mean the underlying gameplay proposition is verified in a live game. SOURCE-SUPPORTED is not a substitute for the GKB verification status.


## GKB compatibility checkpoint — 2026-11-28

- Twelve D04 claims reviewed against the canonical GKB schema and current review workflow on branch `GKB`.
- Result: **STRUCTURALLY COMPATIBLE WITH A CONTROLLED TRANSFORM — NOT DIRECTLY IMPORTABLE**.
- The canonical claim schema can represent the claims, provenance, limitations, and open conflict. The current SDK staging importer cannot consume GRE Markdown records directly.
- Branches `GKB` and `TestAccount` are diverged (260 commits ahead / 350 behind); no merge or cross-branch copy was performed.
- No canonical records generated, no claims imported, no verification statuses changed, and no conflict resolved.
- Full field mapping and per-claim assessment: [GKB-COMPAT-01](reports/GKB-COMPAT-01_gre-d04-12-claim-compatibility.md).


## Canonical publication checkpoint — 2026-11-29

- Domain 04: 12 GRE-reviewed claims published to canonical GKB.
- Domain 02: 3 declaration-only claims published to canonical GKB; one duplicate DamageReductionResult candidate deferred.
- Canonical GRE publication uses explicit append-only review decisions, controlled preview, and the canonical publisher.
- Domain 02 live-game behavior remains NOT TESTED. Fleet-cap community reports remain source-separated.
- Next investigation: Domain 03 — Battle Conditions.
- Publication workflow: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46227256291


## Metadata binary revalidation — 2026-11-30

- The user-uploaded `global-metadata.dat` was independently SHA-256 hashed and matched the existing GRE manifest value exactly.
- The revalidation and AI handoff package is indexed at [GMV39-RECHECK-2026-11-30](reports/GMV39-RECHECK-2026-11-30/README.md).
- The matching hash establishes binary identity with the previously extracted source, not a game release/build or live behavior.
- No new claims were automatically promoted to GKB.
