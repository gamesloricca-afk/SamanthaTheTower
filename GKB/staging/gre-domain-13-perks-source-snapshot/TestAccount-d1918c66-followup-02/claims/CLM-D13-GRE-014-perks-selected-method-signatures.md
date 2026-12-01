# Claim — GRE Perks selected choice and auto-pick method signatures

- Claim ID: `CLM-D13-GRE-014`
- Domain: `Perks`
- Subject: GRE Perks type #778 selected choice and auto-pick method signatures
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata signatures only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE metadata records these selected method signatures on Perks type #778: `UpdatePerksDescription(forNewPerk:System.Boolean):System.Void`; `ChoicesPanelUpdate(type:ChoicesType):System.Void`; `AssignRandomUWByIndex(unlockedUWIndex:System.Int32):System.Void`; `SelectOption(option:System.Int32):System.Void`; `SelectPerkInChoices(index:System.Int32):System.Void`; `RemovePerkInSlot(slotIndex:System.Int32):System.Void`; `AutoPickOrderUp(index:System.Int32):System.Void`; and `AutoPickOrderDown(index:System.Int32):System.Void`.

## Evidence

- `GRE/2/13_perks.json`, type record #778 methods array and parameter records.
- `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md`, Perks class declaration and declared methods sections.

## Limitations

- Method signatures and names do not reveal method bodies, side effects, call order, or runtime behavior.
- These are selected signatures, not a complete signature inventory for all 39 methods.
- Metadata format v39 is not a game release/build version.
