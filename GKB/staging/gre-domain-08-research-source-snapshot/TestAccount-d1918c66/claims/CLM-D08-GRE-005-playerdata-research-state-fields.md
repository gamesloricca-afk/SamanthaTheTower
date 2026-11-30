# Claim — PlayerData research progression field declarations

- Claim ID: `CLM-D08-GRE-005`
- Domain: 08 — Research
- Subject: PlayerData research progression field declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only; decoded candidates remain hypotheses)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D08`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `PlayerData` (type index 873) fields for lab unlock, level, research index and active state; research level and progress; completion date and completed-lab history; favorite labs; lab queue and speed-up queue state and selections; and total coins spent on research.

## Evidence

- Exact source: `GRE/1/08_research.json`, shared `PlayerData` type index 873; JSON blob SHA `945812fbf0e41de7239e1800cd5bef5c765c7c56` as recorded in the structural audit.
- Audit: `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`, `Shared PlayerData overlap` section.
- Companion export: `GRE/1/08_research.md`, `PlayerData` section.

## Limitations

- This is a player-state schema declaration, not a universal research mechanic or a player-specific account value.
- It does not establish serialization details, save migration, field update timing, or whether every field is active in the inspected build.
- `PlayerData` is shared across domains; this claim does not create a separate Research-specific runtime class.
- GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
