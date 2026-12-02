# Claim — CLM-D16-GRE-004

- Claim ID: `CLM-D16-GRE-004`
- Domain: `16 — Economy and Progression`
- Subject: `economy.currencyCounterEnums`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/16_economy_progression.json`; `GRE/2/16_economy_progression.md`; `GRE/AUDIT/33_domain_16_economy_progression_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export records decoded enum candidates `Earn=0` and `Spend=1` for `CurrencyChangeType` (#226), and `Earned=0`, `Bought=1`, `SpentRefund=2`, and `None=3` for `LifetimeCounter` (#223).

## Evidence

- `CurrencyChangeType` (#226) has 3 fields, including the backing field and two named candidates.
- `LifetimeCounter` (#223) has 5 fields, including the backing field and four named candidates.
- The companion index marks the decoded values as `DECODED_CANDIDATE`.
- JSON blob SHA: `d8aec98a2202730a667668940c1e7f090c016466`.

## Limitations

- These numeric assignments are source-level decoded candidates, not verified live-game values or proof of currency-accounting behavior.
- The export does not include the implementations that consume these enums.
- Metadata format v39 is not a verified game release/build.
