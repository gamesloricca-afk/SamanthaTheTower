# Claim — MiniBossController configuration and method declarations

- Claim ID: CLM-D02-EN-004
- Domain: 02 — Enemies
- Subject: Mini-boss controller metadata
- Claim type: OBJECTIVE
- Verification status: VERIFIED (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): SRC-GRE-METADATA-V39
- Source version/ref: TestAccount at 1a7ca6876e046e8549c10b79218509dda281f4bc; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The GRE Domain 02 metadata export declares MiniBossController (type index 634) with fields ignoreRemoteConfig, miniBossSetups, tournamentMiniBossSetups, maxWave, miniBossDrops, and miniBossSpawns. It also declares methods InitializeMiniBossSpawns(int seed, bool forTournament), TryAddMiniBoss(int chance, int doubleChance, int wave), GetMiniBossChance(int tier, int wave) -> System.Single, GetRandomMiniBoss() -> MiniBossType, TryParseConfigArray(string key) -> Newtonsoft.Json.Linq.JArray, UpdateChancesFromRemoteConfig(), and UpdateDropsFromRemoteConfig().

## Evidence

- Exact location: GRE/1/02_enemies.json; type MiniBossController, index 634, token 0x0200027b, offset 8865604; fields indices 6632–6637, tokens 0x040019e9–0x040019ee; methods indices 5507–5513, tokens 0x06001584–0x0600158a, offsets 3247294–3247474.
- Evidence form: extracted type/field/method declarations.

## Limitations

These are field and method declarations, not method bodies. They do not establish chance curves, spawn probabilities, wave/tier scaling, remote configuration contents, tournament differences in actual behavior, drop values, or whether remote configuration is available or used in a particular build. No relationship edge is asserted.

## Samantha interpretation

This is a source-scoped structural claim. It can be used as a navigation/indexing anchor for later investigation, but it must not be paraphrased as a verified live-game mechanic.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: hold

---
Review checkpoint: 2026-11-29. Source declaration checked against the current TestAccount Domain 02 JSON export. Runtime behavior: NOT ESTABLISHED. GKB promotion: NOT APPROVED.
