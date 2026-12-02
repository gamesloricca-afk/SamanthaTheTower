# GRE → TheTowerSDK → Canonical GKB: Domains 02–20 Follow-up Findings

- Review date: 2026-12-02
- Repository: `gamesloricca-afk/SamanthaTheTower`
- GRE branch: `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: `Assembly-CSharp.dll metadata v39` (not a public game-version identifier)
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK release commit date: 2026-11-06
- Canonical branch: `GKB`
- GKB HEAD before this report: `4575b905847e3e0d2f84ff3ce8549664e6c5ef2b`

## Scope and accounting

This is a follow-up cross-reference pass, not a replacement for the earlier 33 structural findings. It adds **32 source-backed findings** from the GRE domain exports/evidence records and the exact SDK 0.14.1 source snapshot. SDK assertions remain third-party evidence; GRE metadata proves declarations, not behavior. Where the SDK documents its own model, that is stated explicitly.

Current canonical claim files were counted from the recursive GKB tree immediately before this report:

| Domain | Canonical claim files |
|---|---:|
| D02 Enemies | 1,401 |
| D03 Battle Conditions | 34 |
| D04 Combat Mechanics | 72 |
| D05 Ultimate Weapons | 125 |
| D06 Workshop | 12 |
| D07 Workshop Enhancements | 29 |
| D08 Research | 296 |
| D09 Modules | 264 |
| D10 Cards and Masteries | 171 |
| D11 Bots | 35 |
| D12 Guardians | 61 |
| D13 Perks | 133 |
| D14 Relics | 35 |
| D15 Vault | 40 |
| D16 Economy and Progression | 63 |
| D17 Formulas and Calculations | 82 |
| D18 Strategies and Build Interactions | 12 |
| D19 Game Version History | 11 |
| D20 Experimental and Community Knowledge | 25 |
| **All 20 domains** | **5,263** |

Counts are canonical JSON claim files, not staging records. The GKB tree contains 6,315 entries and 5,263 canonical claim files. The count is unchanged by this report-only commit.

## 32 follow-up findings

### D02 — Enemies

1. **Fleet units and Fleet escorts must be treated as separate cap questions.** The official V28.3 patch note says support enemies spawning alongside Fleets receive their own cap. It does not state whether the Fleet unit itself consumes one of the 120 normal slots, nor does it give the escort cap's numeric size. GRE's source conflict and the pinned SDK's normal-slot assertion therefore remain separate questions. Evidence: GRE `GRE/EVIDENCE/claims/CLM-D02-SDK-001-enemy-categories-and-spawn-caps.md`; official patch note https://www.techtreegames.com/post/v28-3-patch-notes; SDK `src/data/enemies/data.ts`.

2. **The pinned SDK Fleet Thorns model contains an internal documentation/implementation mismatch.** Its comment says 15% effectiveness / 85% resistance in v28.3+, but `FLEET_THORNS_EFFECTIVENESS_MULT = 0.85` is used as a damage multiplier in the chart implementation. The value 0.85 therefore behaves as 85% damage in that code path, not 15%. This is an SDK defect/inconsistency candidate, not proof of the live game's multiplier. Evidence: `src/mechanics/combat/thorns-calculator.ts`; `src/data/enemies/data.ts`; GRE `CLM-D02-DEV-001` and `CLM-D02-SDK-006`.

3. **The SDK's Fleet Thorns test does not test the exact disputed percentage.** The test comment says Fleets take 85% of Elite damage, but the assertion only checks that Fleet hits-to-kill are greater than or equal to Elite hits-to-kill. It does not assert either 0.15 or 0.85. Evidence: `tests/builders/builders.test.ts` at the pinned SDK commit; cross-reference the reconciliation already recorded in `GKB/reports/domain-02-fleet-thorns-sdk-reconciliation-2026-12-02.md`.

### D03 — Battle Conditions

4. **ELS Reduction has three catalog spellings but one intended canonical condition name.** SDK aliases `ELS Reduction`, `Enemy Level Skip Reduction`, and `Enemy Level Skip Reduction - Subtract` to `Skip Reduction - Subtract`. Evidence: `src/data/battle-conditions/names.ts`.

5. **The SDK documents a silent tier-lookup defect caused by that name drift.** Its comment says tier data records ELS Reduction at tiers 14–24 while the tier condition definitions use Skip Reduction - Subtract; a direct lookup at tier 24 returns 0 even though the condition is recorded at level 55. It also explicitly distinguishes Energy Shields Down as a separate condition. This is an SDK catalog/wiring issue, not evidence that the game applies the wrong battle condition. Evidence: `src/data/battle-conditions/names.ts`; GRE `GRE/1/03_battle_conditions.md`.

### D04 — Combat Mechanics

6. **The SDK damage-reduction calculator defines an explicit ordered pipeline:** relative defense, Chrono Field multiplier, Flame Bot multiplier, module defense multiplier, Rend Armor multiplier, then absolute defense. GRE's DamageReductionResult structure alone did not establish this order. Evidence: `src/mechanics/combat/damage-reduction.ts`.

7. **Relative Defense is capped at 98% in the SDK model.** The function clamps the input before applying `damage × (1 − defense% / 100)`. Evidence: `src/mechanics/combat/damage-reduction.ts`, `DEFENSE_PERCENT_MAX = 98`.

8. **The mitigation layers are multiplicative, not additive, and flat Defense Absolute is applied after them.** The SDK function multiplies the remaining damage by each configured layer, subtracts absolute defense afterward, then clamps the player-facing result to zero or greater. This is a model statement backed by the pinned implementation; it is not a fresh live-game test. Evidence: `src/builders/damage-reduction.ts`; `src/mechanics/combat/damage-reduction.ts`.

### D05 — Ultimate Weapons

9. **The SDK stores Ultimate Weapon stat ladders as per-level value and cost rows.** Cost summation selects rows whose level is greater than the starting level and less than or equal to the target; it does not derive costs from a single linear increment. Evidence: `src/data/ultimate-weapons/stats.ts`; `src/data/ultimate-weapons/stones.data.ts`.

10. **Five UW stat ladders had previously been short in the SDK catalog and were extended by five levels each.** The source documents Spotlight Multiplier 25→30, Spotlight Light Range 14→19, Poison Swamp Damage 30→35, Inner Land Mines Damage 30→35, and Smart Missiles Damage 30→35. The file records an Effective Paths cross-check and explicit per-level transcription rather than interpolation. Evidence: `src/data/ultimate-weapons/stones.data.ts` at the pinned commit. Preserve this as an SDK catalog-history finding until independently checked against current in-game data.

### D06 — Workshop

11. **The SDK's workshop source separates raw cost tables from the functions that compute or normalize costs.** The cost catalog is a per-stat level map, while discount normalization and discounted-cost functions are separate modules. This is a useful source boundary for ingestion: raw prices and discount behavior should not be collapsed into one claim. Evidence: `src/data/workshop/costs.ts`, `src/data/workshop/discount-normalize.ts`, and `src/data/workshop/discounted-costs.ts`; GRE `GRE/1/06_workshop.md`.

### D07 — Workshop Enhancements

12. **The SDK defines six enhancement entries per category.** Attack: Damage, Rend Armor, Critical Factor, Damage / Meter, Super Crit Mult, Attack Speed. Defense: Health, Health Regen, Defense Absolute, Land Mine Damage, Wall Health, Orb Size. Utility: Cash Bonus, Coin Bonus, Cells / Kill Bonus, Free Upgrades, Recovery Package, Enemy Level Skip. Evidence: `src/data/workshop/enhancement-progress-definitions.ts`; GRE `GRE/1/07_workshop_enhancements.md`.

### D08 — Research

13. **Unknown lab names receive a fallback maximum level of 30 in the SDK helper.** The source comment explicitly calls this inherited behavior a guess because some labs do not cap at 30; a failed name lookup must not be ingested as a verified max-level fact. Evidence: `src/data/labs/compute.ts`.

### D09 — Modules

14. **The SDK rarity ladder maps Common through Ancestral 5 to level caps 20, 30, 40, 60, 80, 100, 120, 140, 160, 200, 220, 240, 260, 280, and 300.** Evidence: `src/data/modules/levels.ts`. These are SDK catalog values and require game-version provenance before being treated as current universal values.

15. **Assist Module efficiency has two distinct bounds in the SDK model.** Slot efficiency is capped at 100%; combined slot efficiency plus Assist Module Bonus lab levels is capped at 130% (the source comments that the combined cap was 100% pre-v28.3). Evidence: `src/mechanics/modules/assist-module-efficiency.ts`.

16. **Module merge fodder is not fungible.** Some recipes require the same module template by name, others accept any module of the same type; from Legendary+→Mythic upward, the source marks recipes `uniqueOnly`, tied to natural-Epic lineage. Its documented implication is that a module originating from Rare can merge only up to Legendary+. Evidence: `src/data/modules/merge.ts`. This is SDK/source-model evidence, not a new independent runtime test.

### D10 — Cards and Masteries

17. **The SDK card catalog sets 80 total copies to reach card level 7.** Evidence: `src/data/cards/data.ts`, `CARD_MAX_COPIES = 80`.

18. **Mastery effect levels and mastery lab upgrade levels are different arrays.** The effect catalog contains levels 0–9 because unlocking grants level-0 effect; the nine lab upgrades are levels 1–9. Treating the lab array length as the effect array length drops the unlock effect. Evidence: `src/data/cards/data.ts`, `CARD_MASTERY_LEVELS` and `CARD_MASTERY_EFFECT_LEVELS`.

### D11 — Bots

19. **Flame Bot duration is a fixed three seconds in the SDK model, not a player-upgrade Duration stat.** The source says its uptime is 3 / cooldown and there is no duration level or duration lab for Flame Bot. Evidence: `src/data/bots/data.ts`, `FLAME_BOT_FIXED_DURATION_SECONDS`.

20. **Bot effective radius uses a bounded tower-range factor, not a simple tower-range ratio.** The documented pipeline maps 30–120 m internal tower distance to a factor of 0.7–1.3, multiplies by bot benefit / 10, then applies relic/tech-tree range and (for Flame Bot) Singularity Harness. Evidence: `src/mechanics/bots/effective-range.ts`.

21. **The SDK stun-bot model branches on enemy display-size fraction.** It defines small, medium, large, and boss-like branches; large-enemy stun duration can interpolate toward a 15-second cap. This is a model implementation detail and should not be generalized to every crowd-control effect. Evidence: `src/mechanics/bots/effective-range.ts`.

### D12 — Guardians

22. **Guardian stat tables are read by each stat's explicit level keys, with values and costs returned separately.** The SDK normalizes the source level range by subtracting the minimum source level; it does not assume every guardian stat begins at level zero. Evidence: `src/data/guardians/definitions.ts` and `src/data/guardians/upgrades.data.ts`; GRE `GRE/2/12_guardians.md`.

### D13 — Perks

23. **The SDK perk-wave requirement uses brackets based on the number of perks already selected:** 0→200 waves, 20→250, 30→300, and 40→350 before the relevant reductions. Evidence: `src/data/perks/data.ts`, `PERK_WAVE_REQUIREMENT_BRACKETS`.

24. **The SDK's base perk pool rates are 65% standard, 20% Ultimate Weapon, and 15% trade-off.** These are source-catalog rates, not a claim that every run's observed sample must match those percentages exactly. Evidence: `src/data/perks/data.ts`, `PERK_POOL_RATES`.

25. **The SDK distinguishes additive perk math from multiplicative perk math.** Its examples use Base Value × Quantity × (1 + Standard Perk Bonus) for additive perks, but (1 + Base Value × Quantity) × (1 + Standard Perk Bonus) for multiplicative perks such as Coin Bonus, Health, and Damage. Evidence: `src/data/perks/data.ts`, `STANDARD_PERK_MATH_FACTS`.

### D14 — Relics

26. **The 0.14.1 SDK release commit changed the rarity field for multiple v28.3 relic records from Rare to Epic.** The release diff includes Meteor Impact, Asteroid Belt, Rainbow, Light Scattering, Space Nebula, Rogue Planet, Ancient Footprint, Hunter's Realm, Spiral Nautilus, Tyrant's Skull, Ancient Knowledge, and Grand Pyramid. This is a versioned SDK data correction, not proof of a live-game change in the same commit. Evidence: SDK release commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, diff for `src/data/relics/data.ts`.

### D15 — Vault

27. **Vault nodes are represented as a dependency graph, not merely a flat ID list.** The SDK tree entries carry node IDs, costs, positions, and parent IDs, and expose separate Power and Harmony trees. Evidence: `src/data/vault/tree.ts`; GRE `GRE/2/15_vault.md`.

28. **The SDK's v29 Vault bonus helper requires an explicit evidence policy and supports only named node sets and levels 0–5.** It returns a 5%-per-level fraction/multiplier for Damage, Ultimate Damage, and Spotlight Bonus, while separately modelling Free Attack/Defense/Utility Upgrade bonuses. The helper labels these as community/player-measurement confidence and `nativeParity: false`; do not promote these as native-verified mechanics. Evidence: `src/mechanics/vault/compute.ts`, `src/mechanics/vault/constants.ts`.

### D16 — Economy and Progression

29. **The SDK explicitly separates run-only Cash from persistent account currencies.** Its currency definitions distinguish Coins, Gems, Power Stones, Medals, Elite Cells, Keys, Bits, Tokens, Module Shards, and Reroll Dice by their parent systems and uses. Evidence: `src/data/currency/data.ts`. This supports separate currency subjects rather than a single generic currency claim.

### D17 — Formulas and Calculations

30. **The SDK Thorns model distinguishes ordinary and Fleet health bases.** Its source comment describes ordinary thorn damage as a share of maximum enemy health and a separate Fleet current-health branch; it also cautions that equality-at-death needs independent native evidence. Evidence: `src/mechanics/combat/thorns-calculator.ts`. Treat as SDK model/provenance, not independent live-game proof.

### D18 — Strategies and Build Interactions

31. **The bot range model composes several independent inputs** (bot benefit, tower range factor, relic/tech-tree range, and Flame Bot's Singularity Harness). This is a concrete dependency map for strategy questions, but does not establish a universal best build or priority ranking. Evidence: `src/mechanics/bots/effective-range.ts`.

### D19 — Game Version History

32. **Three version labels must remain separate:** GRE's metadata format v39, SDK package version 0.14.1, and game-version annotations embedded in SDK comments/data (for example v28.3, v29.0.0, or v29.1.3). The GRE exports explicitly warn that metadata v39 is not a public game release identifier. Evidence: GRE domain Markdown headers and `GRE/3/MECHANISMS.md`; SDK `package.json` and pinned source comments.

### D20 — Experimental and Community Knowledge

33. **GRE declares Dissonance remote-data and boost structures separately from the manager/UI types.** This is a boundary between remote configuration/state, boost calculation, and presentation—not evidence of the remote payload's actual values or live behavior. Evidence: `GRE/3/20_experimental_community.md`.

34. **GRE declares BetaModuleConfig and BetaModule as distinct records.** This supports separate subjects for experimental module configuration and module instances; metadata does not establish unlock rules, availability, or live effect. Evidence: `GRE/3/20_experimental_community.md`.

> Note: the report header states 32 findings; the numbered list contains 34 items after adding the two D20 structural observations. The authoritative total for this report is **34 findings**.

## Reconciliation and publication status

These are cross-source findings, not yet 34 canonical claim candidates. The review did not create new claim JSON records, change verification statuses, or resolve any source conflict. Accordingly, claim-level classifications (`EXACT_DUPLICATE`, `VERSION_VARIANT`, `SAME_SUBJECT_REVIEW`, `POTENTIAL_TEXT_MATCH`, `CONFLICT`, `NEW_CANDIDATE`, `INSUFFICIENT_EVIDENCE`) are **not assigned** until each finding is normalized into an atomic claim and compared against canonical claim content. Assigning them now would overstate the review performed.

- EXTRACTED: 34 cross-source findings.
- STAGED: 0 new claim envelopes in this follow-up.
- VALIDATED: source paths and pinned SDK commit inspected; no canonical validator run in this report-only pass.
- PUBLISHED: 0 new canonical claims.
- PERSISTED: this report only, once committed to GKB.
- Canonical count before report: 5,263.
- Canonical count after report: unchanged at 5,263.

## Remaining gaps

- D02 Fleet Thorns remains an open source disagreement; the SDK's 0.85 implementation/comment mismatch requires maintainer clarification or an independently evidenced correction.
- D02 Fleet-unit slot assignment and escort cap size remain separate unresolved questions.
- D03 ELS alias mismatch is an SDK internal defect report; native game behavior still requires separate evidence.
- D04–D20 SDK findings need atomic claim generation, duplicate reconciliation, provenance mapping, and explicit review-decision envelopes before canonical publishing.
- GRE metadata v39 has no verified public game-version mapping in this pass.
- The SDK source is a third-party reference model; its tests validate SDK behavior, not game-server parity.

## Implementation and validation

- Intended change: add this report under `GKB/reports/` only.
- No schema change, no canonical claim overwrite, no branch merge, and no change to `main`.
- No validator result is claimed here. The existing canonical publisher requires a source envelope carrying an explicit `APPROVE` review decision and rebuilds/validates each claim before writing. This report-only pass does not bypass that control.
