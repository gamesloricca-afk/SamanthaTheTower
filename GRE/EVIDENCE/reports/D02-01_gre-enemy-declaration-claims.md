# D02-01 — Enemies: Initial GRE Declaration Claims

- Report ID: D02-01
- Date: 2026-11-29
- Repository branch: TestAccount
- Source: GRE/1/02_enemies.json
- Source ref: 1a7ca6876e046e8549c10b79218509dda281f4bc
- GRE metadata format: v39 (not a game version)
- Scope: declaration-level evidence only

## Objective

Start Domain 02 evidence expansion using atomic claims, without converting type/member declarations into gameplay behavior.

## Inspection

The Domain 02 JSON and its complete structural inventory were inspected. The source export labels itself DIRECT_METADATA_DECLARATIONS; behavioral meaning unverified. The package closure states that method bodies, call graph, assets, and remote configuration are absent.

The manifest records binary SHA-256 8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c; the original binary is not present in the checked-in tree and this hash was not independently recomputed during this task.

## Claims created

1. CLM-D02-EN-001 — EnemyType member declarations.
2. CLM-D02-EN-002 — FleetType member declarations.
3. CLM-D02-EN-003 — DamageSource member declarations.
4. CLM-D02-EN-004 — MiniBossController field/method declarations.
5. CLM-D02-EN-005 — Enemy.ApplyStun method signature.

All five are OBJECTIVE / VERIFIED within the narrow scope of the GRE metadata declaration. All have GKB staging decision HOLD.

## Findings and limits

- Enum names are directly recorded; numeric assignments remain DECODED_CANDIDATE.
- MiniBossController declarations establish that the listed fields and method signatures occur in the export; they do not establish the chance formula, remote configuration values, or actual tournament behavior.
- ApplyStun signature establishes a method declaration only; it does not establish duration units, eligible targets, immunity, or runtime effect.
- No method body or call graph is available in this GRE package.
- No external community source has yet been added to Domain 02.
- No source disagreement was observed or created in this initial declaration-only pass.

## Implementation

Created five atomic claim records and the Domain 02 investigation README under GRE/EVIDENCE/. Reused existing source record SRC-GRE-METADATA-V39; no duplicate source record was created. Original GRE exports were not modified.

## Testing

- JSON source parsed and selected type/member records inspected: PASS (read-only inspection).
- Claim files committed and paths returned by GitHub: PASS.
- Automated validation workflow: NOT RUN.
- Canonical GKB preview/publisher: NOT RUN.
- Canonical integrity/retrieval tests: NOT RUN.

## Disposition

GKB: HOLD. No canonical claim has been published. No relationships or formulas have been inferred.

## Next priority

Inspect TheTowerSDK 0.14.1 public exports/source for enemy catalogs and mechanics, then register versioned fanmade sources and compare claims side by side. Keep all unsupported details unknown.

## SDK comparison addendum — 2026-11-29

The pinned TheTowerSDK 0.14.1 repository was inspected at commit 9a95672578fa064d71ddd54fad2ce5027a310b3a. Package metadata confirms version 0.14.1, MIT license, Node.js >=20, and public subpaths for data, mechanics, and knowledge. The package README install snippet still shows 0.13.0; this documentation mismatch is preserved.

Five source-scoped SDK claims were added:
1. CLM-D02-SDK-001 — enemy categories, spawn caps, and shared mechanics as published by the SDK.
2. CLM-D02-SDK-002 — Fleet enemy behavior statements as published by the SDK.
3. CLM-D02-SDK-003 — Saboteur, Commander, and Overcharge statements as published by the SDK.
4. CLM-D02-SDK-004 — Fleet spawn schedule table as published by the SDK.
5. CLM-D02-SDK-005 — enemy type summary catalog as published by the SDK.

All five are VERIFIED only as SDK source contents; live-game parity was not independently tested. SDK claims are not official developer statements.

GRE-versus-SDK naming note: GRE EnemyType lists ScatterMain and ScatterChild separately, while the SDK summary catalog has a single Scatter entry. This is preserved as a source-level naming/granularity difference, not classified as a contradiction without evidence that both refer to the same abstraction.

## Updated disposition

- Domain 02 claims: 10 total (5 GRE declaration-scoped; 5 SDK source-scoped).
- Community-source claims: 0.
- Runtime-tested claims: 0.
- Canonical GKB publication: NONE.
- GKB staging decision: HOLD for all 10 claims pending independent source expansion and human review.
- SDK tests were not run; this inspection verifies source text and package metadata only.
