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
