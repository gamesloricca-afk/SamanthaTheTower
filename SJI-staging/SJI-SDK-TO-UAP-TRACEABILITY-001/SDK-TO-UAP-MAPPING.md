# SDK → UAP Section Mapping

**Baseline:** TowerSDK 0.14.1 · source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**UAP contract:** `AUDIT/UAP-OUTPUT-PRESENTATION-CONTRACT-2026-12-05.md`  
**Runner:** `SJI-staging/SJI-SDK-UPLOADED-JSON-EXTRACTION-001/run-sdk-extraction.mjs`  
**Method:** Static source/documentation trace plus structural inspection of the already-published raw extraction artifact. No account values are reproduced.

## Evidence labels

- **ROOT** — raw field is present in `sdkRoot`; presence alone does not prove semantic interpretation.
- **TYPED-7** — returned by one of the seven typed extractors currently invoked by the runner.
- **SDK-CATALOG** — needs a version-matched SDK catalog, enum, index resolver, or metadata lookup.
- **DERIVED** — calculated by Samantha or an SJI calculation function; not a directly returned SDK value.
- **MANUAL** — player-declared or conversational input; not SDK-derived.
- **GAP** — no complete field-to-section/consumer/semantic acceptance trace found.
- **NOT-IN-RUNNER** — a reader or source-level domain may exist in SDK documentation, but is not included in the current runner's seven `extracts`.

## Envelope boundary

The raw extraction contract fixes these envelope keys:

| Envelope path | Meaning | Classification |
|---|---|---|
| `sdk.name`, `sdk.version` | SDK identity/version | ROOT metadata |
| `source.format`, `source.byteLength` | Input format and byte length | ROOT metadata |
| `compatibilityStatus` | SDK compatibility declaration | ROOT metadata |
| `sourceAuthority` | Authority declaration | ROOT metadata |
| `sdkRoot.*` | Normalized SDK save root | ROOT |
| `extracts.workshop` | Workshop and enhancement extraction | TYPED-7 |
| `extracts.modules` | Module extraction | TYPED-7 |
| `extracts.cards` | Card extraction | TYPED-7 |
| `extracts.labs` | Lab/research extraction | TYPED-7 |
| `extracts.perks` | Perk choices extraction | TYPED-7 |
| `extracts.relics` | Relic extraction | TYPED-7 |
| `extracts.battleHistory` | Battle-history array | TYPED-7 |

The runner's current package-mode extractor map invokes exactly those seven functions. The pinned structural contract expects exactly those seven names. The 456 root-field count is a property of the one retained test artifact, not a universal SDK schema requirement or semantic coverage metric.

## Sixteen-section traceability matrix

| # | UAP section | Source candidates and exact observed field/domain names | Transformation / interpretation needed | Current assessment |
|---:|---|---|---|---|
| 1 | Account Overview | Envelope `sdk`, `source`, `compatibilityStatus`, `sourceAuthority`; root `exportVersion`, `exportedAt`, `versionNumber`, `dataVersion`, `playTime`, `userName`, `avatarId`; `playerID` exists but is sensitive | Select safe account label and export metadata; never expose private account identifiers by default. Distinguish export format version, game/save version indicators, and SDK version. | **ROOT / PARTIAL.** Metadata is present in the raw envelope/root. No complete 16-section account-overview composer or privacy-reviewed field projection was demonstrated. |
| 2 | Progression & Economy | Root `currentTier`, `highestWaveThisTier`, `upgradeTierUnlocked`, `highestWavePerTierThisCycle`; balances `coins`, `cash`, `gems`, `stones`, `medals`, `cells`, `keys`, `tokens`, `bits`; lifetime candidates `totalCoinsEarned`, `totalCashEarned`, `totalGemsEarned`, `totalStonesEarned`, `totalMedalsEarned`, `totalCellsEarned_v2`, `totalKeysEarned`, `totalTokensEarned`, `totalBitsEarned` | Match current balance against lifetime-earned/spent counters; preserve currency variants and schema fallbacks. Resolve tier-array index semantics and units. | **ROOT / PARTIAL.** Root balance/progression fields are identified. The lifetime reader has source-level support for selected totals. Report consumption and complete semantic/index validation remain open. Never substitute a lifetime total for current balance. |
| 3 | Workshop & Enhancements | `extracts.workshop.meta`, `active`, `presets`, `workshopStatCount`, `enhancementStatCount`; root `upgradeWorkshopLevel`, `upgradeWorkshopDefenseLevel`, `upgradeWorkshopUtilityLevel`, `enhancementLevel`, `enhancementDefenseLevel`, `enhancementUtilityLevel`, and preset counterparts | Resolve category/position through matching Workshop catalog; distinguish base Workshop, in-run upgrades, enhancements, each saved preset, and Workshop+; verify current preset selector. | **TYPED-7 + ROOT / PARTIAL.** Base Workshop and Enhancement structures are typed. Workshop+ and account-specific preset selection/content are not fully closed. |
| 4 | Research & Labs | `extracts.labs`: `researches`, `activeQueue`, `favoriteLabs`, `labsUnlocked`, `researchesComplete`, `totalCoinsSpentOnResearch`; root `researchLevel`, `labLevel`, `labResearchInt`, `labActiveBool`, `labSpeedUpSpeed`, `labSpeedUpRemainingSeconds`, `researchPercentComplete`, `researchCompleteDate`, `completedLabs`, `favoriteLabs` | Resolve research IDs and array positions against the exact SDK/catalog version; distinguish complete, active, queued, favorite, maxed, hidden/unnamed and unsupported records. | **TYPED-7 + ROOT / PARTIAL.** Typed Labs extractor exists. Complete account field-to-catalog mapping and version compatibility are not established by structural extraction alone. |
| 5 | Ultimate Weapons | Root `ultimateWeaponsSystemUnlocked`, `ultimateWeaponLevel`, `ultimateWeaponSelectedLevel`, `ultimateWeaponUnlocked`, `ultimateWeaponOn`, plus `spotlightSmartMissilesOff`, `poisonSwampStunOff`; SDK catalog `ULTIMATE_WEAPON_IMPORT_CATALOG` documented in field reconciliation | Resolve save index to weapon identity; interpret three base-stat level indices per slot through weapon-specific stat ladders; separate permanent unlock, current activation, and temporary run effects. | **ROOT + SDK-CATALOG / PARTIAL.** Root keys and catalog route are documented. The current runner does not include a UW typed result in its seven `extracts`; complete rendered account output not demonstrated. |
| 6 | Cards & Masteries | `extracts.cards`: `cards`, `equippedCards`, `presetNames`, `presetSlots`, `currentPreset`; root `cardLevel`, `cardCount`, `cardUnlocked`, `cardMasteryUnlocked`, `cardActive`, `slotsUnlocked`, `slotPresetCardAssignedBool`, `slotPresetCardInt`, `presetName` | Resolve card IDs through card catalog; distinguish owned/unlocked/equipped/mastery; resolve the exact named preset's slot assignment and account-specific Min Range preset. | **TYPED-7 + SDK-CATALOG / PARTIAL.** Typed card extraction exists. Staging docs explicitly state Min Range cannot be inferred from a label or index without the actual saved preset rows. |
| 7 | Modules & Equipment | `extracts.modules`: `shards`, `equipped`, `inventory`; root `moduleEquipped`, `assistModuleSlots`, `assistModulesAvailable`, `modulePresets`, `currentModulePreset`, `slotLevels`, `slotCoinsSpent`, `slotShardsSpent`, module shard and reroll-currency keys | Resolve module identity/GUID and category; map Primary and Assist slot order; decode effect IDs through module effect catalog; pair each effect with lock state by positional index; retain empty slots. | **TYPED-7 + SDK-CATALOG / PARTIAL.** Module extractor and effect-ID resolver are documented. Full selected Tournament preset resolution and all effect-to-consumer formulas remain open. |
| 8 | Guardians & Chips | Root `guardianSlotsUnlocked`, `guardianChipSlot`, `guardianChipUnlocked`, `guardianChipLevel`, `guardianSkinIndex`, `guardianUnlocked`, `guardianSkinUnlocked`, `guardianPresets`, `currentGuardianPreset`; battle counters include `totalDamageByGuardian`, `totalCoinsByGuardian`, `totalCatchesByGuardian` | Resolve chip/skin IDs and preset semantics; distinguish saved preset, unlocked/usable state, selected preset, chip slot and level. | **ROOT / GAP.** Root fields are visible in the retained structural key inventory. Guardian Tournament selector/consumer mapping is explicitly open in the static reconciliation. No Guardian typed result is present in the runner's seven-domain envelope. |
| 9 | Bots | Root `currentBotPreset`, `botPresetName`, `flameBotPresets`, `thunderBotPresets`, `goldenBotPresets`, `amplifyBotPresets`, `botBotPresets`, `synchronicityUnlocked`, `synchronicityLevel`, `synchronicityPresets`; SDK documentation references `BotsSaveExtract`, `BOT_UPGRADES_DATA`, `BOT_IMPORT_CATALOG` | Resolve bot identity and each bot's own stat order/value ladder/cap; remap save order `[secondary, range, cooldown, primary]` to display order; handle Bot+ index order separately; resolve named preset. | **ROOT + SDK-CATALOG + NOT-IN-RUNNER / PARTIAL.** Bot reader/catalog contracts are documented in the field reconciliation, but the current runner does not invoke a Bots extractor or include `extracts.bots`. Preset/Guardian selector semantics remain open. |
| 10 | Perks | `extracts.perks`: `bannedIndices`, `firstPerkIndex`, `firstTradeOffPerkIndex`, `autoPickPerk`, `autoPickOrder`; root `perkLevel`, `perksPickedCount`, `perksPicked`, `bannedPerksIndex`, `autoPickPerk`, `autoPickOrder` | Resolve perk IDs/indexes with the pinned perk catalog; distinguish settings/auto-pick order from perks actually selected in a historical run. | **TYPED-7 + ROOT / PARTIAL.** Settings/choice extractor exists. Run-specific interpretation must use actual run evidence; availability or ban lists alone do not prove which random perk/UW was granted. |
| 11 | Relics | `extracts.relics`: `relics`, `profileRelicIndices`, `unlockedCount`; root `profileRelics`, `relicsUnlocked`, `trackAvailable` | Resolve relic identity and unlock/track status with version-matched catalog; separate unlocked relics from selected profile relics. | **TYPED-7 + ROOT / PARTIAL.** Typed extractor exists. Exact mapping/version support and final presentation remain distinct from structural validation. |
| 12 | Milestones & Unlocks | Root `milestonesPremiumUnlocked`, `milestonesRewardClaimed`, `milestonesRewardPremiumClaimed`, `upgradeTierUnlocked`, `upgradeDefenseTierUnlocked`, `upgradeUtilityTierUnlocked`, `towerUnlocked`, `backgroundUnlocked`, `menuUnlocked`, `profileBannerUnlocked`, `ultimateWeaponsSystemUnlocked`, `guardianUnlocked`, `relicsUnlocked` | Resolve each unlock family against its own catalog; distinguish unlocked, claimed, available, selected, and usable states. | **ROOT + SDK-CATALOG / GAP.** Raw fields are present. A single typed milestones/unlocks extractor is not part of the current seven-domain runner; complete catalog/consumer map is not established. |
| 13 | Tournament & Battle Records | `extracts.battleHistory`; root `battleHistory`, `tournamentRecords`, `leagueID`, `highestLeague`, `tournamentNumber`, `tournamentJoined`, `playing`, `lastGuildSeason`; Battle History normalization fields include `realTime` / `realTimeThisRound` / `gameplayTimeThisRound`, `coinsEarned` / `coinsEarnedThisRound`, `cellsEarned` / `cellsEarnedThisRound`, `totalEnemies` / `totalEnemiesDestroyedThisRound` | Normalize history records; classify tournament vs farming; sort by date only when timestamps are complete; derive CPH separately. Tournament rank/league/latest-result inner schema requires its own reader/catalog. | **TYPED-7 for Battle History; ROOT / GAP for Tournament Results.** SJI adapter maps Battle History and coins. Tournament record/rank semantics remain open; do not infer rank from Battle History or league fields alone. |
| 14 | Data Quality & Coverage | Envelope metadata; extractor warning arrays; typed counts; field-presence/type checks; `compatibilityStatus`; `sourceAuthority`; raw root key inventory | Count only what was actually inspected/mapped/validated. Separate structural validity, field presence, semantic mapping, game-version compatibility, and section coverage. | **PARTIAL.** Structural contract and synthetic presentation cases exist. They do not measure live semantic coverage or certify all 16 sections. The root-key count is not a coverage score. |
| 15 | Unmapped / Candidate Identifiers | Raw indices/IDs from root and extractor arrays; SDK catalogs and TestAccount GRE reference declarations | Resolve exact ID against matching version/source; preserve raw ID and mapping status: VERIFIED, DECODED_CANDIDATE, UNMAPPED, VERSION_UNCONFIRMED. | **CATALOG-DEPENDENT / PARTIAL.** Presentation rules and synthetic cases are tested. No complete per-field identifier ledger across all 16 sections is demonstrated. |
| 16 | Provenance & Reader Metadata | Envelope SDK/source/compatibility/authority; pinned SDK source commit; runner method; SJI adapter evidenceSources for limited Battle History/account facts | Retain source snapshot, reader method, SDK version/commit, exact raw path/type, catalog source/version, mapping status, transformations/formulas, and any user-declared inputs. | **PARTIAL.** Envelope provenance is present. The SJI account adapter creates explicit evidenceSources for Battle History/Coins, but this is not a complete field-level provenance ledger for every UAP value. |

## Important derived fields — not raw SDK values

SJI's `calculateFarmingEconomy()` computes `coinsPerHour = coinsEarned / realTimeSeconds * 3600`, then descriptive statistics such as median, mean, and recent-run mean. `buildDecisionAccountContext()` emits `coins_per_hour` and `coins_per_hour_10_run` as derived facts with provenance/sample metadata. These are **SJI-derived**, not direct TowerSDK fields.

The SDK source documents Assist substat efficiency and selected Core→UW parameter formulas. Formula documentation explicitly says a decoded substat display value is not itself the final effective contribution. Complete Core effect-ID→target mapping and Module→Workshop target/formula coverage remain open.

## Cross-contract discrepancy

There are three distinct structures:

- AUDIT UAP presentation contract: **16 sections**.
- SJI protocol logical UAP: **18 areas** (including Account Identity/Scope, Game Version/Save Schema, Validation Report, and Missing/Unknown/Unsupported/Conflicting Information as separate areas).
- SJI Player Report v1.1.0: **10 sections** with a specific player-facing layout.

No approved one-to-one schema reconciliation was found in this read-only pass. Keep them distinct until a separately authorized reconciliation resolves ownership, section mapping, and output acceptance.

## Interpretation

The SDK is the origin of the raw envelope and its returned typed domains. It is not accurate to say the 16-section UAP is wholly emitted by the SDK. The 16-section UAP is a presentation artifact that may combine ROOT, TYPED-7, SDK-CATALOG, DERIVED, and MANUAL evidence, with explicit gaps.


## 2026-12-10 — SDK reader inventory and staged SJI alignment

The pinned SDK `src/save/index.ts` exposes more than the seven functions in the original browser runner. The staging inventory identifies 17 public root-reader/helper functions relevant to account, progression, and run context. In particular, Bots, Guardians, and Ultimate Weapons have implemented typed readers: `readBotsFromSaveRoot`, `readGuardiansFromSaveRoot`, and `readUltimateWeaponsFromSaveRoot`.

A staging bridge is now present in `sji-sdk-reader-bridge.mjs`. It orchestrates the 17 reader exports through dependency injection, preserves the original `sdkRoot`, and records per-reader states (`read`, `empty`, `no_data`, `unavailable`, `error`). Its Battle History adapter consumes SDK-normalized `listImportableBattleRuns` rows and delegates duration decoding to SDK `readDurationSecondsFromSave`, instead of duplicating the SDK duration heuristic.

Synthetic tests cover all reader bindings, Bots/Guardians/UW inclusion, null-vs-empty-vs-unavailable states, reader failure isolation, Battle History field normalization handoff, duration delegation, run classification, zero preservation, and fail-closed input conditions. Local Node.js test execution: 7/7 PASS.

**Not yet complete:** the existing `SJI-BROWSER-BUNDLE-001/sji-towersdk-browser.mjs` entrypoint still invokes the original seven readers and does not import this bridge. No file outside this task folder was changed. The bridge is a staged implementation component; SDK-backed bundle build, browser runtime wiring, account-evidence adapter replacement, and real-export acceptance remain open.
