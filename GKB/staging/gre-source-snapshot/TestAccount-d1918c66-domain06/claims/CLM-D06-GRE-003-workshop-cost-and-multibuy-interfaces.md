# Claim — Main workshop cost and multi-buy interface declarations

- Claim ID: `CLM-D06-GRE-003`
- Domain: 06 — Workshop
- Subject: Main workshop cost and multi-buy interfaces
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declaration only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The Domain 06 GRE metadata declares workshop-related cost and multi-buy interfaces on `Main`, including `AddUpgradeCostMultiplier`, `GetUpgradeCostMultiplier`, `MultBuyCalc`, `MultBuySpecial`, and separate cost-calculation methods for Attack, Defense, Utility, and Workshop upgrades.

## Evidence

- Exact source: `GRE/1/06_workshop.json`, type `Main` (type index 618).
- Companion export: `GRE/1/06_workshop.md`, section `Main`.
- Audit: `GRE/AUDIT/07_domain_06_workshop.md`, section 3.
- Structural inventory: `GRE/AUDIT/45_domain_06_workshop_complete_structural_inventory.md`; `Main` has 946 fields, 487 methods, and 62 properties.
- Evidence form: extracted method declarations and the reviewed audit's method index.

## Limitations

Method names and signatures do not establish any cost formula, exponent behavior, rounding, max-buy calculation, transaction order, purchase eligibility, tier unlock rule, or free-upgrade interaction. Native method bodies and a complete call graph are not present in the inspected GRE evidence. The metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none.
- Relationship(s): none asserted.
