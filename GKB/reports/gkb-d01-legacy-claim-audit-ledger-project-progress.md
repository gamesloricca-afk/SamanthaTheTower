# GKB-D01 Legacy Claim Audit Ledger — Progress

- Work ID: GKB-D01-LEGACY-CLAIM-AUDIT-LEDGER-001
- As of: 2026-12-09
- Overall status: COMPLETED WITH OPEN OWNER DISPOSITIONS; SEMANTIC REVIEW CLOSED

| Workstream | Status |
|---|---|
| Inventory and canonical ID reconciliation (2,340) | COMPLETE |
| JSON parse and schema inspection (2,340) | COMPLETE |
| Provenance-field presence inspection (2,340) | COMPLETE |
| Source-reference inventory (20 unique URLs) | COMPLETE |
| SDK README source-text checks (2) | COMPLETE |
| Gameplay source-text checks (10) | COMPLETE |
| Gameplay / Game Speed / Tiers / Milestones source-text checks (0013–0052; 40) | COMPLETE WITH SCOPE QUALIFICATIONS |
| Game Speed / Currency / Shards / Cash / Milestones / Tournaments source-text checks (0053–0100; 48) | COMPLETE WITH EXCEPTIONS |
| Milestones / Copper tournament source checks (0485–0520; 36) | COMPLETE |
| Silver / Gold / Platinum / Champion / Legend tournament reward checks (0521–0620; 100) | COMPLETE |
| Legend / Daily Missions reward checks (0621–0680; 60) | COMPLETE |
| Daily Missions / Tiers / Gameplay / Guilds checks (0681–0730; 50) | COMPLETE WITH TIER-SCOPE QUALIFICATION |
| Dissonance / Events / Guilds / Tournaments checks (0731–0800; 70) | COMPLETE |
| Dissonance detail / Event Shop checks (0801–0860; 60) | COMPLETE |
| Events / Currency / Cash / Coins / Power Stones checks (0861–0920; 60) | COMPLETE WITH COIN BONUS CAP DRIFT |
| Power Stones / Medals / Elite Cells / Bits / Milestones / Profile checks (0921–0980; 60) | COMPLETE WITH VERSION QUALIFICATION |
| Elite Cell / Coin Bonus level 1–10 / Cash value checks (0981–1000; 20) | COMPLETE |
| Tower Hub Coin Bonus level 1–10 cost transcription (10) | COMPLETE |
| Formula-derived enhancement multiplier recalculation (1,040) | COMPLETE |
| SDK Coin Bonus costs and cumulative totals, levels 11–300 (290) | COMPLETE |
| Manual semantic review | OPEN — 382 pending; 604 current-source match / qualification / drift dispositions recorded |
| Milestones evidence snapshot revalidation | OPEN — 384 flagged; claims 0047–0050, 0076–0090, and 0485–0500 revalidated; 0956–0962 already used the current snapshot |
| Exact duplicate owner disposition (0230/0231) | OPEN |
| Same-subject source-scope disposition (0026/0061) | OPEN |
| Missing sourceRecord envelope follow-up (0367–0370) | OPEN — 4 records |
| Fandom secondary corroboration revalidation | OPEN — 10 references |
| Claim 0046 scope completeness review | OPEN |

## Latest review block — 0981–1000

Twenty claims were compared with current Currency and Cash pages. Elite Cell enhancement and tier values, Coin Bonus levels 1–10, and Cash enemy values through wave 40 match the current tables.

## Latest review block — 0921–0980

Sixty claims were checked against current Currency, Milestones, and Profile pages. Fifty-nine matched current source text; claim 0970's v26.0 introduction detail is not confirmed by the current Profile page. Milestones claims 0956–0962 already cited the current 2026-11-19 snapshot, so they were not counted as stale-snapshot revalidations.

## Latest review block — 0861–0920

Sixty claims were checked against current Events, Currency, Cash, and Coin pages. Fifty-eight match the cited source text. Claims 0914 and 0915 are flagged for source drift because the current Coin Bonus cap is level 300 / 4x rather than level 200 / 3x.

## Latest review block — 0801–0860

Sixty claims were compared against current Dissonance and Events pages. Dissonance Recovery Package, UW and Echo exception details, formula factors, and boost table values match; Event Shop currency/theme/song/relic/bot rules match.

## Latest review block — 0731–0800

Seventy claims were checked against current Dissonance, Events, Guilds, and Tournaments pages. All 70 matched the cited source text and tables. No canonical claim status was promoted.

## Latest review block — 0681–0730

Fifty claims were compared against current Daily Missions, Tiers, Gameplay, and Guilds pages. All matched their cited source text; claim 0698 remains qualified as a Tier 16–21 subset while the current page describes Tier 16–24.

## Latest review block — 0621–0680

Sixty claims were checked against the current Tower Hub Tournaments and Daily Missions pages. The remaining Legend reward rows, all weekly mission reward milestones, and per-mission rewards for Tiers 1–8 match the current tables.

## Latest review block — 0521–0620

One hundred tournament reward claims were compared against current Tower Hub tables for Silver, Gold, Platinum, Champion, and Legend. All checked Gems, Power Stones, and Keys values match the source table. All remain `EXTERNAL-UNVERIFIED` as game truth.

## Latest review block — 0485–0520

Thirty-six claims were checked against current Milestones and Tournaments pages. Milestones claims 0485–0500 match totals, displayed reward rows, wave-threshold patterns, and Tier 23 Fleet BC lab entries / unknown-order note. Copper reward claims 0501–0520 match the current rank table. Sixteen Milestones records were removed from the snapshot revalidation queue.

## Latest review block — 0053–0100

Forty-eight claims were compared against current Game Speed, Currency, Shards, Cash, Milestones, and Tournaments sources. Claim 0061's text matches its cited Currency page but remains under source-scope review with 0026. Claim 0062 is source-drift flagged: current Currency page gives Coin Bonus cap 300 / 4x versus the claim's 200 / 3x. Claims 0076–0090 were revalidated against the current Milestones page. Claim 0100 retains a protected-tier wording qualification. No canonical claims were edited.

## Latest review block — 0013–0052

Forty claims were checked against the current Tower Hub Gameplay, Game Speed, Tiers, and Milestones pages. Claim 0026 remains subject to the 0026/0061 source-scope review despite matching its Gameplay citation. Claim 0046 is supported only for the stated Tier 16–21 subset; the current page covers Tier 16–24. Claims 0047–0050 have been revalidated against the current Milestones page. All remain externally unverified as game truth.

## Population reconciliation

The archive contained 2,362 valid JSON files. The 2,340 canonical `GKB-GAME-FUNDAMENTALS` IDs were all present exactly once. The remaining 22 files use separate `CLM-D01-GF` and `CLM-D01-SDK-GF` namespaces and are not canonical D01 duplicates.

## Metadata gaps

Source name, source reference, evidence, and retrieval date are populated for all canonical claims. Missing-field counts: sourceVersion 2,057; publicationDate 2,060; applicableGameVersion 2,090. Four records lack a `sourceRecord` object. All 2,340 canonical verification statuses remain `EXTERNAL-UNVERIFIED`.

## Snapshot freshness

Of 426 claims citing the Milestones page, 419 evidence notes use the older 2026-07-29 page verification date; the current page reports 2026-11-19. This is a revalidation flag, not an automatic invalidation.

## Preservation

No canonical claim JSON was edited, merged, deleted, or promoted. No new branch or folder was created. Only existing files under `GKB/reports/` were updated.


## Latest review block — 1001–1100

One hundred Coin Bonus enhancement multiplier claims were compared with the current Tower Hub Coins Per Kill Bonus page. All values for levels 11–110 match the stated x1 unlock plus 0.01x per level rule. The page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. The 1041–1100 CSV dispositions were already recorded as FORMULA_RECALC_VERIFIED and their canonical blob hashes match; no CSV or claim JSON edit was needed. All remain EXTERNAL-UNVERIFIED as game truth. Manual semantic-review pending remains 382.


## Latest review block — 1101–1160

Sixty Coin Bonus enhancement multiplier claims for levels 111–170 were recalculated against the current Tower Hub x1 unlock plus 0.01x-per-level rule. All 60 values match. The page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. CSV dispositions were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED, and canonical endpoint blob hashes match; no CSV or claim JSON edit was needed. All remain EXTERNAL-UNVERIFIED as game truth. Manual semantic-review pending remains 382.


## Latest review block — 1161–1220

Sixty Coin Bonus enhancement multiplier claims for levels 171–230 were recalculated against Tower Hub's x1 unlock plus 0.01x-per-level rule. All 60 values match. The page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. CSV dispositions were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED, and canonical endpoint blob hashes match; no CSV or claim JSON edit was needed. All remain EXTERNAL-UNVERIFIED as game truth. Manual semantic-review pending remains 382.


## Latest review block — 1221–1280

Sixty Coin Bonus enhancement multiplier claims for levels 231–290 were recalculated against Tower Hub's x1 unlock plus 0.01x-per-level rule. All 60 values match. The page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. CSV dispositions were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED, and canonical endpoint blob hashes match; no CSV or claim JSON edit was needed. All remain EXTERNAL-UNVERIFIED as game truth. Manual semantic-review pending remains 382.


## Latest review block — 1281–1340

Sixty claims were checked across three groups: Coin Bonus multiplier levels 291–300 (10/10 match), Coin Bonus cost-table levels 1–10 (10/10 cost and cumulative values match), and Cash Bonus multiplier levels 1–40 (40/40 match). Tower Hub pages report last verification on 2026-11-01 and were retrieved on 2026-12-09. Existing CSV dispositions were already correct: 50 FORMULA_RECALC_VERIFIED, 10 TOWER_HUB_COST_TABLE_TRANSCRIPTION_VERIFIED, all 60 STRUCTURAL_REVIEWED. Endpoint and group-boundary canonical blob hashes match the ledger.

A source-scope qualification remains open: current Tower Hub Cash and Utility Enhancements pages state Cash Bonus cap 600 / 7x, while Fandom and TowerStats secondary community references state 400 / 5x. The limitations on claims 1301–1340 call 400 / 5x an older Utility Enhancements page, but the currently retrieved Tower Hub Utility page also states 600 / 7x. The claim texts assert only levels 1–40, whose values match. Keep this as an Owner-review item; no canonical change or cap selection was made. All remain EXTERNAL-UNVERIFIED. Manual semantic-review pending remains 382.


## Latest review block — 1341–1400

Sixty Cash Bonus multiplier claims for levels 41–100 were recalculated against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule. All 60 values match. The page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. CSV dispositions were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED, and endpoint canonical blob hashes match; no CSV or claim JSON edit was needed. The Cash Bonus cap/source-scope divergence recorded in the preceding review remains open; this batch asserts only per-level values, not a cap. All remain EXTERNAL-UNVERIFIED.


## Latest review block — 1401–1460

Sixty Cash Bonus multiplier claims for levels 101–160 were recalculated against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule. All 60 values match. The page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. CSV dispositions were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED, and endpoint canonical blob hashes match; no CSV or claim JSON edit was needed. The Cash Bonus cap/source-scope divergence recorded in the preceding review remains open; this batch asserts only per-level values, not a cap. All remain EXTERNAL-UNVERIFIED.


## Latest review block — 1461–1520

Sixty Cash Bonus multiplier claims for levels 161–220 were recalculated against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule. All 60 values match. The page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. CSV dispositions were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED, and endpoint canonical blob hashes match; no CSV or claim JSON edit was needed. The Cash Bonus cap/source-scope divergence recorded earlier remains open; this batch asserts only per-level values, not a cap. All remain EXTERNAL-UNVERIFIED.


## Latest review block — 1521–1580

Sixty Cash Bonus multiplier claims for levels 221–280 were recalculated against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule. All 60 values match. The page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. CSV dispositions were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED, and endpoint canonical blob hashes match; no CSV or claim JSON edit was needed. The Cash Bonus cap/source-scope divergence recorded earlier remains open; this batch asserts only per-level values, not a cap. All remain EXTERNAL-UNVERIFIED.


## Latest review block — 1581–1640

Sixty Cash Bonus enhancement multiplier claims for levels 281–340 were checked against Tower Hub's current x1 unlock plus 0.01x-per-level rule. Their claim texts follow the calculated 3.81x–4.40x sequence. The Tower Hub Utility Enhancements page self-reports last verification on 2026-11-01 and was retrieved on 2026-12-09. Existing CSV dispositions were already FORMULA_RECALC_VERIFIED / STRUCTURAL_REVIEWED. Canonical JSON endpoints 1581 and 1640 were re-fetched; blob SHAs match the ledger and both records remain EXTERNAL-UNVERIFIED. No CSV or canonical JSON edit was needed. Cash Bonus cap divergence (Tower Hub 600 / 7x versus Fandom 400 / 5x) remains an Owner-review issue; this batch does not resolve it. Manual semantic-review pending remains 382.


## Final review block — claims 1641–2340 — 2026-12-09

The remaining legacy claim review is complete. A total of 700 existing CSV rows were checked: 260 Cash Bonus multiplier claims (levels 341–400 and 401–600), 150 Free Upgrades multiplier claims (levels 1–150), and 290 Coin Bonus cost/cumulative claims (levels 11–300). All 410 multiplier calculations matched the x1 unlock base plus 0.01x per level. All 290 cost and cumulative totals matched the pinned TheTowerSDK dataset at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, recomputed with integer arithmetic.

Twelve canonical JSON endpoint records were re-fetched and their blob SHAs matched the CSV. All 700 ledger rows were already STRUCTURAL_REVIEWED and all claims remain EXTERNAL-UNVERIFIED. No claim JSON or CSV classification was changed.

The Cash Bonus source note is clarified: current Tower Hub Cash / Utility / v29.0.5 pages report 600 levels / 7x; Fandom and TowerStats still report 400 / 5x. Some canonical limitation text incorrectly attributes the 400 / 5x figure to an older Tower Hub Utility page. Keep this stale attribution for Owner review; do not rewrite claims in this audit.

**Overall ledger:** 2,340 claims, all EXTERNAL-UNVERIFIED. Manual semantic review remains 382 PENDING_MANUAL. Open owner/source queues remain as listed in the final checkpoint and ledger.

## Final Milestones manual-review block — 2026-12-09

Completed the remaining 382 manual semantic reviews (claims 0101–0484, excluding already separately dispositioned duplicate candidates 0230–0231). All were compared against the complete current Tower Hub Milestones source text, including the Tiers 1–24 tables and explanatory text. 381 match the current source. Claim 0216 is the only new source-drift exception: old claim 25 Gems versus current English Tower Hub Card: Cells at Tier 4 Wave 40 Standard. Current Elite Cells documentation also places the Cells card unlock at Tier 4 Wave 40. The older Japanese translation remains at its 2026-07-29 snapshot and shows 25 Gems. This discrepancy is left for Owner review; no canonical JSON edit was made.

Four claims (0367–0370) match current table values but remain structurally incomplete because their canonical records lack sourceRecord envelopes. CSV semantic pending is now zero. Updated CSV counts: 976 SOURCE_TEXT_MATCHED_CURRENT_RETRIEVAL; 4 SOURCE_DRIFT_REQUIRES_OWNER_REVIEW; 0 PENDING_MANUAL. All 2,340 verification statuses remain EXTERNAL-UNVERIFIED. Seven canonical JSON spot-check files (0101, 0216, 0367–0370, 0484) were re-fetched; blob SHAs matched the ledger.

Remaining Owner issues: 4 source drift claims (0062, 0914, 0915, 0216); source-scope claims 0026/0061; duplicate-owner claims 0230/0231; claim 0970 version-scope uncertainty; and missing sourceRecord envelopes 0367–0370.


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
