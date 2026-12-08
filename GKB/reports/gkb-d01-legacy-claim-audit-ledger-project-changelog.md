# GKB-D01 Legacy Claim Audit Ledger — Project Changelog

## 2026-12-09 — Full-population review

- Completed structural and provenance-field inspection for all 2,340 canonical D01 claim records.
- Parsed all 2,362 JSON files from the owner-provided archive; zero JSON parse failures.
- Reconciled 22 additional files as separate `CLM-D01-GF` / `CLM-D01-SDK-GF` namespaces, not canonical D01 duplicates.
- Rebuilt the existing CSV ledger with populated per-claim fields, provenance flags, source references, source-record decisions, SHA-1 Git blob identifiers, and audit dispositions.
- Confirmed zero missing source names, source references, evidence strings, or retrieval dates across the canonical population.
- Recorded metadata gaps: sourceVersion missing in 2,057 claims; publicationDate missing in 2,060; applicableGameVersion missing in 2,090.
- Recorded four missing `sourceRecord` envelopes (0367–0370).
- Recalculated 1,040 formula-derived enhancement multipliers; all matched.
- Checked 10 Tower Hub Coin Bonus level 1–10 cost rows.
- Matched all 290 TheTowerSDK Coin Bonus costs and cumulative totals for levels 11–300 against the pinned source commit.
- Flagged 419 Milestones claims for evidence-snapshot revalidation due to the current page's newer last-verified date.
- Preserved 0026/0061 as distinct source-scope claims and 0230/0231 as an exact duplicate candidate pending owner disposition.
- Kept every canonical claim `EXTERNAL-UNVERIFIED`; no claim JSON was edited, merged, deleted, or promoted.
- Updated only existing files in `GKB/reports/`; no new branch or folder was created.


## 2026-12-09 — Semantic source review block 0013–0052

- Compared all 40 claim texts individually against the currently retrieved Tower Hub Gameplay, Game Speed, Tiers, and Milestones pages.
- Marked 38 records `SOURCE_TEXT_MATCHED_CURRENT_RETRIEVAL`.
- Recorded claim 0026 as source-text matched while preserving its open source-scope review against claim 0061.
- Recorded claim 0046 as supported for its Tier 16–21 subset, but scope-limited against the current Tier 16–24 page coverage.
- Revalidated Milestones claims 0047–0050 against the page last verified 2026-11-19.
- Reduced manual semantic review pending from 984 to 945 and Milestones snapshot revalidation queue from 419 to 415.
- No canonical claim JSON was changed; all verification statuses remain `EXTERNAL-UNVERIFIED`.


## 2026-12-09 — Semantic source review block 0053–0100

- Compared all 48 claim texts individually with current Tower Hub Game Speed, Currency, Shards, Cash, Milestones, and Tournaments pages.
- Recorded claim 0061 as source-text matched while retaining its open source-scope review against claim 0026.
- Flagged claim 0062 for source drift: its evidence snapshot states Coin Bonus level 200 / 3x; the currently retrieved Currency page states level 300 / 4x. The canonical claim was not changed.
- Revalidated Milestones claims 0076–0090 against the page last verified 2026-11-19.
- Recorded claim 0100 with a wording qualification around the source's protected-tier description.
- Reduced manual semantic review pending from 945 to 898 and Milestones snapshot revalidation queue from 415 to 400.
- No canonical claim JSON was changed; verification statuses remain `EXTERNAL-UNVERIFIED`.


## 2026-12-09 — Source review block 0485–0520

- Compared all 36 claims with current Tower Hub source text.
- Revalidated Milestones claims 0485–0500 against the current page marked last verified 2026-11-19, including aggregate totals, Tier 19–24 wave patterns, Tier 23 Fleet Ultimate BC Lab entries, and the unknown unlock-order statement.
- Matched Copper tournament reward claims 0501–0520 against the current Tournaments reward table, marked last verified 2026-11-01.
- Reduced manual semantic review pending from 898 to 862 and Milestones snapshot revalidation queue from 400 to 384.
- No canonical claim JSON was edited or promoted.


## 2026-12-09 — Tournament reward review block 0521–0620

- Compared 100 Silver, Gold, Platinum, Champion, and Legend tournament reward claims against the current Tower Hub reward tables.
- All checked Gems, Power Stones, and Keys values matched the cited source table.
- Reduced manual semantic review pending from 862 to 762.
- No canonical claim JSON was edited or promoted; verification statuses remain `EXTERNAL-UNVERIFIED`.


## 2026-12-09 — Tournament and Daily Missions review block 0621–0680

- Compared 60 claims against current Tower Hub Tournaments and Daily Missions tables.
- Matched the remaining Legend rewards, all seven weekly reward thresholds, and per-mission Coins / Shards values for Tiers 1–8.
- Reduced manual semantic review pending from 762 to 702.
- No canonical claim JSON was edited or promoted.


## 2026-12-09 — Source review block 0681–0730

- Compared 50 claims with current Tower Hub Daily Missions, Tiers, Gameplay, and Guilds pages.
- Matched the Daily Missions per-mission values for Tiers 8–10, mission cadence/rewards, Tier definitions and unlock rules, Gameplay wave/round mechanics, and Guilds rules.
- Retained claim 0698 as a scope-limited statement for Tier 16–21 while current Tiers documentation covers Tier 16–24.
- Reduced manual semantic review pending from 702 to 652.
- No canonical claim JSON was edited or promoted.


## 2026-12-09 — Source review block 0731–0800

- Compared 70 claims against current Tower Hub Dissonance, Events, Guilds, and Tournaments pages.
- Matched Dissonance unlock/boost/lockout/exception rules, Events cycle and booster rules, Guild weekly chest rows, and Tournament entry/difficulty rules.
- Reduced manual semantic review pending from 652 to 582.
- No canonical claim JSON was edited or promoted.


## 2026-12-09 — Source review block 0801–0860

- Compared 60 claims against current Tower Hub Dissonance and Events pages.
- Matched Recovery Package / Utility / Ultimate Weapon lockout exceptions, Echo formulas and boost milestones, and Event Shop currencies, themes, songs, relics and bot rules.
- Reduced manual semantic review pending from 582 to 522.
- No canonical claim JSON was edited or promoted.


## 2026-12-09 — Source review block 0861–0920

- Compared 60 claims with current Tower Hub Events, Currency, and Cash pages.
- Matched 58 claim texts covering bot respec/Bot+, Gems, Cash, Coin income/spending, and Power Stones.
- Flagged claims 0914 and 0915 for the same Coin Bonus cap source drift as 0062: old level-200 / 3x claim versus current level-300 / 4x source.
- Reduced manual semantic review pending from 522 to 464.
- No canonical claim JSON was edited or promoted.


## 2026-12-09 — Source review block 0921–0980

- Compared 60 claims against current Tower Hub Currency, Milestones, and Profile pages.
- Matched Power Stones, Medals, Elite Cells, Bits, and Profile content; confirmed Milestones claims 0956–0962 already cited the current 2026-11-19 snapshot.
- Kept claim 0970's v26.0 introduction detail unconfirmed because the current Profile page does not repeat that version history.
- Reduced manual semantic review pending; no change to the Milestones snapshot revalidation queue from this block.
- No canonical claim JSON was edited or promoted.


## 2026-12-09 — Source review block 0981–1000

- Compared 20 claims with current Tower Hub Currency and Cash pages.
- Matched Tier 21 Elite Cell average / Cells-Kill enhancement statements, Coin Bonus levels 1–10, and enemy base Cash values through wave 40.
- Updated semantic dispositions for claims 0981–1000; see current ledger for the exact remaining pending count.
- No canonical claim JSON was edited or promoted.


## 2026-12-09 — Source review block 1001–1100

- Compared 100 Coin Bonus enhancement multiplier claims with the current Tower Hub Coins Per Kill Bonus page.
- Rechecked levels 11–110; all 100 values match the x1 unlock plus 0.01x-per-level rule. Claims 1041–1100 specifically cover levels 51–110.
- Recorded source freshness accurately: Tower Hub page says last verified 2026-11-01; current retrieval date is 2026-12-09.
- Confirmed the existing CSV dispositions for claims 1041–1100 were already FORMULA_RECALC_VERIFIED and the endpoint canonical blob SHA values match. CSV rows and canonical claim JSON were left unchanged.
- No claim was promoted; all remain EXTERNAL-UNVERIFIED. Manual semantic-review pending count remains 382.


## 2026-12-09 — Source review block 1101–1160

- Recalculated 60 Coin Bonus enhancement multiplier claims (levels 111–170) against the current Tower Hub x1 unlock plus 0.01x-per-level rule; all matched.
- Recorded source freshness: page last verified 2026-11-01; retrieved 2026-12-09.
- Confirmed all 60 existing CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED; canonical endpoint blob SHA values for claims 1101 and 1160 match.
- No CSV or canonical claim JSON changes were required. No claim was promoted; all remain EXTERNAL-UNVERIFIED. Manual semantic-review pending remains 382.


## 2026-12-09 — Source review block 1161–1220

- Recalculated 60 Coin Bonus enhancement multiplier claims (levels 171–230) against the current Tower Hub x1 unlock plus 0.01x-per-level rule; all matched.
- Recorded source freshness: page last verified 2026-11-01; retrieved 2026-12-09.
- Confirmed all 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED; canonical endpoint blob SHA values for claims 1161 and 1220 match.
- No CSV or canonical claim JSON change was needed. No claim was promoted; all remain EXTERNAL-UNVERIFIED. Manual semantic-review pending remains 382.


## 2026-12-09 — Source review block 1221–1280

- Recalculated 60 Coin Bonus enhancement multiplier claims (levels 231–290) against the current Tower Hub x1 unlock plus 0.01x-per-level rule; all matched.
- Recorded source freshness: page last verified 2026-11-01; retrieved 2026-12-09.
- Confirmed all 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED; canonical endpoint blob SHA values for claims 1221 and 1280 match.
- No CSV or canonical claim JSON change was needed. No claim was promoted; all remain EXTERNAL-UNVERIFIED. Manual semantic-review pending remains 382.


## 2026-12-09 — Source review block 1281–1340

- Rechecked Coin Bonus levels 291–300 (10 formula values), Coin Bonus cost-table levels 1–10 (10 cost/cumulative rows), and Cash Bonus levels 1–40 (40 formula values); all matched their current cited Tower Hub sources.
- Source freshness recorded: Tower Hub pages report last verified 2026-11-01; current retrieval date 2026-12-09.
- Confirmed the existing CSV classifications: 50 FORMULA_RECALC_VERIFIED and 10 TOWER_HUB_COST_TABLE_TRANSCRIPTION_VERIFIED; all 60 STRUCTURAL_REVIEWED. Canonical blob SHAs for claims 1281, 1290, 1291, 1300, 1301, and 1340 match the CSV.
- **Cash Bonus cap source divergence:** current Tower Hub Cash and Utility Enhancements pages both state 600 / 7x, while Fandom and TowerStats secondary community sources state 400 / 5x. Claims 1301–1340 only assert level values 1–40, which match. Their limitation text's description of 400 / 5x as an older Utility Enhancements page is stale against the currently retrieved Tower Hub Utility page. Recorded for Owner review; no canonical claim or source winner changed.
- No CSV or canonical claim JSON change was needed. All remain EXTERNAL-UNVERIFIED. Manual semantic-review pending remains 382.


## 2026-12-09 — Source review block 1341–1400

- Recalculated 60 Cash Bonus enhancement multiplier claims (levels 41–100) against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule; all matched.
- Recorded source freshness: page last verified 2026-11-01; retrieved 2026-12-09.
- Confirmed all 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED; canonical endpoint blob SHA values for claims 1341 and 1400 match.
- No CSV or canonical claim JSON change was needed. The previously recorded 600 / 7x versus 400 / 5x cap source divergence remains open for Owner review; these claims assert only levels 41–100.
- All claims remain EXTERNAL-UNVERIFIED.


## 2026-12-09 — Source review block 1401–1460

- Recalculated 60 Cash Bonus enhancement multiplier claims (levels 101–160) against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule; all matched.
- Recorded source freshness: page last verified 2026-11-01; retrieved 2026-12-09.
- Confirmed all 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED; canonical endpoint blob SHA values for claims 1401 and 1460 match.
- No CSV or canonical claim JSON change was needed. The previously recorded 600 / 7x versus 400 / 5x cap source divergence remains open for Owner review; these claims assert only levels 101–160.
- All claims remain EXTERNAL-UNVERIFIED.


## 2026-12-09 — Source review block 1461–1520

- Recalculated 60 Cash Bonus enhancement multiplier claims (levels 161–220) against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule; all matched.
- Recorded source freshness: page last verified 2026-11-01; retrieved 2026-12-09.
- Confirmed all 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED; canonical endpoint blob SHA values for claims 1461 and 1520 match.
- No CSV or canonical claim JSON change was needed. The previously recorded 600 / 7x versus 400 / 5x cap source divergence remains open for Owner review; these claims assert only levels 161–220.
- All claims remain EXTERNAL-UNVERIFIED.


## 2026-12-09 — Source review block 1521–1580

- Recalculated 60 Cash Bonus enhancement multiplier claims (levels 221–280) against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule; all matched.
- Recorded source freshness: page last verified 2026-11-01; retrieved 2026-12-09.
- Confirmed all 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED; canonical endpoint blob SHA values for claims 1521 and 1580 match.
- No CSV or canonical claim JSON change was needed. The previously recorded 600 / 7x versus 400 / 5x cap source divergence remains open for Owner review; these claims assert only levels 221–280.
- All claims remain EXTERNAL-UNVERIFIED.


## 2026-12-09 — Source review block 1581–1640

- Checked 60 Cash Bonus enhancement multiplier claims (levels 281–340) against Tower Hub's x1 unlock plus 0.01x-per-level rule; the claim texts follow the 3.81x–4.40x sequence.
- Recorded source freshness: Tower Hub Utility Enhancements page last verified 2026-11-01; retrieved 2026-12-09.
- Confirmed all 60 CSV rows were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED.
- Re-fetched canonical JSON records 1581 and 1640; endpoint blob SHAs match the CSV ledger and both remain EXTERNAL-UNVERIFIED with the expected source reference.
- No CSV or canonical claim JSON change was needed. Cash Bonus cap divergence (current Tower Hub 600 / 7x versus Fandom 400 / 5x) remains open for Owner review.
- Manual semantic-review pending count remains 382.


## 2026-12-09 — Final continuation review, claims 1641–2340

- Closed the remaining review of the 2,340-claim legacy population by reviewing the final 700 ledger rows.
- Recalculated 260 Cash Bonus and 150 Free Upgrades multiplier claims; all 410 matched the 1.00x unlock base plus 0.01x-per-level formula.
- Compared 290 Coin Bonus per-level costs and cumulative totals (levels 11–300) against TheTowerSDK `enhancement-costs.json` at pinned commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; all matched using integer arithmetic.
- Re-fetched 12 canonical JSON endpoint records (1641, 1700, 1701, 1760, 1801, 1820, 1821, 2000, 2001, 2051, 2061, 2340); their blob SHAs matched the existing CSV ledger. This does not claim all 700 JSON records were individually re-fetched.
- Confirmed the 700 rows were already STRUCTURAL_REVIEWED and retained EXTERNAL-UNVERIFIED status. No CSV or canonical claim JSON edits were needed.
- Clarified Cash Bonus source drift: current Tower Hub Cash, Utility, and v29.0.5 overview pages state 600 / 7x; Fandom and TowerStats retain 400 / 5x. Some canonical limitation text's attribution of 400 / 5x to an older Tower Hub Utility page is stale and remains for Owner review.
- Final CSV count remains 2,340 claims, IDs 0001–2340. Manual semantic-review queue remains 382 PENDING_MANUAL; existing source-drift, source-scope, snapshot, duplicate-owner, and missing-sourceRecord items remain open.
- No canonical claim was promoted or modified. No new branch, folder, or report file was created; only the four existing GKB report documents were updated.

## 2026-12-09 — Final Milestones manual review, claims 0101–0484

- Revalidated all 382 previously PENDING_MANUAL Milestones claims against the complete current Tower Hub full-text source, including reward tables for Tiers 1–24 and the Milestones description.
- 381 claims match current source text. Claim 0216 is a source-drift exception: canonical claim says Tier 4 Wave 40 Standard = 25 Gems; current English Tower Hub table says Card: Cells. Current Elite Cells page independently confirms Cells card unlock at Tier 4 Wave 40. The older Japanese translation retains the 2026-07-29 snapshot and the 25 Gems value. Flagged for Owner review; no canonical claim changed.
- Verified description/category claims 0317–0330 against current source text.
- Reclassified 377 rows as STRUCTURAL_AND_SOURCE_REVALIDATED, four as SOURCE_RECORD_MISSING (0367–0370), and claim 0216 as SOURCE_DRIFT_REVALIDATION_REQUIRED.
- Semantic queue closed: 381 SOURCE_TEXT_MATCHED_CURRENT_RETRIEVAL, one new SOURCE_DRIFT_REQUIRES_OWNER_REVIEW, zero PENDING_MANUAL.
- Re-fetched canonical JSON spot checks 0101, 0216, 0367–0370, and 0484; blob SHAs match ledger. Did not re-fetch every one of the 382 JSON files.
- All canonical claim verification statuses remain EXTERNAL-UNVERIFIED. No canonical claim JSON changed or promoted.
- Updated only existing GKB report/ledger files; no new branch or folder created.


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
