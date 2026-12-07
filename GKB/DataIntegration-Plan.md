# Data Integration Plan

## Mission
Move evidence-backed universal game knowledge from `TestAccount/MyTower.App` and `TestAccount/GRE` into canonical `GKB`. The goal is validated, persisted claims—not reports or staging-only records.

## Mandatory preflight
Before every session, domain, or batch:
1. Read this file and `DataIntegration-Progress.md` from branch `GKB`.
2. Check current HEAD/working state of `GKB` and `TestAccount`, plus source commits and SDK provenance. Do not rely on old reports as current state.
3. Resume from the first incomplete item in Progress; do not repeat completed work without a documented reason.
4. Inspect current schema, domain/source registries, adapters, publisher, validators, and relevant canonical claims before changes.

## Batch and domain scope
- GKB currently registers **20 domains, not 100**. Interpret “100 domains at a time” as **up to 100 candidate claims per canonical publishing batch**. Never invent domains or alter the registry to reach 100.
- Process domains in order: Game Fundamentals; Enemies; Battle Conditions; Combat Mechanics; Ultimate Weapons; Workshop; Workshop Enhancements; Research; Modules; Cards and Masteries; Bots; Guardians; Perks; Relics; Vault; Economy and Progression; Formulas and Calculations; Strategies and Build Interactions; Game Version History; Experimental and Community Knowledge.
- Finish reconciliation, validation, publication, and gap reporting for a domain before marking it complete. A publish batch may combine reviewed claims from domains, up to 100 claims.
- Respect smaller tool limits: GRE controlled preview accepts at most 25 approved claims. Create multiple previews as required and use only supported existing workflows; never bypass checks.

## Source rules
- **MyTower.App:** independent fan-made reference, not official game evidence. Preserve page URL/title, retrieval and publication dates, game-version context, inputs/settings, displayed values, and limitations. Attribute and link back to https://mytower.app/.
- **GRE:** reverse-engineering evidence. Preserve repository/branch/commit, file path, source claim/conflict IDs, metadata format, binary identity, dates, and raw evidence. Names, enums, offsets, signatures, or static declarations alone do not prove runtime behavior.
- **TheTowerSDK:** supporting software evidence only. Use pinned `thetowersdk@0.14.1`; record exact package version and commit separately from game version. SDK declarations/tests do not automatically prove live behavior.
- **GKB:** sole canonical store for universal claims. Keep player/account-specific data out.

## Reconciliation and quality
Classify each candidate: `EXACT_DUPLICATE`, `VERSION_VARIANT`, `SAME_SUBJECT_REVIEW`, `POTENTIAL_TEXT_MATCH`, `CONFLICT`, `NEW_CANDIDATE`, or `INSUFFICIENT_EVIDENCE`. Similar wording or shared subjects alone do not prove duplication/conflict.

Preserve source wording, values, context, versions, limitations, and conflicts. Never silently select a winner. Use only supported canonical relationships. Keep `OBJECTIVE` and `SENTIMENT` separate. Reviewer approval is not verification. Use `VERIFIED` only when evidence establishes the claim; otherwise retain the appropriate status, including `EXTERNAL-UNVERIFIED`, `HYPOTHESIS`, `USER-PROVIDED`, `CONFLICTING`, or `SUPERSEDED`.

## Existing pipeline only
1. Reuse existing registries, schemas, staging, GRE review, reviewed-source normalizers, controlled previews, duplicate checks, publisher, and validators.
2. Do not add infrastructure, schemas, folders, adapters, reports, or staging files. Edit existing implementation files only if essential; document every such change in Progress.
3. The current `reviewed-external-source-batch-preview.mjs` is a fixed seven-record Domain 02 Fleet example, not a generic MyTower importer. Do not use it as one.
4. Previews are non-writing. Only explicitly approved, schema-valid previews may enter `canonical-publisher.mjs --publish`. Never overwrite existing claim IDs/files.

## Validation and persistence
For each batch: validate provenance; reconcile duplicates/conflicts; record explicit review decisions; build previews; run existing schema, domain, duplicate-ID, provenance, relationship, and canonical validators; publish eligible claims to `GKB`; re-read the branch and verify claim files/IDs, commit SHA, and before/after counts. Track EXTRACTED, STAGED, REVIEWED, VALIDATED, PUBLISHED, and PERSISTED separately. Only persisted canonical claims count as GKB growth.

## Branch and file restrictions
- Write canonical data to `GKB` only. Never modify `main`; do not blindly merge `TestAccount`.
- Create only `GKB/DataIntegration-Plan.md` and `GKB/DataIntegration-Progress.md` as new files. For all other work, edit existing files and use existing directories.
- No destructive changes, schema changes, unsupported claims, or unverified success statements.

## Domain completion
A domain is complete only when candidates are reconciled, eligible claims are published and verified on GKB, validators pass, and remaining gaps/conflicts are recorded in Progress. Then move to the next domain.