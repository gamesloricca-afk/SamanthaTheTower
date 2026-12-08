# D09 — Unique Module Catalog reconciliation

**Canonical file:** `GKB/domains/modules-unique.json`  
**Review date:** 2026-12-01  
**Pinned supporting SDK:** `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Result

The canonical catalog contains 28 modules; the pinned SDK unique-module template contains 28. All 28 match on identity fields: ID, name, initials, category/type, minimum rarity, and maximum rarity.

The catalog is not an exact snapshot of the pinned SDK template:

| Field comparison | Result |
|---|---:|
| Identity fields | 28/28 exact |
| Rarity bonus arrays | 27/28 exact |
| Effect template strings | 4/28 exact |
| SDK `baseEffect` properties | 6, with no separate canonical field |

## Rarity bonus exceptions

1. **Gilded Sniper — SAME_SUBJECT_REVIEW**
   - Canonical: 10, 20, 30, 40.
   - SDK: 0.1, 0.2, 0.3, 0.4.
   - The SDK description multiplies the value by 100 when rendering the percentage. This suggests a unit-scale difference, but the canonical catalog does not declare the unit contract. No normalization is applied.

2. **Multiverse Nexus — corrected 2026-12-08: EXACT_DUPLICATE**
   - Canonical: 20, 10, 1, -10.
   - Pinned SDK 0.14.1 templates.ts: 20, 10, 1, -10, including Ancestral = -10.
   - Towerstats 2026-11-19 table: 20, 10, 1, -10.
   - The earlier report incorrectly stated that the SDK omitted the Ancestral row. Direct inspection of the exact pinned SDK source disproves that statement. The rarity arrays match across all three sources; no Multiverse Nexus rarity-array exception remains. This source agreement is not live-game verification.

## Effect templates

Only four effect-template strings match the SDK descriptions exactly. The remaining 24 are wording variants. These are not automatically classified as conflicts: paraphrase does not by itself prove different mechanics. However, the SDK has six separate `baseEffect` fields and the canonical catalog has no corresponding separate field; some content appears combined or paraphrased in `effectTemplate`.

## Provenance finding

The canonical file records:

- `sourceRevision: main`
- `sourceVersion: null`
- `retrievedAt: null`

At this review, SDK `main` HEAD equaled the pinned 0.14.1 commit, and `src/data/modules/templates.ts` had identical blob SHA `b1e351e0b4ec826a678ddea5c6475d76213ce322` at both refs.

That does **not** prove the original canonical file was generated from that commit, because its original source commit and retrieval date were not captured. Its source revision is therefore not rewritten.

## Decision

No catalog data or source metadata is changed. The field-level differences are recorded for later review. Resolve the Gilded Sniper unit contract and the effect-template/baseEffect mappings before changing the canonical file. The Multiverse Nexus Ancestral -10 value is an exact source-array match across canonical, pinned SDK, and Towerstats.


## Addendum — Towerstats unique-effect cross-check (2026-12-08)

Source: [Towerstats — The Tower Modules](https://towerstats.org/guide/modules/), page updated 2026-11-19; retrieved 2026-12-08. The four family tables are now preserved in canonical source-scoped claims: Cannon (7), Armor (7), Generator (7), and Core (6), for 27 entries total. The page reports 27 unique effects (7/7/7/6) and its browse list omits Tactical Barrage. The pinned SDK 0.14.1 templates and canonical compact catalog each contain 28 (7/7/7/7), including Tactical Barrage. This remains an OPEN source-coverage discrepancy; the Towerstats omission is not evidence of in-game absence.

Two rarity-array observations are now supported by the Towerstats page:

1. **Gilded Sniper:** Towerstats displays 10, 20, 30, 40, matching the canonical catalog. The pinned SDK stores 0.1, 0.2, 0.3, 0.4 and its description multiplies the value by 100. This supports a unit-scale interpretation but does not establish the original canonical source or justify rewriting its unit contract.
2. **Multiverse Nexus:** Towerstats displays Epic 20, Legendary 10, Mythic 1, Ancestral -10, matching both the canonical array and the pinned SDK 0.14.1 templates.ts block. The previous report's statement that the SDK omitted Ancestral -10 was incorrect. Direct source inspection confirms the SDK also contains Ancestral = -10; the rarity arrays are an exact match across all three sources. This is source agreement, not live-game verification.

The 27 Towerstats effect descriptions have been stored as four source-scoped tables. A complete semantic crosswalk of all Towerstats descriptions against the canonical effectTemplate and SDK description/baseEffect fields has not yet been completed. The original canonical source metadata remains unchanged because its original commit and retrieval date are unknown.

**Decision remains unchanged:** no canonical catalog value or source metadata is overwritten; all Towerstats entries remain EXTERNAL-UNVERIFIED; no source winner is selected.


## Correction — Multiverse Nexus SDK rarity row (2026-12-08)

A direct reinspection of the exact pinned SDK source block found that Multiverse Nexus does contain an Ancestral rarity bonus of -10. The earlier reconciliation text incorrectly stated that the SDK template stopped at Mythic. The correction is recorded in the JSON report under CORR-D09-MODULES-MVN-ANCESTRAL-001.

Updated result: rarity arrays match for 27/28 modules. Multiverse Nexus is removed from the exception list. Gilded Sniper remains the sole SAME_SUBJECT_REVIEW because the canonical/Towerstats values are percentages (10/20/30/40) while the SDK stores probability fractions (0.1/0.2/0.3/0.4) and multiplies by 100 when rendering. No canonical values were changed.


## Towerstats rarity-array crosswalk (2026-12-08)

A row-by-row comparison of all 27 Towerstats unique-effect rarity arrays against the canonical catalog and pinned SDK 0.14.1 is now complete:

- Towerstats ↔ canonical: **27/27 exact array matches**.
- Towerstats ↔ SDK raw stored values: **26/27 exact matches**.
- Sole raw representation difference: **Gilded Sniper**. Towerstats and canonical store 10/20/30/40; the SDK stores 0.1/0.2/0.3/0.4 and its description multiplies by 100 when displaying the percentage. This is a documented representation difference; no normalization or canonical overwrite is made.
- **Multiverse Nexus** 20/10/1/-10 matches across Towerstats, canonical, and pinned SDK.

The remaining unique-catalog questions are the 27-versus-28 page coverage (Tactical Barrage omitted by Towerstats), the original canonical catalog's unpinned source provenance, and the semantic crosswalk of 24 wording variants / six SDK baseEffect fields. These are separate from the rarity-array comparison.


## Effect-template source conflicts (2026-12-08)

Two material source differences were identified from the persisted Towerstats family tables, pinned SDK 0.14.1 templates, and MyTower Help claims. Both are registered OPEN in the Domain 09 conflict register.

1. **Orbital Augment — CNF-D09-ORBITAL-AUGMENT-DAMAGE-BASIS**
   - SDK and canonical catalog: each Electron deals damage equal to 10% of wave health.
   - Towerstats: each Electron hits for 15% of an enemy's remaining health, reduced to a quarter against bosses and fleets.
   - MyTower Help owner-provided glossary: describes a share of enemies' remaining health, without a numeric percentage.
   - Preserve all three source positions. The glossary supports the remaining-health basis but does not verify the 15% value or boss/fleet adjustment.

2. **Galaxy Compressor — CNF-D09-GALAXY-COMPRESSOR-POISON-SWAMP-EXCLUSION**
   - SDK and canonical catalog: a Recovery Package reduces cooldowns of all Ultimate Weapons; no Poison Swamp exception is stated.
   - Towerstats: explicitly says all Ultimate Weapons except Poison Swamp.
   - MyTower Help: explicitly excludes Poison Swamp and additionally says The Dome timer is affected.
   - Preserve the differing scope; two community references support the exclusion, but this does not independently establish live-game behavior.

**Source-scope omission, not an automatic conflict:** Towerstats' Black Hole Digestor text omits the caveat that free upgrades cannot increase Tower Range. The pinned SDK and MyTower Help include that caveat. Preserve the omission without inferring a contradiction.

The 27-row rarity-array crosswalk is complete; the semantic effectTemplate/baseEffect crosswalk remains partial. No canonical effect template or rarity value was overwritten, and no source winner was selected.
