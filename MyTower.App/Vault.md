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
