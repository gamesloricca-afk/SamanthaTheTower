# Claim — CLM-D16-GRE-006

- Claim ID: `CLM-D16-GRE-006`
- Domain: `16 — Economy and Progression`
- Subject: `economy.devPanelCurrencyTypes`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/16_economy_progression.json`; `GRE/2/16_economy_progression.md`; `GRE/AUDIT/33_domain_16_economy_progression_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export separately declares `DevPanelCurrencyTypes` (#269) with 17 fields and decoded candidates for development-panel labels including Cash, Coins, Gems, Stones, Medals, Cells, Keys, Tokens, Bits, TournamentTickets, ModuleTickets, Reroll, and equipment shard types.

## Evidence

- Type #269 is named `DevPanelCurrencyTypes` and has 17 fields in the GRE JSON export.
- The companion index records the development-panel label candidates and raw field metadata.
- JSON blob SHA: `d8aec98a2202730a667668940c1e7f090c016466`.

## Limitations

- Decoded values are marked `DECODED_CANDIDATE` and are not verified live-game values.
- The development-panel enum is a distinct source declaration and is not assumed to be identical to `CurrencyType` (#229).
- Metadata format v39 is not a verified game release/build.
