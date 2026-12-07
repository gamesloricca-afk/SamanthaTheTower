# Data Integration Plan

## Mission
Integrate source-backed knowledge from `TestAccount/MyTower.App` and `TestAccount/GRE` into canonical `GKB`. The objective is validated, persisted canonical knowledge—not a report-only exercise.

## Mandatory preflight
Before starting any session, domain, or batch:
1. Read this file and `DataIntegration-Progress.md` from branch `GKB`.
2. Verify the current `GKB`, `TestAccount`, and relevant source commit SHAs and working state. Never rely on an old report as current state.
3. Resume from the first incomplete item in Progress. Do not repeat completed work unless a recorded defect requires it.
4. Recheck the existing schema, source registry, domain registry, adapters, publisher, validators, and relevant existing records before changing data.

## Scope and batch size
- The canonical registry currently contains 20 domains, not 100. Interpret the requested “100 domains at a time” as **up to 100 candidate claims per canonical publishing batch**. Never invent additional domains or change the registry to reach 100.
- Work across the registered domains in the established order: Game Fundamentals; Enemies; Battle Conditions; Combat Mechanics; Ultimate Weapons; Workshop; Workshop Enhancements; Research; Modules; Cards and Masteries; Bots; Guardians; Perks; Relics; Vault; Economy and Progression; Formulas and Calculations; Strategies and Build Interactions; Game Version History; Experimental and Community Knowledge.
- Complete reconciliation and validation for a domain before marking it complete. A batch may contain claims from multiple already-reviewed domains, up to the publisher's 100-claim limit.
- Respect smaller limits in existing tools. The GRE controlled-preview currently caps one preview at 25 approved claims. Generate multiple valid previews as needed; combine only through the existing supported workflow and never bypass validations.

## Source responsibilities
- **MyTower.App:** independent fan-made reference. Preserve exact page/article URL, page title, retrieval date, displayed publication/update date, game-version context, inputs/settings, values, and limitations. Give visible attribution/linkback to https://mytower.app/. Do not present its claims as official or independently verified game behavior.
- **GRE:** reverse-engineering evidence workspace. Preserve repository, branch, commit SHA, relative file path, source claim/conflict IDs, metadata format version, source binary identity, retrieval date, and original evidence. Type names, offsets, enums, signatures, or static declarations alone do not prove runtime behavior.
- **TheTowerSDK:** supporting software evidence only. Use the pinned `thetowersdk@0.14.1`; record its exact commit and package version separately from game version. Do not treat SDK declarations/tests as automatic proof of live behavior.
- **GKB:** sole canonical store for universal claims. Player/account-specific data does not enter GKB.

## Reconciliation and claim quality
For every candidate, compare against all relevant canonical claims and classify it as: `EXACT_DUPLICATE`, `VERSION_VARIANT`, `SAME_SUBJECT_REVIEW`, `POTENTIAL_TEXT_MATCH`, `CONFLICT`, `NEW_CANDIDATE`, or `INSUFFICIENT_EVIDENCE`. Text similarity or a shared subject is not proof of duplication or conflict.

Preserve distinct game versions, source versions, contexts, original wording, values, limitations, and conflicting reports. Never silently select a winner. Use only evidence-supported relationships from the canonical schema. Keep `OBJECTIVE` and `SENTIMENT` separate. Use `EXTERNAL-UNVERIFIED`, `HYPOTHESIS`, `USER-PROVIDED`, `CONFLICTING`, or `SUPERSEDED` as appropriate. Set `VERIFIED` only when the evidence actually establishes the claim; reviewer approval is not verification.

## Existing pipeline only
1. Reuse existing source registry, staging schemas, GRE staging/review, reviewed-source normalizer, controlled-preview tooling, duplicate checks, canonical publisher, and validators.
2. Do not create new infrastructure, schemas, folders, or data files for this plan. Edit existing implementation files only if essential, preserve compatibility, and document the change here and in Progress.
3. The current `reviewed-external-source-batch-preview.mjs` is a hard-coded seven-record Domain 02 Fleet example; do not treat it as a generic MyTower importer. Use the existing generic normalizer/workflow. Do not bypass review or publisher gates.
4. The preview stage must remain non-writing. Only explicitly approved, schema-valid previews may be passed to `canonical-publisher.mjs --publish`. Existing claim IDs/files must never be overwritten.

## Validation and persistence gate
For each batch: validate source envelopes and provenance; reconcile duplicates/conflicts; record explicit review decisions; build previews; run schema, domain, duplicate-ID, provenance, relationship, and existing canonical validators; publish only eligible claims to branch `GKB`; then re-read the branch and verify exact files, claim IDs, commit SHA, and before/after domain counts. Record extracted, staged, reviewed, validated, published, and persisted counts separately. Staging or preview records do not count as canonical growth.

## Branch and file restrictions
- Canonical writes target branch `GKB` only. Never modify `main`.
- Preserve `TestAccount` source artifacts; do not blindly merge the branch into GKB.
- Create only these two planning files in `GKB/GKB`: `DataIntegration-Plan.md` and `DataIntegration-Progress.md`. For all other work, use existing files and directories; do not add another report, manifest, adapter, or staging file.
- No destructive changes, schema changes, unsupported claims, or claims of success without verified repository evidence.

## Completion
A domain is complete only after its candidates are reconciled, eligible claims are published and verified on GKB, validators pass, and remaining gaps/conflicts are recorded in Progress. Then proceed to the next domain.