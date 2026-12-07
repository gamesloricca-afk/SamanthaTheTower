# MyTower.app — Vault

**Inspection date:** 2026-12-05  
**Coverage:** Representative Vault nodes surfaced through indexed pages; not a complete Vault catalogue.

## Page structure

Individual Vault nodes use the route family `/vault/{node-name}`. Pages expose current progress, Hide maxed, Use current progress, Table / Graph, and key cost columns. Depending on the node, tables show Level, Value, Cost, Total, and Remaining keys.

Vault nodes are grouped by a Harmony category. Examples surfaced:
- Cards: Life Saving Ordering
- Gameplay: Damage Cap Slider
- Workshop: Workshop Orb Adjuster
- Guardian: Guardian Respec Discount

## Directly inspected node examples

### Life Saving Ordering

Category: Harmony → Cards

| Level | Cost | Total | Remaining keys |
|---:|---:|---:|---:|
| 1 | 50 | 50 | 0 |

Source: https://mytower.app/vault/Life%20Saving%20Ordering

### Damage Cap Slider

Category: Harmony → Gameplay

| Level | Cost | Total | Remaining keys |
|---:|---:|---:|---:|
| 1 | 25 | 25 | 0 |

Source: https://mytower.app/vault/Damage%20Cap%20Slider

### Workshop Orb Adjuster

Category: Harmony → Workshop

| Level | Cost | Total | Remaining keys |
|---:|---:|---:|---:|
| 1 | 15 | 15 | 0 |

Source: https://mytower.app/vault/Workshop%20Orb%20Adjuster

### Guardian Respec Discount

Category: Harmony → Guardian

| Level | Value | Cost | Total | Remaining keys |
|---:|---:|---:|---:|---:|
| 1 | +33% | 5 | 5 | 25 |
| 2 | +66% | 10 | 15 | 15 |
| 3 | +100% | 15 | 30 | 0 |

Source: https://mytower.app/vault/Guardian%20Respec%20Discount

## Integration points surfaced elsewhere

Lab Damage and Lab EHP paths read relevant Vault values from the imported save. The UW Help article specifies Vault multipliers in the stat application order for Black Hole Size, Golden Tower Bonus, Ultimate Damage, and weapon-specific damage. These references are documented in Paths.md and Help.md.

## Gaps

- Full Vault node index and all categories not enumerated.
- Most nodes' values, level caps, costs, and interactions not extracted.
- The examples above are not representative of all Vault node cost curves.
- No general key-cost formula should be inferred from four examples.


## External cross-reference — Tower Hub v29 (not MyTower-origin data)

Tower Hub's Vault reference describes the v29 three-tree structure: Power (47 nodes / 223 levels), Harmony (33 / 65), and Enemy (36 / 1,080), across 15 groups. It reports 72,987 Keys to max, including 72,542 node-level Keys and 445 group-unlock Keys.

Source: [Tower Hub — The Vault](https://www.tower-hub.com/wiki/system/the-vault); see also [TowerHub.md](TowerHub.md) for the captured group-cost summary and source caveats.

This is a separate community reference snapshot (v29.0.1), not a replacement for the individual MyTower node snapshots above. The full MyTower node catalogue remains incomplete. The SDK's generated v29 Vault tables are separately marked unverified in the pinned 0.14.1 source; do not treat the two third-party sources as independent verification of those unverified rows.


## SDK Vault cross-check — legacy API tree vs versioned v29 reference — 2026-12-07

The pinned TheTowerSDK 0.14.1 commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` contains **two different Vault data layers**. They must not be conflated:

1. `src/data/vault/tree.ts` is the legacy/runtime API tree model. Its source header explicitly describes only Power and Harmony.
2. `src/data/generated/vault-v29.generated.ts` is a separate versioned v29.0.0 key-cost reference. It contains Power, Harmony and Enemy trees, but explicitly sets `VAULT_V29_VERIFIED = false` because in-game spot-checks remain pending.

### Versioned SDK v29.0.0 generated reference

The three exported tree constants were inspected and counted from their literal node arrays and per-level `levelCosts`:

| SDK generated tree | Nodes | Cost levels | Sum of node-level Keys |
|---|---:|---:|---:|
| Power | 47 | 223 | 11,405 |
| Harmony | 33 | 65 | 1,305 |
| Enemy | 36 | 1,080 | 59,832 |
| **Total** | **116** | **1,368** | **72,542** |

The generated category records add 445 group-unlock Keys, giving 72,987 Keys including group unlocks. The source provenance string says 80/80 nodes were cross-confirmed against MyTower.app. That count equals the Power + Harmony nodes (47 + 33); it does not establish the 36-node Enemy tree. The same source explicitly says in-game spot-checks remain pending. Treat this as limited dataset provenance, not a verified live-game result.

### Legacy SDK API tree — separate data layer

The separate `src/data/vault/tree.ts` arrays contain:

| Legacy API tree | Nodes | Cost entries | Sum of literal Keys |
|---|---:|---:|---:|
| Power | 46 | 112 | 4,560 |
| Harmony | 48 | 48 | 745 |
| Enemy | Not represented | Not represented | Not represented |
| **Total** | **94** | **160** | **5,305** |

These values describe the legacy API model and must not be used as the SDK's v29.0.0 Vault reference. The previous version of this document compared only this API tree with Tower Hub and therefore understated the SDK's versioned v29 coverage. This section corrects that comparison.

### Tower Hub comparison

Tower Hub's v29.0.1 snapshot reports the same top-level structure as the SDK generated v29.0.0 reference: 47 Power nodes / 223 levels, 33 Harmony / 65, and 36 Enemy / 1,080; 72,542 node-level Keys plus 445 group-unlock Keys, 72,987 total.

| Comparison | SDK generated v29.0.0 | Tower Hub v29.0.1 | Result |
|---|---:|---:|---|
| Power nodes / levels | 47 / 223 | 47 / 223 | Counts match |
| Harmony nodes / levels | 33 / 65 | 33 / 65 | Counts match |
| Enemy nodes / levels | 36 / 1,080 | 36 / 1,080 | Counts match |
| Node-level Keys | 72,542 | 72,542 | Aggregate matches |
| Group unlock Keys | 445 | 445 | Aggregate matches |
| Total Keys | 72,987 | 72,987 | Aggregate matches |

This is strong structural and aggregate agreement between two versioned reference datasets, but it is **not two independent in-game verifications**: the SDK source records MyTower cross-confirmation for 80/80 nodes, while Tower Hub describes its own account/community-data basis. Preserve both provenance chains.

### Four direct MyTower node examples — exact source comparison

| MyTower directly observed node | MyTower cost | SDK generated v29.0.0 | Tower Hub v29 reference | Assessment |
|---|---:|---:|---:|---|
| Life Saving Ordering | 50 | 50 | Listed | Numeric match |
| Damage Cap Slider | 25 | 25 | 25 | Numeric match |
| Workshop Orb Adjuster | 15 | 15 | 15 | Numeric match |
| Guardian Respec Discount | 5 / 10 / 15 | 5 / 10 / 15 | 5 / 10 / 15 | Per-level match |

The legacy `src/data/vault/tree.ts` is a different model and does not contain all four of these v29 node definitions. For the four direct MyTower examples, compare against the versioned generated v29 reference, not only the legacy tree API.

### Audit conclusion

- MyTower direct page coverage remains **four node examples**, not a complete MyTower Vault catalogue.
- The pinned SDK 0.14.1 has both a legacy two-tree API model and a separate three-tree generated v29.0.0 reference.
- SDK generated v29.0.0 and Tower Hub v29.0.1 match at the node, level and aggregate-cost counts above.
- The SDK generated reference remains explicitly unverified in-game; Tower Hub remains an unofficial community source.
- Do not label the 116-node external catalogue as a complete MyTower page capture.

**Disposition:** The previous SDK comparison was incomplete and is corrected here. Reference-side v29 structure and totals now reconcile; MyTower-only node-page capture remains partial.


## Tower Hub internal Vault total discrepancy — 2026-12-07

A current indexed Tower Hub glossary result gives a different Vault aggregate from Tower Hub's dedicated Vault wiki page and Vault Planner:

| Tower Hub source | Harmony levels | Total Vault Keys | Scope / label |
|---|---:|---:|---|
| Dedicated Vault wiki | 65 | 72,987 | v29.0.1 structure; 72,542 node-level Keys + 445 group unlock Keys |
| Vault Planner | Not stated as an aggregate row in the retrieved snippet | 72,987 | Values as of v29; counts group unlocks and prerequisite nodes |
| Glossary | 67 | 73,022 | General glossary entry; no matching version/date label exposed in the retrieved text |
| SDK v0.14.1 generated v29 tree | 65 in the recorded Power/Harmony/Enemy structure | 72,987 | `VAULT_V29_VERIFIED = false`; in-game spot-checks pending |

**Discrepancy:** the Tower Hub Glossary is 35 Keys higher and states Harmony has 67 levels rather than the dedicated Vault wiki's 65. This is an internal Tower Hub source inconsistency, not evidence that the dedicated wiki or SDK is necessarily wrong. The SDK's generated Vault tree also carries an explicit unverified flag, so the 72,987 agreement between dedicated Tower Hub pages and SDK generated data is not independent in-game verification.

**Disposition:** retain the dedicated Vault wiki / Planner total of 72,987 as one source dataset and the Glossary's 73,022 / 67 Harmony levels as a separate conflicting statement. Do not calculate or infer the missing 35-Key source rows from the arithmetic difference. MyTower direct node coverage remains four examples; neither external source closes the MyTower page-capture gap.

Sources: [Tower Hub Vault wiki](https://www.tower-hub.com/wiki/system/the-vault) · [Tower Hub Vault Planner](https://www.tower-hub.com/tools/vault-planner) · [Tower Hub Glossary](https://www.tower-hub.com/glossary) · [SDK generated Vault tree](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/generated/vault-v29.generated.ts).
