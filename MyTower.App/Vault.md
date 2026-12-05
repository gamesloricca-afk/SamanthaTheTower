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
