# Claim — GRE Perks method-name inventory

- Claim ID: `CLM-D13-GRE-010`
- Domain: `Perks`
- Subject: GRE Perks type #778 declared method-name inventory
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata declarations only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE export lists 39 method declarations for Perks type #778. The declared names, grouped by their names in the metadata, are:

- Accessors: `get_PerkOptionQuantity`, `get_LastWaveToPick`, `get_NextWaveToPick`, `get_AllPerksMaxed`.
- Setup and panel methods: `Initialize`, `LanguageUpdate`, `LabUpdate`, `ResetPerks`, `UpdatePerksDescription`, `PerksPanelOpen`, `PerksPanelClose`, `PerksPanelUpdate`.
- Choice-panel methods: `FirstPerkChoicePanelOpen`, `TradeOffChoicePanelOpen`, `BanPerksPanelOpen`, `AutoPickPerksPanelOpen`, `ChoicesPerkPanelOpen`, `ChoicesPerkPanelClose`, `SetBannedPerksInAutoPickList`, `ChoicesPanelUpdate`, `MainButtonUpdate`.
- Benefit, wave, and selection names: `PerkBenefitUp`, `PerkBenefitDown`, `ApplyWaveBenefit`, `GetTotalWavesUntil`, `GetNewRandomPerks`, `ApplyStartTradeOff`, `SelectOption`, `SelectPerkInChoices`, `RemovePerkInSlot`.
- Auto-pick and Ultimate Weapon selection names: `ToggleAutoPickPerk`, `AutoPickPerk`, `AllUltimateWeaponsUnlocked`, `GetSeededRandomUWIndex`, `AssignRandomUWByIndex`, `AutoPickOrderUp`, `AutoPickOrderDown`.
- Resume and constructor: `CheckForPerksOnResumeRound`, `.ctor`.

## Evidence

- `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md`, section “Perks class declaration”, declared methods list.
- `GRE/2/13_perks.json`, type record #778 methods array (39 entries).

## Limitations

- The group labels above are descriptive groupings of method names, not verified functional classifications.
- Method names do not establish implementation, call order, formula, side effects, or live-game behavior.
- The export contains metadata declarations, not method bodies or IL.
- Metadata format v39 is not a game release/build version.
