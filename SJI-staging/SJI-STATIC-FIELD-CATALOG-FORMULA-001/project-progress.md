# Project Progress

## Completed in this task
- [x] Inspected report standard, mapping procedure, calculation rules, SDK parity findings, module crosswalk audit, and pinned SDK source.
- [x] Reconciled source keys and typed output contracts for report sections.
- [x] Reconciled catalog/index and positional ordering constraints.
- [x] Reconciled Assist substat efficiency formula and separated multiplier efficiency.
- [x] Recorded parameter-specific UW formulas and Workshop unit caveats.
- [x] Authored ten synthetic report-section cases.
- [x] Executed static structural validation of the synthetic case registry: 6/6 assertions PASS.
- [x] Recorded unresolved mappings rather than filling gaps by inference.

## Remaining work
- [ ] Close current-balance mappings.
- [ ] Close Tourney and Guardian preset selection.
- [ ] Resolve Min Range preset contents.
- [ ] Close Workshop+ source mapping.
- [ ] Complete Core→UW target formula map.
- [ ] Complete module→Workshop supported target map.
- [ ] Reconcile tournament result history.
- [ ] Execute full synthetic ten-section report assembly validation.
- [ ] Run live attachment/report acceptance only if owner reverses the current deferral.

## Current status
Static field/catalog/formula reconciliation: **PARTIAL — static pass complete, mappings still open**.  
Synthetic case registry: **6/6 structural assertions PASS; report assembly not executed**.  
Samantha: **NOT OPERATIONAL**.


## 2026-12-07 — Mapping closure review
- [x] Rechecked Lifetime reader and confirmed it exposes cumulative earned counters, not current balances.
- [x] Rechecked Cards reader: assigned preset slots resolve by preset/slot index and assignment flag; no Min Range semantic index is defined.
- [x] Rechecked Workshop reader: active/preset base levels and enhancement matrices; five preset snapshots; no Workshop+ reader established.
- [x] Verified thirteen target-specific Core→UW formula behaviors in the effective-path source.
- [x] Verified Workshop unit scales and explicit diverging/absent stat refusal rules.
- [x] Rechecked battle-history normalization; Tournament rank/league/latest result remains outside the verified contract.
- [ ] Locate authoritative current-balance save reader/keys.
- [ ] Identify explicit Tournament and Guardian preset selector/consumer.
- [ ] Resolve Min Range preset from authoritative account/config semantics.
- [ ] Locate Workshop+ reader and catalog.
- [ ] Complete Core effect-ID → UW target crosswalk.
- [ ] Complete module effect-ID → Workshop target crosswalk.
- [ ] Locate Tournament Results history reader/catalog.
- [ ] Only after all blocking mappings close, run full synthetic ten-section report assembly.

**Progress status:** source boundary closure improved; mapping set still **BLOCKED/PARTIAL**. No report assembly executed.


## 2026-12-07 — Consumer/catalog tracing
- [x] Located schema-level current balances: `coins`, `cash`, `gems`, `stones`, `cells`, `keys`, `medals`, `tokens`; module reroll currency and four module shard balances are separate fields.
- [x] Located `tournamentPreset:int`; full global preset consumer mapping and Guardian selector remain open.
- [x] Verified IDS Cards Presets parser returns named preset and ordered card slots; Min Range resolution requires account IDS rows.
- [x] Verified IDS Workshop+ (`WS+`) reader and named preset extraction; not a save-root WS+ reader.
- [x] Verified module effect ID → effect row → clusterIndex → category/label/rarity resolver.
- [x] Verified Tournament schema candidates `leagueID`, `highestLeague`, `lastAttempt`, `tournamentRecords`; rank/latest-result inner contract remains open.
- [ ] Trace SJI report integration for current balances.
- [ ] Trace `tournamentPreset` into global preset and domain loadout consumers; locate Guardian selector.
- [ ] Obtain/inspect authorized account IDS rows for Min Range and Workshop+ preset resolution.
- [ ] Complete Core effect→consumer→formula coverage for all supported Core clusters.
- [ ] Complete non-Core module effect→Workshop gameplay consumer mapping.
- [ ] Locate typed Tournament Records reader for rank/latest result.
- [ ] Only after mapping gates close, run synthetic ten-section report assembly.

**Status:** source catalog coverage advanced; account-dependent and consumer-formula blockers remain. No live/player data used; no report assembly executed.



## 2026-12-07 — Consolidated current progress (supersedes earlier OPEN checklist wording)

### Completed source-level findings
- [x] Current-balance field identities located in player-data schema: `coins`, `cash`, `gems`, `stones`, `cells`, `keys`, `medals`, `tokens`; module reroll currency and four module shard balances identified separately.
- [x] `tournamentPreset:int` existence verified.
- [x] IDS Cards Presets parser verified for preset names and ordered card slots.
- [x] IDS Workshop+ (`WS+`) enhancement parser and preset-name extraction verified.
- [x] Module effect-ID resolver chain to catalog cluster, label, category, and rarity verified.
- [x] Tournament schema candidate fields `leagueID`, `highestLeague`, `lastAttempt`, `tournamentRecords` identified.
- [x] Previous baseline findings retained: typed reader contracts, positional/index rules, Assist efficiency formula, thirteen parameter-specific UW formula behaviors, Workshop scaling/refusal rules, and battle-history canonical normalization.

### Remaining work / gates
- [ ] Verify every current-balance field is consumed and emitted by the SJI report extractor.
- [ ] Trace `tournamentPreset` through global preset selection into each domain loadout; identify a distinct Guardian selector or document its absence.
- [ ] Resolve Min Range and relevant Workshop+ preset names/content from authorized account IDS data; no account-specific semantic conclusion yet.
- [ ] Complete Core effect-ID → consumer → final formula coverage (catalog identity alone is not formula coverage).
- [ ] Complete non-Core module effect-ID → Workshop consumer/formula mapping.
- [ ] Locate typed inner structure/reader for Tournament Records and establish rank/latest-result semantics.
- [ ] Only after mapping gates close, execute synthetic ten-section report assembly.
- [ ] Live attachment/report test remains deferred unless Owner explicitly reverses the decision.

**Current status:** static source mapping is advanced but PARTIAL/BLOCKED. Synthetic case registry structural checks remain 6/6 PASS; full ten-section assembly has NOT been executed. No player data, live test, or runtime implementation used. Samantha remains NOT OPERATIONAL.
