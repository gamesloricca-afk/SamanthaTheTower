# Claim — GRE Perks type #778 complete method-signature inventory

- Claim ID: `CLM-D13-GRE-016`
- Domain: `13 Perks`
- Subject: GRE Perks type #778 complete method-signature inventory
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata declarations only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-12-01
- Related records: `CLM-D13-GRE-002`, `CLM-D13-GRE-010`, `CLM-D13-GRE-014`

## Claim content

The GRE export contains 39 method declarations on Perks type #778. Their complete available metadata signatures, including method indices and unresolved type references, are:

- `#6821 get_PerkOptionQuantity():System.Int32`
- `#6822 get_LastWaveToPick():System.Int32`
- `#6823 get_NextWaveToPick():System.Int32`
- `#6824 get_AllPerksMaxed():System.Boolean`
- `#6825 Initialize():System.Void`
- `#6826 LanguageUpdate():System.Void`
- `#6827 LabUpdate():System.Void`
- `#6828 ResetPerks():System.Void`
- `#6829 UpdatePerksDescription(forNewPerk:System.Boolean):System.Void`
- `#6830 PerkBenefitUp(index:System.Int32, onlyOneLevel:UNRESOLVED_TYPE_REF#16131):System.Double`
- `#6831 PerkBenefitDown(index:System.Int32):System.Double`
- `#6832 PerksPanelOpen():System.Void`
- `#6833 PerksPanelClose():System.Void`
- `#6834 PerksPanelUpdate():System.Void`
- `#6835 FirstPerkChoicePanelOpen():System.Void`
- `#6836 TradeOffChoicePanelOpen():System.Void`
- `#6837 BanPerksPanelOpen():System.Void`
- `#6838 AutoPickPerksPanelOpen():System.Void`
- `#6839 ChoicesPerkPanelOpen():System.Void`
- `#6840 ChoicesPerkPanelClose():System.Void`
- `#6841 SetBannedPerksInAutoPickList():System.Void`
- `#6842 ChoicesPanelUpdate(type:ChoicesType):System.Void`
- `#6843 MainButtonUpdate():System.Void`
- `#6844 ApplyWaveBenefit(wave:System.Int32):System.Int32`
- `#6845 GetTotalWavesUntil(pickedCount:System.Int32):System.Int32`
- `#6846 ToggleAutoPickPerk():System.Void`
- `#6847 AutoPickPerk():System.Void`
- `#6848 AllUltimateWeaponsUnlocked():System.Boolean`
- `#6849 GetSeededRandomUWIndex():System.Int32`
- `#6850 AssignRandomUWByIndex(unlockedUWIndex:System.Int32):System.Void`
- `#6851 GetNewRandomPerks():System.Void`
- `#6852 ApplyStartTradeOff():System.Void`
- `#6853 SelectOption(option:System.Int32):System.Void`
- `#6854 SelectPerkInChoices(index:System.Int32):System.Void`
- `#6855 RemovePerkInSlot(slotIndex:System.Int32):System.Void`
- `#6856 AutoPickOrderUp(index:System.Int32):System.Void`
- `#6857 AutoPickOrderDown(index:System.Int32):System.Void`
- `#6858 CheckForPerksOnResumeRound():System.Void`
- `#6859 .ctor():System.Void`

## Evidence

- `GRE/2/13_perks.json`, type record #778, complete `methods` array and parameter records.
- GRE source blob SHA: `0dfbc592dec429c7ef46371d9c9a5e451a4fe5bc`; inspected `TestAccount` commit `d1918c66c4a2d88656800515ef648124816680ec`.

## Limitations

- GRE provides metadata declarations, not method bodies or IL.
- Member names and signatures do not establish implementation, call order, side effects, formulas, caps, or live-game behavior.
- Metadata format v39 is not a game release/build version.
- Unresolved parameter or return type references remain identified by metadata index and are not guessed.
- Signatures do not expose method bodies or prove that the methods execute in a particular game state.
