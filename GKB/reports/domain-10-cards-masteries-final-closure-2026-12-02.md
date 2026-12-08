# Domain 10 — Cards and Masteries: closure with documented SDK/source gaps

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: `Assembly-CSharp.dll metadata v39` (metadata format, not a public game release identifier)
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK knowledge graph: version 3, generated 2026-10-15
- GKB HEAD before this report: `7458d31ff2b4c800c1c5793550912621fff98983`

## 1. Closure decision

**Domain 10 — Cards and Masteries: CLOSED FOR THIS INGESTION PASS WITH DOCUMENTED EVIDENCE AND SDK-CATALOG GAPS.**

The available GRE metadata, pinned SDK card catalog, SDK card/mastery graph assertions, existing review decisions, catalog crosswalk, canonical claim files, publisher reports, and current GKB validation were rechecked. Eligible source-scoped records are persisted. Deferred/rejected assertions and source-model limitations remain recorded; this closure does not imply all card/mastery mechanics are independently verified in the live game.

## 2. Inspection

### GRE — TestAccount

Reviewed:
- `GRE/1/10_cards_masteries.json` and `GRE/1/10_cards_masteries.md`
- `GRE/AUDIT/22_domain_10_cards_masteries_full_json_metadata.md`
- `GKB/staging/gre-domain-10-cards-masteries/gre-import-report.json`
- `gre-review-queue.json`
- `gre-controlled-import-preview.json`
- `gre-controlled-import-preview-followup-01.json`
- Pinned source snapshot manifest and claim source records under `GKB/staging/gre-domain-10-cards-masteries-source-snapshot/TestAccount-d1918c66/`

The GRE domain export has 49 type records. The primary `Cards` type declares 185 fields, 63 methods, and 8 properties. The export also includes PlayerData card/mastery save-state fields, CardRarity, CardDropRateData, CardDropRateEntry, CardID, and DevPanelCards. These are metadata declarations; they do not reveal native method bodies or independently prove card draw, upgrade, mastery, or save behavior.

GRE metadata format v39 is not treated as a game version. Numeric values marked `DECODED_CANDIDATE` remain hypotheses unless independently evidenced.

### TheTowerSDK

The exact package manifest and source snapshot were pinned to `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. Files inspected include:
- `src/data/cards/data.ts`
- `src/data/cards/types.ts`
- `src/mechanics/cards/costs.ts`
- `tests/data/cards.test.ts`
- `src/knowledge/compartments/cards` and `masteries` graph assertions via the preserved review-disposition files.

SDK package version 0.14.1, SDK game-version marker v28.3.0, graph version 3, graph generation date 2026-10-15, and source wiki references are kept as distinct provenance. The SDK is a third-party reference model, not independent proof of current live-game behavior.

### Canonical GKB

At GKB HEAD `7458d31ff2b4c800c1c5793550912621fff98983`:
- Total canonical claim files: **5,263**.
- Cards and Masteries canonical claim files: **171**.
- The 171 files consist of 9 GRE claims, 160 SDK claims, and 2 legacy SDK graph claims.

## 3. GRE candidate reconciliation and publication

The GRE import report records:
- 9 claims parsed and staged.
- 2 source records parsed.
- 0 conflicts parsed.
- 0 invalid records.
- 0 unmapped domains.
- 0 missing sources.
- 0 unresolved source/conflict references.
- 4 unknown top-level metadata fields, with raw source records preserved.
- 0 automatic approvals and 0 automatic canonical writes at initial intake.

All nine incoming candidates were flagged `SAME_SUBJECT_REVIEW` against existing canonical/staging material; this was a review prompt, not proof of duplication. The explicit review decisions separated scope:
- Eight claims approved in the initial preview and published as `CLM-D10-GRE-001` through `CLM-D10-GRE-008`.
- One additional claim, `CLM-D10-GRE-009`, was separately approved and published as a `HYPOTHESIS`, preserving decoded candidate constants and limitations.
- The initial preview deferred one claim; the follow-up preview records one approved and eight deferred decisions, with no pending or rejected decisions in that decision history.

The canonical GRE status split is:
- `VERIFIED`: 4 claims, for the presence of declarations in the inspected metadata only.
- `EXTERNAL-UNVERIFIED`: 4 mixed GRE/SDK source-model claims.
- `HYPOTHESIS`: 1 decoded-constant candidate claim.

No GRE metadata candidate was promoted as a verified live-game card rule.

## 4. SDK catalog and graph reconciliation

### Raw card catalog

The pinned `CARD_TEMPLATES` export contains 32 card records. The two approved catalog batches published 32 canonical records:
- `CLM-D10-SDK-001` through `CLM-D10-SDK-032`.
- Publisher results: 32 created, 0 skipped, 0 rejected, 0 exact semantic duplicates rejected.

The raw catalog records preserve rarity, `levelType`, `levelValues`, mastery name/description, `masteryType`, and `masteryValues`. Numeric arrays were not normalized across unlike units.

### Card graph assertions

The preserved card graph review-disposition file records 37 source assertions:
- 11 approved;
- 19 deferred;
- 7 rejected.

The separately published card graph batches created 22 claims, `CLM-D10-SDK-033` through `CLM-D10-SDK-054`. Their reports record 22 created, 0 skipped, 0 rejected. The 19 deferred assertions and 7 rejected assertions remain in the review-disposition record; they are not silently promoted or deleted.

### Mastery graph assertions

The preserved mastery graph review-disposition file records 183 source assertions:
- 106 approved;
- 36 deferred;
- 41 rejected.

Five controlled publisher batches created 106 claims, `CLM-D10-SDK-055` through `CLM-D10-SDK-160`. Their reports record 106 created, 0 skipped, 0 rejected. Deferred and rejected assertions remain represented by their review decisions.

### Total SDK claim accounting

| SDK source group | Canonical claims |
|---|---:|
| CARD_TEMPLATES catalog | 32 |
| Card graph approved claims | 22 |
| Mastery graph approved claims | 106 |
| **Total SDK claims** | **160** |

All 160 SDK claims remain `EXTERNAL-UNVERIFIED`. The two legacy graph claims also remain `EXTERNAL-UNVERIFIED`.

## 5. Source-backed observations retained

1. The SDK card catalog contains 32 templates across Common, Rare, and Epic rarity buckets.
2. Card level values use seven entries, with index 0 corresponding to card level 1.
3. Mastery values use ten entries, with index 0 corresponding to mastery effect level 0.
4. The SDK distinguishes nine mastery lab upgrade levels (1–9) from ten mastery effect levels (0–9).
5. The SDK cost helper uses cumulative card-copy requirements `[0, 1, 3, 8, 16, 28, 48, 80]` and a 20-gem per-copy model.
6. The catalog test checks the seven-level card arrays and the separate 0–9 mastery effect indexing.
7. The SDK tests compare selected card values against the Effective Paths sheet; these tests validate the SDK's own source model, not game-server parity.
8. The SDK graph source review preserves a 28-slot maximum model, 22 gem-purchasable slots, and a 30-maxed-card mastery threshold as SDK model assertions, not live-game verified rules.
9. The SDK card draw model records base rarity rates of Common 80%, Rare 17%, and Epic 3% before rarity exhaustion.
10. The card/mastery source review preserves a distinction between catalog entries and the separate graph assertion layer.

These observations are already represented by the published canonical claims and source records; this closure report does not create duplicate claims.

## 6. Cross-domain comparison and source gaps

The preserved SDK Research–Cards/Masteries comparison is read-only and records:
- 1 exact Research slug / Card ID match candidate (`range`);
- 6 exact Research name / card name candidates;
- 1 Research name / mastery name candidate;
- no ambiguous candidates in the selected fields;
- no canonical mappings or relationships approved.

These text/identifier overlaps are candidates only. No Research-to-Card relationship is inferred.

The mastery graph disposition records two SDK-internal data gaps:
1. The SDK cost map has 32 mastery cost entries, including `Cells = 1000`, while `CARD_MASTERY_EFFECTS` has no Cells effect entry and no generated per-card mastery node. This is a source-coverage gap, not proof that the game lacks a Cells mastery.
2. The current name map contains one alias, `Package Chance` → `Recovery Package Chance`, while stale graph prose says there are two mismatches and references `Berserker` → `Berzerker`. Preserve the prose-versus-table inconsistency; do not infer a second live-game alias.

The SDK source test also records prior card catalog/test corrections (Fortress level curve, missing Wave Skip rare bucket, and mastery level indexing). These are source/test history, not claims about a live-game patch date.

## 7. Canonical result and verification

| Metric | Result |
|---|---:|
| Canonical Cards and Masteries files | 171 |
| GRE claims | 9 |
| SDK claims | 160 |
| Legacy SDK claims | 2 |
| `VERIFIED` (metadata declarations only) | 4 |
| `EXTERNAL-UNVERIFIED` | 166 |
| `HYPOTHESIS` | 1 |
| New claims from this closure-report commit | 0 |

The preserved D10 integrity-audit report records 10,155 findings: 0 errors, 6,292 warnings, and 3,863 informational findings. Those are report-level audit totals, not a count of D10-specific defects; warnings remain visible and are not represented as a clean audit.

The subsequent GKB commit `7458d31ff2b4c800c1c5793550912621fff98983`, which contains all 171 D10 records, passed:
- GKB Regression;
- GKB Origin;
- GRE Structural Inventory.

All three GitHub Actions checks concluded `success`. This verifies the repository state at that commit; this report-only commit will trigger its own checks separately.

No schema changes were made. No changes were made to `main`.

## 8. Remaining gaps

1. Independently validate current live card level values, draw rates, rarity exhaustion behavior, and card slot unlocks against a version-matched game client or official developer source.
2. Independently validate mastery effect values and unlock/lab progression; the SDK test suite is not independent game evidence.
3. Resolve the missing Cells mastery effect/cost-map mismatch using a new SDK revision or independent game evidence.
4. Reconcile the stale mastery naming prose with the current alias table without assuming the stale second alias is valid.
5. Keep Research/Card text and identifier overlaps as unapproved candidates until a semantic relationship is evidenced.
6. Reopen the domain if a new GRE snapshot, SDK version, official patch note, or controlled in-game test adds evidence.

## 9. Next roadmap priority

D10 is closed for the inspected snapshots with the above limitations retained. Continue in order with **D11 — Bots**, which does not yet have a final domain-closure report in the current GKB reports directory.


## Domain 10 re-opened — 2026-12-08 — new post-closure source evidence

**Current status: REOPENED_DUE_NEW_SOURCE_EVIDENCE.** The 2026-12-02 closure report remains a valid historical checkpoint, but Domain 10 is reopened because the TestAccount source branch now contains additional MyTower card and Help captures dated 2026-12-05 through 2026-12-07, after that closure.

- **Canonical baseline:** 171 Cards and Masteries claim files remain persisted (160 SDK, 9 GRE, 2 legacy). Existing claims and the 2026-12-02 closure report are preserved.
- **MyTower source snapshot:** `MyTower.App/Cards.md`, latest file commit `85df9cfea6fe6c8233b9a84358be2ed8602095b1`, blob `227bd787df58aeaf088cb7cd69ffd2d17defe73f`; six individual card detail samples are recorded, plus the Help cross-reference table. The full MyTower card index and all card detail routes remain unobserved.
- **MyTower Help snapshot:** `MyTower.App/Help.md`, latest file commit `ff783d9bdddfc98c0760ad68c7951e8fe75e9a7c`, blob `89e951460ffbaa628633924de0a33d5799bb735d`; the source page is `https://mytower.app/help/ultimate-weapons`, inspected 2026-12-05.
- **Tower Hub reference data captured in Cards.md:** 32-card mastery-stone cost table (page last verified 2026-10-13); shared nine-level Card Mastery Lab time/coin costs from the older Cards HTML snapshot (last verified 2026-07-29); current indexed Cells card details (retrieved 2026-12-07); and the 31-card HTML versus 32-card indexed source-version boundary.
- **New source discrepancies to reconcile:** MyTower Critical Chance calls its mastery “Super Critical Chance”; the pinned SDK metadata labels it “Slow Attack”, while the captured Tower Hub page confirms the affected stats but does not show a mastery name. MyTower Intro Sprint and Wave Accelerator snapshots record cumulative copies 1/4/9/17/29/49/81 and gems 20/80/180/340/580/980/1,620, differing from SDK/Tower Hub's 1/3/8/16/28/48/80 and 20/60/160/320/560/960/1,600 reference progression. Preserve both source positions.
- **Source governance:** MyTower.app and Tower Hub are already present in the canonical source registry. Reuse the existing reviewed-source normalizer, duplicate guard, and canonical publisher; extend the existing workflow only as needed for Domain 10. Do not create a new adapter or workflow.
- **Branch preflight:** GKB HEAD at re-open `4016641d0fc47cf2547b177a501790e03a78b36d`; TestAccount source HEAD `e363ec2140384c580921d303db2f68f4a062b103`; SDK target remains `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. `main` remains untouched.
- **Next actions:** reconcile the six MyTower card samples and Help interactions against the 32 SDK card templates and 106 mastery graph assertions; reconcile Tower Hub mastery costs, lab costs, Cells, card acquisition/slot economics, and page-version variants; stage source-specific claims with USER-PROVIDED or EXTERNAL-UNVERIFIED status; preserve Critical Chance and card-copy discrepancies as open conflicts; validate and verify persistence on GKB.


## Final re-closure — 2026-12-08

**Current status: CLOSED_WITH_DOCUMENTED_OPEN_CONFLICTS_AND_SOURCE_COVERAGE_GAPS.** The post-closure source review is complete. All eligible MyTower and Tower Hub evidence from the inspected TestAccount snapshot has been staged, reviewed, published through the existing pipeline, validated, and fetched from branch `GKB`. The earlier 2026-12-02 closure remains as a historical checkpoint; this section records the 2026-12-08 refresh.

### Canonical persistence

- Cards and Masteries claims: **186** (171 at the prior closure; net +15).
- Composition: SDK 160; GRE 9; MyTower 11; Tower Hub 4; legacy records 2.
- Total canonical GKB claim files: **5,459**.
- MyTower batch `d10-mytower-card-samples-2026-12-08`: 11 created, 0 skipped, 0 rejected; publisher commit `b54b34c16e352e7a8a5b4d523e65c91fc98b74a0`; run `48102302544`.
- Tower Hub batch `d10-towerhub-card-reference-2026-12-08`: 4 created, 0 skipped, 0 rejected; publisher commit `be8c5d0493465e6a011f764913ff3793315e1221`; run `48102726357`.
- All 11 MyTower claims remain `USER-PROVIDED`; all four Tower Hub claims remain `EXTERNAL-UNVERIFIED`. None was promoted to VERIFIED.

### Cross-source reconciliation

- **Critical Chance:** MyTower labels the mastery “Super Critical Chance”. The pinned SDK card metadata labels it “Slow Attack”, although the SDK mastery description describes Crit Chance, Super Crit Chance and Super Crit Factor. The captured Tower Hub page confirms those affected stats but does not expose a mastery name. Keep this as an OPEN naming conflict.
- **Intro Sprint and Wave Accelerator:** MyTower samples record cumulative copies `1/4/9/17/29/49/81` and cumulative Gems `20/80/180/340/580/980/1,620`. SDK and Tower Hub reference progression is `1/3/8/16/28/48/80` copies and `20/60/160/320/560/960/1,600` Gems. Keep both source positions OPEN; do not normalize the MyTower sample to the SDK sequence.
- **Tower Hub mastery-stone costs:** all 32 rows match the pinned SDK `CARD_MASTERY_STONE_COST` map, including the SDK alias `Package Chance` → `Recovery Package Chance`.
- **Mastery Lab costs:** all nine Tower Hub time rows match the SDK's day values rounded to two decimals. The nine coin-cost values are not present in the pinned SDK source and remain external source data.
- **Cells:** Tower Hub's indexed page reports a Rare Cells card unlocked at Tier 4, Wave 40; its card values and Cells+ mastery values match the SDK card template. The SDK knowledge graph still lacks a Cells entry in `CARD_MASTERY_EFFECTS`; this is a graph-coverage gap, not proof that the game lacks the mastery.
- **Card acquisition and slots:** Tower Hub reports 20 Gems per pull, 80 copies to reach 7★, 22 Gem-purchased slots costing 58,400 Gems, six additional Harmony Vault slots (28 maximum), and that maxed cards leave the draw pool. The 1,600-Gem figure is the value of 80 pulls, not a guarantee of one selected card while the pool is unmaxed.

### Source-version variants — not game-version claims

- Tower Hub opened Cards HTML snapshot: 31 cards, 49,600 Gems to max, and 31 mastery rows; last verified 2026-07-29.
- Tower Hub current indexed Cards result: 32 cards, including Rare Cells; last verified 2026-10-13.
- Tower Hub current indexed Cells result: retrieved 2026-12-07; reports Tier 4 Wave 40 unlock.
- Preserve these as distinct source snapshots. They do not, by themselves, prove a game-version change.

### Remaining gaps

1. MyTower's full card catalogue/index and all individual card detail pages remain unrecovered; only six individual card samples were directly captured.
2. The opened Tower Hub Mastery Overview HTML capture exposes only its first 10 rows; it cannot independently verify all 32 mastery ladders.
3. The SDK `CARD_MASTERY_EFFECTS` graph lacks a Cells effect node even though the card template and stone-cost map contain Cells.
4. The Tower Hub nine-level Mastery Lab coin costs have no matching values in the pinned SDK source and remain `EXTERNAL-UNVERIFIED`.
5. MyTower's exact Super Tower `35% + 3% per lab level` formula is recorded in `MyTower.App/Cards.md`; the inspected `Help.md` snapshot supports the general Spotlight/Super Tower multiplier interaction but does not expose that exact formula.
6. MyTower Help flags a Known Bugs note for Chain Lightning Ultimate Crit Mastery; the current bug status is not established by this capture.
7. The Critical Chance mastery-name conflict and Intro Sprint/Wave Accelerator copy-progression conflict remain OPEN as described above.
8. Tower Hub's 31-card HTML versus 32-card indexed catalogue remains a source-version boundary; no applicable game version is stated.

### Validation and branch safety

- MyTower publisher run `48102302544`: SUCCESS; canonical publisher created 11; pre-ingestion duplicate guard passed; `npm run validate:gkb` passed; integrity audit 0 errors, 7,672 warnings, 5,196 info.
- Tower Hub publisher run `48102726357`: SUCCESS; canonical publisher created 4; pre-ingestion duplicate guard passed; `npm run validate:gkb` passed; integrity audit 0 errors, 7,676 warnings, 5,200 info.
- GKB PR Regression run `48102726332`: SUCCESS.
- Origin/SDK Compatibility run `48102726268`: SUCCESS.
- GRE Structural Metadata run `48102726220`: SUCCESS.
- Batch selectors were reset to null after each publication. All writes remained on `GKB`; `main` was not modified.

### Next roadmap priority

Domain 10 is closed with the above source conflicts and coverage gaps preserved. Continue in exact order with **Domain 11 — Bots**.
