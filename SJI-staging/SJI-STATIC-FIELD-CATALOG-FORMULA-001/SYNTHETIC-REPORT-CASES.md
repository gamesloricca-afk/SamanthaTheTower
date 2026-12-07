# Synthetic Ten-Section Report Cases

All examples are synthetic state tests. They contain no player values and do not test SDK execution.

| Case | Section | Synthetic input condition | Required expected behavior |
|---|---|---|---|
| SR-01 | Lifetime Resources | Current balance absent; lifetime earned counter present | Show current as unavailable; show lifetime counter only in Total Earned. |
| SR-02 | Tourney Preset / Bots | Bot save array has four distinct levels and one exceeds that stat's cap | Apply bot-specific remap; preserve saved level; calculate using SDK cap; do not swap primary/secondary. |
| SR-03 | UW | One weapon unlocked; its three level indices differ | Resolve weapon by catalog save index and each stat by its own chart; never print index as stat value. |
| SR-04 | UW+ | Base UW unlocked but all plus flags false | Output only `UW+ : Locked`. |
| SR-05 | Cards — Min Range | Preset label says Min Range but slot assignments are empty | Do not infer cards from label; render empty/unavailable preset state and retain section. |
| SR-06 | Workshop / Workshop+ | Attack level and enhancement level both present; Workshop+ mapping missing | Keep base and enhancement separate; mark Workshop+ unverified. |
| SR-07 | Modules — Tourney | Eight effect IDs include zero in middle; lock array has same eight positions | Preserve all eight slots; empty remains at original index; lock flags pair by index. |
| SR-08 | Core → UW | Target is Death Wave quantity and Assist is present | Apply substat Assist efficiency, then DW quantity floor/perk rule; do not use damage/cooldown formula. |
| SR-09 | Modules → Workshop | Percentage target and absolute-value target coexist | Apply only explicit per-target mappings/scales; never combine incompatible units or blanket-scale percentages. |
| SR-10 | Tournament / Farm History | History includes tournament and non-tournament entries, some missing date/wave | Tournament and farm subsections remain separate; farm filters `isTournament=false`, newest-first; missing fields remain unavailable. |

## Negative assertions
- No raw JSON dump or raw-field table is added to player report.
- No false/zero/null/empty/missing state is collapsed into another state.
- No values are borrowed from another account or old save.
- No inferred unit, bot name, card identity, UW identity, preset contents, rank, or formula.
- No claim of `SDK_EXECUTED` in these synthetic cases.
- All ten sections remain present even when some rows are unavailable.
