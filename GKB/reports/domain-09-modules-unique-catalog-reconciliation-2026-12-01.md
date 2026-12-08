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
| Rarity bonus arrays | 26/28 exact |
| Effect template strings | 4/28 exact |
| SDK `baseEffect` properties | 6, with no separate canonical field |

## Rarity bonus exceptions

1. **Gilded Sniper — SAME_SUBJECT_REVIEW**
   - Canonical: 10, 20, 30, 40.
   - SDK: 0.1, 0.2, 0.3, 0.4.
   - The SDK description multiplies the value by 100 when rendering the percentage. This suggests a unit-scale difference, but the canonical catalog does not declare the unit contract. No normalization is applied.

2. **Multiverse Nexus — INSUFFICIENT_EVIDENCE**
   - Canonical includes Ancestral = -10.
   - SDK template contains Epic = 20, Legendary = 10, Mythic = 1, with no Ancestral row.
   - The original canonical catalog source revision is unpinned, so this is preserved as an unresolved source difference. No winner is selected.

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

No catalog data or source metadata is changed. The field-level differences are recorded for later review. Resolve Gilded Sniper units, the Multiverse Nexus Ancestral value, and the effect-template/baseEffect mappings before changing the canonical file.


## Addendum — Towerstats unique-effect cross-check (2026-12-08)

Source: [Towerstats — The Tower Modules](https://towerstats.org/guide/modules/), page updated 2026-11-19; retrieved 2026-12-08. The four family tables are now preserved in canonical source-scoped claims: Cannon (7), Armor (7), Generator (7), and Core (6), for 27 entries total. The page reports 27 unique effects (7/7/7/6) and its browse list omits Tactical Barrage. The pinned SDK 0.14.1 templates and canonical compact catalog each contain 28 (7/7/7/7), including Tactical Barrage. This remains an OPEN source-coverage discrepancy; the Towerstats omission is not evidence of in-game absence.

Two rarity-array observations are now supported by the Towerstats page:

1. **Gilded Sniper:** Towerstats displays 10, 20, 30, 40, matching the canonical catalog. The pinned SDK stores 0.1, 0.2, 0.3, 0.4 and its description multiplies the value by 100. This supports a unit-scale interpretation but does not establish the original canonical source or justify rewriting its unit contract.
2. **Multiverse Nexus:** Towerstats displays Epic 20, Legendary 10, Mythic 1, Ancestral -10, matching the canonical array. The pinned SDK template has no Ancestral row. The prior INSUFFICIENT_EVIDENCE field classification is updated to SAME_SUBJECT_REVIEW as of this addendum: the third community source supports the canonical Ancestral -10, but live-game behavior remains unverified and the SDK omission remains preserved.

The 27 Towerstats effect descriptions have been stored as four source-scoped tables. A complete semantic crosswalk of all Towerstats descriptions against the canonical effectTemplate and SDK description/baseEffect fields has not yet been completed. The original canonical source metadata remains unchanged because its original commit and retrieval date are unknown.

**Decision remains unchanged:** no canonical catalog value or source metadata is overwritten; all Towerstats entries remain EXTERNAL-UNVERIFIED; no source winner is selected.
