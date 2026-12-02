# Claim — CLM-D16-GRE-002

- Claim ID: `CLM-D16-GRE-002`
- Domain: `16 — Economy and Progression`
- Subject: `economy.currencyTypeEnum`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/16_economy_progression.json`; `GRE/2/16_economy_progression.md`; `GRE/AUDIT/33_domain_16_economy_progression_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares `CurrencyType` (#229) with 13 fields: one enum backing field and 12 named currency candidates, with decoded candidate values `None=0`, `Coin=1`, `Gem=2`, `Stone=3`, `Medal=4`, `Ticket=5`, `Ad=6`, `ModuleTicket=7`, `Cell=8`, `Key=9`, `Tokens=10`, and `Bits=11`.

## Evidence

- The `CurrencyType` (#229) type record has 13 fields.
- The companion index records the 12 named entries and decoded candidate values 0–11.
- JSON blob SHA: `d8aec98a2202730a667668940c1e7f090c016466`.

## Limitations

- Numeric assignments are marked `DECODED_CANDIDATE`; this preserves the decoded source representation and does not promote them to verified live-game behavior.
- The SDK knowledge graph separately reports `currency.definitionCount=10` in `CLM-D16-SDK-048`. The GRE enum count and SDK definition count are retained as source-scoped observations; their scopes are not assumed equivalent and no winner is selected.
- `DevPanelCurrencyTypes` (#269) is a separate development-panel declaration and is not silently merged with `CurrencyType`.
- Metadata format v39 is not a verified game release/build.
