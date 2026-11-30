# Claim — Bot component declaration surface

- Claim ID: `CLM-D11-GRE-002`
- Domain: `11 — Bots`
- Subject: Bot component fields, properties, and method declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; declaration surface only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `Bot` (type #141) as deriving from `UnityEngine.MonoBehaviour`, with 16 fields, 19 methods, and 5 properties. The getter-backed properties are `Active` (Boolean), `Cooldown` (Single), `Duration` (Single), `BotMoveSpeed` (Single), and `Synchronized` (Boolean). Selected methods include `BotUpdate(deltaTime: System.Single)`, `ChangeState(state: AiState, customDuration: unresolved)`, `SetRandomDestination()`, `ResetForRound()`, `InitializePosition()`, and `ToggleActiveIfPossible()`. These are declaration facts; this claim does not infer the implementation of movement, activation, cooldown, or synchronization.

## Evidence

- `GRE/2/11_bots.json`, type #141, base type, fields, method signatures, and property records.
- `GRE/2/11_bots.md`, Bot type summary.
- `GRE/AUDIT/24_domain_11_bots_complete_type_inventory.md`, section 2, Bot record.

## Limitations

- Method bodies and a complete call graph are not present in the inspected metadata export.
- The `customDuration` parameter type remains unresolved in this extract.
- Field and method names do not establish movement speed, radius, targeting, uptime, cooldown formulas, or state-transition behavior.
- Numeric defaults remain decoded candidates and are not promoted as gameplay values.
- GRE metadata format v39 is not a game release/build version.
