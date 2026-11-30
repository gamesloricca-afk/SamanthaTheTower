# Claim — TowerBuddy and TowerBuddyAbility declarations

- Claim ID: `CLM-D12-GRE-005`
- Domain: Guardians
- Subject: TowerBuddy component and TowerBuddyAbility declarations
- Claim type: OBJECTIVE
- Verification status: VERIFIED (source-scoped; declaration surface only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The inspected GRE metadata declares `TowerBuddy` (type #1030), deriving from `UnityEngine.MonoBehaviour`, with 61 fields, 68 methods, and 6 properties. Its fields include references named for Rush, Scare, Steal, Catch, Attack, Ally, Fetch, Summon, Scout, and Repair abilities; movement/presentation state; fetch reward records; and daily-limit-named constants. Reviewed methods include `StartLazyMovement`, `StopLazyMovement`, `UpdateAbilityTimers(deltaTime: System.Single)`, `AbilityRoutine()`, `OnRoundStart`, `OnRoundEnd`, `TriggerSummon`, `TriggerSteal`, `TriggerAttack`, `TryCatch`, `TriggerRepair`, `TriggerFetch`, the four `GetTotal*InLast24Hours` methods for gems/medals/rare modules/common modules, `GiveFetchReward`, `GiveCommonModuleReward`, `GiveRareModuleReward`, `GuardianRespec`, `FreeGuardianRespec`, and `ClearActiveGuardianChipLoadout`.

The same metadata declares `TowerBuddyAbility` (type #1031) with seven fields, eight methods, and three properties. Its fields include `count`, `countMax`, `duration`, `cooldown`, `durationRemaining`, `cooldownRemaining`, and `oneTimeAbilityReady`; reviewed methods include `UpdateAbility`, `ResetTimer`, `SetCooldownRemaining`, and `UpdateTimer(deltaTime: System.Single)`.

## Evidence

- `GRE/2/12_guardians.json`, type indices #1030 and #1031.
- `GRE/AUDIT/25_domain_12_guardians_initial_audit.md`, section 3, TowerBuddy core records.
- `GRE/AUDIT/26_domain_12_guardians_ui_and_generated_records.md`, section 2, generated records #1010–#1029.

## Limitations

- No method bodies or complete call graph are present; movement, ability activation, effect, cooldown, targeting, and reward formulas are not established.
- The daily-limit-named fields and reward aggregation methods do not verify actual caps or rewards.
- The 20 generated records #1010–#1029 are compiler-generated closures/coroutines associated with TowerBuddy methods, not separate gameplay entities or independent mechanics.
- Shared `Main` type #618 is not included as a Guardian-specific claim because it is cross-domain.
- GRE metadata format v39 is not a game release/build version.
