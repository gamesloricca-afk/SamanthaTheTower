# Domain 14 — Relics: ingestion closure with preserved source conflicts

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- GKB HEAD inspected: `66ae05440921c4e4199e565fba4277d3b020b8be`

## 1. Closure decision

**D14 — Relics: CLOSED FOR THIS INGESTION PASS WITH TWO UNRESOLVED DEFERRED SOURCE ASSERTIONS AND TWO PRESERVED CONFLICT GROUPS.**

The available GRE declarations and SDK assertions have been reconciled and persisted where eligible. Closure means the inspected snapshot has completed its review/publish pass; it does not resolve source disagreements or establish current live-game relic totals.

## 2. Sources inspected

### GRE — TestAccount

Reviewed the pinned Relics export, companion index, structural audit, source snapshot, review queue, controlled preview, and publisher report.

The three published GRE claims record:
- `CLM-D14-GRE-001`: export inventory of 45 type records, 1,534 fields, 673 methods, and 104 properties.
- `CLM-D14-GRE-002`: `Relic` enum-like declaration with 351 named entries; the 350 non-None identifier values and `None = -1` remain decoded candidates.
- `CLM-D14-GRE-003`: decoded enum candidates for 27 RelicStat identifiers, 7 UnlockType identifiers, 3 RarityType identifiers, and 3 RelicState identifiers.

The GRE publisher report records 3 created, 0 skipped, and 0 rejected. Decoded values are not promoted as verified persistent identifiers or guaranteed UI order.

### TheTowerSDK

Reviewed two explicit decision packets:
- `domain-14-relics-01-2026-12-01.json`: 34 source assertions; 14 APPROVE and 20 DEFER.
- `domain-14-relics-08-second-pass-conflicts-2026-12-01.json`: 18 source assertions; 18 APPROVE, including four claims explicitly retained as CONFLICTING.

The pinned SDK's current `RELIC_TEMPLATES` and regression test context report 321 templates. A historical knowledge-graph assertion reports 305 templates. These are retained as separate SDK source contexts; neither count is silently substituted for the other.

## 3. Reconciliation

### First review packet

| Disposition | Count |
|---|---:|
| APPROVE | 14 |
| DEFER | 20 |
| REJECT | 0 |

The 20 deferred assertions comprised:
- 18 assertions from a source-marked contradicted `relic.publishedTotals` node;
- 1 historical template-count variant (305 versus 321);
- 1 unresolved `game` origin assertion.

### Conflict-specific second pass

The second pass reviewed the 18 assertions associated with the contradicted published-totals node. All 18 were retained as source-scoped claims; four claims remain CONFLICTING and are paired in two conflict groups. The SDK source-node verification state remains `contradicted`.

The preserved conflict pairs are:

1. `CLM-D14-SDK-016` ↔ `CLM-D14-SDK-022`
   - One SDK reconciliation assertion records 13 stat fields in disagreement before resolved-name joining.
   - Another SDK game-origin assertion says relic templates match the game catalog on every stat.
   - Both source statements remain visible; neither is selected as correct.

2. `CLM-D14-SDK-023` ↔ `CLM-D14-SDK-025`
   - The community-published relic totals record Lab Speed at 79%.
   - The SDK template sum records Lab Speed at 92%.
   - Both values and their distinct source contexts remain visible.

Other assertions from the second pass remain EXTERNAL-UNVERIFIED diagnostic statements, including the 25-stat comparison, initial and resolved-join disagreement counts, name mismatches, the previous 71% Lab Speed total, sheet comparison counts, and the observation that the template sum includes unreleased entries. They describe the pinned SDK reconciliation, not independently verified game totals.

## 4. Canonical persistence

The canonical Relics directory contains **35 claim files**:
- 3 GRE claims: `CLM-D14-GRE-001`–`003`.
- 32 SDK claims: `CLM-D14-SDK-001`–`032`.

The SDK claim IDs are contiguous across the two approved batches. The second-pass claims preserve the two conflict groups and do not overwrite or merge either side.

## 5. Remaining deferred items

Two first-pass source assertions remain deferred and are not represented as resolved facts:

1. **305 versus 321 template-count variant:** the historical graph count and current SDK catalog/test count have different source contexts. Keep both as a version/source variant until the graph generation and current catalog applicability are independently reconciled.
2. **Unresolved game-origin assertion:** the raw source origin remains unresolved by the Samantha SDK origin registry. Do not map it to a different source type or use it as proof of in-game behavior.

The 18 conflict-specific assertions were reviewed in the second pass; the two conflict groups remain unresolved by design.

## 6. Validation

The preserved canonical integrity audit reports:
- Status: `PASSED_WITH_WARNINGS`.
- Errors: 0.
- Warnings: 7,388.
- Informational findings: 4,960.

These are repository-wide findings in the saved audit, not D14-only issue counts. Warnings and provenance gaps remain visible; the result is not described as warning-free.

## 7. Canonical result

At the inspected GKB HEAD:
- Total canonical claims: 5,266.
- Relics claims: 35.
- New claims created by this closure report: 0.

No schema change was made. Branch `main` was not modified.

**D14 ingestion pass is closed with its two deferred source assertions and two conflict groups preserved.** Next roadmap domain: D15 — Vault.


## Reopening and Tower Hub / MyTower source revalidation addendum — 2026-12-09

The historical 2026-12-02 closure remains intact. Domain 14 was reopened to reconcile the later MyTower Relics audit, the pinned SDK catalog/test, and the current Tower Hub relic and event pages. No unenumerated relic rows were inferred.

### Source snapshots

- GKB pre-documentation HEAD: c5d56fd3e60204d3aa2c3572fefde89acc66ae1b; canonical target remains GKB only.
- TestAccount HEAD: 45c4992d5e696796e239b744304cb8472d8afba2; main HEAD: eecda8f5d782496286fc04be671e586ca962ff0f (not modified).
- TheTowerSDK remains pinned to thetowersdk@0.14.1, commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- MyTower.App/Relics.md blob: df70d0745def7f7718f107ca6f3a06f846636119; MyTower.App/UltimateWeapons.md blob: 4fca4f3b984f66cebfffa52785c7def58da0b8bc.
- Pinned SDK src/data/relics/data.ts blob: b46215386d390ef7b5268e7c97d9e782d0b272b0; tests/knowledge/relic-game-truth.test.ts blob: 15dd1b48dd272cdffc5d213788c7d02cc465addd. The pinned test explicitly asserts RELIC_TEMPLATES length 321.
- Tower Hub Relics system page: https://www.tower-hub.com/wiki/system/relics, page version v29.2.1, last verified 2026-11-27. Event page: https://www.tower-hub.com/relics/events, page state v29.1.2.

### MyTower coverage and reconciliation

- MyTower.App/Relics.md is a source audit/coverage note, not a standalone full relic catalogue. It documents seven relic input groups on the Lab Damage path and two on the Lab EHP path, plus Advanced Enemy Stats import coverage. These are app input/route coverage, not captured in-game relic values, so no universal game claims were created from them.
- The MyTower audit note reports 305 SDK relic templates. This does not match the direct pinned SDK 0.14.1 RELIC_TEMPLATES array and test, which assert 321. The 305 figure is retained as a source-audit discrepancy/historical count, not adopted as the current pinned SDK catalog count.
- The MyTower audit reports Tower Hub v29.2.1 has 332 total relics and notes 16 order rows name-matched to SDK plus 11 Tower Hub-only rows. It explicitly says a complete 305:332 row-level join was not performed. No names, values, rarities, or unlock methods were inferred for the 11 unenumerated rows.
- MyTower Relics/UW documentation reports Ultimate Damage relics affect damage stats for Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, Poison Swamp, and Spotlight Bonus. Its Ultimate Weapons help page places Ultimate Damage relics before Ultimate Damage Vault, the weapon-specific damage Vault node, UW Dissonance, and the applicable weapon damage perk. Both are now preserved as source-scoped MyTower claims.

### Tower Hub source claims published

Seven Tower Hub claims were added through the existing reviewed-source normalizer and publisher:

- Relics system page aggregate count: 332 total relics, v29.2.1.
- Event page aggregate: 50 events and 262 event relics, v29.1.2.
- Current Lab Speed total: 79%, page last verified 2026-11-27.
- Similar relic bonuses add together; relic bonuses multiply against other bonus types.
- Six broad acquisition channels as listed by Tower Hub.
- Event relic medal thresholds: 350/700 standard track and 550/1,100 premium track.
- Relics are described as permanent passive buffs, applied automatically without equipping or activating.

The newer Tower Hub Lab Speed value of 79% remains in the existing open conflict group GKB-CONFLICT-D14-RELIC-LABSPEED-TOTAL-001. It aligns with the SDK's community-published 79% total but not the SDK's 92% template sum; the older Tower Hub 2026-07-29 claim recorded 75%. No source winner is selected.

### Publication and validation

- The existing .github/workflows/gkb-publish-domain02-fleet-sources.yml was extended for Domain 14 and the Tower Hub source prefix; no new adapter, schema, or staging file was created. Workflow extension commit: ef97ebd90ba005668b19f4e572eb792ebd2f0cf3.
- Tower Hub batch d14-towerhub-relics-2026-12-09: 7 incoming; duplicate guard 7 NEW_CANDIDATE, 0 EXACT_DUPLICATE; publisher created 7, skipped 0, rejected 0. Run 48124929449 SUCCESS; publication commit c363aba76b87573d86d8f2fa6216712b8299a4a6.
- MyTower batch d14-mytower-uw-relic-interaction-2026-12-09: 2 incoming; duplicate guard 2 NEW_CANDIDATE, 0 EXACT_DUPLICATE; publisher created 2, skipped 0, rejected 0. Run 48125268049 SUCCESS; publication commit 3eb61729b835b7efea7912ebcdd132ab87c3479c.
- All 9 exact claim files were fetched from GKB after publication. The active reviewed-source batch selection was cleared.
- Phase counts: EXTRACTED=9, STAGED=9, REVIEWED=9, VALIDATED=9, PUBLISHED=9, PERSISTED=9.
- Both publisher runs passed the complete GKB validator: 49 passed, 0 failed. The second run's repository integrity audit was PASSED_WITH_WARNINGS at sourceCount 5,498, errors 0, warnings 7,761.

### Canonical inventory and closure

- Domain 14 Relics: 36 → 45 claims (+9 net new persisted). Current composition: 3 GRE, 32 SDK, 1 prior Tower Hub claim, 7 new Tower Hub claims, and 2 new MyTower claims.
- Total canonical inventory: 5,489 → 5,498 claim files.
- New claims: 8 EXTERNAL-UNVERIFIED and 1 CONFLICTING (the newer Tower Hub Lab Speed assertion). No existing claim ID/file was overwritten.
- Remaining gaps: no full Tower Hub 332-to-SDK 321 row join; the 11 Tower Hub-only rows are not enumerated in the MyTower audit; MyTower's 305 SDK count conflicts with the pinned SDK's 321; no live-game validation of Tower Hub/MyTower claims; and the Lab Speed total conflict remains open.

**Domain 14 — Relics: CLOSED for the inspected MyTower, GRE, pinned SDK, and Tower Hub source snapshots, with the count, coverage, and Lab Speed discrepancies documented.** All eligible source assertions available in the inspected files/pages were reconciled and published where claim-level evidence existed; unenumerated relic rows were not invented.

Next roadmap domain: **Domain 15 — Vault**.
