# Formula Reconciliation

**SDK baseline:** TowerSDK 0.14.1 · `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Scope:** source-level formulas only; no account-specific computation.

## 1. Assist substat efficiency — VERIFIED
Source: `mechanics/effective-paths/assist-efficiency.ts`.

```ts
assistEfficiency({ hasAssist, stoneLevel, labLevel })
  = hasAssist ? (1 + stoneLevel + labLevel) / 100 : 0
```

- Leading 1 is the free base point.
- Substat stone ladder maximum: 69; lab maximum: 30; combined maximum 100%.
- Multiplier/Bonus ladder is separate: stone maximum 99; lab maximum 30; combined maximum 130%.
- Four categories (Cannon, Armor, Generator, Core) have independent levels.
- Do not use multiplier efficiency to scale substats, or vice versa.
- The similarly named `mechanics/modules/assist-module-efficiency.ts` is a different percentage/cap layer (slot multiplier + lab; capped at 130%). Do not conflate these APIs.

## 2. Effective Assist contribution — VERIFIED AS A RULE, NOT ACCOUNT RESULT
For substat contribution, source defines efficiency fraction above. A conceptual calculation is raw Assist substat × applicable efficiency, followed by target parameter's own formula. This is not sufficient to claim a universal final adjusted value; parameter-specific code must be followed.

## 3. Core → UW — PARTIALLY VERIFIED, TARGET-SPECIFIC
Source: `mechanics/effective-paths/ultimate-weapons.ts`.

Examples directly observed:
- Chain Lightning chance: base + substat.
- Chain Lightning damage: (base + substat) × (perk ? 2 : 1) × (1 + vaultPct).
- Chain Lightning quantity: floor(base + substat) plus 0.6 when Death Chain applies; the fractional remainder is intentionally not floored after the bonus.
- Death Wave damage: (base + substat) × (1 + vaultPct).
- Death Wave cooldown: (base + substat) × goldenComboReduction; an explicit finite MVN cooldown overrides this path.
- Death Wave quantity: floor(base + substat + (perk ? 1 : 0)).
- Smart Missiles damage: (base + substat) × (1 + vaultPct).
- Smart Missiles cooldown: (base + substat) × goldenComboReduction.
- Smart Missiles quantity: floor(base + substat + (perk ? 4 : 0)).

These examples prove parameter-specific behavior, not a universal formula for every UW stat. Exact target-to-Core-effect mapping must be sourced from the supported effect path/catalog. Excluded modifiers must be disclosed. No final in-game stat claim without all relevant modifiers.

## 4. Workshop effects — PARTIALLY VERIFIED
Source: `mechanics/effective-paths/workshop-values.ts`.
- `WORKSHOP_STAT_MAPPINGS` records name mapping and per-stat scale; percentage scales are not uniform.
- SDK notes seven values cannot be consistently converted against stale `DVT_WS_VALUE` fallback curves; read the level and apply the game curve where the SDK path does so.
- Never apply a generic ×100 or ÷100 rule to all stats.
- Module category mapping is not itself a per-effect formula. Only calculate effects with an explicit SDK-supported target mapping.
- Keep base Workshop level/value, Primary contribution, effective Assist contribution, combined module contribution, and final in-game stat distinct.

## 5. Bot stat values — VERIFIED SOURCE PRINCIPLE
- `BOT_UPGRADES_DATA` supplies each bot's own `statOrder`, base, per-level increment, maximum level, and unit.
- Saved four levels are reordered from `[secondary, range, cooldown, primary]` to display `[primary, cooldown, secondary, range]` by `remapBotLevelsFromGameSaveOrder`.
- Apply each stat's own maximum. Preserve saved level separately from any effective capped level.
- Bot+ ladders have a separate index order: Flame, Thunder, Golden, Amplify, Bot. Do not reuse ordinary bot stat arrays or indices without the relevant function/catalog.

## 6. UW level values — VERIFIED SOURCE PRINCIPLE
- Save array `ultimateWeaponLevel` contains three base-stat level indices per weapon slot.
- These are chart indices, not the displayed stat value. Resolve through the matching weapon stat ladder.
- Plus level/unlock/on are separate keys and typed slot fields.

## 7. Module substat precision and lock behavior — PARTIALLY VERIFIED
- `decodeModuleSubstats(effectIds, category)` returns eight positional slots; empty Effect ID produces null at the same position.
- Lock flags are a separate parallel array on the typed equipped module record; pair by the same index, never compact the arrays first.
- The decoder returns a catalog-derived display value and may return an error for unknown/mismatched category. Preserve unknown identity and don't guess.
- Exact effective contribution must follow target-specific path, not the display formatter.

## 8. Calculation readiness
| Calculation family | Status |
|---|---|
| Assist substat efficiency equation and caps | VERIFIED source formula |
| Assist multiplier efficiency (separate API/cap) | VERIFIED source behavior; not interchangeable |
| Bot stat ladder, ordering and per-stat cap | VERIFIED source principle |
| UW chart-index lookup and 3-stat slot stride | VERIFIED source principle |
| Core→UW complete target map and all per-stat rules | OPEN |
| Module→Workshop complete target map and all per-stat rules | OPEN |
| Account-specific Primary/Assist contributions | NOT COMPUTED |
| Full effective in-game stats | NOT COMPUTED |

No player-specific value or synthetic placeholder is presented as an account result.
