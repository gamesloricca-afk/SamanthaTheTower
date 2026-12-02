# Claim — CLM-D17-GRE-002

- Claim ID: `CLM-D17-GRE-002`
- Domain: `17 — Formulas and Calculations`
- Subject: `statsValueCalculator.declaredInterface`
- Claim type: OBJECTIVE
- Verification status: VERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/17_formulas_calculations.json`; `GRE/2/17_formulas_calculations.md`; `GRE/AUDIT/34_domain_17_formulas_calculations_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares `StatsValueCalculator` (#927) with eight methods and no fields or properties: two `GetStatValue` overloads, `GetCurrentRoundValue`, `GetBattleHistoryValue`, `GetNumericStatValue`, `GetCurrentRoundNumericValue`, `GetBattleHistoryNumericValue`, and `GetTierValue`.

## Evidence

- Type #927 is named `StatsValueCalculator`; the structural inventory records 0 fields, 8 methods, and 0 properties.
- The signatures distinguish formatted stat-value accessors from numeric-value accessors and current-round/history contexts.
- JSON blob SHA: `b6cc574abe109730d7140ca8525a8d14e071144a`.

## Limitations

- VERIFIED applies only to the declared type and method signatures.
- The signatures do not expose the implementation of any individual statistic, formula, rounding rule, display conversion, or calculation.
- Metadata format v39 is not a verified game release/build.
