# Claim — MiniBossController configuration and method declarations

- Claim ID: CLM-D02-EN-004
- Domain: 02 — Enemies
- Subject: Enemy damage source identifiers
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

- Exact location: GRE/1/02_enemies.json; type DamageSource, index 315, token 0x0200013c, offset 8841360; member field indices 2851–2871, tokens 0x04000b24–0x04000b38, offsets 7407338–7407538.
- Evidence form: extracted type/field/method declarations.

## Limitations

The declaration establishes names only. It does not establish exact kill attribution, damage processing, interactions, or whether each label is active in the live game. Numeric values remain DECODED_CANDIDATE and are not promoted.

## Samantha interpretation

This is a source-scoped structural claim. It can be used as a navigation/indexing anchor for later investigation, but it must not be paraphrased as a verified live-game mechanic.

## Related records

- Related claim IDs: NONE
- Conflict ID(s): NONE
- Relationship(s): NONE
- GKB staging decision: hold — not yet approved for canonical GKB

---
Review checkpoint: 2026-11-29. Source declaration checked against the current TestAccount Domain 02 JSON export. Runtime behavior: NOT ESTABLISHED. GKB promotion: NOT APPROVED.
