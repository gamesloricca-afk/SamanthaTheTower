# SDK Field Mapping

This is a report mapping procedure, not a replacement UAP schema. Never fill paths from memory.

## Source envelope
The current extraction record documents the envelope properties sdk, source, compatibilityStatus, sourceAuthority, sdkRoot, and extracts. Preserve the complete return value. Account root fields are under sdkRoot; extractor outputs are under extracts.

## Extractor domains
The pinned extraction record documents Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History. Other report sections also require relevant sdkRoot fields for Lifetime Resources, active configuration, Ultimate Weapons/UW+, Global Presets, Bots, Guardian, and catalogs/effect definitions.

## Mapping register
| Report section | Source domain | Mapping rule |
|---|---|---|
| Lifetime Resources | sdkRoot account/resource fields | Verify exact field; LTM label maps to LTMedal where applicable |
| Active Configuration | sdkRoot preset/config fields | Distinguish selected, saved, unlocked, active |
| UW | sdkRoot UW fields | Verify catalog ordering; permanent unlock separate from run activation |
| UW+ | sdkRoot UW+ fields | Separate from base UW |
| Cards | Cards extractor + card/mastery catalogs | Resolve IDs and mastery |
| Workshop | Workshop extractor + catalogs | Keep category/preset boundaries |
| Modules | Modules extractor + module/substat catalogs | Resolve slot, rarity, value, lock |
| Core → UW | Modules + UW + effective-path source | Verify parameter formula |
| Module → Workshop | Modules + Workshop + effect mapping | Separate contribution from final stat |
| Battle History | Battle History extractor | Filter and sort eligible runs |

For every mapped output, record exact case-sensitive SDK path, type, raw value, catalog key/index, display transform, calculation dependency, null/zero behavior, and evidence version/source. Verify parallel arrays' lengths/order. If ambiguous, keep raw value and mark interpretation unknown.

The Loricca 2026-12-03 UAP is a historical test reference, not a source of future player values. Never commit new player values to this repository without separate authorization.
