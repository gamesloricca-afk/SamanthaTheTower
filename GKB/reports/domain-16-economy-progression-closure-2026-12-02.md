# Domain 16 — Economy and Progression: ingestion closure

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph: v3, generated 2026-10-15; readAgainstVersion v28.3.0
- GKB HEAD inspected: `25b8da542cd8b3200f7ccbfa3ceab11ef1dc88bd`

## 1. Closure decision

**D16 — Economy and Progression: CLOSED FOR THIS INGESTION PASS, WITH TWO EXACT-DUPLICATE ASSERTIONS DEFERRED.**

The reviewed GRE declarations and SDK assertions are persisted. Closure does not mean that every currency enum candidate, persistence rule, or economic calculation is independently verified against current live-game behavior.

## 2. Sources inspected

### GRE — TestAccount

Reviewed the pinned export `GRE/2/16_economy_progression.json`, its Markdown companion, complete structural inventory, source snapshot, staged claims, review queue, controlled preview, and publisher report.

The six GRE claims are:
- `CLM-D16-GRE-001`: export inventory of 137 type records, 3,001 fields, 3,363 methods, and 1,160 properties.
- `CLM-D16-GRE-002`: `CurrencyType` declaration with 12 named currency candidates.
- `CLM-D16-GRE-003`: `CurrencyCategory` declaration with 73 named category candidates.
- `CLM-D16-GRE-004`: separate `CurrencyChangeType` and `LifetimeCounter` enum candidates.
- `CLM-D16-GRE-005`: `CurrencyAudit` and `CurrencyAuditEntry` declared surfaces.
- `CLM-D16-GRE-006`: separate `DevPanelCurrencyTypes` development-panel declaration.

The GRE publisher report records 6 created, 0 skipped, and 0 rejected. Decoded enum values remain candidates. The DevPanel enum is not assumed to be identical to `CurrencyType`; enum labels and signatures do not prove runtime behavior.

### TheTowerSDK

Reviewed the pinned SDK 0.14.1 economy compartment, currency data, related tests, and the four preserved review packets:
- `domain-16-economy-01-2026-12-01.json`: 55 assertions, 53 APPROVE and 2 DEFER.
- `domain-16-economy-02-publish-1-2026-12-01.json`: 25 APPROVE.
- `domain-16-economy-03-publish-2-2026-12-01.json`: 25 APPROVE.
- `domain-16-economy-04-publish-3-2026-12-01.json`: 3 APPROVE and 2 DEFER.

The three publication packets account for all 53 approved SDK claims, `CLM-D16-SDK-001`–`053`. All remain EXTERNAL-UNVERIFIED and retain SDK source version, graph context, raw origin, and limitations.

## 3. Reconciliation

| Disposition | Count |
|---|---:|
| SDK assertions in initial review | 55 |
| Approved SDK assertions | 53 |
| Deferred exact duplicates | 2 |
| Conflicts | 0 |
| Unresolved game-origin assertions | 0 |
| Rejected assertions | 0 |

The two deferred assertions are `cardIndex=20` and `isSeeded=true` from a second wave-skip node. Both are already represented by the `economy.waveSkipRoll` assertions `sdk-graph-node-000108-assertion-001` and `-002`; the second node context is preserved without duplicate canonical claims.

## 4. Canonical persistence

The canonical Economy and Progression directory contains **63 claim files**:
- 6 GRE claims: `CLM-D16-GRE-001`–`006`.
- 53 SDK claims: `CLM-D16-SDK-001`–`053`.
- 4 legacy claims: `GKB-ECONOMY-PROGRESSION-0001`–`0004`.

All 53 approved SDK IDs are present in the canonical tree. The four legacy claims remain separate and preserve their earlier source context. For example, the existing tournament bracket size claim is still an EXTERNAL-UNVERIFIED TheTowerSDK report, not an official game statement.

## 5. Evidence boundaries and useful findings

1. GRE distinguishes the `CurrencyType` enum from `CurrencyCategory`; these are not interchangeable lists.
2. `CurrencyType` includes named candidates such as Coin, Gem, Stone, Medal, Ticket, Ad, ModuleTicket, Cell, Key, Tokens, and Bits. The decoded numeric values remain candidates.
3. `CurrencyCategory` includes many different earning/spending contexts, including IAP, tournament, milestones, mail, events, shops, missions, refunds, lab rush, module operations, Guardian, Vault, and preset actions. The labels do not prove that all are available in every game build.
4. `CurrencyChangeType` and `LifetimeCounter` are separate enum declarations with different member sets.
5. `CurrencyAudit` and `CurrencyAuditEntry` are distinct declarations; their presence does not reveal the complete implementation or all audit side effects.
6. `DevPanelCurrencyTypes` is a separate development-panel enum and must not be merged into the gameplay `CurrencyType` list.
7. The pinned SDK model records `currency.cash.persistence = "run-only"` and `currency.coins.persistence` separately. These are SDK source-model statements, not independent proof of current live-game persistence.
8. The SDK's `moduleCurrency` model explicitly treats module currency as covering distinct currencies; do not assume every currency category is a single shared wallet.
9. Two repeated wave-skip assertions are exact duplicates in the same source scope and were not added as duplicate claims.

## 6. Validation

The saved canonical integrity audit reports:
- Status: `PASSED_WITH_WARNINGS`.
- Errors: 0.
- Warnings: 7,394.
- Informational findings: 4,966.

These are repository-wide audit findings, not D16-specific defect counts. The warnings remain visible; this is not a warning-free audit.

## 7. Canonical result

At the inspected GKB HEAD:
- Total canonical claims: 5,266.
- Economy and Progression claims: 63.
- New claims created by this closure report: 0.

No schema change was made. Branch `main` was not a target.

**D16 ingestion pass is closed.** Next roadmap domain: D17 — Formulas and Calculations.


---

## Revalidation addendum — 2026-12-09 — Domain 16 current source coverage

**Disposition: CLOSED FOR THE INSPECTED SOURCE SNAPSHOTS, WITH SOURCE CONFLICTS AND VERSION/LIVE-GAME GAPS RETAINED.** This addendum supersedes the 63-claim inventory above for current canonical counts; it does not rewrite the historical 2026-12-02 closure decision or promote source assertions to live-game verification.

### Current source identities

- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`.
- Pre-documentation GKB HEAD: `a9fc6c11e6c9f57b1ee421fe6e4aa52e741a29d0`.
- MyTower/GRE source branch: `TestAccount`, HEAD `45c4992d5e696796e239b744304cb8472d8afba2`.
- GRE Domain 16 companion: `GRE/2/16_economy_progression.md`, blob `6fd94cdfa4966975440c81fdffade89461ba66ed`; JSON `GRE/2/16_economy_progression.json`, blob `d8aec98a2202730a667668940c1e7f090c016466`.
- MyTower economy page: `MyTower.App/Files/Economy.md`, blob `9b74a41fe6b68b6e4f1812a1edac33dc79fc3f43`, URL https://mytower.app/help/economy. The page does not provide an applicable game version or publication date.
- MyTower Farm tracker reference: `MyTower.App/Farm.md`, blob `dd7ea5d877070805f1c7cd7a7e07bae73dc067f1`. Player/run records remain account-specific and are excluded from universal claims.
- SDK: `thetowersdk@0.14.1`, exact release commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The SDK is supporting software evidence; its v3 knowledge graph's `readAgainstVersion v28.3.0` is not assigned as a verified game version.
- `main` remained `eecda8f5d782496286fc04be671e586ca962ff0f`; it was not modified.

### Canonical inventory and reconciliation

Current Domain 16 contains **80 claim files**:

- 6 GRE claims (`CLM-D16-GRE-001`–`006`).
- 53 SDK claims (`CLM-D16-SDK-001`–`053`).
- 4 legacy SDK-attributed claims (`GKB-ECONOMY-PROGRESSION-0001`–`0004`).
- 17 MyTower claims: the earlier 12-claim Help batch plus the five-claim follow-up batch published on 2026-12-09.

The follow-up batch `d16-mytower-economy-reconciliation-2026-12-09` contained five incoming records. Its recorded duplicate guard classified all five as `NEW_CANDIDATE`, with zero exact duplicates, version variants, same-subject matches, potential text matches, or invalid records. Publisher run `48135016497` succeeded; five claims were created, fetched back from GKB, and validated. The five IDs are:

- `CLM-D16-MYTOWER-AD-GEM-REWARDS-001`
- `CLM-D16-MYTOWER-DAILY-MISSION-COIN-REWARDS-001`
- `CLM-D16-MYTOWER-MYTHIC-KEY-SOURCE-001`
- `CLM-D16-MYTOWER-GUILD-STORE-CURRENCY-OFFERS-001`
- `CLM-D16-MYTOWER-FETCH-COIN-FIND-001`

All five remain `EXTERNAL-UNVERIFIED`, with no applicable game version assigned. No source winner was selected.

The complete set of 53 existing SDK claims and four legacy claims was re-read at the subject level against the current MyTower Economy source and the existing GRE/source records. This was a cross-source review of already-persisted claims, not a new incoming candidate batch; therefore no new automatic duplicate classifications or publication counts are asserted. The review retained the existing two deferred wave-skip duplicate assertions and did not create duplicate canonical claims.

### Subject-level dispositions

- **Corroborating or complementary source scope:** cash-per-kill inputs, cash-per-wave and interest, premium coin multipliers, Coins/Kill workshop progression, overlapping coin-source attribution, Coins/Wave, wave-skip payout channels, Intro Sprint behavior, and run-only cash versus persistent coins are represented as separate source-scoped claims. Agreement in subject does not merge SDK and MyTower provenance.
- **Ad Gems — OPEN CONFLICT:** MyTower reports 6 Gems per ad claim (up to 60/day) plus a separate once-daily 20-Gem ad. The pinned SDK claims `CLM-D16-SDK-043/044` report 2 Gems per advert and a 15-minute cooldown; the existing D01 source claim also reports a different ad reward cadence/value. All source statements remain distinct.
- **Daily Mission coins — OPEN CONFLICT:** MyTower reports 10B / 50B / 100B at T22 / T23 / T24, keyed to highest tier reached and not multiplied. The pinned SDK daily-mission table reports 3.25B / 5B / 7.5B at those tiers. No winner selected.
- **Mythic Keys — OPEN CONFLICT:** MyTower reports both Legend and Mythic tournament sources. The pinned SDK and existing Tower Hub source records describe Legend-only key awards. Preserve both statements.
- **Guild Store:** MyTower reports offers for Gems, Module Shards, Cells, and Bits. Existing records cover overlapping Guild currency/shop concepts; the added item categories are retained. Prices, purchase limits, and rotations are not established by the inspected source.
- **Fetch coin find:** MyTower's five-real-minute/real-time minimum formula and the SDK run-CPM estimator are retained as separate source models. No formula equivalence is inferred.
- **Legacy tournament/event statements:** the 30-player bracket, highest-wave placement rule, 14-day event cycle/8-day mission window, and currency-source summary remain attributed to their pinned SDK source and `EXTERNAL-UNVERIFIED`. The broader MyTower currency-source list is retained separately; no source ranking is imposed.
- **Cross-domain routing remains in force:** Fetch odds/caps and Guardian-chip mechanics → Domain 12; Daily Mission Shards lab scaling → Domain 08; module/reroll-shard drops → Domain 09 and/or Domain 02; farming-tier recommendations → Domain 18. No duplicated claims were created in Domain 16 for those subjects.

### Validation, persistence, and remaining gaps

The 2026-12-09 five-claim publication recorded complete GKB validation **49/49 PASS, 0 failed**, source-provenance audit PASS, GKB PR Regression SUCCESS, GRE Structural Metadata Inventory SUCCESS, and Origin/SDK Compatibility SUCCESS. Those are the recorded results for that publication run, not a claim of a new validator run against this addendum's later documentation commit. The current GKB PR Regression is triggered by the progress/documentation update and must be checked separately.

Current canonical inventory at the pre-documentation GKB HEAD: **5,522 total claims; Domain 16 = 80**. No canonical claim file was created, overwritten, or deleted by this revalidation addendum; net new persisted claims in this revalidation = 0.

Remaining evidence gaps: no independent version-matched live-game verification; MyTower page version/date unspecified; three explicit reward/source conflicts remain open; Guild Store prices/limits/rotation remain unknown; Fetch formula requires independent version-matched validation; GRE metadata v39 is not a public game release; SDK graph context is not promoted to an applicable game version.

**Domain 16 is CLOSED FOR THE INSPECTED SOURCE COVERAGE, WITH THE ABOVE GAPS AND CONFLICTS PRESERVED.** Next domain in order: Domain 17 — Formulas and Calculations.
