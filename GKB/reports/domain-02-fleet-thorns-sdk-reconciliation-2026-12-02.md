# Domain 02 — Fleet Thorns source and SDK implementation reconciliation

- Review date: 2026-12-02
- Canonical repository/branch: gamesloricca-afk/SamanthaTheTower / GKB
- GKB HEAD inspected before this report: b3e25bd3f997f4087b7af7d7b3ccc740f373c2c0
- GRE repository/branch: gamesloricca-afk/SamanthaTheTower / TestAccount
- GRE HEAD rechecked: d1918c66c4a2d88656800515ef648124816680ec
- SDK package: thetowersdk@0.14.1
- SDK commit: 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Objective

Re-examine the open Fleet Thorns conflict using the official V28.3 developer patch notes and the exact pinned SDK source, including the SDK data catalog, knowledge text, calculator implementation, and tests. Preserve the source-specific claims; do not publish a winner or change canonical claim status.

## Repository state

A compare against the previously recorded commits found both branches unchanged:
- TestAccount is identical to d1918c66c4a2d88656800515ef648124816680ec.
- GKB is identical to b3e25bd3f997f4087b7af7d7b3ccc740f373c2c0.

The current GKB structural reconciliation report remains present. The GRE conflict record remains OPEN.

## GRE conflict record re-opened

Source file:
- GRE/EVIDENCE/conflicts/CNF-D02-EN-001-fleet-thorns-resistance.md

It preserves:
- TheTowerSDK 0.14.1: 85% Thorns resistance.
- Tower Hub: 85% Thorns resistance; last verified 2026-07-29.
- Fandom: 90% Thorns resistance, with a V27-era implementation disclaimer.
- Reddit (2025-09): a commenter states 90%.
- Official V28.3 patch-note context: Thorns changed from 10% effective to 15% effective and now use remaining health rather than absolute health.

The source record correctly does not convert the developer's effectiveness wording into a resistance claim or silently select a winner.

## Official developer evidence

Tech Tree Games, V28.3 Patch Notes, 2026-06-29:
https://www.techtreegames.com/post/v28-3-patch-notes

The Fleet Changes section states:
- Thorns changed from 10% effective to 15% effective.
- Fleet Thorns use a percentage of health remaining rather than a percentage of absolute health.

This is direct developer wording about effectiveness and damage basis. It does not itself use the phrase "85% resistance".

The older 90% community statements predate V28.3 or carry V27-era context. The 85% Tower Hub statement was last verified after V28.3. This is a plausible version-context explanation for the 90/85 disagreement, not proof that every community page was updated correctly.

## Exact SDK source inspection

Pinned package manifest:
- package.json confirms name thetowersdk and version 0.14.1.
- Source commit: 9a95672578fa064d71ddd54fad2ce5027a310b3a.

Files inspected:
- src/data/enemies/data.ts
- src/knowledge/compartments/enemies.ts
- src/mechanics/combat/thorns-calculator.ts
- tests/builders/builders.test.ts

### SDK catalog and knowledge text

Both data.ts and enemies.ts state that Fleet enemies have 85% Thorns resistance.

### SDK calculator implementation

In src/mechanics/combat/thorns-calculator.ts, the comment says:
"Fleet thorns use 15% effectiveness (85% resistance) in v28.3+."

Immediately below, the implementation declares:
FLEET_THORNS_EFFECTIVENESS_MULT = 0.85

Both chart builders calculate Fleet damage by multiplying the ordinary/elite Thorns damage by this 0.85 constant.

If the constant is intended to represent damage effectiveness, this implements 85% damage, not 15% damage. The code comment and the data/knowledge statements therefore do not agree with the actual multiplier used by the calculator.

### SDK test

tests/builders/builders.test.ts includes a test comment stating:
"fleets take 85% of elite damage"

The assertion checks only that Fleet hits-to-kill are greater than or equal to Elite hits-to-kill. It does not assert the exact 15% or 85% damage multiplier and does not validate the official V28.3 value.

This test therefore does not independently verify the developer's 15% effectiveness statement.

## Reconciliation

The evidence supports these separate conclusions:

1. Official V28.3 developer wording is 15% effective Thorns against Fleets, with damage based on current/remaining health.
2. 85% resistance is the arithmetic complement of 15% effectiveness only when both percentages refer to the same damage basis and calculation stage.
3. The pinned SDK's data and knowledge text use 85% resistance.
4. The pinned SDK calculator applies 0.85 as a damage multiplier despite its comment describing 15% effectiveness / 85% resistance.
5. The SDK test comment reinforces the 85%-of-Elite-damage interpretation but does not test the exact multiplier.
6. Fandom/Reddit 90% statements have older version context; the V28.3 patch note provides a plausible reason for a change from 10% to 15% effectiveness.

The calculator discrepancy is classified as an SDK internal implementation/documentation inconsistency requiring maintainer clarification or a corrected source revision. This report does not assume which SDK line is intended to be authoritative.

## Canonical decision

- Conflict CNF-D02-EN-001 remains OPEN.
- Existing source-specific claims remain unchanged.
- No new canonical gameplay claim is created.
- No existing claim is overwritten, merged, or promoted.
- No relationship or universal winning value is inferred.
- Canonical claim files are not modified.
- main is not modified.

The existing D02 publisher workflow is pinned to a specific GRE snapshot, a fixed seven-record candidate envelope, and explicit one-time authorization. It is not a general mechanism for publishing this additional source reconciliation or amending existing claims. The GKB README requires explicit review and approved preview before canonical publishing. This report therefore records the finding without bypassing the publisher.

## Validation and persistence

This is an audit report, not a canonical claim batch. No canonical publisher or canonical validator result is claimed by this report. Persistence is established only when this report commit is verified on GKB; canonical claim growth remains zero.

## Remaining gaps

1. Obtain a maintainer clarification or later SDK commit correcting/explaining the 0.85 calculator multiplier.
2. Obtain reproducible in-game testing against a Fleet with a known Thorns value, recording the enemy's current health before each contact.
3. Preserve the official V28.3 wording and the remaining-health basis as separate evidence dimensions.
4. Keep the Fleet population-cap investigation separate; this report does not resolve it.

Domain 02 remains active. Do not move to Domain 03 based on this checkpoint.
