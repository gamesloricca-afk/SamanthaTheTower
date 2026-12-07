# MyTower.App Priority Roadmap

**Branch:** TestAccount  
**Updated:** 2026-12-07  
**Scope:** P1–P3 priorities defined by the 211-candidate Labs crosswalk. This roadmap is the central status page for this priority pass; it does not redefine MyTower's source data or claim direct capture where no page table was obtained.

## Priority definitions

| Priority | Candidate count | Selection rule | Processing result |
|---|---:|---|---|
| P1 | 34 | MyTower's Analyzed labs; surfaced first because the source path explicitly uses them as analyzed eHP inputs | Cross-source reconciliation complete; 33 SDK per-level arrays, 1 subject review |
| P2 | 52 | Module, enemy/fleet and Battle Condition research; prioritize source/version differences and newer systems | Cross-source reconciliation complete; 49 SDK per-level arrays, 3 SDK identity-only |
| P3 | 125 | Remaining Attack, Defense, Utility, UW, Cards, Perks, Bots and Main labs | Cross-source reconciliation complete; 123 SDK per-level arrays, 1 SDK identity-only, 1 name/identity review |
| **Total** | **211** |  | **205 SDK per-level arrays; 4 identity-only; 2 review cases** |

Priority is an execution order, not a claim that lower-priority labs are less important or less verified.

## Completion criteria and source boundaries

A candidate counts as **cross-source reconciled** when its MyTower discovery label has been compared with the pinned SDK identity/catalogue and the Tower Hub wiki/calculator inventory, its match disposition is recorded, and any unavailable level array or identity uncertainty is explicitly preserved.

This criterion is separate from **MyTower direct capture**. Only an individually opened MyTower detail page with captured values counts as a direct MyTower page observation.

### Source versions

- **TheTowerSDK:** thetowersdk@0.14.1, commit 9a95672578fa064d71ddd54fad2ce5027a310b3a. Its 234 runtime records include 6,043 positive research levels; 205 of the 211 crosswalk candidates have SDK per-level arrays, including four Primary Module Bonus arrays from the separate SDK source file.
- **Tower Hub wiki:** 230-lab research catalogue, with its own page snapshot/verification dates.
- **Tower Hub calculator:** 217-lab v29 dataset. It is not the same scope as the 230-lab wiki.
- **MyTower:** 230 discovery names from the Lab EHP index; individual page capture is tracked separately in [Labs.md](Labs.md).

SDK and Tower Hub are supporting external references, not automatic proof of current in-game behavior. Do not transfer their values into a MyTower column.

## P1–P3 reconciliation outcome

| Disposition | Count | Records |
|---|---:|---|
| SDK per-level array available | 205 | Full cost/time/value rows in [SDK-Lab-Catalog-0.14.1.md](SDK-Lab-Catalog-0.14.1.md), including the separate Primary Module Bonus source |
| SDK identity-only | 4 | Overcharge Exponent Reducer; Commander Radius; Saboteur Attack Speed; Global Presets |
| Subject review | 1 | MyTower Overcharge Enemy Attack vs SDK/Tower Hub Overcharge Enemy Damage |
| Name/identity review | 1 | MyTower Presets vs Card Presets; Global Presets remains a distinct lab |
| Tower Hub wiki mapping | 211 | 197 direct/normalized matches; 12 wiki-only; 1 label variant; 1 subject review |

### P1 detail-page fallback enrichment

[Labs.md](Labs.md) contains 16 Tower Hub detail-page fallback candidates: 15 multi-level tables with the first 10 visible rows and one complete one-level table. The P1 set includes Health, Wall Health, Wall Fortification, Protector Health, Protector Damage Reduction, Chain Thunder, Chrono Field Damage Reduction, Chrono Field Reduction %, Chrono Field Range, Death Wave Health, Death Wave Coin Bonus, Defense Absolute, Defense %, Dissonant Echo - Defense, Recovery Package Max, Health Mastery effect values, and the newly added Vampire Enemy Attack first 10 rows. Health Mastery effect progression is documented separately and is not counted among the 16 cost/time fallback candidates.

## Backlog — no double counting

| Workstream | Before this pass | After this pass | Meaning |
|---|---:|---:|---|
| P1–P3 cross-source identity reconciliation | 211 | **0** | All 211 candidates classified against SDK/Tower Hub; unresolved identities remain explicitly labelled, not dropped |
| MyTower direct page capture | 211 | **211** | Individual MyTower detail routes have not been captured; this remains a separate open queue |
| SDK per-level array gaps within the 211 | 6 | **6** | Four identity-only records plus two review cases; do not synthesize missing arrays |

The direct capture status remains **18 complete MyTower page tables + 1 partial table + 211 uninspected candidate routes**. The 16 Tower Hub fallback candidates are not subtracted from the MyTower direct capture queue.

## Next action

Continue with direct MyTower route capture when page bodies or user-provided captures become readable. For the six SDK exceptions, resolve only with a source that explicitly establishes the identity/effect or supplies the missing per-level array. P0 and P4–P9 are intentionally left undefined until a separate priority model is approved; this roadmap defines only the existing P1–P3 scheme.


## Overall priority execution status

<badge>BLOCKED — direct capture incomplete</badge>

P1, P2 and P3 are **not fully complete as page-capture priorities**. The cross-source reconciliation is complete, but individual MyTower detail pages remain uninspected for the 211 candidate routes. A fresh direct-route retry for representative P1 and P3 candidates returned inaccessible pages; this is a reader-access limitation, not proof that routes do not exist. Do not close the MyTower direct-capture backlog using SDK or Tower Hub values. The next action is to obtain readable MyTower page bodies or user-provided page captures and then process candidates in P1 → P2 → P3 order.
