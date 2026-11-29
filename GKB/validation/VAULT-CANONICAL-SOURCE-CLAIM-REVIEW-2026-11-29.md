# Vault Canonical Source Claim Review

- Review date: 2026-11-29
- Branch: GKB
- Base commit: 23156efe9a05e763ff56f72daafce824752fb4ce
- Scope: 22 canonical Vault source claims (GKB-VAULT-0001 through GKB-VAULT-0022)
- Primary source package: TheTowerSDK 0.14.1
- SDK graph version: 3
- Snapshot retrieved: 2026-11-27
- SDK graph generated for: 2026-10-15
- Game version applicability in canonical claims: unknown (null)

## Objective

Check the canonical Vault claims against the original staged SDK graph nodes and preserve the per-assertion source provenance that was not included in the first canonical projection.

## Findings

### Provenance completeness

The first canonical records retained the staging-queue envelope fields but did not retain the original assertion-level `provenance` object. The original SDK graph provides additional source context:

- raw origin (`code`, `wiki`, or `game`)
- source reference (`ref`)
- source verification date (`verifiedAt`)
- source game-version context (`readAgainstVersion` or `sourceVersion`)
- optional raw assertion verification label (`verification`)

The canonical Vault claims now preserve this as `sourceRecord.sourceAssertion`, alongside `sourceNodeId`, `sourceNodeSubject`, `sourceNodeClaim`, and `sourceNodeSources`. Raw origin labels are not mapped to Samantha source authority types. Raw `verified_here` is not promoted to Samantha `VERIFIED`.

### Source grouping

| Canonical claims | Original SDK node | Assertion-level source context |
|---|---|---|
| 0001–0005 | `sdk-graph-node-000230` | `code`, `thetowersdk/data vault-tree`, verified 2026-08-17, read against v28.3.0 |
| 0006–0007 | `sdk-graph-node-000231` | `wiki`, `The Vault`, verified 2026-08-16, read against v28.3.0 |
| 0008–0009 | `sdk-graph-node-000232` | 0008: `wiki` / `The Vault`; 0009: `code` / `thetowersdk/data vault-tree` |
| 0010–0022 | `sdk-graph-node-000233` | Mostly `code` / `thetowersdk/data vault-tree`; node-count constant assertions use `game` / `POWER_TREE_NODE_COUNT, HARMONY_TREE_NODE_COUNT` |

All source dates and game-version labels above are source metadata. They do not establish a Samantha-verified game-version applicability for the canonical claims.

### Counting interpretation — not a conflict

The SDK graph keeps two different counts for Power single-level entries:

- `singleLevelUpgradeCount = 5` from the Wiki-facing node `vault.powerTree` (claim 0006).
- `singleLevelNodeCount = 11` from the catalog-oriented node `vault.treeEncoding` (claim 0013).

The original SDK node 000231 explicitly explains that these are different counting units: five named upgrades correspond to eleven catalog entries because Ultimate Weapon Damage and Bot Range each occupy four branch entries. The two canonical statements therefore remain separate; no conflict is created and neither value is discarded.

### Arithmetic and duplicate-value observations

- Power node counts: 33 tiered + 11 single-level + 2 tier-gate entries = 46 total entries. This is arithmetically consistent with the SDK graph's aggregate count.
- Power tier multipliers are reported as 1 / 2 / 4. The source node describes this as Power-tree encoding; it must not be generalized to Harmony.
- Power total key cost across all tiers is reported as 4,560; tier-1-only cost is 960. These are different cost scopes, not competing values.
- `vault.keysForEveryPowerTier = 4560` and `vault.powerTree.allTiersKeyCost = 4560` repeat the same total in two SDK graph nodes. This is internal source agreement, not independent corroboration.
- Harmony reports 48 nodes, 24 distinct upgrade names, zero tiered nodes, and total key cost 745. The source describes repeated Harmony levels as separate nodes with shared names.

These checks are consistency observations about the staged SDK statements. They do not independently validate game behavior or catalog correctness.

## Status

- Canonical claim count: 22.
- Provenance augmentation: completed in this review change.
- Source origin and assertion metadata: preserved without authority remapping.
- Canonical verification status: remains `EXTERNAL-UNVERIFIED`.
- Applicable game version: remains unknown.
- Conflict resolution: none performed.
- Independent factual verification: not performed.

## Remaining gaps

1. No separate fan-made Vault source set has been imported for side-by-side comparison in these 22 records.
2. The original SDK source includes a mixture of code-model, Wiki, and game-constant references; their authority and licensing have not been independently assessed here.
3. The catalog arrays themselves have not been re-derived from the raw game data in this review.

## Next priority

Use the preserved `sourceAssertion` metadata to build a compact Vault source comparison view, then review further Vault assertions only after their source records and version context can be retained.
