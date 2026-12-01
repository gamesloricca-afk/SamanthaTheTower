# Claim — GRE Domain 13 Perks export structural inventory

- Claim ID: `CLM-D13-GRE-001`
- Domain: `Perks`
- Subject: GRE Domain 13 Perks export structural inventory
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped structural inventory only)`
- Game version/build: `UNKNOWN`
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The inspected GRE Domain 13 export contains 39 type records, 1,984 fields, 2,349 methods, and 937 properties. These are export-scope inventory totals and include shared cross-domain types such as Main (#618) and PlayerData (#873); they are not counts of Perks-only implementation.

## Evidence

GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md sections 1–2 records the pinned JSON blob SHA and the 39-type/1,984-field/2,349-method/937-property inventory. The audit's type table includes Main (#618), ChoicesType (#775), Perks (#778), PerkPick (#779), and PlayerData (#873).

## Limitations

- These totals describe the selected GRE export and its included shared types, not unique Perks-only code.
- The export contains declarations and metadata, not method bodies or IL.
- No runtime behavior, call order, formulas, caps, or live-game conditions are inferred.
- Metadata format v39 is not a game release/build version.
