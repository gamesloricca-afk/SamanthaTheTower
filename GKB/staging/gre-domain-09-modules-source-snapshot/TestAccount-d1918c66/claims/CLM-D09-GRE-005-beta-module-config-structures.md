# Claim — Beta module configuration declarations

- Claim ID: `CLM-D09-GRE-005`
- Domain: 09 — Modules
- Subject: BetaModuleConfig and BetaModule declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `BetaModuleConfig` (type #874) with 3 fields, 7 methods, and 3 properties, and `BetaModule` (type #875) with 4 fields, 11 methods, and 6 properties.

## Evidence

- GRE source: `GRE/1/09_modules.md`, `BetaModuleConfig` (#874) and `BetaModule` (#875) sections.
- GRE audit: `GRE/AUDIT/39_domain_09_modules_complete_structural_audit.md`, Beta Module configuration inventory.

## Limitations

- The declarations do not establish whether Beta Modules are enabled, available, or active in a live build.
- No remote-config values, rollout rules, or gameplay effects are inferred.
- GRE metadata format v39 is not a game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
