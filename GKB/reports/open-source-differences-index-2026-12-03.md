# Open source differences index — 2026-12-03

- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GKB HEAD inspected before this index: `6e8410782f72228b40802b798b7e7d7c577efdce`
- GRE source snapshot: `TestAccount` / `d1918c66c4a2d88656800515ef648124816680ec`
- SDK source: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Purpose: navigation index of source differences already documented in canonical/staging records; not a new adjudication or winner-selection exercise.

## Operating rule

Preserve each source's original proposition, value, predicate, version/context, and provenance. Do not collapse same-subject claims into duplicates. Do not treat a source's authority rank, popularity, or recency as a factual winner. This index distinguishes:
- **Open conflict:** source statements directly differ in a comparable proposition or predicate.
- **Internal source mismatch:** a source's own code, generated data, prose, or tests differ.
- **Scope/terminology difference:** the same value or subject is expressed with different predicates, units, or scopes.
- **Version/count variant:** counts or values are attached to different snapshots or artifacts.

No claim is promoted or downgraded by this index.

## 1. D02 — Enemies

### Fleet Thorns

- GRE conflict: `CNF-D02-EN-001` (OPEN).
- Official Tech Tree Games V28.3 patch notes: Thorns changed from 10% effective to 15% effective against Fleets; the note also says the calculation uses remaining health.
- TheTowerSDK 0.14.1 catalog and knowledge text: 85% Thorns resistance.
- Tower Hub: 85% resistance (page recorded as verified after V28.3).
- Fandom and an older Reddit comment: 90% resistance, with older/V27-era context.
- The pinned SDK calculator declares `FLEET_THORNS_EFFECTIVENESS_MULT = 0.85` and multiplies Fleet Thorns damage by 0.85, while a nearby comment describes 15% effectiveness / 85% resistance. The SDK test does not assert the exact multiplier.

Keep effectiveness, resistance, damage multiplier, and remaining-health basis as separate source propositions. The official wording is not silently rewritten as an 85% resistance claim.

### Fleet main-unit slot assignment

- `CLM-D02-FLEET-001`: SDK 0.14.1 says Fleet units use normal spawn-cap slots.
- `CLM-D02-FLEET-002`: Towerstats says Fleet units count toward the normal cap.
- `CLM-D02-FLEET-003`: Tower Hub reports Fleet units do not count toward the normal cap.
- `CLM-D02-FLEET-004`: Fandom says Fleet units occupy normal cap slots.

The official V28.3 escort-cap note does not settle whether the Fleet main unit consumes one of the 120 normal slots.

### Fleet escort group size

- `CLM-D02-FLEET-006`: Towerstats reports 10–14 escorts.
- `CLM-D02-FLEET-007`: Tower Hub reports 10–15 escorts.
- `CLM-D02-FLEET-005`: Official V28.3 patch notes say support enemies spawning alongside Fleets have their own cap; they do not specify the numeric cap or escort group size.

## 2. D04 — Combat Mechanics

### Damage Reduction order relative to Defense Absolute

Conflict `CNF-D04-DR-001` remains OPEN:

- `CLM-D04-DR-001`, SDK layer-stack helper: Chain Thunder, Chrono Field, Flame Bot, NMP, Primordial Collapse, and Defense % are modeled before Defense Absolute.
- `CLM-D04-DR-005`, SDK combat knowledge prose: Chrono Field, Primordial Collapse, and Flame Bot are described as applying after Defense Absolute.
- `CLM-D04-DR-003`, Fandom: Defense % is before Defense Absolute; Chrono Field, Primordial Collapse, and Flame Bot are after.
- `CLM-D04-DR-004`, Reddit (post says updated with v28.3): Defense % and Chrono Field, Primordial Collapse, Flame Bot, and Chain Thunder are before Defense Absolute.
- `CLM-D04-DR-002`, SDK `computeDamageReductionResult`: a separate helper with a narrower input set (Defense %, Chrono Field, Flame Bot, optional module defense, Rend Armor) before Defense Absolute; it omits Chain Thunder, NMP, and Primordial Collapse.

The two SDK helpers have different input scope; they are not treated as one universal runtime pipeline.

### Protector Thorns

- `CLM-D04-TH-007`: SDK code/reference-model assertion records a 30% Protector Thorns penalty.
- `CLM-D04-TH-008`: wiki-cited assertion records 60%.
- Conflict `CNF-D04-TH-001` remains OPEN. The SDK explanation that 60% refers to general Protector damage reduction is retained as source interpretation, not independent runtime proof.

The same 30%/60% source difference is also retained in D17; those domain records are not an instruction to choose one value.

## 3. D09 — Modules

Conflict register `GKB/reports/gre-domain-09-conflict-register-2026-12-01.json` records two OPEN differences:

### Module sub-effect slot 8 unlock level

- `CLM-D09-SDK-001`: SDK code/reference-model position — level 241.
- `CLM-D09-SDK-002`: SDK community-guide position — level 242.

Both values remain preserved.

### Module merge progression

- SDK code model `MODULE_MERGE_RECIPES`: nine recipe rows, a derived merge-cost helper, and unique-lineage requirements from Legendary+ upward.
- SDK community-guide progression table: six rows, including Legendary+ → Mythic as four duplicates plus 36 rares.
- The code model's Legendary+ → Mythic step instead uses one Legendary+ same-type fodder, with its helper describing eight drawn epics.

The pinned SDK itself says not to reconcile these two models by adjusting either side; retain both pending a third source. The 17 code-model graph assertions are canonical source-scoped records and do not replace the guide table.

## 4. D13 — Perks

Conflict `GKB-CONFLICT-PERKS-WAVE-REQUIREMENT-001` remains OPEN:

- `GKB-PERKS-0001`: code-origin SDK graph source reports `perkWaveRequirement.appliedAs = multiply`.
- `GKB-PERKS-0002`: wiki-origin SDK graph source reports `perkWaveRequirement.appliedAs = add`.

The SDK's `likelyValue` hint is preserved only as source metadata; it is not a factual winner.

## 5. D14 — Relics

The pinned SDK reconciliation is explicitly marked contradicted at the parent node. Preserve its component statements:

### Lab Speed relic total

- `CLM-D14-SDK-023`: community-published relic totals record 79%.
- `CLM-D14-SDK-025`: SDK template catalog sum records 92%.
- Both claims are `CONFLICTING` and cross-reference each other.

### Template count

- Historical SDK knowledge-graph assertion: 305 templates.
- Current pinned SDK `RELIC_TEMPLATES` catalog and regression-test context: 321 templates.

These are different SDK artifacts/snapshots. Preserve both counts with their source context; do not silently replace the historical graph assertion.

### Published totals reconciliation

- SDK reconciliation records 13 stat fields in disagreement before resolved-name joining.
- A separate game-origin assertion says templates match every game-catalog stat.
- The parent `relic.publishedTotals` node is marked `contradicted`; both source assertions remain visible.

## 6. D17 — Formulas and Calculations

### Protector Thorns

- `CLM-D17-SDK-042`: code-origin assertion — 30%.
- `CLM-D17-SDK-043`: wiki-origin assertion — 60%.
- Conflict `GKB-CONFLICT-D17-THORNS-PROTECTOR-PENALTY-001` remains OPEN.

### Free Upgrades cap — recorded internal review correction

An earlier D17 batch deferred an internal conflict about the 0.9075 cap. The later pinned `tower.ts` review found the same 0.9075 value in `TOWER_HARD_CAPS` and the `freeUpgrades` node summary. The canonical cap claim remains EXTERNAL-UNVERIFIED. This is a recorded correction to the SDK-internal mismatch review, not independent proof of live-game behavior.

## 7. D19 — Game Version History

- Generated patch-note dataset and SDK assertion: 246 announcement records.
- SDK source-compartment prose comment: 232 records.

The generated dataset and stale prose comment disagree within the pinned SDK. The canonical claim records the generated dataset count and preserves the comment mismatch as a limitation. The archive's earliest post date (2021-07-15) is an archive property, not proof of the game's first release.

## 8. D20 — Experimental and Community Knowledge

The pinned SDK Dissonance materials contain an internal wording mismatch:

- `CLM-D20-SDK-019`: the tier-range model includes progress from tiers above the currently evaluated tier (all other tiers).
- `CLM-D20-SDK-020`: the current tier is excluded from its own Echo calculation.
- The SDK `dissonance.echo` summary says “lower tiers”, while its tier-range disambiguation/code model says “all other tiers”, including higher tiers.

Keep the summary wording and detailed model wording visible; do not silently rewrite the summary.

## 9. Scope/terminology differences that are not automatically conflicts

- **D01 Wall:** the SDK uses both `rebuildFloorSeconds` and `rebuildSecondsCap` for the same 150-second boundary. The value is the same; the predicate wording differs. Preserve both predicates.
- **D01 Game Speed:** the SDK records a nominal 6.25x maximum and separately notes measured timer speed closer to 5x. Nominal multiplier and measured timer speed are different metrics; do not collapse them.
- **D02 Fleet Thorns:** 15% effectiveness, 85% resistance, and an SDK 0.85 damage multiplier use different terms/bases. Do not assume equivalence without an explicit source definition.
- **D15 Vault:** the second SDK review packet repeats 17 already-persisted candidate IDs. This is an ingestion duplicate condition, not evidence of a gameplay conflict; the 17 claims remain persisted once.

## 10. Coverage and limitations

This is a navigation index of differences explicitly present in the reviewed reports and claims listed above. It is not a claim that every source difference across all 5,266 canonical records has been enumerated. Source snapshots remain pinned; no newer SDK version is mixed in.

No new canonical gameplay claim is created by this index. No existing claim is merged, deleted, overwritten, or promoted. No schema or validator is changed. Branch `main` is not modified.

**Next use:** when presenting any of these mechanics, display each source position separately with its provenance and applicable context; state “unresolved” where the corresponding record is open.
