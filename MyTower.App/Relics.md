# MyTower.app — Relics (Observed References)

**Inspection date:** 2026-12-05  
**Coverage:** Relic fields and path integrations referenced by inspected pages. No complete Relic catalogue or standalone Relic table was recovered.

## Relic inputs surfaced by path pages

Lab Damage and Lab EHP show Relics + Vault as part of the imported build state. The Lab Damage page's displayed build snapshot includes:
- Tower Damage relics
- Attack Speed relics
- Critical Chance relics
- Crit Factor relics
- Super Crit Chance relics
- Super Crit Mult relics
- Ultimate Damage relics

Lab EHP shows defensive relic/vault inputs such as Tower Health relics and Defense % relics.

These are the relic stat groupings exposed in those path snapshots. They are not an exhaustive list of relics or proof of the complete set of relic effects.

## Direct interaction described in UW Help

The Ultimate Weapons Help page states that Ultimate Damage relics multiply the damage stats of Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, Poison Swamp, and Spotlight Bonus, in the page's stated stat-application order.

Source: https://mytower.app/help/ultimate-weapons

## Advanced Enemy Stats dependency

Advanced Enemy Stats autofill includes Relics alongside labs, Workshop Enhancements, Vault, and Generator module substats.

Source: https://mytower.app/tools/enemy-stats/advanced

## Limits

- Complete relic names, tiers, bonuses, unlock sources, and upgrade levels have not been enumerated.
- No standalone Relics data page was directly inspected.
- Do not infer individual relic values or the full relic list from the categories shown in the path snapshots.


## Relic catalogue cross-check — Tower Hub vs pinned TheTowerSDK — 2026-12-06

The MyTower pages inspected for this file expose relic *stat groups* as inputs to Path calculations, not a standalone complete relic catalogue. The reference sources provide broader catalogues, but they are not the same snapshot and must not be merged without a version boundary.

### Catalogue size and source-version difference

| Source | Source version/date | Relic count | Coverage / note |
|---|---|---:|---|
| Tower Hub Relics system page | v29.2.1; page last verified 2026-11-27 | 332 | Current reference page states 332 total relics |
| Tower Hub Event Relics page | v29.1.2 | 262 | 50 events and 262 event relics; this is the event-only collection, not all relic sources |
| TheTowerSDK | 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` | 305 | `RELIC_TEMPLATES` parsed from `src/data/relics/data.ts`; older pinned snapshot |

SDK template composition:
- Unlock/source type: 195 Standard, 71 Premium, 24 Milestone, 9 Tournament, 6 Anniversary.
- Rarity labels in the pinned source: 151 Rare, 135 Epic, 19 `3-Legendary`.
- Total: 305 templates.

**Difference:** Tower Hub's 332 total exceeds the pinned SDK's 305 templates by 27. This is a version/snapshot mismatch until the exact relic IDs are compared against a matching SDK release. Do not fill those 27 entries by assumption, and do not call the SDK list current merely because its data file is complete for that commit.

### Relic acquisition channels

Tower Hub's Relics system page identifies six broad acquisition channels:
1. Tier milestone wave-4500 rewards.
2. Tournament placement.
3. Event completion.
4. Event rerun store purchases.
5. Guild store.
6. Years-of-gameplay / anniversary rewards.

Tower Hub's Event Relics page lists event-specific relics and the medal thresholds. Its current event catalogue is 50 events / 262 event relics as of v29.1.2. The Event page explains that the standard event track uses 350 medals for the first relic and 700 for the second; the premium track adds 550 and 1,100 medal relic thresholds. These are source-described thresholds and should be retained with the relevant event/pass context.

### SDK total-bonus data has an internal conflict

The pinned SDK `src/data/relics/data.ts` contains both:
- `RELIC_TEMPLATES`, used to represent individual relics and their stat bonuses; and
- separately transcribed `RELIC_MISC_TOTALS`, `RELIC_DAMAGE_TOTALS`, `RELIC_DEFENSE_TOTALS`, and `RELIC_UTILITY_TOTALS`.

The same SDK source explicitly warns that the published totals and template sum disagree:
- The comment says the published total Lab Speed row is 71% in the old table; the current literal `RELIC_MISC_TOTALS` in this pinned file records 79%.
- The source comment says summing all Lab Speed entries in `RELIC_TEMPLATES` yields 92%.
- The same comment warns not to reconcile by choosing one, because the totals are manually transcribed and have previously been wrong.

Thus there are at least three distinct values in the source history/comment context (71%, 79%, 92%). The 79% literal is not automatically the correct sum, and the 92% template sum is not automatically proof of the live game total. Preserve the SDK's own warning. The function `computeLabSpeedRelicBonusPercent()` calculates a player's owned Lab Speed relic total from that player's tracked relic map; that is a different question from the maximum catalogue total.

Tower Hub's current Relics page reports cumulative totals for v29.2.1; these must not be assumed to match the older SDK's manually transcribed total tables. Refresh the SDK comparison at a matching commit before using any aggregate relic total in calculations.

### MyTower evidence boundary

The current MyTower Relics notes only establish:
- Attack-side relic input groups shown in Lab Damage Path (Damage, Attack Speed, Critical Chance, Crit Factor, Super Crit Chance/Mult, Ultimate Damage).
- Defensive groups shown in Lab EHP Path (Health and Defense %).
- Ultimate Damage relic participation in UW damage assembly as described by MyTower Help.
- Relic import/autofill as an Advanced Enemy Stats dependency.

They do **not** establish:
- the full list of individual relic names;
- every relic's rarity, effect, source, medal/key/token requirement, or unlock condition;
- the complete aggregate bonus totals;
- all stacking rules by relic stat family.

Do not present Tower Hub or SDK catalogue values as if MyTower itself exposed them.

### Completeness and disposition

| Audit dimension | Status |
|---|---|
| MyTower relic stat groups referenced by inspected pages | Recorded |
| Tower Hub current total catalogue count | 332 recorded (v29.2.1) |
| Tower Hub event catalogue | 50 events / 262 event relics (v29.1.2) |
| SDK pinned individual relic templates | 305 recorded (0.14.1) |
| SDK vs Tower Hub count | 27-entry gap; unresolved version mismatch |
| SDK aggregate Lab Speed totals | Internal inconsistency explicitly identified |
| MyTower individual relic detail pages | Not captured |
| Full MyTower relic catalogue and stacking table | Incomplete |

**Disposition:** the reference-side Relics comparison now has catalogue counts and a documented SDK internal-total warning. The MyTower-only Relics audit remains partial; no individual relic values or complete catalogue have been inferred from Path input groups.
