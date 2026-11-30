# Claim — UserBotData and UserSynchronicityData declarations

- Claim ID: `CLM-D11-GRE-004`
- Domain: `11 — Bots`
- Subject: UserBotData and UserSynchronicityData member declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; data-model declarations only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `UserBotData` (type #146) with six fields and six properties: `unlocked`, `active`, `levels`, `selectedLevels`, `plusUnlocked`, and `plusLevel`. It declares getter/setter members for those properties and a `Reset(isRespec: System.Boolean)` method. It also declares `UserSynchronicityData` (type #147) with a `synchronicityBots` field/property, getter/setter declarations, and a `Reset()` method. This records the data-model members present in the inspected metadata only.

## Evidence

- `GRE/2/11_bots.json`, type indices #146 and #147, fields, methods, and property records.
- `GRE/2/11_bots.md`, UserBotData and UserSynchronicityData summaries.
- `GRE/AUDIT/24_domain_11_bots_complete_type_inventory.md`, section 2, UserBotData and UserSynchronicityData.

## Limitations

- Collection types for level and Synchronicity data remain unresolved in this extract.
- These declarations do not establish save-file serialization, migration behavior, persistence timing, or player progression rules.
- The `Reset` method names do not establish what is reset or whether any resource refund occurs.
- GRE metadata format v39 is not a game release/build version.
