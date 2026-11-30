# Claim — SDK module rarity level-cap model

- Claim ID: `CLM-D09-GRE-007`
- Domain: 09 — Modules
- Subject: TheTowerSDK module rarity level-cap model
- Claim type: `OBJECTIVE`
- Verification status: `EXTERNAL-UNVERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The pinned TheTowerSDK 0.14.1 model maps its 15 module rarity display labels to level caps: Common 20, Rare 30, Rare + 40, Epic 60, Epic + 80, Legendary 100, Legendary + 120, Mythic 140, Mythic + 160, Ancestral 200, Ancestral 1 220, Ancestral 2 240, Ancestral 3 260, Ancestral 4 280, and Ancestral 5 300. The GRE metadata separately declares the corresponding ModuleRarity label family, but this SDK table remains a version-pinned model rather than verified live-game behavior.

## Evidence

- SDK source: `src/data/modules/levels.ts`, `MODULE_RARITIES`, `MODULE_RARITY_LEVEL_CAPS`, and `ABSOLUTE_MAX_MODULE_LEVEL`, pinned to commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK knowledge graph: `src/knowledge/compartments/modules.ts`, `module.rarity` assertions, source-level reference to `MODULE_RARITY_LEVEL_CAPS`.
- SDK package identity: `thetowersdk@0.14.1`, `package.json` at the pinned commit.
- GRE source: `GRE/1/09_modules.md`, `ModuleRarity` type #710.

## Limitations

- This is a TheTowerSDK model claim, not verified live-game behavior.
- No game release/build is assigned from SDK package version 0.14.1.
- The GRE decoded numeric rarity assignments remain candidates; this claim does not promote them.
- The table may reflect SDK source scope and must not be silently applied to every game version.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
