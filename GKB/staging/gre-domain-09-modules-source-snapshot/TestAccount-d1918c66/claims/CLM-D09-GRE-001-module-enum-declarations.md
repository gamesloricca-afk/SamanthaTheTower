# Claim — Module enum declarations and SDK rarity representation

- Claim ID: `CLM-D09-GRE-001`
- Domain: 09 — Modules
- Subject: Module type and rarity enum declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `ModuleType` (type #708) with `Cannon`, `Armor`, `Generator`, and `Core`; `EffectRarity` (type #709) with `Common`, `Rare`, `Epic`, `Legendary`, `Mythic`, and `Ancestral`; and `ModuleRarity` (type #710) with `None`, `Common`, `Rare`, `RarePlus`, `Epic`, `EpicPlus`, `Legendary`, `LegendaryPlus`, `Mythic`, `MythicPlus`, `Ancestral`, and `Ancestral1` through `Ancestral5`. The pinned TheTowerSDK 0.14.1 model represents 15 non-empty module rarity display labels and a 16-entry save enum including `None`; its display strings normalize plus-tier spellings.

## Evidence

- GRE source: `GRE/1/09_modules.md`, `ModuleType` (#708), `EffectRarity` (#709), and `ModuleRarity` (#710) sections; current JSON blob SHA `016cc346` as recorded in structural audit 39.
- GRE audit: `GRE/AUDIT/39_domain_09_modules_complete_structural_audit.md`, `Module identifiers and enum catalogs` section.
- SDK source: `src/data/modules/levels.ts`, `MODULE_RARITIES` and `MODULE_RARITY_LEVEL_CAPS`, pinned at TheTowerSDK commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK graph source: `src/knowledge/compartments/modules.ts`, `module.rarity` source-level representation; SDK version `0.14.1`.

## Limitations

- This verifies source declarations and SDK representation only; it does not prove current live-game runtime behavior.
- GRE decoded numeric enum assignments remain `DECODED_CANDIDATE` and are not promoted here.
- The SDK's 15 display labels and 16-entry save enum including `None` are different representations, not a conflict.
- No game release/build is established by GRE metadata format v39 or SDK package version 0.14.1.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
