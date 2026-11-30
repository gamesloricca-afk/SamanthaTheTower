# Claim — BotType and AiState enum declarations

- Claim ID: `CLM-D11-GRE-001`
- Domain: `11 — Bots`
- Subject: BotType and AiState enum declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; declaration labels only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `BotType` (type #139) with members `Flame`, `Thunder`, `Golden`, `Amplify`, and `Bot`; and `AiState` (type #140) with members `Attacking` and `Moving`. This claim records the enum member labels only. Numeric assignments shown in the companion index remain decoded candidates and are not asserted here.

## Evidence

- `GRE/2/11_bots.json`, type indices #139 and #140 and their field records.
- `GRE/2/11_bots.md`, the BotType and AiState sections.
- `GRE/AUDIT/24_domain_11_bots_complete_type_inventory.md`, section 2, BotType and AiState.

## Limitations

- This verifies declaration labels in the inspected metadata only.
- Numeric assignments remain `DECODED_CANDIDATE`; no stable save IDs or player-facing ordering are established.
- The labels are not proof of runtime bot behavior or state-machine semantics.
- GRE metadata format v39 is not a game release/build version.
