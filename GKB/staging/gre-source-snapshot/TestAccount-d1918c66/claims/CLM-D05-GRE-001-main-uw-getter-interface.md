# Claim — Main Ultimate Weapon getter interface declarations

- Claim ID: `CLM-D05-GRE-001`
- Domain: 05 — Ultimate Weapons
- Subject: Main Ultimate Weapon stat getter interface
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The Domain 05 GRE metadata declares a family of `Main` methods that retrieve Ultimate Weapon benefit values. The reviewed signatures for Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Golden Tower, Poison Swamp, Black Hole, and Spotlight accept a boolean parameter named `includeInBattleModifiers` and return `System.Double`. The export also declares `GetUltimateWeaponAppliedLevel` and `GetUltimateWeaponFullBenefit`.

## Evidence

- Exact source: `GRE/1/05_ultimate_weapons.json`, type `Main` (type index 618).
- Audit: `GRE/AUDIT/06_domain_05_ultimate_weapons.md`, section 3.
- Structural inventory: `GRE/AUDIT/44_domain_05_ultimate_weapons_complete_structural_inventory.md`; `Main` has 946 fields, 487 methods, and 62 properties.
- Evidence form: extracted method and parameter declarations.

## Limitations

The declaration does not establish which modifiers are included, the meaning of the boolean beyond its parameter name, formulas, upgrade-level mapping, caps, or the order of lab/card/module/perk modifiers. No native method body or call graph is present in this evidence.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
