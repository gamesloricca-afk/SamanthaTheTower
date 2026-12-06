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


## SDK Vault structure cross-check — pinned TheTowerSDK 0.14.1 — 2026-12-06

The pinned SDK `src/data/vault/tree.ts` was opened and its node arrays counted independently. This source contains only two trees; it does **not** contain the three-tree v29 structure documented by Tower Hub.

| Source | Tree | Nodes | Cost levels / slots | Reported or calculated key total |
|---|---|---:|---:|---:|
| TheTowerSDK 0.14.1 | Power | 46 | 112 | 4,560 |
| TheTowerSDK 0.14.1 | Harmony | 48 | 48 | 745 |
| TheTowerSDK 0.14.1 | Enemy | Not present | Not present | Not present |
| TheTowerSDK 0.14.1 | **Total represented** | **94** | **160** | **5,305** |
| Tower Hub v29.0.1 | Power | 47 | 223 | Included in total |
| Tower Hub v29.0.1 | Harmony | 33 | 65 | Included in total |
| Tower Hub v29.0.1 | Enemy | 36 | 1,080 | Included in total |
| Tower Hub v29.0.1 | **Total** | **116** | **1,368** | **72,987** (72,542 node levels + 445 group unlocks) |

SDK totals above are calculated by summing the literal cost values in its node arrays. Where a node cost is an array, each array entry is counted as a level cost. They are not presented as a current in-game total. Tower Hub's totals are a separate v29.0.1 community snapshot. The large structural difference means these two sources are **not independent corroboration of the same Vault version**.

### MyTower node examples vs SDK node names

| MyTower directly observed node | SDK tree name match | SDK cost entry | Assessment |
|---|---|---:|---|
| Life Saving Ordering | Not found | — | MyTower evidence only in this comparison |
| Damage Cap Slider | Present | 35 Keys | Name match; not proof the current MyTower level/cost matches SDK |
| Workshop Orb Adjuster | Present | 20 Keys | Name match; not proof the current MyTower level/cost matches SDK |
| Guardian Respec Discount | Not found | — | MyTower evidence only in this comparison |

The SDK node definitions carry stable node IDs, display names, one numeric or per-level cost array, grid coordinates and parent-node IDs. Its traversal helper builds breadth-first order for save serialization; this is a separate ordering from visual row/column display order. A future MyTower node reconciliation should join by stable node identity where available, not assume display order equals save-array index.

### Audit conclusion

- The MyTower file still contains only four directly inspected examples; no complete MyTower node inventory has been recovered.
- Tower Hub v29.0.1 provides a broad three-tree reference snapshot (116 nodes / 1,368 levels).
- The pinned SDK 0.14.1 source contains an older/different two-tree model (94 nodes / 160 represented cost slots) and no Enemy tree.
- The SDK model therefore cannot validate Tower Hub's current v29 Enemy tree or the 72,987-key total.
- Do not fill missing MyTower nodes from either source. Keep the current four direct examples and external source tables separate.

**Disposition:** Vault reference coverage has been expanded, but MyTower-only node capture remains partial and SDK/Tower Hub version alignment remains unresolved.
