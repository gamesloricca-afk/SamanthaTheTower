# Project Changelog

## 2026-12-07 — SJI-STATIC-FIELD-CATALOG-FORMULA-001
- Added source-bound field/catalog reconciliation for all ten report sections.
- Recorded exact inspected raw save keys and typed SDK contracts where verified.
- Recorded bot level permutation, UW slot stride/chart-index semantics, card/workshop/module positional rules, battle-history normalization, Assist efficiency formula/caps, parameter-specific UW formula examples, and Workshop unit caveats.
- Added ten synthetic report-section cases and executed six static structural assertions; 6/6 PASS.
- Full synthetic report assembly and live execution were not performed.
- No runtime, parser, player data, or live test changes.
- Remaining gaps explicitly marked OPEN/PARTIAL.


## 2026-12-07 — Mapping closure review
- Rechecked pinned TowerSDK 0.14.1 Lifetime, Cards, Workshop, battle-history, Core→UW formula, and Workshop-value sources.
- Confirmed Lifetime reader maps cumulative earned counters only; current balances are not exposed by that reader.
- Confirmed Cards preset slot assignment is positional and gated by `slotPresetCardAssignedBool`; Min Range semantic preset index is not defined by the SDK reader.
- Confirmed Workshop reader's five-preset base/enhancement structure; Workshop+ source remains unlocated.
- Documented thirteen target-specific Core→UW formula behaviors and retained OPEN status for complete effect-ID mapping.
- Verified Workshop unit scales/refusal behavior; retained OPEN status for complete module-effect target mapping.
- Confirmed battle-history canonicalization does not establish Tournament rank/league/latest result.
- Full ten-section synthetic assembly remains blocked; no live test or player data used.



## 2026-12-07 — Consumer/catalog trace status update
- Extended the source review beyond the initially inspected readers into player-data schema, IDS parsers, module effect resolver/catalog, and Tournament schema fields.
- Verified current-balance field identities at schema level: `coins`, `cash`, `gems`, `stones`, `cells`, `keys`, `medals`, `tokens`; module reroll currency and module shard balances are separate.
- Verified `tournamentPreset:int` exists, but not its complete global/domain consumer chain or a Guardian selector.
- Verified IDS named Cards preset rows and Workshop+ (`WS+`) enhancement parsing. Account-specific Min Range/WS+ selection remains data-dependent.
- Verified module effect ID → catalog row → clusterIndex → label/category/rarity. Full effect-to-consumer formulas remain incomplete.
- Verified Tournament schema candidates `leagueID`, `highestLeague`, `lastAttempt`, `tournamentRecords`; typed rank/latest-result parsing remains open.
- Supersedes earlier broad statements that current balance source, Workshop+ parser, and Core target identity were entirely unlocated: schema/IDS/catalog-level evidence now exists, while report integration and full formula/consumer contracts remain open.
- No report assembly, runtime test, live test, or player-data use. Samantha remains NOT OPERATIONAL.
