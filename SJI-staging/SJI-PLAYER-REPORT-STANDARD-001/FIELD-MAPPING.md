# SDK Field Mapping

This is a verification procedure, not a replacement UAP schema. Never fill paths from memory.

## Source envelope
The extraction record documents the envelope properties `sdk`, `source`, `compatibilityStatus`, `sourceAuthority`, `sdkRoot`, and `extracts`. Preserve the complete return value. Account root fields are under `sdkRoot`; extractor outputs are under `extracts`.

## Mapping procedure
For each report row:
1. Identify the exact SDK public-reader output object and its domain.
2. Record the case-sensitive SDK path, value type, raw value, and null/false/zero/empty-array state.
3. Identify the matching pinned SDK version, source commit, catalog file, catalog key/index, and stat/slot ordering.
4. Verify the path against the current UAP; do not infer a path from a display label or a previous account.
5. Verify array lengths, per-slot offsets, and parallel-array ordering before calculating levels or names.
6. Record any display transform (unit, compact notation, percentage, multiplier) separately from the raw value.
7. Record calculation dependencies and whether the displayed value is SDK-returned, a catalog lookup, or Samantha-derived.
8. If any step is ambiguous, retain the supported raw value and mark its interpretation unknown/unverified.

## Extractor domains
The pinned extraction record documents Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History. Other report sections also require relevant `sdkRoot` fields for Lifetime Resources, presets/configuration, Ultimate Weapons/UW+, Bots, Guardian, Tournament Results, and catalog/effect definitions.

## Mapping register
| Report section | Source domain | Mapping rule |
|---|---|---|
| Lifetime Resources | sdkRoot account/resource fields | Verify current balance and lifetime counter separately |
| Tourney Preset | sdkRoot preset/config fields | Resolve the actual named saved preset and each category's own index |
| Bots — Tourney | sdkRoot bot preset + bot catalogs/functions | Verify bot identity, four upgrade positions, Bot+ level, stat order, caps, SDK value |
| UW | sdkRoot UW fields + UW catalog | Verify permanent unlock, slot order, per-UW stat offset, catalog value |
| UW+ | sdkRoot UW+ fields | Separate from base UW; show only unlocked |
| Cards — Min Range | Cards extractor + card/mastery catalogs | Resolve the actual preset contents, card IDs, level, mastery |
| Workshop | Workshop extractor + catalogs | Keep category and preset boundaries |
| Workshop+ | Workshop+ source fields/catalog | Keep distinct from base Workshop |
| Modules — Tourney | Modules extractor + module/substat catalogs | Resolve category, Primary/Assist, rarity, level, value, lock, empty slot |
| Core → UW | Modules + UW + effective-path source | Verify target parameter and exact formula |
| Module → Workshop | Modules + Workshop + effect mapping | Separate module contribution from Workshop value |
| Tournament Results | Tournament history fields | Preserve source-supported result metadata |
| Farm Run History | Battle History extractor | Filter non-tournament, sort newest first, take five |

Never conflate permanent unlock with current-run activation, saved preset with selected preset, category-local preset indexes, or top-level feature unlock with a preset's own unlocked/usable flag.

The Loricca 2026-12-03 UAP is a historical test reference, not a source of future player values. Never commit new player values to this repository without separate authorization.
