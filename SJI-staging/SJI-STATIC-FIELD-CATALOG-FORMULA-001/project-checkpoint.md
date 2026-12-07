# Project Checkpoint

**Task:** SJI-STATIC-FIELD-CATALOG-FORMULA-001  
**Status:** Static pass completed; unresolved mappings remain OPEN  
**Last updated:** 2026-12-07

## Verified
- TowerSDK baseline 0.14.1 / commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- Source-level raw keys and typed contracts for Lifetime, Bots, UW/UW+, Cards, Workshop, Modules, Battle History.
- Bot level save/display permutation and bot-specific stat order/caps.
- UW 3-stat-per-slot layout and chart-index lookup.
- Module primary/assist category order and positional effect/lock behavior.
- Assist substat efficiency equation/caps and target-specific UW formula examples.
- Ten synthetic section cases documented; static registry validation 6/6 PASS.

## Open
- Current balances for Lifetime Resources.
- Exact Tourney and Guardian preset selection.
- Min Range card preset index/slot assignment.
- Workshop+ mapping.
- Full Core→UW and module→Workshop target maps/formulas.
- Tournament rank/league/latest result mapping.
- Full synthetic ten-section report assembly.

## Guardrails
- Live test deferred by owner; no live execution attempted.
- No player JSON/data added to repository.
- No code/runtime implementation changed.
- Samantha remains NOT OPERATIONAL.


## 2026-12-07 — Mapping closure checkpoint

The latest source-only review narrows the unresolved items:

**Verified:** Cards preset positional contract; Workshop base/preset reader structure and five-snapshot limit; thirteen target-specific Core→UW formula behaviors; Workshop unit/refusal behavior; canonical battle-history normalization.

**Closed as unsupported by the inspected contract (not replaced by guessed mappings):** current balances are not exposed by the Lifetime reader; Min Range is not a semantic preset label in the Cards reader.

**Still OPEN:** current balance source, Tournament/Guardian selector, account Min Range semantic resolution, Workshop+, complete Core effect-ID crosswalk, complete module→Workshop effect crosswalk, Tournament rank/league/latest result source.

**Next gate:** full synthetic ten-section assembly remains blocked until those source mappings are resolved. Live test remains deferred. No runtime or player data changes. Samantha remains NOT OPERATIONAL.


## 2026-12-07 — Consumer/catalog tracing checkpoint

Newly verified: schema-level current balance field names; `tournamentPreset` selector existence; IDS named Cards preset parser; IDS Workshop+ parser; module effect-ID→cluster→label/category/rarity resolver; Tournament current league schema fields.

Still blocked: report extractor integration for balances; mapping Tournament selector to global/domain preset and a Guardian selector; account-specific Min Range and WS+ preset resolution; all Core effect→consumer formula paths; non-Core module→Workshop contribution formulas; typed Tournament Records rank/latest-result interpretation.

No player IDS or save was used. No report assembly/live test executed. Samantha remains NOT OPERATIONAL.



## 2026-12-07 — Consolidated checkpoint (latest)

### Verified
- Pinned TowerSDK 0.14.1 schema contains current-balance fields `coins`, `cash`, `gems`, `stones`, `cells`, `keys`, `medals`, and `tokens`; module reroll currency and shard balances are distinct.
- `tournamentPreset:int` exists; full consumer/index mapping not yet proven.
- IDS parser provides named Cards preset rows and ordered slots; Min Range requires account IDS data.
- IDS parser provides Workshop+ (`WS+`) enhancement rows and preset names; this is not evidence of a save-root WS+ reader.
- Module effect ID resolves through catalog row and cluster index to label/category/rarity; this does not by itself prove final gameplay formulas.
- Tournament schema includes `leagueID`, `highestLeague`, `lastAttempt`, and `tournamentRecords`; inner result/rank interpretation remains unverified.
- Earlier formula, typed-reader, positional, and Workshop scaling findings remain as documented in the reconciliation registers.

### Still open
- SJI report extractor consumption of current balances.
- Tournament preset → global/domain loadout consumer and Guardian selector.
- Account-specific Min Range and Workshop+ preset resolution.
- Complete Core effect→consumer→formula coverage.
- Complete non-Core module→Workshop contribution mapping.
- Typed Tournament Records rank/latest-result reader.
- Full synthetic ten-section report assembly.

### Execution boundaries
- Ten synthetic case registry: 6/6 structural assertions PASS only.
- Full report assembly: NOT RUN.
- Live attachment/report acceptance: DEFERRED BY OWNER, NOT PASS.
- No player data published; no runtime/parser/SDK implementation changed.
- Samantha remains NOT OPERATIONAL.
