# Domain 11 — Bots: final ingestion closure

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK knowledge graph: v3, generated 2026-10-15; graph read-against marker v28.3.0
- Supporting bot fixtures: `facts/v29.0.0/bots.json` and `facts/v29.0.0/bot-formulas.json`
- GKB HEAD after canonical publication: `8d6881c6e5de84831d2647aa12dce39a15d271c7`

## 1. Closure decision

**D11 — Bots: CLOSED FOR THIS INGESTION PASS, WITH DOCUMENTED SOURCE-MODEL AND VERSION GAPS.**

This closes the current review/publish batch only. It does not independently verify SDK bot formulas or all bot behavior in the live game.

## 2. Reconciliation and corrected source mapping

The earlier rejected node-map artifact `domain-11-bots-rejected-node-map-2026-11-30.json` remains excluded. Its 11 decisions referenced incorrect graph node IDs 457–467 and reused canonical claim IDs 001–011. They were not sent to the publisher.

The corrected packet `domain-11-bots-corrected-assertions-2026-12-02.json` uses the actual staged source assertions and parent nodes 199–201:

- `sdk-graph-node-000199-assertion-002`: `bot.range.amplifiedByTowerRange`.
- `sdk-graph-node-000200-assertion-002`: `bot.cooldown.improvesDownward`.
- `sdk-graph-node-000201-assertion-001` and `002`: `bot.bonus.isAUniversalBotStat=false` and `botsWithThisStat=3`.

The corrected batch assigns unique claim IDs 032–034 and preserves each source's limitations.

## 3. New canonical claims

| Claim ID | Subject | Canonical status |
|---|---|---|
| CLM-D11-SDK-032 | bot.range.towerRangeAmplification | EXTERNAL-UNVERIFIED |
| CLM-D11-SDK-033 | bot.cooldown.downwardImprovement | EXTERNAL-UNVERIFIED |
| CLM-D11-SDK-034 | bot.bonus.nonUniversalDistribution | EXTERNAL-UNVERIFIED |

The three claims describe the pinned SDK model. They do not assert a measured live-game radius formula, universal cooldown floor, or the distinct effects of the Bonus field across bots.

## 4. Existing D11 knowledge retained

The canonical Bots domain now contains **38 claims**:

- 4 GRE claims: `CLM-D11-GRE-001`–`004`.
- 34 SDK claims: `CLM-D11-SDK-001`–`034`.

The four GRE claims are VERIFIED only for declaration presence in inspected metadata. SDK claims remain EXTERNAL-UNVERIFIED.

## 5. Publication and validation

The existing workflow `Samantha - GKB SDK Controlled Batch Publish` ran on commit `6bf8063438df54bc626c4d4766af86534e57e3cf`.

- SDK package/version check: passed (`thetowersdk@0.14.1`).
- SDK assertion staging and reviewed-claim normalizer tests: passed.
- Full SDK assertion envelope generation: passed.
- Controlled import preview: passed.
- Canonical publisher: passed.
- Complete `npm run validate:gkb`: passed.
- Publisher report: `GKB/reports/sdk-controlled-publish-report.json`.
- Publisher totals: 3 created, 0 skipped, 0 rejected, 0 exact semantic duplicates rejected.
- Post-publication verification: all three approved claim files were verified as persisted.

The publisher commit is `8d6881c6e5de84831d2647aa12dce39a15d271c7`. The canonical tree contains 5,266 claim files in total, including 38 Bots claims. No schema change was made and `main` was not modified.

The repository-level GKB Origin and GRE Structural Inventory workflows were also run for the queue commit; their final status is tracked separately from the publisher's completed validation.

## 6. Conflicts and remaining gaps

1. The SDK graph's aggregate Thunder Bot max-upgrade-level assertion remains deferred because the pinned catalog and v29.0.0 fixture use per-stat ceilings (Duration/Linger 20; Cooldown/Range 15). Do not turn the aggregate value into a universal per-stat cap.
2. Cooldown's upgrade-only floor and lab-adjusted floor remain distinct; this closure does not publish a combined floor.
3. The SDK warns that Bonus is not a semantically uniform effect across Golden Bot, Amplify Bot, and Bot Bot. Claim 034 records only non-universal distribution and count.
4. Bot range amplification remains an SDK dependency statement; no independent version-matched in-game radius measurement is present.
5. The SDK knowledge graph read-against marker v28.3.0 and bot fixtures v29.0.0 remain separate provenance contexts.
6. Existing SDK claim raw origin mapping `code` / `UNMAPPED_REQUIRES_REVIEW` is preserved; repository-level compatibility tests do not adjudicate the semantic source mapping.
7. GRE metadata v39 remains a metadata format, not an assigned game release.

## 7. Canonical result

| Metric | Before corrected batch | After corrected batch |
|---|---:|---:|
| Total canonical claims | 5,263 | 5,266 |
| Bots claims | 35 | 38 |
| New persisted claims in this batch | 0 | 3 |

**D11 ingestion pass is closed.** Next roadmap domain: D12 — Guardians.
