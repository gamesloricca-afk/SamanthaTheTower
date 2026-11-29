# Domain 02 — Enemies Evidence Investigation

- Workspace: GRE/EVIDENCE/domains/02-enemies/
- GRE source: GRE/1/02_enemies.json and GRE/1/02_enemies.md
- Structural audit: GRE/AUDIT/41_domain_02_enemies_complete_structural_inventory.md
- Content review: GRE/AUDIT/03_domain_02_enemies.md
- Source record: GRE/EVIDENCE/sources/SRC-GRE-METADATA-V39.md
- Source binary SHA-256 recorded in manifest: 8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c (recorded value; original binary absent and hash not independently recomputed here)
- GRE metadata format: v39; game release/build: UNKNOWN
- Pinned source snapshot: TestAccount commit 8991fb9bcfbe309b4d41ec17b021886cec825e58
- Current review ref: TestAccount at the D02-01 evidence-review checkpoint
- Current status: D02-01 DECLARATION-LEVEL REVIEW COMPLETE (3 CLAIMS PUBLISHED); RUNTIME EVIDENCE INCOMPLETE

## 1. Scope

Create small, atomic, source-linked claims from the Domain 02 metadata export. Preserve the distinction between declarations, decoded candidate values, SDK/community statements, and live-game behavior.

## 2. What GRE currently supports

The Domain 02 export contains 31 type records (21 named and 10 compiler-generated/helper records), with 387 fields, 244 methods, and 37 properties according to the complete structural inventory.

The current evidence package supports the presence of these declarations:
- EnemyType: 14 named members.
- FleetType: 3 named members.
- DamageSource: 21 named members.
- Enemy: central type with declared state fields and methods, including ApplyStun(System.Single stunDuration).
- MiniBossController: setup/configuration fields and methods for spawn initialization, chance retrieval, adding a mini-boss, and remote-config update calls.
- MiniBossSetup, MiniBossSpawnEntry, and MiniBossType: separate mini-boss setup/spawn/type declarations.
- DamageReductionResult: 11 named fields, already recorded under Domain 04 claim CLM-D04-DR-006.

The full per-type inventory is in Audit 41. This workspace does not duplicate the complete JSON export.

## 3. Initial atomic claims

| Claim | Subject | Status | Scope |
|---|---|---|---|
| CLM-D02-EN-001 | EnemyType member names | VERIFIED | GRE declaration only |
| CLM-D02-EN-002 | FleetType member names | VERIFIED | GRE declaration only |
| CLM-D02-EN-003 | MiniBossController fields/method signatures | VERIFIED | GRE declaration only |

These three claims were explicitly reviewed and published to GKB. The earlier candidate for DamageReductionResult was DEFERRED because the same declaration is already represented by CLM-D04-DR-006. DamageSource member names and Enemy.ApplyStun signature remain investigation candidates; no canonical claim has been created for them yet.

## 4. TheTowerSDK 0.14.1 comparison

The pinned SDK repository was inspected at commit 9a95672578fa064d71ddd54fad2ce5027a310b3a. Its package manifest confirms version 0.14.1, MIT license, Node.js >=20, and public package exports for data, mechanics, and knowledge. The SDK README install example still says 0.13.0; this is recorded as a documentation mismatch, not used to change the package pin.

SDK source claims recorded separately:
- CLM-D02-SDK-001: enemy categories, simultaneous spawn caps, and shared mechanics as stated by the SDK.
- CLM-D02-SDK-002: Fleet enemy spawn, immunity, and targetability statements as stated by the SDK.
- CLM-D02-SDK-006: 85% Fleet Thorns resistance statement as stated by the SDK.
- CLM-D02-SDK-003: Saboteur, Commander, and Overcharge statements as stated by the SDK.
- CLM-D02-SDK-004: exact Fleet spawn schedule table published by the SDK.
- CLM-D02-SDK-005: SDK enemy type summary catalog.

These claims are VERIFIED only as contents of the pinned SDK source. They are not independently verified live-game mechanics.

### GRE versus SDK catalog naming

GRE EnemyType declares ScatterMain and ScatterChild as separate member names. The SDK ENEMY_TYPE_SUMMARIES catalog contains Scatter as one summary entry. This is a source-level naming/granularity difference. It is not automatically treated as a contradiction because the two records may describe different abstraction layers. Preserve both source statements and leave the mapping unresolved.

### SDK provenance dimensions

- Package: thetowersdk
- Package version: 0.14.1
- SDK commit: 9a95672578fa064d71ddd54fad2ce5027a310b3a
- SDK commit date: 2026-11-06
- Game version/build: UNKNOWN for the overall dataset; individual comments carry limited version references (for example v28.3+ and v29.0.0).
- Source notes inside the SDK separately cite wiki reading on 2026-08-16, catalog verification on 2026-08-17, and chart data on 2026-08-18.

## 5. Explicitly not promoted

- Numeric enum assignments: DECODED_CANDIDATE; not verified.
- Enemy size, attack interval, decay, and other decoded constants: DECODED_CANDIDATE; not promoted.
- Stun behavior, eligibility, duration units, decay, immunity, and application order: NOT ESTABLISHED.
- DamageSource enum member declaration (CLM-D02-EN-004) and Enemy.ApplyStun signature (CLM-D02-EN-005) are recorded as GRE evidence candidates; neither is approved for canonical GKB.
- Enemy type spawn rules and relationship between EnemyType and FleetType: NOT ESTABLISHED.
- Mini-boss chance curves, wave/tier scaling, spawn distributions, drops, tournament behavior, and remote-config values: NOT ESTABLISHED.
- Vampire attack timing/debuff values: DECODED_CANDIDATE; not promoted.
- Damage formulas and kill attribution: NOT ESTABLISHED.

## 5. Evidence expansion priorities

1. Inspect TheTowerSDK 0.14.1 public exports and source for enemy catalogs/types, preserving SDK provenance separately from GRE metadata.
2. Initial dated fanmade-source comparison for Fleet Thorns resistance is recorded in CNF-D02-EN-001-THORNS-RESISTANCE. Continue searching for enemy types, mini-boss rules, and stun behavior; keep each source statement separate.
3. Locate implementation-capable evidence (method bodies/IL, config data, or reproducible tests) for any behavior claim.
4. Record conflicts side by side; do not rank fanmade sources or select a winner.
5. Keep decoded values and units unknown unless independently supported.

## 6. Cross-domain navigation leads

- Domain 03 — Battle Conditions: tournament-specific mini-boss configuration declarations.
- Domain 04 — Combat Mechanics: damage-source declarations and damage-reduction result structure.
- Domain 11 — Bots / Domain 12 — Guardians: named damage sources and enemy effect state.
- Domain 16 — Economy and Progression: enemy kill coin/cash/cell declarations.

These are investigation leads only. No typed relationship edge is asserted.

## 7. Current decision

- Canonical GRE declaration claims published: 3 (CLM-D02-EN-001 EnemyType, CLM-D02-EN-002 FleetType, CLM-D02-EN-003 MiniBossController).
- Canonical publisher report: 3 created, 0 skipped, 0 rejected.
- Canonical integrity audit: PASSED_WITH_WARNINGS; 0 errors, 42 warnings, 20 informational findings (62 total).
- Canonical search: all three new claim IDs were returned by the Enemies domain search in the successful workflow run.
- GRE declaration candidates not published: CLM-D02-EN-004 DamageSource and CLM-D02-EN-005 Enemy.ApplyStun.
- SDK source claims: CLM-D02-SDK-001 through CLM-D02-SDK-006; all source-scoped and not independently live-game verified.
- Community source claims: Fandom 90%, Reddit 90%, Tower Hub 85% for Fleet Thorns resistance.
- Developer context claim: official V28.3 patch note states Thorns effectiveness against Fleets changed from 10% to 15%; it does not explicitly label this as a resistance percentage.
- Open conflict: CNF-D02-EN-001-THORNS-RESISTANCE. No winner selected.
- Canonical publication of SDK/community/Thorns-conflict claims: NONE; GKB staging remains HOLD.
- Workflow: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46227256291 (completed successfully).
- No new canonical writes were made during the later SDK/community source expansion.
## 8. Next action

Proceed to Domain 03 — Battle Conditions using the same GRE → source review → controlled preview → explicit approval process. Keep Domain 02 open for additional enemy evidence and for later review of the Fleet Thorns conflict. Do not infer runtime behavior from the declaration claims already published.
