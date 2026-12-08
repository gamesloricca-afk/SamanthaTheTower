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


## Reopening and final completion addendum — 2026-12-08

The 2026-12-02 closure above is retained as a historical checkpoint. Domain 11 was reopened after later TestAccount MyTower captures were added; this addendum records the completed re-review and current canonical state.

### Source snapshots rechecked

- Canonical repository: `gamesloricca-afk/SamanthaTheTower`, branch `GKB`, pre-documentation HEAD `07503a537a5232dbf658f2c90a20cd70f764fef9`.
- Source repository: same repository, branch `TestAccount`, HEAD `45c4992d5e696796e239b744304cb8472d8afba2`.
- `main` HEAD `eecda8f5d782496286fc04be671e586ca962ff0f`; not modified.
- TheTowerSDK: `thetowersdk@0.14.1`, pinned commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- MyTower `MyTower.App/Bots.md`: blob `2b78f3cedb18283c89d6e89d6798d4524a393c69`; `MyTower.App/Help.md`: blob `89e951460ffbaa628633924de0a33d5799bb735d`.
- GRE `GRE/2/11_bots.json`: blob `f6b8107c565bc05a883a99649713929cc6b07a1e`.
- SDK `src/data/bots/data.ts`: blob `e7942dd2d98ad18820330caef8f8dff36742422e`; `facts/v29.0.0/bots.json`: blob `81b1449e6204cc85f2c87ae129a36f62ae03568a`; `facts/v29.0.0/bot-formulas.json`: blob `cfa9a48c2fbf8cd9ba4812c8005ce748b3cec5e3`.

### Final SDK catalog batch

- Reviewed batch: the seven explicit decisions in `GKB/staging/sdk-review-batches/current/decisions.json`, domain `bots`, reviewed 2026-12-08. Source assertion IDs: `sdk-graph-node-000199-assertion-002`, `000200-002`, `000201-001`, `000204-002`, `000203-001`, `000206-001`, and `000207-001`.
- Workflow run `48115107957`: SUCCESS. Pinned SDK version check, assertion staging, reviewed-claim normalizer, controlled preview, canonical publisher, complete GKB validation, commit, and persisted-ID verification all succeeded.
- Publisher report `GKB/reports/sdk-controlled-publish-report.json`, blob `7b0f78f3daf5d434c88f8f8b4102aeadddeb8954`: `created=3`, `skipped=4`, `rejected=0`, `exactSemanticDuplicatesRejected=0`. The four existing IDs 032–035 were skipped without overwrite. New persisted IDs: `CLM-D11-SDK-036`, `CLM-D11-SDK-037`, and `CLM-D11-SDK-038`.
- All seven approved IDs 032–038 were verified as present on GKB. Publication commit: `29f4c279435972e166d7a1c2e11802d266e38038`.
- `npm run validate:gkb`: **49 passed, 0 failed**. Its canonical integrity audit self-test passed; repository audit status was `PASSED_WITH_WARNINGS`, sourceCount 5,466, 12,896 findings (0 errors, 7,689 warnings, 5,207 info). Warnings are retained, not treated as resolved.
- Post-publication GKB PR Regression run `48115500085`: SUCCESS; Origin and SDK Compatibility run `48115499490`: SUCCESS; GRE Structural Metadata Inventory run `48115500098`: SUCCESS.

### Reconciliation and canonical result

- The SDK catalog batch added three source-scoped claims. Counts immediately before/after this batch: 5,463 → **5,466** total canonical claims; 43 → **46** Bots claims. No existing claim ID or file was overwritten.
- Current Bots composition: 4 GRE metadata claims, 38 SDK claims, 3 MyTower claims, and 1 Tower Hub claim. The three MyTower records are the Golden Bot Standard table, Thunder Bot Standard table, and Echoing Shot interactions in the Help article. The Tower Hub Thunder Bot table remains a separate source claim.
- `CLM-D11-SDK-035` remains `CONFLICTING` under `CNF-D11-THUNDER-MAX-LEVEL-SDK-INTERNAL-001`: SDK graph aggregate maxUpgradeLevel=30 versus pinned catalog/fixture highest per-stat cap=20. The conflict references were corrected to exclude self-references.
- `CLM-D11-SDK-038` remains `CONFLICTING` under `CNF-D11-BOTBOT-SDK-TOWERHUB-TRACK-CAPS-001`: pinned SDK stat rows versus the older dedicated Tower Hub Bot Bot page's contradictory narrative. The conflict references were corrected to exclude self-references.
- MyTower numeric capture remains Standard tables 2/5 (Golden and Thunder) and Plus tables 0/5. Flame, Amplify and Bot Bot MyTower detail tables were not captured; direct page-reader access errors do not prove route absence. MyTower's Estimated coverage formula remains undisclosed and is not equated with the SDK spatial model.
- GRE metadata v39 remains evidence of declaration structure only, not runtime Bot behavior or a game release. SDK graph readAgainstVersion v28.3.0 and fixtures v29.0.0 remain separate provenance contexts. No live-game verification was inferred.

### Closure

**Domain 11 — Bots: CLOSED for the inspected source snapshots, with documented open conflicts and source-coverage gaps.** All eligible claims from the inspected MyTower, GRE, Tower Hub, and pinned SDK sources have been reconciled; the three eligible SDK catalog claims were published and persisted; validators passed with the warnings stated above. No claim is promoted to `VERIFIED` solely from SDK or community documentation.

Next roadmap domain: **Domain 12 — Guardians**.
