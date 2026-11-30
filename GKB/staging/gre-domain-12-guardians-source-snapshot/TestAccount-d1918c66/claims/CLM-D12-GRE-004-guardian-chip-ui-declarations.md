# Claim — Guardian chip, slot, and respec UI declarations

- Claim ID: `CLM-D12-GRE-004`
- Domain: Guardians
- Subject: Guardian chip, slot, modifier, and respec UI declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; UI declaration surface only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares several Guardian UI/controller types:

- `BuddyModifierDetails` (type #401): 14 fields, 12 methods, and 3 properties; fields include chip name/description/icon/warning, button names/values/costs, a `dropTable`, row labels/values, and selected chip index. Reviewed methods include `OnOpen(chipIndex: System.Int32)`, `UpdateDropTable()`, `UpdateChipDetails()`, and `Button_UpgradeChip(buttonIndex: System.Int32)`.
- `ChipTileUI` (type #408): 8 fields and 10 methods, including `SetUnlocked`, `SetTileInfo`, `SetName`, `SetIcon`, `ToggleCheckmark`, `ToggleNotification`, and `AddButtonListener`.
- `GuildBuddySlotUI` (type #420): 9 fields and 8 methods, including `SetEquippedName`, `SetEquippedIcon`, `SetEquipped`, `SetUnequipped`, `SetLocked`, and `SetUnlockable(coinCost: System.String, isButtonInteractable: System.Boolean)`.
- `GuildBuddyUI` (type #422): 10 fields, 14 methods, and 4 properties; reviewed methods include `Button_UnlockGuardian`, `Button_EquipChip`, `Button_UnequipSlot`, `Button_BuyChipSlot`, `Button_UpgradeChip`, and `DoSlotUnlock`.
- `RespecGuardianUI` (type #853): 7 fields, 3 methods, and one `Main` property; it declares `RespecGuardianPanelOpen()`.

## Evidence

- `GRE/2/12_guardians.json`, type indices #401, #408, #420, #422, and #853.
- `GRE/AUDIT/25_domain_12_guardians_initial_audit.md`, sections 2, BuddyModifierDetails, ChipTileUI, GuildBuddySlotUI, GuildBuddyUI, and RespecGuardianUI.
- `GRE/AUDIT/26_domain_12_guardians_ui_and_generated_records.md`, section 1, resolved UI and interaction signatures.

## Limitations

- These are UI/controller declarations, not proof of chip effect logic or player-facing behavior.
- The parameter name `coinCost` does not independently verify the resource charged or any cost amount.
- The `dropTable` field and row-value names do not establish drop probabilities or reward tables.
- The `GUARDIAN_UNLOCK_COST` field has a decoded candidate value of 200; this claim does not assert that value or a live unlock price.
- GRE metadata format v39 is not a game release/build version.
