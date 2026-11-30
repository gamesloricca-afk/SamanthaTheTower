# Claim — Bots manager Bot+, preset, and Synchronicity declarations

- Claim ID: `CLM-D11-GRE-003`
- Domain: `11 — Bots`
- Subject: Bots manager upgrade, Bot+, preset, and Synchronicity interface declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; declaration surface only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `Bots` (type #145) with 47 fields, 58 methods, and 7 properties. Its declaration surface includes bot-level and benefit accessors (`GetBotLevelUpCost`, `GetBotBenefit`, `LevelUpBot`); Bot+ accessors and operations (`GetBotPlusUpgradeCost`, `GetBotPlusUpgradeCostAtLevel`, `GetBotPlusBenefit`, `BotPlusUnlock`, `BotPlusLevelUp`); preset interfaces (`ApplyPresetWithCharge`, `CanApplyPresetForBattle`, `TryGetPresetLockedByMedalSpend`); and Synchronicity interfaces (`SynchronicityUpgrade`, `SynchronicityUnlock`, `FindSynchronicityLeadBot`, `GetSynchronicityLeadBotPosition`, `IsBotSynchronized`). It also declares correction/refund-named methods including `ApplyBotPlusCorrection` and `LockBotPlusAndRefund`. Related field names include `BOT_PLUS_UNLOCK_COST`, `WILDFIRE_DAMAGE_BOOST`, `SYNCHRONICITY_UNLOCK_COST`, `SYNCHRONICITY_UPGRADE_COSTS`, `BOT_BASE_PRESETS`, `BOT_MAX_PRESETS`, and preset/Synchronicity state members. This claim records names and interface declarations only; it does not assert decoded numeric values or the behavior implied by method names.

## Evidence

- `GRE/2/11_bots.json`, type #145, field records, method records, and property records.
- `GRE/2/11_bots.md`, Bots manager summary.
- `GRE/AUDIT/24_domain_11_bots_complete_type_inventory.md`, section 2, Bots controller.

## Limitations

- Some generic and collection parameter/return types remain unresolved in the metadata extract.
- No method bodies are included; costs, benefits, unlock prerequisites, preset restrictions, synchronization behavior, correction behavior, and refunds are not established.
- Field names such as `BOT_PLUS_UNLOCK_COST` and `SYNCHRONICITY_UNLOCK_COST` do not verify their decoded values or current effective prices.
- Remote configuration, save migration, and runtime state may affect effective behavior.
- GRE metadata format v39 is not a game release/build version.
