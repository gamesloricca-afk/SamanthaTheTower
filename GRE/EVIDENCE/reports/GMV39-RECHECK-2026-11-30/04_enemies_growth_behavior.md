# 04 — Enemies, Growth, and Behavior

## Domain scope

The Enemies domain contains 31 type records. The central `Enemy` type is recorded as Type #314 with 215 fields, 117 methods, and 16 properties.

## Declared EnemyType labels

The metadata lists:
- Basic
- Fast
- Tank
- Boss
- Ranged
- Protector
- Vampire
- ScatterMain
- ScatterChild
- Ray
- Saboteur
- Commander
- Overcharge

`FleetType` separately lists:
- Saboteur
- Commander
- Overcharge

`DamageSource` lists 21 named sources, including Projectile, Cannon, Orb, DeathRay, BlackHole, FlameBot, Swamp, LandMine, InnerLandMine, SmartMissile, ChainLightning, ChainLightningPlus, DeathWave, Thorn, SecondWindBlast, Nuke, EnergyNet, GuardianAttack, Impact, Ally, and Electron.

These are metadata declarations. The numeric enum values in the Markdown are decoded candidates.

## Enemy behavior declarations

The Enemy class declares distinct methods for:
- Movement/update: `EnemyMovement`, `EnemyUpdate`, `GetEstimatedFuturePosition`, `OnEachWave`.
- Base stats: `GetEnemyBaseDamage`, `GetEnemyBaseHealth`, `GetEnemyBaseSpeed`, `GetEnemyBaseMass`.
- Attack behavior: `Attack`, `RangedAttack`, `VampireAttack`, `SaboteurAttack`, `CommanderBuffArea`, `OverchargeAttack`.
- Crowd control/status: `CountCrowdControl`, `ApplyStun`, stun/status fields, and related getters.
- Damage processing: `CalculateDamageReductionResult`, `ApplyDamageReductionStats`, and source-specific damage handlers.
- Economy: Golden Tower, Coin Bot, Enemy Balance, Black Hole, Orb, Bounty, Spotlight, Death Wave coin and Death Wave cell bonus handlers.
- Lifecycle: `Spawn`, `Activate`, `Kill`, `Deactivate`, and safe-deactivation routines.

The mechanism map also records enemy state declarations such as `inProtector`, `inBlackHole`, `blackHoleTime`, `shockStack`, `burnStack`, `poisonCount`, `stunTime`, and hit-bookkeeping fields.

## Candidate constants — do not treat as confirmed behavior

Selected decoded candidates from `GRE/3/IMPORTANT_CONSTANTS.md`:

| Symbol | Candidate value | What is safe to say |
|---|---:|---|
| `SPEED_ADJUSTER` | 0.409999996 | A decoded candidate constant; unit/use unknown |
| `NEAR_WALL_SPEED_LIMIT` | 4.5 | Candidate constant; clamp conditions/use-site unverified |
| `MISS_DECAY` | 0.875 | Candidate constant; decay timing/application unverified |
| `STUN_DECAY` | 0.995000005 | Candidate constant; decay timing/application unverified |
| `DEATH_DEFY_DECAY` | 0.899999976 | Candidate constant; application unverified |
| `SABOTEUR_BASE_ATTACK_INTERVAL` | 5 | Candidate interval; unit/use-site unverified |
| `SABOTEUR_MAX_ATTACK_INTERVAL` | 1 | Candidate interval; unit/use-site unverified |
| `SABOTEUR_MAX_ATTACK_SPEED_AT_WAVE` | 4000 | Candidate wave marker; use-site unverified |
| `COMMANDER_HEALTH_BUFF` | 1.14999998 | Candidate multiplier; use-site unverified |
| `COMMANDER_MASS_BUFF` | 1.14999998 | Candidate multiplier; use-site unverified |
| `COMMANDER_SPEED_BUFF` | 1.14999998 | Candidate multiplier; use-site unverified |
| `COMMANDER_BUFF_DURATION` | 0.5 | Candidate duration; unit unverified |
| `COMMANDER_BUFF_BASE_INTERVAL` | 10 | Candidate interval; unit unverified |
| `COMMANDER_BUFF_MAX_INTERVAL` | 2 | Candidate interval; unit unverified |
| `COMMANDER_BUFF_MAX_INTERVAL_AT_WAVE` | 4000 | Candidate wave marker; use-site unverified |
| `OVERCHARGE_CHARGE_DURATION` | 3 | Candidate duration; unit unverified |
| `OVERCHARGE_BASE_ATTACK_INTERVAL` | 15 | Candidate interval; unit unverified |
| `OVERCHARGE_MAX_ATTACK_INTERVAL` | 1 | Candidate interval; unit unverified |
| `OVERCHARGE_MAX_ATTACK_SPEED_AT_WAVE` | 4000 | Candidate wave marker; use-site unverified |
| `OVERCHARGE_ATTACK_EXPONENT_BASE` | 1.39999998 | Candidate exponent; formula absent |

Candidate size values are also recorded for Basic/Fast/Ranged/Protector (0.222000003), Tank (0.400000006), Boss (0.75999999), and Vampire/Scatter/Ray/Saboteur/Commander/Overcharge (0.550000012). Their unit and use are unknown.

## Enemy growth formulas

The metadata declares base-stat accessors and wave-update/spawn methods, but does not include method bodies. Therefore it does not establish:
- Enemy HP growth per wave.
- Enemy damage growth per wave.
- Enemy speed growth per wave.
- Enemy mass growth per wave.
- Tier multipliers, rounding, clamps, or mode-specific scaling.
- Exact spawn distribution or elite/boss schedule.
- Runtime attack cadence or effect order.

The existence of `GetWaveBaseHealth`, `GetWaveBaseDamage`, `GetEnemyBaseHealth`, `GetEnemyBaseDamage`, and `OnEachWave` is a useful reverse-engineering lead, not the growth formula itself.

## Safe next steps

1. Seek method-body/IL/native implementation evidence for the relevant accessors and wave calculations.
2. Seek remote config and serialized balance assets.
3. Register every external SDK/wiki/community claim separately with exact version/date.
4. For numeric candidate values, validate raw bytes, primitive type, unit, owning field, and use site.
5. Keep live behavior marked NOT TESTED unless an identified game build is observed under reproducible conditions.
