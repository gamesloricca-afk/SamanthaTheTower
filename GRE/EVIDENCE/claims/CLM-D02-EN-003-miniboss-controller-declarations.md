# Claim — MiniBossController declaration surface

- Claim ID: `CLM-D02-EN-003`
- Domain: 02 — Enemies
- Subject: MiniBossController declaration surface
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` — metadata declarations and signatures only
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: Assembly-CSharp.dll metadata v39; TestAccount commit `8991fb9bcfbe309b4d41ec17b021886cec825e58`
- Publication/update date: UNKNOWN
- Access date: 2026-11-29

## Claim content

The inspected GRE metadata export declares MiniBossController fields ignoreRemoteConfig, miniBossSetups, tournamentMiniBossSetups, maxWave, miniBossDrops, and miniBossSpawns, and records the method signatures InitializeMiniBossSpawns(int seed, bool forTournament), TryAddMiniBoss(int chance, int doubleChance, int wave), GetMiniBossChance(int tier, int wave) -> float, GetRandomMiniBoss() -> MiniBossType, TryParseConfigArray(string key) -> Newtonsoft.Json.Linq.JArray, UpdateChancesFromRemoteConfig(), and UpdateDropsFromRemoteConfig().

## Evidence

- Exact location: `GRE/1/02_enemies.json`, type index 634, offset `0x874744`; `GRE/AUDIT/03_domain_02_enemies.md`, section 5.
- Supporting observation: the audit records the six fields and selected method signatures. The source JSON preserves the type/member metadata.
- Evidence form: extracted metadata declaration and structural audit.

## Limitations

- VERIFIED applies only to declarations and signatures in this inspected metadata artifact; invocation and runtime behavior are not established.
- These declarations do not establish mini-boss chance curves, randomization, wave/tier scaling, drop values, remote-config contents, or whether these interfaces are active in a live build.
- Metadata format v39 is not a game release version; applicable game version is unknown.

## Samantha interpretation

The declared field and method names provide investigation leads only. No mini-boss formula, spawn probability, or Tournament behavior is inferred.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
- GKB staging decision: APPROVED and published as `CLM-D02-EN-003` on 2026-11-29.
