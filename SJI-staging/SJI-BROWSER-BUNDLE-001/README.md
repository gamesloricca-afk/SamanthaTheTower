# SJI Browser Bundle Prototype 001

**Status:** 17-reader synthetic CI passed; Tr3 schema-only manifest validation PASSED  
**Branch:** TestAccount  
**SDK:** thetowersdk 0.14.1  
**Upstream source commit:** 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Purpose
Browser-targeted staging bundle for local official The Tower External Tools Export JSON reading through pinned TowerSDK and the SJI bridge. Not a ChatGPT runtime, production importer, semantic validator, or authority resolver.

## Boundaries
- Accepts official tool_export.json only; no decryption or private/binary save support.
- Browser File/Blob arrayBuffer input; 25 MiB default limit.
- Invokes 17 public TowerSDK save readers/helpers across Workshop, Modules, Cards, Labs, Perks, Relics, Bots, Guardians, Ultimate Weapons, Lifetime, Purchases, Vault, Themes, Current Run, Runtime Controls, Dissonance Cycle Waves, and Battle History.
- Battle History duration uses SDK readDurationSecondsFromSave; SJI adapter requires caller-supplied snapshotRef.
- Raw sdkRoot remains in memory; per-reader states distinguish read, empty, no_data, unavailable, and error.
- SDK output is supporting evidence only and cannot overwrite Player-Declared Authority.
- Tr3 workflow reads only fixtures/player-saves/tr3.json; it does not read Loricca, Tom, or VX and does not invoke the existing four-fixture runner.
- No backend, API, server, database, object storage, or persistent account store.

## Schema-only field manifest
The Tr3 runner emits field paths, data types, array item types, presence states, provisional UAP section associations, and mapping status. It does not emit account values or raw JSON.
- CANDIDATE is a provisional association, not semantic verification.
- UNMAPPED means no explicit UAP section association is encoded in the manifest.
- NOT_PRESENT means a named static root candidate is absent in this snapshot.
- VERIFIED is not assigned by presence alone.
- Sections 14–16 are SJI-generated quality/identifier/provenance layers, not direct SDK fields.
- Array paths use [*]; dynamic object keys and identity-like keys are excluded.
- Manifest caps and truncation status are recorded.

## Tr3 schema-only validation — PASS
- Workflow 48586672326; job 149294958187 succeeded.
- Fixture: fixtures/player-saves/tr3.json only; 573,666 bytes.
- Parser: PASSED; 437 root fields.
- Readers: 17/17 returned; all states read; zero unavailable/error.
- Battle History: 27 SDK rows; SJI adapter adapted 27 runs.
- Manifest: 1,525 field paths — 873 CANDIDATE, 636 UNMAPPED, 16 NOT_PRESENT; no VERIFIED fields.
- Traversal: 1,306 nodes; not truncated.
- Artifact 16423999618; 13,216 bytes; SHA-256 f759d9d0d704bc8b207cb364e925884df7c96a51a84a52beca3ca34820647984; expires 2026-12-17.

## Evidence limits
The Tr3 run demonstrates reader execution and a schema-only inventory for one fixture. It does not prove semantic correctness of field values, game-version compatibility, or complete 16-section UAP coverage. Node/GitHub Actions validation is not real-browser or ChatGPT upload acceptance. Samantha operational readiness remains unproven.
