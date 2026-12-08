# GKB D01 Legacy Claim Audit Ledger — Full Population Review

- Work ID: GKB-D01-LEGACY-CLAIM-AUDIT-LEDGER-001
- Authorization: Explicit owner authorization, 2026-12-09
- Branch: GKB
- Audit input: Owner-uploaded `GKB-game-fundamentals-claims.zip`
- Status: **FULL LEGACY CLAIM AUDIT COMPLETE FOR ALL 2,340 CANONICAL RECORDS; MILESTONES MANUAL REVIEW CLOSED; COMPLETED WITH OPEN OWNER DISPOSITIONS**
- Location: Existing `GKB/reports/` only
- Canonical claim write boundary: Owner-authorized corrections applied to seven existing claim JSON files; all other canonical claims remain read-only.

## 1. Population reconciliation

The uploaded archive contained 2,362 JSON files. All 2,362 parsed as valid JSON.

| Population | Count | Treatment |
|---|---:|---|
| Canonical `GKB-GAME-FUNDAMENTALS-0001` through `2340` | 2,340 | Full audit population |
| `CLM-D01-GF-001` and `002` | 2 | Separate namespace; not canonical D01 IDs |
| `CLM-D01-SDK-GF-001` through `020` | 20 | Separate namespace; not canonical D01 IDs |
| Total JSON files | 2,362 | All parsed |

Every canonical ID from 0001 through 2340 is present exactly once. There are no missing canonical IDs, no repeated canonical claim IDs, and no identical-file SHA-256 duplicates within the canonical population. The earlier apparent 20 duplicate IDs came from grouping by the numeric suffix and mixing the `GF`, `SDK-GF`, and `GKB-GAME-FUNDAMENTALS` namespaces. No files were deleted, merged, or changed.

## 2. Structural audit — all 2,340 canonical records

| Check | Result |
|---|---:|
| Valid JSON documents | 2,340 / 2,340 |
| Exact canonical IDs present | 2,340 / 2,340 |
| Domain equals `game-fundamentals` | 2,340 / 2,340 |
| Non-empty subject and claim | 2,340 / 2,340 |
| Classification populated | 2,340 / 2,340 |
| Verification status populated | 2,340 / 2,340 |
| Provenance is an array | 2,340 / 2,340 |
| `relatedClaims`, `relationships`, `limitations` are arrays | 2,340 / 2,340 |
| `sourceRecord` object absent | 4 |

The four records without a `sourceRecord` object are:

- `GKB-GAME-FUNDAMENTALS-0367`
- `GKB-GAME-FUNDAMENTALS-0368`
- `GKB-GAME-FUNDAMENTALS-0369`
- `GKB-GAME-FUNDAMENTALS-0370`

These four still contain populated provenance, source name, source reference, evidence, and retrieval date. The gap is in the source-record decision/review envelope, not in the provenance array itself. Their current cited Milestones page lists the corresponding Tier 17 and Tier 18 Wave 60 rewards; no canonical claim was modified to fill the missing envelope.

## 3. Provenance and metadata audit

The 2,340 canonical claims contain 2,350 provenance entries: 2,330 claims have one entry and 10 claims have two entries. The entries reference 20 distinct source URLs across five source-name labels.

| Provenance field / context | Claims with a gap |
|---|---:|
| `sourceName` | 0 |
| `sourceReference` | 0 |
| `evidence` | 0 |
| `retrievedAt` | 0 |
| `sourceVersion` | 2,057 |
| `publicationDate` | 2,060 |
| `applicableGameVersion` | 2,090 |

All 2,340 records retain `verificationStatus: EXTERNAL-UNVERIFIED`. No claim was promoted.

Missing `sourceVersion`, `publicationDate`, and `applicableGameVersion` are distinct metadata gaps. A page's “last verified” date is not silently substituted for a publication date; an SDK package version, Git commit, metadata format, or `readAgainstVersion` is not silently substituted for the applicable game version. The CSV records the observed gaps without inventing values.

## 4. Record groups with completed value/source checks

| Group | Count | Result |
|---|---:|---|
| SDK README claims 0001–0002 | 2 | Claim text checked against the pinned SDK README |
| Gameplay claims 0003–0012 | 10 | Claim text checked against the cited Gameplay page |
| Gameplay, Game Speed, Tiers, and Milestones claims 0013–0052 | 40 | All 40 claim texts checked against current retrieved source text; qualifications retained for 0026 and 0046; Milestones snapshot revalidated for 0047–0050 |
| Game Speed, Currency, Shards, Cash, Milestones, and Tournaments claims 0053–0100 | 48 | 46 source-text matches including one scope-qualified match; 0061 remains a source-scope review item; 0062 is contradicted by the current page and requires owner disposition; Milestones snapshot revalidated for 0076–0090 |
| Milestones totals/reward patterns and Copper tournament rewards, claims 0485–0520 | 36 | All 36 claim texts match current source tables and descriptions; 16 Milestones records revalidated against the current page |
| Silver, Gold, Platinum, Champion, and Legend tournament reward claims 0521–0620 | 100 | All 100 values match the current Tower Hub tournament reward tables |
| Legend tournament remainder and Daily Missions rewards, claims 0621–0680 | 60 | All 60 claim texts match current Legend rewards and Daily Missions tables |
| Daily Missions, Tiers, Gameplay, and Guilds claims 0681–0730 | 50 | All 50 claim texts match current source pages; Tier 16–21 statement retained as a narrower subset of the current Tier 16–24 range |
| Dissonance, Events, Guilds, and Tournaments claims 0731–0800 | 70 | All 70 claim texts match current source pages and tables |
| Dissonance and Events detail claims 0801–0860 | 60 | All 60 claim texts match current Dissonance and Events pages, including exceptions, formulas, tables, shop, and relic rules |
| Event, Gems, Cash, Coins, and Power Stones claims 0861–0920 | 60 | 58 claim texts match current sources; claims 0914–0915 are contradicted by the current Coin Bonus cap and require owner disposition |
| Power Stones, Medals, Elite Cells, Bits, Milestones, and Profile claims 0921–0980 | 60 | 59 current-source matches; claim 0970 retains an unconfirmed v26.0 introduction detail; Milestones claims 0956–0962 already used the current snapshot and were semantically rechecked |
| Elite Cell, Coin Bonus level 1–10, and Cash enemy-value claims 0981–1000 | 20 | All 20 values/claims match the current Currency and Cash tables |
| Coin Bonus table costs, levels 1–10 (1291–1300) | 10 | Values and cumulative totals match the cited Tower Hub table |
| Formula-derived enhancement multipliers | 1,040 | All recalculated values match the stated 1.00x base plus 0.01x per level |
| SDK Coin Bonus costs, levels 11–300 (2051–2340) | 290 | Every per-level cost and cumulative sum matches the pinned SDK data file |

The 1,040 formula-derived records comprise Coin Bonus levels 11–300 (290), Cash Bonus levels 1–400 (400), Free Upgrades levels 1–100 (100), Cash Bonus levels 401–600 (200), and Free Upgrades levels 101–150 (50).

The 290 SDK cost records were compared against `TheTowerSDK` file `src/data/workshop/enhancement-costs.json` at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The per-level values and cumulative sums match for all 290 levels. Ten of these records also cite a Fandom page as secondary corroboration; that secondary page could not be independently re-opened during this audit. The primary pinned SDK data was accessible and matched.

### 4.1 Current-source semantic review — claims 0013–0052

Forty claims were compared individually with the current retrieved Tower Hub pages. Gameplay claims 0013–0034 match the current Gameplay text (page last verified 2026-07-29, sections Tower, Enemies, and Currencies). Game Speed claims 0035–0042 match the current Game Speed page (last verified 2026-11-01). Tier claims 0043–0046 and 0051 match the current Tiers page (last verified 2026-11-19). Milestones claims 0047–0050 match the current Milestones page (last verified 2026-11-19).

Disposition details:
- 38 claims are recorded as `SOURCE_TEXT_MATCHED_CURRENT_RETRIEVAL`.
- Claim 0026 is source-text matched, but its subject remains under source-scope review against claim 0061; matching text does not settle the different page scopes.
- Claim 0046 is source-text matched for its stated Tier 16–21 subset. The current Tiers page describes the broader Tier 16–24 range, so 0046 remains explicitly scope-limited rather than being treated as a complete current range.
- Claims 0047–0050 were revalidated against the current Milestones page and removed from the stale-snapshot queue.

Source retrieval details: Gameplay https://www.tower-hub.com/wiki/system/gameplay (lines 22–52; page last verified 2026-07-29); Game Speed https://www.tower-hub.com/wiki/workshop/game-speed (lines 10–29; page last verified 2026-11-01); Tiers https://www.tower-hub.com/wiki/system/tiers (lines 10–24; page last verified 2026-11-19); Milestones https://www.tower-hub.com/wiki/guide/milestones (lines 9–13; page last verified 2026-11-19).

### 4.2 Current-source semantic review — claims 0053–0100

Forty-eight claims were compared individually with current Tower Hub source text. The reviewed sources were Game Speed, Currency, Shards, Cash, Milestones, and Tournaments. Forty-six records have source-text support (including one qualified wording case), claim 0061 remains a same-subject/different-source-scope review item, and claim 0062 is contradicted by the currently retrieved Currency page.

Key dispositions:
- Claims 0053–0060 and 0063–0075 match the current Game Speed, Currency, Shards, and Cash source text.
- Claims 0076–0090 match the current Milestones reward description/table. Their stale evidence snapshots were revalidated against the page currently marked last verified 2026-11-19; these 15 records leave the snapshot-revalidation queue.
- Claims 0091–0099 match the current Tournaments page. Claim 0100 matches the v25 promotion/demotion description but retains a wording qualification because the source describes protected tiers and separately says players cannot be dropped back into Copper or Silver; do not broaden that wording beyond the page.
- Claim 0061's four-source list matches the current Currency page, but its shared subject with claim 0026 remains an open source-scope comparison, not a duplicate finding.
- Claim 0062 states a Coin Bonus cap of level 200 / 3x. The currently retrieved Currency page (last verified 2026-11-01) states level 300 / 4x, while retaining the 50-billion unlock threshold and 0.01x per-level increase. The old evidence note points to a 2026-07-29 snapshot. This is recorded as source drift requiring owner review; the canonical claim was not rewritten.

Sources: Game Speed https://www.tower-hub.com/wiki/workshop/game-speed (lines 27–29); Currency https://www.tower-hub.com/wiki/currency/currency (lines 13, 65–73, 91–113, 126–156; last verified 2026-11-01); Shards https://www.tower-hub.com/wiki/currency/currency-shards (lines 9–12); Cash https://www.tower-hub.com/wiki/currency/currency-cash (lines 25–30, 49–70); Milestones https://www.tower-hub.com/wiki/guide/milestones (lines 9–13 and reward tables; last verified 2026-11-19); Tournaments https://www.tower-hub.com/wiki/system/tournaments (lines 9–12, 38–49, 77–79; last verified 2026-11-01).

### 4.3 Current-source review — claims 0485–0520

Thirty-six claims were compared with current source content. Claims 0485–0500 match the current Milestones page: aggregate totals are shown in its totals table; Tier 1–3 rewards are visible in the first milestone table; the Tier 19–21 and Tier 22–24 tables show the 10–80 wave pattern; the Tier 23 Fleet Ultimate BC Lab appears at Waves 40, 50, and 60; and the page explicitly says the exact order of Fleet / Ultimate Battle Condition lab unlocks is unconfirmed. These 16 Milestones claims were removed from the stale-snapshot queue.

Claims 0501–0520 match the current Copper tournament reward table for ranks 1–30, including the Gems and Power Stones values for each rank band. The Tournaments page currently identifies itself as last verified 2026-11-01.

Sources: Milestones https://www.tower-hub.com/wiki/guide/milestones (last verified 2026-11-19; totals lines 34–40, Tier 1–3 lines 41–55, Tier 19–24 tables lines 137–172); Tournaments https://www.tower-hub.com/wiki/system/tournaments (last verified 2026-11-01; Copper reward table lines 77–95).

### 4.4 Current-source review — claims 0521–0620

One hundred claim records were checked against the current Silver, Gold, Platinum, Champion, and Legend tournament reward tables. Gems and Power Stones matched for all 80 claims covering Silver through Champion. The 20 Legend claims checked also match the current Gems, Power Stones, and Keys rows, including the key payouts for ranks 1 through 10 and the partial rank 11–12 row represented in this ID block.

Source: https://www.tower-hub.com/wiki/system/tournaments (page last verified 2026-11-01; Silver through Legend reward tables lines 96–173).

### 4.5 Current-source review — claims 0621–0680

Sixty claims were checked against current source tables. Claims 0621–0630 match the remaining Legend league rewards (rank 11–12 through 23–30), including Keys. Claims 0631–0665 match all seven weekly Daily Missions reward milestones (5 through 35 completions) across Coins multiplier, Gems, Medals, Power Stones, and Tokens. Claims 0666–0680 match the Daily Missions per-mission Coins and Shards rows for highest unlocked Tiers 1–8.

Sources: Tournaments https://www.tower-hub.com/wiki/system/tournaments (last verified 2026-11-01; Legend table lines 160–174); Daily Missions https://www.tower-hub.com/wiki/system/daily-missions (last verified 2026-11-01; per-mission rows lines 28–44 and weekly reward rows lines 45–57).

### 4.6 Current-source review — claims 0681–0730

Fifty claims were checked against current Tower Hub source pages. Claims 0681–0685 match the Daily Missions per-mission table for Tiers 8–10. Claims 0686–0695 match the page's refresh schedule, mission counts, eight-open-mission cap, 3-Gem payout, weekly thresholds/reset, and account-progression scaling description. Claims 0696–0700 match the current Tiers page for the 24-tier count, standard Wave 100 unlock rule, and fixed Battle Conditions from Tier 14; claim 0698 is supported for its stated Tier 16–21 subset, while the current page covers Tier 16–24. Claims 0701–0715 match the Gameplay page's wave/round definitions, stage sequence, timings, UI, and currency display. Claims 0716–0730 match the Guilds page's unlock, capacity, creation cost/options, join rules, season duration, token conversion, Guardian access, weekly contribution source, and tier-scaled coin reward description.

Sources: Daily Missions https://www.tower-hub.com/wiki/system/daily-missions (last verified 2026-11-01; lines 28–69); Tiers https://www.tower-hub.com/wiki/system/tiers (last verified 2026-11-19; lines 10–28); Gameplay https://www.tower-hub.com/wiki/system/gameplay (last verified 2026-07-29; lines 22–52); Guilds https://www.tower-hub.com/wiki/system/guilds (last verified 2026-07-29; lines 9–42).

### 4.7 Current-source review — claims 0731–0800

Seventy claims were compared individually with current Tower Hub source text. Claims 0731–0745 match the Dissonance page's unlock, per-tier availability, lockouts, boost categories/caps, wave-5000 cap, normal-run application, and tournament/Echo distinctions. Claims 0746–0760 match the Events page's unlock and two-week cycle, mission schedule, mission persistence, medal use, relic progress exclusions, and event-booster scope/repeat-purchase rule. Claims 0761–0775 match the Guild weekly reward chest contribution table. Claims 0776–0788 match the Tournament ticket, bracket, schedule, promotion/demotion, and tier-plus difficulty descriptions. Claims 0789–0790 match the Event Booster scope statement. Claims 0791–0800 match the Dissonance lockout stats and listed exceptions.

Sources: Dissonance https://www.tower-hub.com/wiki/system/dissonance (last verified 2026-11-01; lines 9–49 and 56–61); Events https://www.tower-hub.com/wiki/system/events (last verified 2026-11-01; lines 11–47 and 71–74); Guilds https://www.tower-hub.com/wiki/system/guilds (last verified 2026-07-29; lines 38–53); Tournaments https://www.tower-hub.com/wiki/system/tournaments (last verified 2026-11-01; lines 38–60).

### 4.8 Current-source review — claims 0801–0860

Sixty claims were compared individually with current Tower Hub source text. Claims 0801–0835 match the Dissonance page's Recovery Package and Utility exceptions, Ultimate Weapon lockout exceptions, Echo parameters/formulas, and the 3x/5x boost milestone table. Claims 0836–0860 match the Events page's Event Shop availability and stock, currency exchanges and pricing resets, shard-type/cost behavior, theme rotation and prices, song prices/coin bonus, relic unlock thresholds and limited shop examples, permanent bot ownership, and between-round bot toggling.

Sources: Dissonance https://www.tower-hub.com/wiki/system/dissonance (last verified 2026-11-01; lines 40–70); Events https://www.tower-hub.com/wiki/system/events (last verified 2026-11-01; lines 81–108).

### 4.9 Current-source review — claims 0861–0920

Sixty claims were compared against current Events, Currency, Cash, and Coin source text. Claims 0861–0865 match Bot respec and Bot+ rules; 0866–0880 match Gem values, spawn cadence, listed sources and spending uses; 0881–0895 match Cash persistence, sources, enemy value scaling, payout order, Interest, and cash-flow improvements; 0896–0913 and 0916–0920 match Coin income/spending and Power Stone rules. Claims 0914 and 0915 are the two exceptions: they preserve the old level-200 / 3x Coin Bonus cap, while the current Currency page states level 300 / 4x. These are recorded as source drift, not silently rewritten.

Sources: Events https://www.tower-hub.com/wiki/system/events (last verified 2026-11-01; lines 125–131); Currency https://www.tower-hub.com/wiki/currency/currency (last verified 2026-11-01; lines 90–98 and 67–73); Cash https://www.tower-hub.com/wiki/currency/currency-cash (last verified 2026-11-01; lines 25–70).

### 4.10 Current-source review — claims 0921–0980

Sixty claims were checked against current Currency, Milestones, and Profile pages. Claims 0921–0927 match Power Stone, Medal, and Elite Cell source/sink descriptions. Claims 0928–0940 and 0971–0980 match the current Tier 14–21 base Elite Cell table. Claims 0941–0955 match Bits use, sources, weekly totals, Guild Store purchase prices/quantities, Chip slot costs, and Token sources. Claims 0956–0962 match the current Milestones page's reward nature, claim interface, and Tier 23 Fleet lab / unknown-order note. Their evidence already identified the page as last verified 2026-11-19, so they were semantically rechecked but were not part of the stale-snapshot queue. Claims 0963–0969 match Profile access and display details. Claim 0970's statement that the guild display began in v26.0 is not repeated on the current Profile page, although the page still shows the current guild field; its version-introduction detail remains unconfirmed rather than being inferred.

Sources: Currency https://www.tower-hub.com/wiki/currency/currency (last verified 2026-11-01; lines 94–125 and 126–156); Milestones https://www.tower-hub.com/wiki/guide/milestones (last verified 2026-11-19; lines 9–13, 26–32, 155–160); Profile https://www.tower-hub.com/wiki/system/profile (last verified 2026-07-29; lines 10–30).

### 4.11 Current-source review — claims 0981–1000

Twenty claims were compared with the current Currency and Cash pages. Claims 0981–0985 match the Tier 21 Elite Cell average and Cells/Kill enhancement unlock/increment statements. Claims 0986–0995 match the current Coin Bonus level 1–10 table (1.01x through 1.10x). Claims 0996–1000 match the current enemy base Cash value table for waves 1–9 through wave 40.

Sources: Currency https://www.tower-hub.com/wiki/currency/currency (last verified 2026-11-01; lines 106–125 and 73–85); Cash https://www.tower-hub.com/wiki/currency/currency-cash (last verified 2026-11-01; lines 30–45).

## 5. Source drift and record-level exceptions

### 5.1 Milestones snapshot freshness

There are 426 claims citing the Tower Hub Milestones page. Evidence on 419 of those records identifies the page as last verified on 2026-07-29, while the currently retrieved page identifies itself as last verified on 2026-11-19. The seven remaining records already cite the newer date.

This is a source-snapshot freshness issue, not proof that the 419 claims are false. Those 419 records are flagged for revalidation against the current page. In the CSV, 413 carry the direct snapshot-revalidation status; four additionally carry the missing-`sourceRecord` status and two additionally carry the duplicate-owner-review status.

Current source: https://www.tower-hub.com/wiki/guide/milestones

### 5.2 Same subject, different source scope — 0026 and 0061

Both records use subject `economy.coins.earning-sources`, but they are not interchangeable duplicates:

- 0026 attributes a broader list of sources to the Gameplay page.
- 0061 attributes a four-item list to the Currency page.

The two pages describe different source scopes. Preserve both as separate source-attributed claims pending an owner decision; do not merge them merely because the subject key matches.

Sources:
- https://www.tower-hub.com/wiki/system/gameplay
- https://www.tower-hub.com/wiki/currency/currency

### 5.3 Exact duplicate candidate — 0230 and 0231

These records have the same subject, claim text, provenance, and evidence; only `claimId` differs. They are an exact semantic duplicate candidate. Both remain intact and are flagged for owner disposition. No merge or deletion was performed.

### 5.4 Tier unlock claim scope — 0046

Claim 0046 records the 300-wave unlock threshold for Tiers 16–21 and cites a page snapshot last verified 2026-07-29. The currently retrieved Tiers page states that Tiers 16–24 require the preceding Tier's Wave 300 milestone and identifies its data as of v29.1.2. Claim 0046 is bounded to 16–21, so it is not automatically false, but it is no longer an exhaustive description of the current page's range. Revalidate/update scope only under a separate authorized claim edit.

Current source: https://www.tower-hub.com/wiki/system/tiers

### 5.5 Coin Bonus enhancement source drift — 0062

Claim 0062's evidence describes the Currency page as last verified 2026-07-29 and states a level-200 / 3x cap. The currently retrieved page is marked last verified 2026-11-01 and states a level-300 / 4x cap; the 50-billion unlock threshold and 0.01x increment remain unchanged. Treat this as a source-version drift requiring owner disposition. No claim JSON was edited.

### 5.6 Repeated Coin Bonus cap drift — 0914 and 0915

Claims 0914 and 0915 separately assert the old Coin Bonus cap of level 200 and 3x. The current Currency page, last verified 2026-11-01, states level 300 and 4x. This is the same current-source drift already noted in claim 0062, now represented in two additional atomic claims. All three remain untouched pending owner disposition.

## 6. Audit disposition and remaining work

All 2,340 canonical records have now received structural and provenance-field inspection. The remaining statuses are dispositions or follow-up work, not unread canonical records.

| Follow-up | Count |
|---|---:|
| Manual semantic review still pending | 382 |
| Milestones source-snapshot revalidation required | 384 |
| Missing `sourceRecord` envelope | 4 |
| Current-source drift owner review (claims 0062, 0914, 0915) | 3 |
| Exact duplicate owner disposition | 2 |
| Same-subject source-scope disposition | 2 |
| Formula-derived multiplier checks completed | 1,040 |
| SDK cost and cumulative checks completed | 290 |
| Tower Hub level 1–10 cost table checks completed | 10 |

The manual semantic-review status is intentionally not treated as a game-truth verification. Tower Hub, TheTowerSDK, and Fandom are community sources, not official game authorities. All canonical verification statuses therefore remain `EXTERNAL-UNVERIFIED`.

## 7. Safeguards

- Canonical claim JSON files were read-only throughout this audit.
- No claim was edited, merged, deleted, promoted, or assigned an inferred game version.
- No new branch or folder was created.
- Only existing report files under `GKB/reports/` were updated.
- The CSV ledger contains one row for each of the 2,340 canonical claim IDs, including observed metadata flags, source references, computed Git blob SHA, and explicit audit/semantic-review dispositions.


### 5.7 Coin Bonus enhancement multiplier formula — 1001–1100

Claims 1001–1100 were checked against the current Tower Hub Coins Per Kill Bonus page. The page states that Coin Bonus unlocks at x1, adds 0.01x per level, and reaches level 300 / 4x. All 100 claim values (levels 11–110) match the calculation 1 + 0.01 × level, including the 60 claims 1041–1100 (levels 51–110). The page identifies itself as last verified 2026-11-01 and was retrieved for this review on 2026-12-09.

The ledger's FORMULA_RECALC_VERIFIED dispositions and canonical blob SHA values for 1041–1100 were already present and match the current GKB claim files; no CSV row or canonical JSON change was needed. This is source-text/formula correspondence only. The source is an unofficial community reference, no applicable game version is recorded, and all claims remain EXTERNAL-UNVERIFIED.

Current source: https://www.tower-hub.com/wiki/workshop/coins-per-kill-bonus


### 5.8 Coin Bonus enhancement multiplier formula — 1101–1160

Claims 1101–1160 cover Coin Bonus enhancement levels 111–170. Each claim value was recalculated using the current Tower Hub rule (x1 on unlock plus 0.01x per level); all 60 values match. The cited page remains identified as last verified 2026-11-01 and was retrieved on 2026-12-09.

The CSV already records all 60 rows as FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. The endpoint canonical blob SHAs for claims 1101 and 1160 were re-fetched and match the ledger. No CSV or canonical claim JSON change was needed. These are formula/source correspondence findings only; no applicable game version is recorded and all claims remain EXTERNAL-UNVERIFIED.

Current source: https://www.tower-hub.com/wiki/workshop/coins-per-kill-bonus


### 5.9 Coin Bonus enhancement multiplier formula — 1161–1220

Claims 1161–1220 cover Coin Bonus enhancement levels 171–230. Each value was recalculated using Tower Hub's x1 unlock plus 0.01x-per-level rule; all 60 match. The source page reports last verification on 2026-11-01 and was retrieved on 2026-12-09.

All 60 CSV rows were already marked FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. The endpoint canonical blob SHAs for claims 1161 and 1220 match the ledger. No CSV or canonical claim JSON change was needed. No applicable game version is recorded; all claims remain EXTERNAL-UNVERIFIED.

Current source: https://www.tower-hub.com/wiki/workshop/coins-per-kill-bonus


### 5.10 Coin Bonus enhancement multiplier formula — 1221–1280

Claims 1221–1280 cover Coin Bonus enhancement levels 231–290. All 60 values were recalculated using the current Tower Hub x1 unlock plus 0.01x-per-level rule and matched. The source page reports last verification on 2026-11-01 and was retrieved on 2026-12-09.

All 60 CSV rows were already marked FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. Canonical blob SHAs for claims 1221 and 1280 were re-fetched and match the ledger. No CSV or canonical claim JSON change was required. No applicable game version is recorded; all claims remain EXTERNAL-UNVERIFIED.

Current source: https://www.tower-hub.com/wiki/workshop/coins-per-kill-bonus


### 5.11 Coin Bonus cap, cost rows, and Cash Bonus multipliers — 1281–1340

Claims 1281–1290 cover Coin Bonus levels 291–300; all ten values match the current x1 unlock plus 0.01x-per-level rule, ending at 4.00x. Claims 1291–1300 transcribe Coin Bonus cost-table levels 1–10; all ten per-level costs and cumulative totals match the current Tower Hub table. Claims 1301–1340 cover Cash Bonus levels 1–40; all 40 values match the current x1 unlock plus 0.01x-per-level rule.

The relevant Tower Hub pages report last verification on 2026-11-01 and were retrieved on 2026-12-09. CSV dispositions were already recorded as 50 FORMULA_RECALC_VERIFIED and 10 TOWER_HUB_COST_TABLE_TRANSCRIPTION_VERIFIED; all 60 are STRUCTURAL_REVIEWED. Canonical blob SHAs for boundary records 1281, 1290, 1291, 1300, 1301, and 1340 were re-fetched and match the CSV.

**Open source-scope qualification — Cash Bonus cap:** The current Tower Hub Cash and Utility Enhancements pages both state a level-600 / 7x cap. Secondary community references (Fandom and TowerStats) still show level 400 / 5x. The limitations on claims 1301–1340 describe 400 / 5x as coming from an older Utility Enhancements page, but the currently retrieved Tower Hub Utility Enhancements page now also says 600 / 7x. The claim texts in this batch assert only per-level values (levels 1–40), not the cap; those values remain supported by the cited current page. Treat the stale limitation wording and cross-source cap divergence as an owner-review item. No cap winner is selected and no canonical JSON is changed.

All claims remain EXTERNAL-UNVERIFIED as game truth; no applicable game version is inferred.

Current sources:
- https://www.tower-hub.com/wiki/workshop/coins-per-kill-bonus
- https://www.tower-hub.com/wiki/currency/currency-cash
- https://www.tower-hub.com/wiki/workshop/workshop-enhancement-utility
- https://the-tower-idle-tower-defense.fandom.com/wiki/Workshop_Enhancement/Utility
- https://towerstats.org/workshop-enhancement/


### 5.12 Cash Bonus enhancement multiplier formula — 1341–1400

Claims 1341–1400 cover Cash Bonus levels 41–100. All 60 values were recalculated against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule and match. The page reports last verification on 2026-11-01 and was retrieved on 2026-12-09.

All 60 CSV rows were already FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. Canonical blob SHAs for claims 1341 and 1400 were re-fetched and match the ledger. No CSV or canonical claim JSON change was needed. The Cash Bonus cap divergence and stale limitation wording recorded in section 5.11 also apply to these claims: the claims assert only level values 41–100, not a cap. Keep the cap/source-scope issue open for Owner review; all claims remain EXTERNAL-UNVERIFIED.

Current source: https://www.tower-hub.com/wiki/currency/currency-cash


### 5.13 Cash Bonus enhancement multiplier formula — 1401–1460

Claims 1401–1460 cover Cash Bonus levels 101–160. All 60 values were recalculated using the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule and matched. The page reports last verification on 2026-11-01 and was retrieved on 2026-12-09.

All 60 CSV rows were already FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. Canonical blob SHAs for claims 1401 and 1460 were re-fetched and match the ledger. No CSV or canonical claim JSON change was needed. The Cash Bonus cap/source-scope divergence described in sections 5.11–5.12 remains open for Owner review; this batch asserts only level values 101–160. All claims remain EXTERNAL-UNVERIFIED.

Current source: https://www.tower-hub.com/wiki/currency/currency-cash


### 5.14 Cash Bonus enhancement multiplier formula — 1461–1520

Claims 1461–1520 cover Cash Bonus levels 161–220. All 60 values were recalculated against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule and matched. The page reports last verification on 2026-11-01 and was retrieved on 2026-12-09.

All 60 CSV rows were already FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. Canonical blob SHAs for claims 1461 and 1520 were re-fetched and match the ledger. No CSV or canonical claim JSON change was needed. The Cash Bonus cap/source-scope divergence described in section 5.11 remains open for Owner review; this batch asserts only level values 161–220. All claims remain EXTERNAL-UNVERIFIED.

Current source: https://www.tower-hub.com/wiki/currency/currency-cash


### 5.15 Cash Bonus enhancement multiplier formula — 1521–1580

Claims 1521–1580 cover Cash Bonus levels 221–280. All 60 values were recalculated against the current Tower Hub Cash page's x1 unlock plus 0.01x-per-level rule and matched. The page reports last verification on 2026-11-01 and was retrieved on 2026-12-09.

All 60 CSV rows were already FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. Canonical blob SHAs for claims 1521 and 1580 were re-fetched and match the ledger. No CSV or canonical claim JSON change was needed. The Cash Bonus cap/source-scope divergence described in section 5.11 remains open for Owner review; this batch asserts only level values 221–280. All claims remain EXTERNAL-UNVERIFIED.

Current source: https://www.tower-hub.com/wiki/currency/currency-cash


### 5.16 Cash Bonus enhancement multiplier formula — 1581–1640

Claims 1581–1640 cover Cash Bonus enhancement levels 281–340. The current Tower Hub Cash and Utility Enhancement references state that unlock adds x1 and each level adds 0.01x. Recalculation gives 3.81x–4.40x for levels 281–340; the values in all 60 CSV claim texts follow that sequence. The current Tower Hub Utility Enhancements page reports last verification 2026-11-01 and was retrieved on 2026-12-09.

All 60 CSV rows were already marked FORMULA_RECALC_VERIFIED and STRUCTURAL_REVIEWED. Canonical JSON records at the first and last IDs (1581 and 1640) were re-fetched; their blob SHAs match the ledger, and both retain EXTERNAL-UNVERIFIED with the expected source reference. No CSV or canonical claim JSON change was needed.

**Cash Bonus cap/source-scope issue remains open:** current Tower Hub Cash/Utility pages state level 600 / 7x, while Fandom still shows level 400 / 5x. This batch asserts only per-level values 281–340 and does not resolve the cap. Keep the earlier Owner-review qualification; do not select a source winner or promote claims.

Current sources:
- https://www.tower-hub.com/wiki/currency/currency-cash
- https://www.tower-hub.com/wiki/workshop/workshop-enhancement-utility
- https://the-tower-idle-tower-defense.fandom.com/wiki/Currency/Cash


### 5.17 Final continuation review — claims 1641–2340

This final continuation closes the remaining review of the legacy claim population. Claims 1641–2340 were reviewed from the existing CSV ledger, with formula recalculation or source-data comparison according to claim type. No claim JSON or CSV row required correction.

| Claim IDs | Subject group | Coverage | Result |
|---|---|---|---|
| 1641–1700 | Cash Bonus enhancement multiplier | Levels 341–400 | 60/60 formula values match x1 unlock plus 0.01x per level (4.41x–5.00x) |
| 1701–1800 | Free Upgrades enhancement multiplier | Levels 1–100 | 100/100 formula values match (1.01x–2.00x) |
| 1801–2000 | Cash Bonus enhancement multiplier | Levels 401–600 | 200/200 formula values match (5.01x–7.00x) |
| 2001–2050 | Free Upgrades enhancement multiplier | Levels 101–150 | 50/50 formula values match (2.01x–2.50x) |
| 2051–2340 | Coin Bonus enhancement costs | Levels 11–300 | 290/290 per-level costs and cumulative totals match pinned TheTowerSDK data |

**Aggregate result:** 700 CSV rows reviewed; 410 multiplier claims recalculated (260 Cash Bonus + 150 Free Upgrades) and all matched; 290 Coin Bonus cost/cumulative claims compared against the pinned SDK dataset and all matched. All 700 rows were already marked `STRUCTURAL_REVIEWED` and all 700 canonical verification statuses remain `EXTERNAL-UNVERIFIED`.

The 290 cost claims were compared to `src/data/workshop/enhancement-costs.json` from TheTowerSDK commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. Cumulative sums were recomputed using integer arithmetic to avoid precision loss. The ten records 2051–2060 also list Fandom as a secondary source; the SDK primary dataset matches, while the Fandom corroboration remains separately unverified.

Canonical JSON endpoint records re-fetched and matched their CSV blob SHA values: 1641, 1700, 1701, 1760, 1801, 1820, 1821, 2000, 2001, 2051, 2061, and 2340. This is an endpoint check, not a claim that every one of the 700 JSON files was individually re-fetched during this continuation.

**Cash Bonus source clarification:** current Tower Hub Cash, Utility Enhancements, and Workshop Enhancements pages agree on the v29-era cap of level 600 / 7x. The current Utility Enhancements page says it was last verified 2026-11-01. Fandom and TowerStats pages still show level 400 / 5x; the Tower Hub v29.0.5 overview describes the cap increase from 400 to 600. Therefore, the earlier wording in some canonical limitations that attributes 400 / 5x to an older Tower Hub Utility Enhancements page is not supported by the current retrieved Tower Hub page; the 400 / 5x discrepancy is present in secondary community references. Preserve this as a stale limitation/source-attribution issue for Owner review. Do not rewrite canonical claim JSON or choose a source winner in this audit. The 1641–1700 claims assert per-level values only; claims 1801–2000 cover levels 401–600 and are supported by the current Tower Hub v29.0.5 source text.

Sources:
- https://www.tower-hub.com/wiki/currency/currency-cash
- https://www.tower-hub.com/wiki/workshop/workshop-enhancement-utility
- https://www.tower-hub.com/wiki/workshop/workshop-upgrades
- https://the-tower-idle-tower-defense.fandom.com/wiki/Workshop_Enhancement/Utility
- https://towerstats.org/workshop-enhancement/
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/workshop/enhancement-costs.json

**Final population status:** the CSV ledger contains exactly 2,340 rows, from claim 0001 through 2340. All 2,340 retain `EXTERNAL-UNVERIFIED`. Current audit-status counts are: 1,916 `STRUCTURAL_REVIEWED`; 35 `STRUCTURAL_AND_SOURCE_REVALIDATED`; 3 `SOURCE_DRIFT_REVALIDATION_REQUIRED`; 2 `SOURCE_SCOPE_REVIEW_REQUIRED`; 378 `SOURCE_SNAPSHOT_REVALIDATION_REQUIRED`; 2 `SOURCE_SNAPSHOT_REVALIDATION_AND_DUPLICATE_OWNER_REVIEW_REQUIRED`; and 4 `SOURCE_SNAPSHOT_REVALIDATION_AND_SOURCE_RECORD_MISSING`. The semantic-review queue remains 382 `PENDING_MANUAL`; duplicate-owner review remains open for claims 0230–0231; the four missing sourceRecord envelopes remain 0367–0370. These are not cleared by formula or structural checks.

No canonical claim JSON, CSV classification, or verification status was changed. No branch or folder was created.

### 5.18 Final manual semantic review — Milestones claims 0101–0484

The remaining 382 `PENDING_MANUAL` records were compared against the complete current Tower Hub Milestones text in `https://www.tower-hub.com/llms-full.txt`, Milestones section (tables for Tiers 1–24, lines 6823–7117 in the retrieved full-text index). The English Milestones page identifies itself as last verified 2026-11-19. The previous claim evidence snapshots identify 2026-07-29, which explains why a revalidation was required.

**Disposition:**
- 381/382 claim texts match the current Tower Hub Milestones tables or description text.
- Claim `GKB-GAME-FUNDAMENTALS-0216` does not match the current source: the claim says Tier 4, Wave 40, Standard reward = 25 Gems; the current English Tower Hub table lists `Card: Cells` at that position. The current Elite Cells page independently states that the Cells card unlocks at Tier 4, Wave 40. The older Japanese Milestones translation still carries a 2026-07-29 last-verified stamp and shows 25 Gems for that position; retain this as a language-snapshot/source-drift discrepancy for Owner review. No canonical claim wording was changed.
- Claims 0322–0328 match the current four-group Battle Conditions description; claims 0329–0330 match the Milestones unlock/earning description; claims 0317–0321 match the listed reward categories.
- Claims 0367–0370 match the current Tier 17/18 Wave 60 table values, but their canonical JSON still lacks the `sourceRecord` envelope. The CSV now records the source-text match separately from that unresolved structural gap.
- All 382 ledger rows have left `PENDING_MANUAL`: 381 are `SOURCE_TEXT_MATCHED_CURRENT_RETRIEVAL`; claim 0216 is `SOURCE_DRIFT_REQUIRES_OWNER_REVIEW`.

The CSV classifications were updated accordingly: 377 ordinary records became `STRUCTURAL_AND_SOURCE_REVALIDATED`; four records 0367–0370 are `SOURCE_RECORD_MISSING`; claim 0216 is `SOURCE_DRIFT_REVALIDATION_REQUIRED`. No canonical claim JSON was edited or promoted.

Canonical JSON re-fetch spot checks: 0101, 0216, 0367, 0368, 0369, 0370, and 0484. Their blob SHAs match the pre-update ledger values. This is a spot check; the 382 semantic comparisons were performed against the existing CSV claim texts and current full Tower Hub source text, not by re-fetching all 382 JSON blobs individually.

**Updated ledger disposition counts:**
- `STRUCTURAL_REVIEWED`: 1,916
- `STRUCTURAL_AND_SOURCE_REVALIDATED`: 412
- `SOURCE_DRIFT_REVALIDATION_REQUIRED`: 4
- `SOURCE_SCOPE_REVIEW_REQUIRED`: 2
- `SOURCE_SNAPSHOT_REVALIDATION_AND_DUPLICATE_OWNER_REVIEW_REQUIRED`: 2
- `SOURCE_RECORD_MISSING`: 4
- `PENDING_MANUAL`: 0

Semantic counts now include 976 `SOURCE_TEXT_MATCHED_CURRENT_RETRIEVAL`, 4 `SOURCE_DRIFT_REQUIRES_OWNER_REVIEW`, and zero `PENDING_MANUAL`. All 2,340 canonical records remain `EXTERNAL-UNVERIFIED`.

Sources:
- Current English Milestones page: https://www.tower-hub.com/wiki/guide/milestones (last verified 2026-11-19)
- Full Tower Hub wiki text, Milestones tables: https://www.tower-hub.com/llms-full.txt
- Current Elite Cells page, Cells card unlock: https://www.tower-hub.com/wiki/currency/currency-elite-cells
- Older Japanese Milestones translation snapshot: https://www.tower-hub.com/ja/wiki/guide/milestones (last verified 2026-07-29)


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
