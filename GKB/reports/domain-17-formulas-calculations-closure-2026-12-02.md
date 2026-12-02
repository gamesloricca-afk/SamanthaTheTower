# Domain 17 — Formulas and Calculations: ingestion closure

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph: v3, generated 2026-10-15; readAgainstVersion v28.3.0
- GKB HEAD inspected: `20a109f7ff947360c5b7b9a6c294a967ae13437c`

## 1. Closure decision

**D17 — Formulas and Calculations: CLOSED FOR THIS INGESTION PASS WITH ONE OPEN, SOURCE-PRESERVED THORNS CONFLICT.**

The inspected GRE declarations and reviewed SDK assertions are persisted. Closure does not establish every formula as live-game truth; the SDK claims remain source-scoped and unverified against an independent current game build.

## 2. Sources inspected

### GRE — TestAccount

Reviewed the pinned Formulas and Calculations export, companion index, complete structural audit, source snapshot, staged claims, controlled preview, and publisher report.

The three GRE claims are:
- `CLM-D17-GRE-001`: 57 type records, 1,701 fields, 1,257 methods, and 229 properties.
- `CLM-D17-GRE-002`: `StatsValueCalculator` declared interface with eight methods and no fields/properties.
- `CLM-D17-GRE-003`: `UltimateWeaponStats` declaration with 12 fields and a static constructor.

All three GRE claims are VERIFIED for the presence of the recorded metadata declarations only. Method names and field names do not establish method implementation or live calculation order.

GRE publisher report: 3 created, 0 skipped, 0 rejected.

### TheTowerSDK

Reviewed the pinned SDK source and assertion packets for:
- Defense, Critical Chance/Factor, Super Critical, Defense Absolute, Health Regen, Lifesteal, Thorns, Orb, Free Upgrades, Attack Speed, Tower firing loop, damage attribution, Berserker, Super Tower, Chain Lightning/Smite shared counters, and enemy damage/kill ordering.
- Initial and corrected D17 assertion batches 01/01-corrected, publication batches 02–04, second-pass batches 08/09, and correction batches 10–13.
- The preserved 25-decision D17 queue archived before D11 publication. It was retained as historical review state; the canonical D17 claims are already present and were not republished from that queue.

Canonical D17 contains 79 SDK claim files, `CLM-D17-SDK-001`–`079`.

## 3. Reconciliation

The first review batch recorded 63 source assertions, 56 new approvals, seven deferred items, six exact duplicates, one same-subject review, and three conflict records. Duplicate staging decisions were removed in the corrected packet.

Subsequent publication and second-pass batches populated the 79 SDK claim IDs. Later corrections addressed two important review points:

1. **Free Upgrades cap:** batch 10 deferred an internal conflict. The pinned `tower.ts` review in batches 12 and 13 confirms the 0.9075 cap is consistent between `TOWER_HARD_CAPS` and the `freeUpgrades` node summary. The canonical claim `CLM-D17-SDK-032` records 0.9075 (90.75%) as EXTERNAL-UNVERIFIED. The earlier internal conflict is not retained as an unresolved canonical conflict.
2. **Thorns Protector penalty:** batch 13 retains one open conflict group with corrected metadata. No source is selected as the winner.

## 4. Open conflict

The canonical domain has one open conflict group:

- Conflict ID: `GKB-CONFLICT-D17-THORNS-PROTECTOR-PENALTY-001`.
- `CLM-D17-SDK-042`: code-origin assertion — Protector penalty 30%.
- `CLM-D17-SDK-043`: wiki-origin assertion — Protector penalty 60%.

Both claims have verification status CONFLICTING, explicitly reference each other, and retain the original source origin. The SDK parent node is source-marked contradicted. The conflict remains OPEN; neither 30% nor 60% is selected as the correct in-game value.

## 5. Canonical status and persistence

The canonical Formulas and Calculations directory contains **82 claim files**:
- 3 GRE claims: `CLM-D17-GRE-001`–`003`.
- 79 SDK claims: `CLM-D17-SDK-001`–`079`.

The SDK status distribution verified across the 79 claim files is:
- 77 EXTERNAL-UNVERIFIED.
- 2 CONFLICTING (the Thorns 30%/60% pair).

The three GRE claims are VERIFIED only for declaration presence in the pinned metadata. No SDK source verification label is promoted to Samantha VERIFIED.

## 6. Evidence boundaries and remaining gaps

1. SDK formulas and constants are source-model statements, not independent live-game verification. Their SDK package version, commit, graph version, generated date, and read-against context remain attached to the claims.
2. `StatsValueCalculator` signatures do not reveal the implementation or all inputs/rounding rules.
3. `UltimateWeaponStats` field names do not prove actual Ultimate Weapon upgrade formulas.
4. The 0.9075 Free Upgrades cap is internally consistent in the pinned SDK `tower.ts`; it remains EXTERNAL-UNVERIFIED as a game mechanic.
5. The Thorns Protector penalty remains 30% (code origin) versus 60% (wiki origin), with no independent source establishing a winner.
6. The SDK enemy-damage claims `CLM-D17-SDK-076` and `077` explicitly caution that the recorded order is not a universal execution order for every hit.
7. SDK knowledge-graph `readAgainstVersion v28.3.0` and other fixture contexts remain source metadata, not an inferred applicableGameVersion.

## 7. Validation

The saved D17 canonical integrity audit reports:
- Status: `PASSED_WITH_WARNINGS`.
- Errors: 0.
- Warnings: 7,397.
- Informational findings: 4,969.

These are repository-wide findings in the saved audit, not D17-specific issue counts. The warnings remain visible and are not represented as fixed by this closure.

## 8. Canonical result

At the inspected GKB HEAD:
- Total canonical claims: 5,266.
- Formulas and Calculations claims: 82.
- New claims created by this closure report: 0.

No schema change was made. Branch `main` was not modified.

**D17 ingestion pass is closed with the Thorns conflict explicitly open.** Next roadmap domain: D18 — Strategies and Build Interactions.
