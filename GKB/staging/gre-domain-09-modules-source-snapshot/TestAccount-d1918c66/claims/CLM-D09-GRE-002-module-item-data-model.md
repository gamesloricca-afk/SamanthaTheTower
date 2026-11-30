# Claim — Module item and registry data-model declarations

- Claim ID: `CLM-D09-GRE-002`
- Domain: 09 — Modules
- Subject: ModuleItem, ModuleInfo, ModuleEffect, and ModuleRegistry declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `ModuleItem` (type #704) with 12 fields, 26 methods, and 12 properties; `ModuleInfo` (type #705) with 4 fields; `ModuleEffect` (type #706) with 5 fields; and `ModuleRegistry` (type #714) with 3 fields, 7 methods, and 3 properties. The selected `ModuleItem` method list includes `GetInfo`.

## Evidence

- GRE source: `GRE/1/09_modules.md`, `ModuleItem` (#704), `ModuleInfo` (#705), `ModuleEffect` (#706), and `ModuleRegistry` (#714) sections.
- GRE audit: `GRE/AUDIT/39_domain_09_modules_complete_structural_audit.md`, module data-model inventory.

## Limitations

- The counts and selected method name are metadata inventory facts; the claim does not infer field meanings or runtime behavior.
- The inspected export does not provide native method bodies or a complete call graph.
- GRE metadata format v39 is not a game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
