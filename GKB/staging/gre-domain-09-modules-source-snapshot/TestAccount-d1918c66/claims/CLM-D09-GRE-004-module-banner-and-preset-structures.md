# Claim — Module banner and preset data structures

- Claim ID: `CLM-D09-GRE-004`
- Domain: 09 — Modules
- Subject: Module banner and preset data-model declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `ModuleBannerData` (type #672) with 10 fields, 21 methods, and 10 properties; `BannerModuleData` (type #674) with 2 fields, 5 methods, and 2 properties; `ModuleBanner` (type #715) with 13 fields and 1 method; `ModuleBannerModule` (type #716) with 4 fields and 1 method; and `ModulePresetData` (type #717) with 3 fields, 8 methods, and 3 properties, including the selected method `CreateDefault`.

## Evidence

- GRE source: `GRE/1/09_modules.md`, `ModuleBannerData` (#672), `BannerModuleData` (#674), `ModuleBanner` (#715), `ModuleBannerModule` (#716), and `ModulePresetData` (#717) sections.
- GRE audit: `GRE/AUDIT/39_domain_09_modules_complete_structural_audit.md`, module banner and preset structure inventory.

## Limitations

- These are type inventory declarations only; they do not establish banner odds, pity behavior, purchase costs, preset switching rules, or persistence semantics.
- GRE metadata format v39 is not a game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
