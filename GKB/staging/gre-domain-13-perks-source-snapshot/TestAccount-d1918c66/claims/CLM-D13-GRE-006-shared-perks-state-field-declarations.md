# Claim — GRE shared Main and PlayerData Perks field declarations

- Claim ID: `CLM-D13-GRE-006`
- Domain: `Perks`
- Subject: GRE shared Main and PlayerData Perks field declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped field declarations only)`
- Game version/build: `UNKNOWN`
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The shared Main type (#618) declares a field named `perks`. The shared PlayerData type (#873) includes the Perks-related field names `firstPerkIndex`, `firstTradeOffPerkIndex`, `bannedPerksIndex`, `autoPickPerk`, `perkLevel`, `perksPickedCount`, and `perksPicked`.

## Evidence

GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md section 7 identifies Main (#618) and PlayerData (#873) as shared cross-domain types and lists the corresponding field names. The JSON export contains the underlying type records.

## Limitations

- Main and PlayerData are shared cross-domain declarations, not Perks-exclusive types.
- Field names do not establish persistence semantics, exact save layout, serialization, update timing, or runtime behavior.
- No save-format or method-body interpretation is inferred.
- Metadata format v39 is not a game release/build version.
