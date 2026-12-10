# SJI Browser Bundle Prototype 001

**Status:** 17-reader synthetic CI passed; Tr3 reader execution previously passed; schema-only field manifest rerun pending  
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
The Tr3 runner emits field paths, data types, presence states, provisional UAP section associations, and mapping status. It does not emit account values or raw JSON.
- CANDIDATE is a provisional association, not semantic verification.
- UNMAPPED means no explicit UAP section association is encoded in the manifest.
- NOT_PRESENT means a named static root candidate is absent in this snapshot.
- VERIFIED is not assigned by presence alone.
- Sections 14–16 are SJI-generated quality/identifier/provenance layers, not direct SDK fields.
- Array paths use [*]; dynamic keys and player/account identity keys are excluded.
- Manifest caps and truncation status are recorded.

## Evidence limits
The previous Tr3 run proves that the pinned SDK parser and all 17 reader calls returned on this fixture. The new schema manifest adds structural field evidence only. It does not prove field semantics, game-version compatibility, or complete 16-section UAP coverage. The rerun is pending CI. Samantha operational readiness remains unproven.
