# D02–D20 — consolidated status, 34 source-backed findings, and final validation

- Report date: 2026-12-02
- Canonical repository: `gamesloricca-afk/SamanthaTheTower`
- Canonical branch: `GKB`
- Final GKB HEAD for this report: `507c688758a2a4384b39ada8a1ef6a656ed72473`
- GRE branch / source commit: `TestAccount` / `d1918c66c4a2d88656800515ef648124816680ec`
- Supporting SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK knowledge graph: v3, generated 2026-10-15; readAgainstVersion v28.3.0

## 1. Objective and final status

This report consolidates the current D02–D20 domain status after rechecking canonical GKB and the existing domain reports.

**34 source-backed findings are listed below.** This is a count of distinct, traceable observations and source assertions, not a claim that 32 new canonical files were created in this session.

### Domain status

| Domain | Canonical claim files | Review status |
|---|---:|---|
| D02 Enemies | 1,401 | Closed for current ingestion pass; Fleet source conflicts remain open |
| D03 Battle Conditions | 34 | Closed with documented evidence gaps and source-origin exception |
| D04 Combat Mechanics | 72 | Closed; Damage Reduction and Protector Thorns conflicts remain open |
| D05 Ultimate Weapons | 125 | Complete; two source conflicts remain open |
| D06 Workshop | 12 | Complete; runtime verification gaps remain open |
| D07 Workshop Enhancements | 29 | Complete; decoded GRE candidates remain limited |
| D08 Research | 296 | Closed; 250/260 and catalog/index discrepancies remain open |
| D09 Modules | 264 | Closed with two open conflicts and catalog gaps |
| D10 Cards and Masteries | 171 | Closed for current ingestion pass |
| D11 Bots | 38 | Closed for this pass; 3 claims newly published in this session |
| D12 Guardians | 61 | Closed for this pass |
| D13 Perks | 133 | Closed for inspected snapshots; Perk Wave Requirement conflict remains open |
| D14 Relics | 35 | Closed for this pass with two conflict groups and two deferred source assertions |
| D15 Vault | 40 | **Publication blocker remains**; 17 prior SDK claims and one GRE claim persisted, 22 legacy source records preserved |
| D16 Economy and Progression | 63 | Closed for this pass; two duplicate assertions deferred |
| D17 Formulas and Calculations | 82 | Closed for this pass; Thorns Protector penalty conflict remains open |
| D18 Strategies and Build Interactions | 12 | Closed for this pass; community-model limitations documented |
| D19 Game Version History | 11 | Closed for this pass; one mislabelled aggregate deferred |
| D20 Experimental and Community Knowledge | 25 | Closed for this pass; two internal wording mismatches documented |

These domain counts are file counts under their canonical domain `claims/` directories. The repository-wide canonical tree contains **5,266 claim JSON files** across all domains.

## 2. Thirty-two source-backed findings

### D11 — Bots

1. `CLM-D11-SDK-032`: the pinned SDK model records Bot Range amplification from Tower Range. This is an SDK dependency assertion, not a live-game measurement.
2. `CLM-D11-SDK-033`: the pinned SDK model records cooldown improvement as the cooldown value decreases.
3. `CLM-D11-SDK-034`: the SDK's Bonus stat is not universal; its assertion records it for three of five bots. All three claims are EXTERNAL-UNVERIFIED.

### D12 — Guardians

4. `CLM-D12-SDK-001`: the SDK Guardian chip-benefit catalog contains ten chip-type entries; this is not a count of released chips or equipped slots.
5. `CLM-D12-GRE-001`: GRE declares ChipType labels including Repair; this does not prove Repair is released or included in every save/import enum.
6. `CLM-D12-GRE-002`: GuardianPresetData has six named fields/properties, but ChipSlot and ChipLevel types remain unresolved.
7. `CLM-D12-GRE-005`: GRE declares TowerBuddy with 61 fields, 68 methods, and six properties; method declarations do not prove ability runtime behavior.

### D13 — Perks

8. The pinned GRE Perks export contains 39 type records, 1,984 fields, 2,349 methods, and 937 properties; field type references remain unresolved in the export.
9. GRE declares `Perks` (#778) with 72 fields, 39 methods, and 4 properties, and `PerkPick` (#779) with 2 fields, 6 methods, and 2 properties; signatures do not prove selection or auto-pick behavior.
10. `GKB-PERKS-0001` and `GKB-PERKS-0002` preserve the Perk Wave Requirement source disagreement: `multiply` versus `add`. Both remain CONFLICTING.

### D08 — Research (cross-domain discrepancy reminder)

33. The SDK generated Research index reports 260 rows (236 named and 24 unnamed), while the hand-maintained LAB_CATALOG contains 234 records; the save-format fixture separately documents a 250-slot labOrder. These are different source arrays/contexts, not a resolved live-game cap.
34. `CLM-D08-GRE-006` keeps `RESEARCH_LIMIT=260` as HYPOTHESIS; the 250/260 and 225/234 discrepancies remain open and no winner is selected.

### D14 — Relics

11. `CLM-D14-GRE-002`: GRE's Relic enum-like declaration has 351 named entries; the 350 non-None identifier values remain decoded candidates.
12. The pinned SDK current RELIC_TEMPLATES catalog/test context reports 321 templates, while a historical graph assertion reports 305; the version/source variant remains deferred.
13. `CLM-D14-SDK-016` and `022` preserve a disagreement between 13 stat fields in disagreement and an assertion that templates match the game catalog on every stat.
14. `CLM-D14-SDK-023` and `025` preserve Lab Speed published total 79% versus SDK template sum 92%. Neither is selected as the winner.

### D15 — Vault

15. `CLM-D15-SDK-001`: the pinned SDK model represents three Power tree tiers.
16. `CLM-D15-SDK-002`: the SDK catalog calculates 4,560 Keys for every Power tree tier; tier-1-only cost is a different scope.
17. `GKB-VAULT-0006` versus `GKB-VAULT-0013` records five named Power single-level upgrades versus eleven catalog entries; the SDK explicitly treats these as different counting units, not a conflict.
18. `GKB-VAULT-0017`–`0021` preserve Harmony's 48 nodes, 24 distinct upgrade names, zero tiered nodes, and total key cost 745.

### D16 — Economy and Progression

19. `CLM-D16-GRE-002`: GRE declares 12 named CurrencyType candidates.
20. `CLM-D16-GRE-003`: GRE declares 73 CurrencyCategory candidates spanning purchases, rewards, refunds, upgrades, and other contexts.
21. `CLM-D16-GRE-005`: CurrencyAudit and CurrencyAuditEntry are separate declared surfaces; their signatures do not prove implementation behavior.
22. `CLM-D16-SDK-051` and `052`: the pinned SDK records Cash as run-only and Coins separately; these remain SDK model statements, not independent persistence verification.

### D17 — Formulas and Calculations

23. `CLM-D17-SDK-032`: the pinned SDK records a Free Upgrades chance cap of 0.9075 (90.75%); the value is internally consistent between TOWER_HARD_CAPS and the freeUpgrades node summary, but remains EXTERNAL-UNVERIFIED.
24. `CLM-D17-SDK-042` and `043`: Thorns Protector penalty is 30% in the code-origin assertion versus 60% in the wiki-origin assertion. Conflict `GKB-CONFLICT-D17-THORNS-PROTECTOR-PENALTY-001` remains OPEN.
25. `CLM-D17-SDK-076` and `077`: the SDK enemy-damage model records a proposed order for level reduction and secondary effects, while warning that it does not certify a universal execution order for every hit.

### D18 — Strategies and Build Interactions

26. `CLM-D18-SDK-004` and `006`: four weapons in the pinned SDK catalog have both Duration and Cooldown stats, while five have a Quantity stat. These are catalog-derived counts, not build recommendations.
27. `CLM-D18-SDK-009` and `010`: the community-derived slow model records a 90% overall cap and multiplicative stacking. Both remain EXTERNAL-UNVERIFIED.

### D19 — Game Version History

28. `CLM-D19-SDK-001`: the generated SDK patch-note dataset contains 246 announcements while the source-compartment prose comment says 232; the stale-comment discrepancy is retained.
29. `CLM-D19-SDK-002` and `003`: the archive's earliest original post is 2021-07-15 and 184 notes explicitly state a version; missing versions remain null rather than inferred.
30. `CLM-D19-GRE-002`: `CURRENT_DATA_VERSION=35` is a decoded data-schema candidate, not a public game release number.

### D20 — Experimental and Community Knowledge

31. `CLM-D20-SDK-004` and `005`: the SDK community-guide source records Dissonance unlocking at Tier 4 and Wave 90; this remains EXTERNAL-UNVERIFIED.
32. `CLM-D20-SDK-006`, `008`, `017`–`020`: the SDK model records a 1.75 boost exponent, Wave 5,000 cap, Dissonant Echo +0.5% per level and 10.5% maximum; its summary/disambiguation/code wording differs on lower tiers versus all other tiers, and the two claims preserve that discrepancy.

## 3. New canonical growth in this session

The only new canonical claim files created during this session were the three D11 SDK claims:
- `CLM-D11-SDK-032`
- `CLM-D11-SDK-033`
- `CLM-D11-SDK-034`

The publisher report records:
- Created: 3
- Skipped: 0
- Rejected: 0
- Exact semantic duplicates rejected: 0

Canonical growth verified: **5,263 → 5,266 (+3)**.

The D11 publisher commit is `8d6881c6e5de84831d2647aa12dce39a15d271c7`. The three claim files were re-read from GKB after publication.

All other reports added during this session are documentation/status records; they are not counted as claim growth.

## 4. Final canonical validation

Latest full validation commit with the same canonical claim-file contents: `25b8da542cd8b3200f7ccbfa3ceab11ef1dc88bd`.

GitHub Actions:
- GKB PR Regression run: `46922207712` — SUCCESS.
- GKB Origin and SDK Compatibility run: `46922207184` — SUCCESS.
- GRE Structural Metadata Inventory run: `46922207583` — SUCCESS.

The PR Regression job ran:
- consolidated `npm run validate:gkb` — SUCCESS;
- canonical integrity and duplicate-subject audit — SUCCESS;
- GRE candidate triage and review-packet generation — SUCCESS;
- origin compatibility self-test — SUCCESS;
- TypeScript origin parser tests — SUCCESS;
- source-origin mapping self-test — SUCCESS;
- SDK JSON Schema dialect inspection — SUCCESS;
- actual SDK knowledge graph validation — SUCCESS.

The current GKB branch is at `507c688758a2a4384b39ada8a1ef6a656ed72473`. A direct Git tree comparison confirmed:
- current canonical claim files: 5,266;
- validated-commit canonical claim files: 5,266;
- added or removed claim paths since the validation commit: 0;
- canonical claim blob SHA differences since the validation commit: 0.

Thus the canonical claim content at the current GKB HEAD is byte-identical to the claim content validated on commit 25b8da5. Later commits added or corrected reports only.

The per-domain D18/D19/D20 saved audit files have older sourceCount values and are treated as historical, not fresh audits. The full repository audit and validation above are the authoritative current-claim validation evidence.

## 5. D15 publication blocker

D15 is the sole domain in this range that remains blocked from completing its second SDK publication pass.

- The Vault domain has 40 claim files: 1 GRE, 17 SDK, and 22 legacy `GKB-VAULT` source records.
- The second review packet contains 22 DEFER decisions: 17 semantically reviewed candidate approvals blocked by the existing canonical-domain claim contract, three duplicate/same-subject review cases, and two unresolved game-origin assertions.
- The existing canonical test requires the 22 legacy `GKB-VAULT-0001`–`0022` source records to remain pending with `canonical=null`.
- No validator, schema, or historical source record was changed to force publication.

D15 report: `GKB/reports/domain-15-vault-publication-blocker-2026-12-02.md`.

## 6. Main-branch operational note

The required final branch state is:
- `GKB`: `507c688758a2a4384b39ada8a1ef6a656ed72473`.
- `main`: `533e378fe4a5d405cc00ce21ef6f99dccb56b719`.

Two documentation file operations omitted the explicit branch parameter and created commits on the repository default branch. Both branch-pointer changes were immediately reset to the exact pre-operation `main` SHA `533e378fe4a5d405cc00ce21ef6f99dccb56b719`. The report files were then copied to GKB with the branch explicitly set. The accidental commits are no longer referenced by the main branch; the final main tree/ref is restored to its original SHA. This incident is recorded for audit transparency.

## 7. Final disposition

- D02–D14 and D16–D20: reviewed/closed for their inspected source snapshots, with conflicts and evidence gaps preserved as documented.
- D15: reviewed and populated where possible; second SDK publication remains blocked by the existing canonical-domain claim contract.
- Total canonical claims: **5,266**.
- New canonical claims in this session: **+3**.
- Schema changes: none.
- Main branch final ref: unchanged at `533e378fe4a5d405cc00ce21ef6f99dccb56b719`.

**Next priority:** resolve the D15 Vault source-record publication contract without changing schema or discarding the 22 historical pending records; then obtain independent/version-matched evidence for the open D02, D04, D05, D09, D13, D14, and D17 conflicts.
