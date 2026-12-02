# GRE → SDK → Canonical GKB: Domains 02–20 Initial Findings

- Date: 2026-12-02
- Repository: gamesloricca-afk/SamanthaTheTower
- GRE branch inspected: TestAccount
- GRE HEAD: d1918c66c4a2d88656800515ef648124816680ec
- Canonical branch inspected: GKB
- GKB HEAD at inspection: 41d0da23c0c418f0960f3242977b2bcd191c2f99
- SDK: thetowersdk@0.14.1
- SDK commit: 9a95672578fa064d71ddd54fad2ce5027a310b3a
- Binary metadata identity recorded by GRE: DOC-20261127-WA0002.bin, SHA-256 8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c
- Metadata format: v39; not a verified public game release identifier.

## Scope and current canonical counts

The 20 GRE domain exports were inspected as source envelopes. GRE reports 1,059 domain memberships across 475 distinct type indices. Domain membership overlaps by design. The source JSON labels all domain records `DIRECT_METADATA_DECLARATIONS; behavioral meaning unverified`.

Current canonical claim-file counts on GKB at the inspected HEAD:

| Domain | Canonical ID | Claims |
|---|---|---:|
| 01 Game Fundamentals | game-fundamentals | 2,362 |
| 02 Enemies | enemies | 1,401 |
| 03 Battle Conditions | battle-conditions | 34 |
| 04 Combat Mechanics | combat-mechanics | 72 |
| 05 Ultimate Weapons | ultimate-weapons | 125 |
| 06 Workshop | workshop | 12 |
| 07 Workshop Enhancements | workshop-enhancements | 29 |
| 08 Research | research | 296 |
| 09 Modules | modules | 264 |
| 10 Cards and Masteries | cards-and-masteries | 171 |
| 11 Bots | bots | 35 |
| 12 Guardians | guardians | 61 |
| 13 Perks | perks | 133 |
| 14 Relics | relics | 35 |
| 15 Vault | vault | 40 |
| 16 Economy and Progression | economy-and-progression | 63 |
| 17 Formulas and Calculations | formulas-and-calculations | 82 |
| 18 Strategies and Build Interactions | strategies-and-build-interactions | 12 |
| 19 Game Version History | game-version-history | 11 |
| 20 Experimental and Community Knowledge | experimental-and-community-knowledge | 25 |
| **Total** | | **5,263** |

Counts are files in canonical `domains/<domain>/claims` at the inspected GKB tree, not staged records.

## 33 findings

### D02 — Enemies

1. GRE declares `EnemyType` and `FleetType` as separate classification declarations.
2. `PoolType` includes `FleetSupport`.
3. `DamageSource` declares 21 source labels, including Thorn, LandMine, InnerLandMine, DeathRay, and GuardianAttack. Decoded numeric assignments remain candidates.
4. `Enemy` has 215 fields, 117 methods, and 16 properties.
5. Enemy declarations include ApplyStun, ThornDamage, DeathRayDamage, land-mine-related damage methods, and interactions with multiple Ultimate Weapons.
6. Separate method declarations exist for SaboteurAttack, CommanderBuffArea, and OverchargeAttack.
7. MiniBoss structure includes MiniBossController, MiniBossSetup, MiniBossSpawnEntry, and MiniBossType.
8. Fleet Thorns source reports conflict: SDK and Tower Hub state 85%; Fandom and a Reddit comment state 90%.
9. Official V28.3 patch notes state Thorns effectiveness against Fleets changed from 10% effective to 15% effective and now uses remaining health. This wording must not be silently converted to “85% resistance”.
10. SDK 0.14.1 states simultaneous caps of 150 total: 120 normal, 20 elite, and 10 boss; Fleet uses normal slots. This is an SDK assertion, not independent runtime verification.

### D03 — Battle Conditions

11. GRE declares BattleConditionsSnapshot, HeatDefinition, and Entry structures.
12. TournamentData, TournamentInfo, and BattleHistoryEntry are distinct records; battle conditions, tournament metadata, and battle history should not be conflated.
13. Dissonance declarations include DissonanceManager, DissonanceBoost, and DissonanceRemoteData.

### D04 — Combat Mechanics

14. LandMine and LandMineController are separate declarations; their names alone do not prove effect ordering or runtime behavior.
15. DeathRay and DeathRayController are separate declarations.
16. DamageReductionResult is a result structure; metadata does not expose its execution formula.

### D05 — Ultimate Weapons

17. GRE declares classes/controllers for ChainLightning, BlackHole, ChronoField, Deathwave, and GoldenTower.
18. Separate controller and effect declarations provide a navigation map, not proof of every cross-UW interaction.

### D06–D07 — Workshop and Workshop Enhancements

19. The domain inventories contain 35 and 34 type records respectively.
20. Both include shared types such as Main, PlayerData, and upgrade structures. Repeated membership is not independent evidence.

### D08 — Research

21. Lab has 181 fields, 75 methods, and 3 properties; declarations cover costs, time, levels, benefits, slots, queues, and progress.
22. RESEARCH_LIMIT=260 and LAB_RUSH_GOLD_BOX_DISCOUNT≈0.015 are decoded candidates, not runtime-verified constants.

### D09 — Modules

23. The inventory contains 108 type records, including AssistModuleSlot, rarity, banner, and efficiency-related declarations. The complete JSON was recovered through the Git blob endpoint; the earlier raw-file access gap is no longer a reason to skip this domain.

### D10 — Cards and Masteries

24. Cards has 185 fields, 63 methods, and 8 properties; CardRegistry, CardDropRateData, and CardID are separate declarations. The domain contains 49 type records.

### D11 — Bots

25. BotType declares Flame, Thunder, Golden, Amplify, and Bot; AiState declares Attacking and Moving.
26. Bot exposes Active, Cooldown, Duration, BotMoveSpeed, and Synchronized properties. Slider formulas and state-transition behavior are not established by signatures alone.

### D12 — Guardians

27. Declarations include GuardianPresetData, BuddyModifierDetails, GuardianChips, GuardianPresetsUI, and GuildBuddyUI. Presets, chips, and buddy systems require separate claim subjects.

### D13 — Perks

28. Perks declares fields related to perk choices, auto-pick, level, and benefits; decoded candidates include WAVES_TO_PERK and threshold variants. Values need stronger evidence before canonical promotion.

### D14 — Relics

29. Relic declares 351 named entries besides None; the audit reports 350 relic IDs and a decoded NUM_RELICS=350 candidate.

### D15 — Vault

30. GRE includes VaultID, VaultManager, VaultConfig, VaultPlayerProgress, and Tech Tree declarations. Identity, configuration, and player progression are distinct subjects.

### D16 — Economy and Progression

31. The 137-type inventory includes CurrencyAudit, CurrencyTracker, DailyMissionManager, Calendar Event, and reward structures. These represent separate audit paths, not one undifferentiated currency system.

### D17–D18 — Formulas and Strategies

32. D17 includes DamageReductionResult, Enemy, Lab, and Bots; D18 includes BlackHoleController, DeathwaveController, GoldenTower, and GlobalPresetManager. These are structural maps, not executable formulas or verified strategies.

### D19–D20 — Version History and Experimental

33. D19 declares SaveLoad, VersionLockManager, BetaModuleConfig, and BetaModule; D20 declares DissonanceManager, DissonanceBoost, and remote-data fields. CURRENT_DATA_VERSION=35 is a decoded save-data candidate, not a game release version.

## D02 conflict and persistence state

The Fleet Thorns conflict remains open. GRE records:
- SDK 0.14.1: 85% resistance (source-specific, unverified against live behavior).
- Tower Hub: 85% resistance (last verified 2026-07-29).
- Fandom: 90% resistance (page includes a V27-era implementation disclaimer; exact revision unavailable).
- Reddit: a 90% comment from 2025-09.
- Official V28.3 patch notes: 15% effective and remaining-health basis; this is separate version context, not a selected resistance value.

Previously published canonical Fleet claims:
- CLM-D02-FLEET-001 through CLM-D02-FLEET-007.
- All EXTERNAL-UNVERIFIED.
- Prior publisher report: 7 created, 0 skipped, 0 rejected.
- Enemies count at current inspected GKB HEAD: 1,401; total canonical count: 5,263.
- CI run 46911256365 completed successfully. Canonical integrity audit PASSED_WITH_WARNINGS, with zero errors and 7,431 repository-wide warnings at that run. This is the recorded prior validation, not a newly run full validation in this inspection.

## Evidence limitations

- GRE metadata v39 does not identify a public game release.
- The source binary is not present in the inspected GRE tree; its recorded SHA-256 was not independently recomputed during this pass.
- The GRE exports contain declarations, signatures, offsets, and decoded candidates; they do not include executable method bodies/IL, a call graph, assets, or remote configuration sufficient to prove most runtime mechanics.
- SDK claims are supporting evidence only. The SDK enemy knowledge compartment explicitly says its enemy data was read from wiki on 2026-08-16; its statements are not independent official-game proof.
- Shared types across domain files are overlapping navigation views, not separate confirmations.
- Findings 1–33 are research/discovery findings. They are not 33 newly published canonical claims.

## Reconciliation disposition

- Keep source-specific Fleet Thorns values separately; do not select or average.
- Treat GRE metadata and decoded constants as structural/candidate evidence.
- Do not infer relationships such as GATES, SCALES, CAPS, or APPLIED_BEFORE from class co-occurrence alone.
- No schema changes, destructive actions, or changes to main were made.
- This report does not mark Domains 02–20 complete. Domain completion still requires claim-level reconciliation, source review, eligible publication, validation, and documented gaps.

## Next priority

Continue D02 with Fleet Thorns and remaining enemy evidence first, then reconcile and publish eligible D03 claims. For each domain, use the existing staging, duplicate guard, review, controlled preview, explicit publisher, and canonical validators. Keep unknown game versions and missing publication dates unknown.
