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
