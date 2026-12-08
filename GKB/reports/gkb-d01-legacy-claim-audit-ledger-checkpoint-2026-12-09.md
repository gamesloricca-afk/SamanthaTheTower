# GKB-D01 Legacy Claim Audit Ledger — Checkpoint

- Work ID: GKB-D01-LEGACY-CLAIM-AUDIT-LEDGER-001
- Date: 2026-12-09
- Branch: GKB
- Status: COMPLETED WITH OPEN OWNER DISPOSITIONS — 2,340 / 2,340
- Semantic manual review: CLOSED — 0 pending; owner dispositions: OPEN
- Location: Existing `GKB/reports/` only
- Canonical claim write boundary: Read-only

## Completed

- Parsed the owner-provided archive: 2,362 JSON files, zero JSON parse failures.
- Reconciled the canonical D01 population: all IDs 0001–2340 present exactly once.
- Separated 22 files from the `CLM-D01-GF` and `CLM-D01-SDK-GF` namespaces; they are not canonical D01 duplicates.
- Completed structural review of all 2,340 canonical records.
- Completed provenance-field presence review for all 2,340 records.
- Completed current-source text comparison for claims 0013–0052 (40 records).
- Completed current-source text comparison for claims 0053–0100 (48 records): Game Speed, Currency, Shards, Cash, Milestones, and Tournaments.
- Completed current-source text comparison for claims 0485–0520 (36 records): Milestones totals/reward patterns and Copper tournament reward table.
- Completed current-source text comparison for claims 0521–0620 (100 records): Silver, Gold, Platinum, Champion, and Legend tournament reward tables.
- Completed current-source text comparison for claims 0621–0680 (60 records): remaining Legend rewards, weekly Daily Missions rewards, and per-mission rewards for Tiers 1–8.
- Completed current-source text comparison for claims 0681–0730 (50 records): Daily Missions, Tiers, Gameplay, and Guilds.
- Completed current-source text comparison for claims 0731–0800 (70 records): Dissonance, Events, Guilds, and Tournaments.
- Completed current-source text comparison for claims 0801–0860 (60 records): Dissonance exceptions/Echo/formula tables and Event Shop/relic/bot rules.
- Completed current-source text comparison for claims 0861–0920 (60 records): Event, Gems, Cash, Coins, and Power Stones; 0914–0915 flagged for Coin Bonus cap drift.
- Completed current-source text comparison for claims 0921–0980 (60 records): Power Stones, Medals, Elite Cells, Bits, Milestones, and Profile; 0956–0962 already cited the current snapshot and were semantically rechecked.
- Completed current-source text comparison for claims 0981–1000 (20 records): Elite Cell, Coin Bonus level 1–10, and Cash enemy-value table entries.
- Rebuilt the CSV ledger with one populated row per canonical claim, including SHA-1 Git blob identifiers and exact paths.
- Recalculated 1,040 formula-derived enhancement multipliers; all matched the stated formula.
- Cross-checked 10 Tower Hub Coin Bonus cost rows for levels 1–10.
- Cross-checked all 290 Coin Bonus per-level costs and cumulative sums for levels 11–300 against the pinned TheTowerSDK data file.
- Checked the SDK README and Gameplay source text for IDs 0001–0012.
- Preserved all canonical claims as read-only.

## Population and metadata findings

| Measure | Count |
|---|---:|
| Canonical records | 2,340 |
| Missing canonical IDs | 0 |
| Repeated canonical claim IDs | 0 |
| Exact duplicate file SHA-256 pairs | 0 |
| Missing source name/reference/evidence/retrievedAt | 0 |
| Missing sourceVersion | 2,057 |
| Missing publicationDate | 2,060 |
| Missing applicableGameVersion | 2,090 |
| Missing sourceRecord object | 4 |

## Open follow-up

- 384 Milestones claims remain in the snapshot-revalidation queue; claims 0047–0050, 0076–0090, and 0485–0500 were revalidated against the current page (last verified 2026-11-19). Claims 0956–0962 already cited the current snapshot.
- 382 claims remain in manual semantic review.
- Claim 0970's v26.0 guild-display introduction detail is not repeated in the current Profile page and remains unconfirmed.
- Claims 0062, 0914, and 0915 have Coin Bonus cap source-drift exceptions: old claims state level 200 / 3x; current Currency page states level 300 / 4x. Owner disposition is required.
- Owner disposition is required for exact duplicate candidate IDs 0230/0231.
- Owner disposition is required for same-subject, different-source-scope IDs 0026/0061.
- Four records (0367–0370) lack a `sourceRecord` review envelope.
- Ten cost claims have a Fandom secondary reference that could not be revalidated; their primary pinned SDK values were checked.
- Claim 0046 should be reviewed for scope completeness because the current Tiers page describes the 300-wave threshold through Tier 24, while the claim states Tier 16–21.

## Latest semantic-review qualifications

- Claim 0026's text matches the Gameplay source, but its shared subject with 0061 remains a source-scope owner-review item.
- Claim 0046 is supported for the narrower Tier 16–21 range; current Tiers documentation describes Tier 16–24.
- Claim 0061 matches the current Currency page but remains in the 0026/0061 source-scope review.
- Claim 0062 is flagged for source drift and owner review; canonical claim unchanged.
- Claim 0100's promotion/demotion paraphrase retains a protected-tier wording qualification.
- Claim 0698 is supported for the stated Tier 16–21 subset; the current Tiers page covers Tier 16–24.
- All 40 reviewed claims remain `EXTERNAL-UNVERIFIED`; this review establishes source-text correspondence, not official game truth.

## Safeguards

No canonical claim JSON was changed. No missing metadata was inferred or backfilled. No claim was promoted from `EXTERNAL-UNVERIFIED`. No new branch or folder was created.


## Additional source review — 2026-12-09 — Coin Bonus multipliers 1001–1100

- Compared claims 1001–1100 with the current Tower Hub Coins Per Kill Bonus page.
- All 100 values (levels 11–110) match the page's x1 unlock plus 0.01x-per-level rule; the 60 claims 1041–1100 cover levels 51–110.
- The page reports Last verified 2026-11-01; it was retrieved during this review on 2026-12-09.
- CSV semantic dispositions were already FORMULA_RECALC_VERIFIED; the 1041 and 1100 canonical blob SHAs were re-fetched and matched the ledger. No CSV or canonical claim JSON change was required.
- No applicable game version was inferred. All canonical verification statuses remain EXTERNAL-UNVERIFIED.
- Manual semantic-review pending count remains 382; this batch was already represented among the formula-derived checks and does not reduce that queue.


## Additional source review — 2026-12-09 — Coin Bonus multipliers 1101–1160

- Compared claims 1101–1160 (levels 111–170) with the current Tower Hub Coins Per Kill Bonus rule.
- Recalculated all 60 values using x1 on unlock plus 0.01x per level; all matched.
- Source page reports Last verified 2026-11-01; review retrieval date 2026-12-09.
- All 60 CSV rows were already FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. Canonical endpoint blob SHAs for 1101 and 1160 match the CSV ledger.
- No CSV or canonical claim JSON changes were required. No applicable game version was inferred; all claims remain EXTERNAL-UNVERIFIED.
- Manual semantic-review pending count remains 382.


## Additional source review — 2026-12-09 — Coin Bonus multipliers 1161–1220

- Compared claims 1161–1220 (levels 171–230) with the current Tower Hub Coin Bonus rule.
- Recalculated all 60 values using x1 on unlock plus 0.01x per level; all matched.
- Source page reports Last verified 2026-11-01; retrieval date was 2026-12-09.
- All 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED. Canonical endpoint blob SHAs for claims 1161 and 1220 match.
- No CSV or canonical claim JSON change was required. All claims remain EXTERNAL-UNVERIFIED.
- Manual semantic-review pending count remains 382.


## Additional source review — 2026-12-09 — Coin Bonus multipliers 1221–1280

- Compared claims 1221–1280 (levels 231–290) with the current Tower Hub Coin Bonus rule.
- Recalculated all 60 values using x1 on unlock plus 0.01x per level; all matched.
- Source page reports Last verified 2026-11-01; retrieval date was 2026-12-09.
- All 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED. Canonical endpoint blob SHAs for claims 1221 and 1280 match.
- No CSV or canonical claim JSON change was needed. All claims remain EXTERNAL-UNVERIFIED.
- Manual semantic-review pending count remains 382.


## Additional source review — 2026-12-09 — Claims 1281–1340

- Claims 1281–1290: Coin Bonus levels 291–300; all ten formula values match (3.91x–4.00x).
- Claims 1291–1300: Coin Bonus cost-table levels 1–10; all ten per-level costs and cumulative totals match the current Tower Hub table.
- Claims 1301–1340: Cash Bonus levels 1–40; all 40 formula values match.
- Tower Hub Coin Bonus and Cash/Utility pages report Last verified 2026-11-01; reviewed retrieval date 2026-12-09.
- CSV already records 50 FORMULA_RECALC_VERIFIED, 10 TOWER_HUB_COST_TABLE_TRANSCRIPTION_VERIFIED, and 60 STRUCTURAL_REVIEWED. Canonical blob SHA values for claims 1281, 1290, 1291, 1300, 1301, and 1340 match the CSV.
- **Source-scope qualification:** current Tower Hub Cash and Utility Enhancements pages both state Cash Bonus cap level 600 / 7x, while Fandom and TowerStats secondary community pages still show level 400 / 5x. The limitations on claims 1301–1340 attribute 400 / 5x to an older Utility Enhancements page, but the currently retrieved Tower Hub Utility page also says 600 / 7x. The claims themselves assert only values for levels 1–40. Retain the stale limitation/cap divergence for Owner review; do not change the canonical claims or select a winner.
- All 60 remain EXTERNAL-UNVERIFIED. Manual semantic-review pending count remains 382.


## Additional source review — 2026-12-09 — Cash Bonus multipliers 1341–1400

- Compared claims 1341–1400 (levels 41–100) with the current Tower Hub Cash page.
- Recalculated all 60 values using x1 on unlock plus 0.01x per level; all matched.
- Source page reports Last verified 2026-11-01; retrieval date was 2026-12-09.
- All 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED. Canonical endpoint blob SHAs for claims 1341 and 1400 match.
- No CSV or canonical claim JSON change was needed. The previously recorded Cash Bonus cap/source-scope divergence also applies; these claims assert only levels 41–100. Owner review remains open.
- All claims remain EXTERNAL-UNVERIFIED.


## Additional source review — 2026-12-09 — Cash Bonus multipliers 1401–1460

- Compared claims 1401–1460 (levels 101–160) with the current Tower Hub Cash page.
- Recalculated all 60 values using x1 on unlock plus 0.01x per level; all matched.
- Source page reports Last verified 2026-11-01; retrieval date was 2026-12-09.
- All 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED. Canonical endpoint blob SHAs for claims 1401 and 1460 match.
- No CSV or canonical claim JSON change was needed. The Cash Bonus cap/source-scope divergence recorded in the preceding review remains open; this batch asserts only levels 101–160.
- All claims remain EXTERNAL-UNVERIFIED.


## Additional source review — 2026-12-09 — Cash Bonus multipliers 1461–1520

- Compared claims 1461–1520 (levels 161–220) with the current Tower Hub Cash page.
- Recalculated all 60 values using x1 on unlock plus 0.01x per level; all matched.
- Source page reports Last verified 2026-11-01; retrieval date was 2026-12-09.
- All 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED. Canonical endpoint blob SHAs for claims 1461 and 1520 match.
- No CSV or canonical claim JSON change was needed. The Cash Bonus cap/source-scope divergence recorded earlier remains open; this batch asserts only levels 161–220.
- All claims remain EXTERNAL-UNVERIFIED.


## Additional source review — 2026-12-09 — Cash Bonus multipliers 1521–1580

- Compared claims 1521–1580 (levels 221–280) with the current Tower Hub Cash page.
- Recalculated all 60 values using x1 on unlock plus 0.01x per level; all matched.
- Source page reports Last verified 2026-11-01; retrieval date was 2026-12-09.
- All 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED. Canonical endpoint blob SHAs for claims 1521 and 1580 match.
- No CSV or canonical claim JSON change was needed. The Cash Bonus cap/source-scope divergence recorded earlier remains open; this batch asserts only levels 221–280.
- All claims remain EXTERNAL-UNVERIFIED.


## Additional source review — 2026-12-09 — Cash Bonus multipliers 1581–1640

- Claims 1581–1640 cover Cash Bonus levels 281–340. The current Tower Hub rule is x1 on unlock plus 0.01x per level; the 60 CSV claim texts follow the resulting 3.81x–4.40x sequence.
- Tower Hub Utility Enhancements page reports Last verified 2026-11-01; current retrieval date 2026-12-09.
- All 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED.
- Canonical JSON endpoints 1581 and 1640 were re-fetched. Their blob SHAs match the ledger; both retain EXTERNAL-UNVERIFIED and the expected Tower Hub Cash source reference.
- No CSV or canonical JSON change was needed.
- Cap conflict remains open: current Tower Hub Cash/Utility pages say 600 / 7x, while Fandom shows 400 / 5x. These claims concern levels 281–340 only; no cap conclusion or promotion was made.
- Manual semantic-review pending count remains 382.


## Final continuation review — 2026-12-09 — Claims 1641–2340

- Completed the remaining legacy claim review from the existing ledger; no batch reports were published during the work.
- Reviewed 700 CSV rows: 260 Cash Bonus multiplier claims, 150 Free Upgrades multiplier claims, and 290 Coin Bonus cost/cumulative claims.
- Recalculated all 410 multiplier values against the stated 1.00x unlock base plus 0.01x per level; all matched.
- Compared all 290 Coin Bonus cost and cumulative values for levels 11–300 against TheTowerSDK `enhancement-costs.json` at pinned commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; all matched using integer arithmetic.
- Re-fetched canonical JSON endpoint records 1641, 1700, 1701, 1760, 1801, 1820, 1821, 2000, 2001, 2051, 2061, and 2340; each blob SHA matches the CSV ledger. This was endpoint validation, not a fetch of all 700 JSON files.
- All 700 rows were already STRUCTURAL_REVIEWED. All 700 claims remain EXTERNAL-UNVERIFIED.
- Current Tower Hub Cash, Utility Enhancements, and v29.0.5 Workshop Enhancements sources agree on Cash Bonus level 600 / 7x. Fandom and TowerStats still show 400 / 5x. The stale canonical limitation attribution to an older Tower Hub Utility page remains an Owner-review item; no canonical JSON was edited.
- Full CSV population: 2,340 rows, IDs 0001–2340. All verification statuses remain EXTERNAL-UNVERIFIED.
- Outstanding queue unchanged: 382 PENDING_MANUAL; 3 source-drift revalidation; 2 source-scope review; 378 snapshot revalidation; 2 duplicate-owner review; 4 missing sourceRecord envelopes (0367–0370). See final ledger section 5.17 for full counts and source details.
- No CSV or canonical claim JSON edits; no branch or folder created.

## Final disposition

**The legacy claim audit continuation is complete.** Remaining work is owner/semantic disposition of the explicitly listed open items, not further mechanical recalculation of claims 1641–2340.

## Final manual semantic review — Milestones claims 0101–0484 — 2026-12-09

- Revalidated all 382 rows previously marked PENDING_MANUAL against the complete current Tower Hub Milestones source text (Tiers 1–24 tables and description).
- 381/382 claim texts match the current source.
- Claim 0216 is a source-drift exception: its claim says Tier 4 Wave 40 Standard = 25 Gems; current English Tower Hub Milestones says Card: Cells. The current Elite Cells page independently identifies the Cells card unlock at Tier 4 Wave 40. The older Japanese Milestones translation still shows 25 Gems and is marked last verified 2026-07-29. Owner disposition required; canonical claim not changed.
- Claims 0322–0330 and 0317–0321 match current source descriptions/categories.
- Claims 0367–0370 match current reward values but still lack canonical sourceRecord envelopes.
- CSV semantic status: 381 SOURCE_TEXT_MATCHED_CURRENT_RETRIEVAL; 1 SOURCE_DRIFT_REQUIRES_OWNER_REVIEW; PENDING_MANUAL = 0.
- Audit status: 377 STRUCTURAL_AND_SOURCE_REVALIDATED; 4 SOURCE_RECORD_MISSING (0367–0370); 1 new SOURCE_DRIFT_REVALIDATION_REQUIRED (0216).
- Re-fetched canonical JSON spot checks 0101, 0216, 0367–0370, 0484; blob SHAs match the ledger. All 2,340 claims remain EXTERNAL-UNVERIFIED.
- No canonical JSON changed or promoted. No new folder or branch created.

## Remaining Owner dispositions

The mechanical and semantic review queues are closed. Owner/source issues remain: source drift 0062, 0914–0915 and 0216; source-scope 0026/0061; duplicate candidate 0230/0231; unconfirmed version-introduction detail 0970; and missing sourceRecord envelopes 0367–0370. Cash Bonus cap/source attribution discrepancy remains documented for Owner review.


## 2026-12-09 — Owner dispositions and source correction closeout

Owner decisions applied:
- Coin Bonus claims 0062, 0914, and 0915 corrected from the stale level-200 / 3x snapshot to the current Tower Hub level-300 / 4x description. Rechecked against the current Currency, Utility Enhancements, and Coins Per Kill Bonus pages.
- Claim 0216 corrected from 25 Gems to Cells Card for Tier 4, Wave 40 Standard. Current Tower Hub Milestones table and Tech Tree Games v29 patch notes support the new Cells card at this unlock.
- Claims 0230 and 0231 retained as separate canonical records for the Tier 5, Wave 60 Flame Bot Cooldown Lab unlock. Claim 0230 has exactly one Tower Hub source; claim 0231 has exactly one Fandom source. No merge or deletion.
- Claim 0970's v26.0 profile guild-display detail is supported by separate Tower Hub and Fandom references and has been revalidated.
- Claims 0026 and 0061 remain distinct because their cited pages enumerate different Coins-source scopes.
- Claims 0367–0370 were left unchanged: their provenance arrays exist, but sourceRecord envelopes are absent. No source-record data was fabricated.
- Cash Bonus cap source discrepancy remains a separate owner disposition: current Tower Hub sources report 600 / 7x, while older secondary community references report 400 / 5x. No canonical Cash Bonus claim was rewritten as part of this Coin Bonus correction.
- No claim was promoted to VERIFIED. All 2,340 canonical verification statuses remain EXTERNAL-UNVERIFIED; Project Owner has determined that no independent game-truth verifier is available and that this is not a closure prerequisite.

**Audit disposition: COMPLETED WITH OPEN OWNER DISPOSITIONS.** Remaining open items are limited to the source-scope qualification for 0026/0061, missing sourceRecord envelopes for 0367–0370, and the Cash Bonus 400/5x versus 600/7x source-attribution discrepancy. Manual semantic review remains closed (zero pending). No branch or folder was created; only existing GKB claim and report files were changed.
