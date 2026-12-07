# TheTowerSDK — Complete Lab Level Reference

**Pinned source:** `thetowersdk@0.14.1` · commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Source files:** `src/data/labs/catalog.data.ts` and `src/data/labs/primary-module-bonus.ts`  
**Extracted:** 2026-12-07  
**Coverage:** 234 runtime records · 6,043 positive research levels. The 36 level-0 baseline rows in the 230-record literal catalogue are omitted; four Primary Module Bonus records (30 levels each) are included from their separate source file.

> **Provenance and limits:** This is a derived reference from the pinned SDK, not direct game capture or official-game verification. The SDK source describes `LAB_CATALOG` as hand-owned front-end data with no live lab API; it says costs/times are checked against the community Effective Paths sheet. Costs are absolute coins. Durations are base research durations, before account-specific Lab Speed, relics, discounts, speedups or gem rushing. Do not overwrite MyTower-observed values with these rows; retain disagreements as source/version differences.

> **Value column:** Numeric linear entries are evaluated only where the SDK schema provides both `base` and numeric `value` (base + increment × level). Per-level maps are looked up by exact level. A dash means the SDK record does not expose a computable level value in this extraction; it is not zero.

| Category | Lab | Slug | Max level | Positive levels |
|---|---|---|---:|---:|
| Attack | Attack Speed | `attack_speed` | 99 | 99 |
| Attack | Critical Factor | `critical_factor` | 99 | 99 |
| Attack | Damage | `damage` | 100 | 100 |
| Attack | Damage / Meter | `damage_meter` | 99 | 99 |
| Attack | Light Speed Shots | `light_speed_shots` | 1 | 1 |
| Attack | Max Rend Armor Multiplier | `max_rend_armor_multiplier` | 30 | 30 |
| Attack | Range | `range` | 80 | 80 |
| Attack | Super Crit Chance | `super_crit_chance` | 50 | 50 |
| Attack | Super Crit Mult | `super_crit_multi` | 40 | 40 |
| Battle Condition (Durations/Reductions) | Death Defy Down | `death_defy_down` | 10 | 10 |
| Battle Condition (Durations/Reductions) | Enemy Level Skip Reduction | `enemy_level_skip_reduction` | 10 | 10 |
| Battle Condition (Durations/Reductions) | Energy Shields Down | `energy_shields_down` | 10 | 10 |
| Battle Condition (Durations/Reductions) | Ultimate Weapon Durations | `ultimate_weapon_durations` | 10 | 10 |
| Battle Condition (Enemy Ultimates) | Basic's Ultimate | `basics_ultimate` | 10 | 10 |
| Battle Condition (Enemy Ultimates) | Boss's Ultimate | `bosss_ultimate` | 10 | 10 |
| Battle Condition (Enemy Ultimates) | Fast's Ultimate | `fasts_ultimate` | 10 | 10 |
| Battle Condition (Enemy Ultimates) | Protector's Ultimate | `protectors_ultimate` | 10 | 10 |
| Battle Condition (Enemy Ultimates) | Ranged Ultimate | `ranged_ultimate` | 10 | 10 |
| Battle Condition (Enemy Ultimates) | Tank's Ultimate | `tanks_ultimate` | 10 | 10 |
| Battle Condition (Enemy/Spawn Buffs) | Armored Enemies | `armored_enemies` | 20 | 20 |
| Battle Condition (Enemy/Spawn Buffs) | Enemy Attack Speed | `enemy_attack_speed` | 20 | 20 |
| Battle Condition (Enemy/Spawn Buffs) | Enemy Speed | `enemy_speed` | 20 | 20 |
| Battle Condition (Enemy/Spawn Buffs) | More Enemies | `more_enemies` | 20 | 20 |
| Battle Condition (Resistances) | Death Ray Resistance | `death_ray_resistance` | 20 | 20 |
| Battle Condition (Resistances) | Knockback Resistance | `knockback_resistance` | 20 | 20 |
| Battle Condition (Resistances) | Orb Resistance | `orb_resistance` | 20 | 20 |
| Battle Condition (Resistances) | Plasma Cannon Resistance | `plasma_cannon_resistance` | 20 | 20 |
| Battle Condition (Resistances) | Thorns Resistance | `thorns_resistance` | 20 | 20 |
| Bots | Amplify Bot - Cooldown | `amp_bot_cooldown` | 25 | 25 |
| Bots | Amplify Bot - Duration | `amp_bot_duration` | 20 | 20 |
| Bots | Bot Bot - Cooldown | `bot_bot_cooldown` | 25 | 25 |
| Bots | Bot Bot - Duration | `bot_bot_duration` | 20 | 20 |
| Bots | Flame Bot - Burn Stack | `flame_bot_burn_stack` | 5 | 5 |
| Bots | Flame Bot - Cooldown | `flame_bot_cooldown` | 25 | 25 |
| Bots | Golden Bot - Cooldown | `gold_bot_cooldown` | 25 | 25 |
| Bots | Golden Bot - Duration | `gold_bot_duration` | 20 | 20 |
| Bots | Thunder Bot - Cooldown | `thunder_bot_cooldown` | 25 | 25 |
| Bots | Thunder Bot - Linger Time | `thunder_bot_linger_time` | 20 | 20 |
| Card Mastery | Area of Effect Mastery | `area_of_effect_mastery` | 9 | 9 |
| Card Mastery | Attack Speed Mastery | `attack_speed_mastery` | 9 | 9 |
| Card Mastery | Berzerker Mastery | `berserker_mastery` | 9 | 9 |
| Card Mastery | Cash Mastery | `cash_mastery` | 9 | 9 |
| Card Mastery | Cells Mastery | `cells_mastery` | 9 | 9 |
| Card Mastery | Coins Mastery | `coins_mastery` | 9 | 9 |
| Card Mastery | Critical Chance Mastery | `critical_chance_mastery` | 9 | 9 |
| Card Mastery | Critical Coin Mastery | `critical_coin_mastery` | 9 | 9 |
| Card Mastery | Damage Mastery | `damage_mastery` | 9 | 9 |
| Card Mastery | Death Ray Mastery | `death_ray_mastery` | 9 | 9 |
| Card Mastery | Demon Mode Mastery | `demon_mode_mastery` | 9 | 9 |
| Card Mastery | Enemy Balance Mastery | `enemy_balance_mastery` | 9 | 9 |
| Card Mastery | Energy Net Mastery | `energy_net_mastery` | 9 | 9 |
| Card Mastery | Energy Shield Mastery | `energy_shield_mastery` | 9 | 9 |
| Card Mastery | Extra Defense Mastery | `extra_defense_mastery` | 9 | 9 |
| Card Mastery | Extra Orb Mastery | `extra_orb_mastery` | 9 | 9 |
| Card Mastery | Fortress Mastery | `fortress_mastery` | 9 | 9 |
| Card Mastery | Free Upgrades Mastery | `free_upgrades_mastery` | 9 | 9 |
| Card Mastery | Health Mastery | `health_mastery` | 9 | 9 |
| Card Mastery | Health Regen Mastery | `health_regen_mastery` | 9 | 9 |
| Card Mastery | Intro Sprint Mastery | `intro_sprint_mastery` | 9 | 9 |
| Card Mastery | Land Mine Stun Mastery | `land_mine_stun_mastery` | 9 | 9 |
| Card Mastery | Nuke Mastery | `nuke_mastery` | 9 | 9 |
| Card Mastery | Plasma Cannon Mastery | `plasma_cannon_mastery` | 9 | 9 |
| Card Mastery | Range Mastery | `range_mastery` | 9 | 9 |
| Card Mastery | Recovery Package Chance Mastery | `recovery_package_mastery` | 9 | 9 |
| Card Mastery | Second Wind Mastery | `second_wind_mastery` | 9 | 9 |
| Card Mastery | Slow Aura Mastery | `slow_aura_mastery` | 9 | 9 |
| Card Mastery | Super Tower Mastery | `super_tower_mastery` | 9 | 9 |
| Card Mastery | Ultimate Crit Mastery | `ultimate_crit_mastery` | 9 | 9 |
| Card Mastery | Wave Accelerator Mastery | `wave_accelerator_mastery` | 9 | 9 |
| Card Mastery | Wave Skip Mastery | `wave_skip_mastery` | 9 | 9 |
| Cards | Card Mastery | `card_mastery` | 9 | 9 |
| Cards | Double Death Ray | `double_death_ray` | 30 | 30 |
| Cards | Energy Shield Extra Hit | `energy_shield_extra_hit` | 2 | 2 |
| Cards | Extra Extra Orbs | `extra_extra_orbs` | 2 | 2 |
| Cards | Extra Orb Adjuster | `extra_orb_adjuster` | 1 | 1 |
| Cards | Recharge Demon Mode | `recharge_demon_mode` | 7 | 7 |
| Cards | Recharge Nuke | `recharge_nuke` | 7 | 7 |
| Cards | Recharge Second Wind | `recharge_second_wind` | 7 | 7 |
| Cards | Second Wind Blast | `second_wind_blast` | 4 | 4 |
| Cards | Super Tower Bonus | `super_tower_bonus` | 30 | 30 |
| Defense | Defense % | `defense` | 50 | 50 |
| Defense | Defense Absolute | `defense_absolute` | 100 | 100 |
| Defense | Garlic Thorns | `garlic_thorns` | 10 | 10 |
| Defense | Health | `health` | 100 | 100 |
| Defense | Health Regen | `health_regen` | 100 | 100 |
| Defense | Land Mine Damage | `land_mine_damage` | 20 | 20 |
| Defense | Land Mine Decay | `land_mine_decay` | 35 | 35 |
| Defense | Orbs Boss Hit | `orb_boss_hit` | 10 | 10 |
| Defense | Orbs Speed | `orbs_speed` | 20 | 20 |
| Defense | Shockwave Size | `shockwave_size` | 20 | 20 |
| Defense | Wall Fortification | `wall_fortification` | 60 | 60 |
| Defense | Wall Health | `wall_health` | 50 | 50 |
| Defense | Wall Invincibility | `wall_invincibility` | 10 | 10 |
| Defense | Wall Rebuild | `wall_rebuild` | 20 | 20 |
| Defense | Wall Regen | `wall_regen` | 30 | 30 |
| Defense | Wall Thorns | `wall_thorns` | 20 | 20 |
| Enemies | Basic Enemy Attack | `common_enemy_attack` | 30 | 30 |
| Enemies | Basic Enemy Health | `common_enemy_health` | 30 | 30 |
| Enemies | Boss Attack | `boss_attack` | 30 | 30 |
| Enemies | Boss Health | `boss_health` | 30 | 30 |
| Enemies | Commander Enemy Health | `commander_enemy_health` | 30 | 30 |
| Enemies | Commander Radius | `commander_radius` | -Infinity | 0 |
| Enemies | Fast Enemy Attack | `fast_enemy_attack` | 30 | 30 |
| Enemies | Fast Enemy Health | `fast_enemy_health` | 30 | 30 |
| Enemies | Fast Enemy Speed | `fast_enemy_speed` | 30 | 30 |
| Enemies | Overcharge Enemy Damage | `overcharge_enemy_damage` | 30 | 30 |
| Enemies | Overcharge Enemy Health | `overcharge_enemy_health` | 30 | 30 |
| Enemies | Overcharge Exponent Reducer | `overcharge_exponent_reducer` | -Infinity | 0 |
| Enemies | Protector Damage Reduction | `protector_damage_reduction` | 20 | 20 |
| Enemies | Protector Health | `protector_health` | 30 | 30 |
| Enemies | Protector Radius | `protector_radius` | 30 | 30 |
| Enemies | Ranged Enemy Attack | `ranged_enemy_attack` | 30 | 30 |
| Enemies | Ranged Enemy Health | `ranged_enemy_health` | 30 | 30 |
| Enemies | Ranged Enemy Range | `ranged_enemy_range` | 30 | 30 |
| Enemies | Ray Enemy Attack | `ray_enemy_attack` | 30 | 30 |
| Enemies | Ray Enemy Defense | `ray_enemy_defense` | 30 | 30 |
| Enemies | Ray Enemy Health | `ray_enemy_health` | 30 | 30 |
| Enemies | Saboteur Attack Speed | `saboteur_attack_speed` | -Infinity | 0 |
| Enemies | Saboteur Enemy Health | `saboteur_enemy_health` | 30 | 30 |
| Enemies | Scatter Enemy Attack | `scatter_enemy_attack` | 30 | 30 |
| Enemies | Scatter Enemy Defense | `scatter_enemy_defense` | 30 | 30 |
| Enemies | Scatter Enemy Health | `scatter_enemy_health` | 30 | 30 |
| Enemies | Tank Enemy Attack | `tank_enemy_attack` | 30 | 30 |
| Enemies | Tank Enemy Health | `tank_enemy_health` | 30 | 30 |
| Enemies | Vampire Enemy Attack | `vampire_enemy_attack` | 30 | 30 |
| Enemies | Vampire Enemy Defense | `vampire_enemy_defense` | 30 | 30 |
| Enemies | Vampire Enemy Health | `vampire_enemy_health` | 30 | 30 |
| Main | Battle Condition Reduction | `battle_condition_reduction` | 10 | 10 |
| Main | Buy Multiplier | `buy_multiplier` | 4 | 4 |
| Main | Card Presets | `card_presets` | 5 | 5 |
| Main | Dissonant Echo - Attack | `dissonant_echo_attack` | 20 | 20 |
| Main | Dissonant Echo - Defense | `dissonant_echo_defense` | 20 | 20 |
| Main | Dissonant Echo - Ultimate Weapons | `dissonant_echo_ultimate_weapons` | 20 | 20 |
| Main | Dissonant Echo - Utility | `dissonant_echo_utility` | 20 | 20 |
| Main | Enhancement Attack - Coin Discount | `enhancement_attack_coin_discount` | 100 | 100 |
| Main | Enhancement Defense - Coin Discount | `enhancement_defense_coin_discount` | 100 | 100 |
| Main | Enhancement Utility - Coin Discount | `enhancement_utility_coin_discount` | 100 | 100 |
| Main | Game Speed | `game_speed` | 7 | 7 |
| Main | Global Presets | `global_presets` | -Infinity | 0 |
| Main | Labs Coin Discount | `labs_coin_discount` | 99 | 99 |
| Main | Labs Speed | `labs_speed` | 99 | 99 |
| Main | More Round Stats | `more_round_stats` | 1 | 1 |
| Main | Reroll Daily Mission | `reroll_daily_mission` | 1 | 1 |
| Main | Starting Cash | `starting_cash` | 99 | 99 |
| Main | Target Priority | `target_priority` | 2 | 2 |
| Main | Workshop Attack Discount | `workshop_attack_discount` | 99 | 99 |
| Main | Workshop Defense Discount | `workshop_defense_discount` | 99 | 99 |
| Main | Workshop Enhancements | `workshop_enhancements` | 1 | 1 |
| Main | Workshop Respec | `workshop_respec` | 1 | 1 |
| Main | Workshop Utility Discount | `workshop_utility_discount` | 99 | 99 |
| Modules | Armor Effect Bans | `armor_effect_bans` | 4 | 4 |
| Modules | Assist Module Bonus - Armor | `assist_module_bonus_armor` | 30 | 30 |
| Modules | Assist Module Bonus - Cannon | `assist_module_bonus_cannon` | 30 | 30 |
| Modules | Assist Module Bonus - Core | `assist_module_bonus_core` | 30 | 30 |
| Modules | Assist Module Bonus - Generator | `assist_module_bonus_generator` | 30 | 30 |
| Modules | Assist Module Substats - Armor | `assist_module_substats_armor` | 30 | 30 |
| Modules | Assist Module Substats - Cannon | `assist_module_substats_cannon` | 30 | 30 |
| Modules | Assist Module Substats - Core | `assist_module_substats_core` | 30 | 30 |
| Modules | Assist Module Substats - Generator | `assist_module_substats_generator` | 30 | 30 |
| Modules | Cannon Effect Bans | `cannon_effect_bans` | 4 | 4 |
| Modules | Common Drop Chance | `common_drop_chance` | 10 | 10 |
| Modules | Core Effect Bans | `core_effect_bans` | 7 | 7 |
| Modules | Daily Mission Shards | `daily_mission_shards` | 50 | 50 |
| Modules | Generator Effect Bans | `generator_effect_bans` | 3 | 3 |
| Modules | Module Coin Cost | `module_coin_cost` | 30 | 30 |
| Modules | Module Shard Cost | `module_shards_cost` | 30 | 30 |
| Modules | Primary Module Bonus - Armor | `primary_module_bonus_armor` | 30 | 30 |
| Modules | Primary Module Bonus - Cannon | `primary_module_bonus_cannon` | 30 | 30 |
| Modules | Primary Module Bonus - Core | `primary_module_bonus_core` | 30 | 30 |
| Modules | Primary Module Bonus - Generator | `primary_module_bonus_generator` | 30 | 30 |
| Modules | Rare Drop Chance | `rare_drop_chance` | 10 | 10 |
| Modules | Reroll Shards | `reroll_shards` | 100 | 100 |
| Modules | Shatter Shards | `shatter_shards` | 5 | 5 |
| Modules | Unmerge Module | `unmerge_module` | 1 | 1 |
| Perks | Auto Pick Perks | `auto_pick_perks` | 1 | 1 |
| Perks | Auto Pick Ranking | `auto_pick_ranking` | 32 | 32 |
| Perks | Ban Perks | `ban_perks` | 8 | 8 |
| Perks | First Perk Choice | `first_perk_choice` | 1 | 1 |
| Perks | Improve Trade-off Perks | `improve_trade_off_perks` | 10 | 10 |
| Perks | Perk Option Quantity | `perk_option_quantity` | 2 | 2 |
| Perks | Standard Perks Bonus | `standard_perks_bonus` | 25 | 25 |
| Perks | Unlock Perks | `unlock_perks` | 1 | 1 |
| Perks | Waves Required | `waves_required` | 100 | 100 |
| Ultimate Weapon | Black Hole Coin Bonus | `black_hole_coin_bonus` | 20 | 20 |
| Ultimate Weapon | Black Hole Damage | `black_hole_damage` | 10 | 10 |
| Ultimate Weapon | Black Hole disable Ranged Enemies | `black_hole_disable_ranged_enemies` | 1 | 1 |
| Ultimate Weapon | Chain Lightning Shock | `chain_lightning_shock` | 1 | 1 |
| Ultimate Weapon | Chain Thunder | `chain_thunder` | 30 | 30 |
| Ultimate Weapon | Chrono Field Damage Reduction | `chrono_field_damage_reduction` | 1 | 1 |
| Ultimate Weapon | Chrono Field Duration | `chrono_field_duration` | 30 | 30 |
| Ultimate Weapon | Chrono Field Range | `chrono_field_range` | 20 | 20 |
| Ultimate Weapon | Chrono Field Reduction % | `chrono_field_reduction` | 30 | 30 |
| Ultimate Weapon | Death Wave Armor Stripping | `death_wave_armor_stripping` | 10 | 10 |
| Ultimate Weapon | Death Wave Cells Bonus | `death_wave_cells_bonus` | 20 | 20 |
| Ultimate Weapon | Death Wave Coin Bonus | `death_wave_coin_bonus` | 20 | 20 |
| Ultimate Weapon | Death Wave Damage Amplifier | `death_wave_damage_amplifier` | 30 | 30 |
| Ultimate Weapon | Death Wave Health | `death_wave_health` | 30 | 30 |
| Ultimate Weapon | Extra Black Hole | `extra_black_hole` | 1 | 1 |
| Ultimate Weapon | Golden Tower Bonus | `golden_tower_bonus` | 25 | 25 |
| Ultimate Weapon | Golden Tower Duration | `golden_tower_duration` | 20 | 20 |
| Ultimate Weapon | Inner Land Mine - Chrono Jump | `inner_land_mine_chrono_jump` | 10 | 10 |
| Ultimate Weapon | Inner Mine Blast Radius | `inner_mine_blast_radius` | 20 | 20 |
| Ultimate Weapon | Inner Mine Rotation Speed | `inner_mine_rotation_speed` | 20 | 20 |
| Ultimate Weapon | Inner Mine Stun | `inner_mine_stun` | 1 | 1 |
| Ultimate Weapon | Lightning Amplifier - Scatter | `scatter_amp` | 30 | 30 |
| Ultimate Weapon | Missile Amplifier | `missile_amplifier` | 25 | 25 |
| Ultimate Weapon | Missile Barrage | `missile_barrage` | 1 | 1 |
| Ultimate Weapon | Missile Barrage Quantity | `missile_barrage_quantity` | 6 | 6 |
| Ultimate Weapon | Missiles Despawn Time | `missile_despawn_time` | 20 | 20 |
| Ultimate Weapon | Missiles Explosion | `missiles_explosion` | 1 | 1 |
| Ultimate Weapon | Missiles Radius | `missile_radius` | 20 | 20 |
| Ultimate Weapon | Recharge Missile Barrage | `recharge_missile_barrage` | 7 | 7 |
| Ultimate Weapon | Shock Chance | `chain_lightning_shock_chance` | 30 | 30 |
| Ultimate Weapon | Shock Multiplier | `chain_lightning_shock_multiplier` | 14 | 14 |
| Ultimate Weapon | Spotlight Coin Bonus | `spotlight_coin_bonus` | 20 | 20 |
| Ultimate Weapon | Spotlight Missiles | `spotlight_missiles` | 18 | 18 |
| Ultimate Weapon | Swamp Radius | `swamp_radius` | 30 | 30 |
| Ultimate Weapon | Swamp Rend - Additional Enemies | `swamp_rend_additional_enemies` | 9 | 9 |
| Ultimate Weapon | Swamp Rend - Basic Enemies | `swamp_rend` | 30 | 30 |
| Ultimate Weapon | Swamp Stun | `swamp_stun` | 1 | 1 |
| Ultimate Weapon | Swamp Stun Chance | `swamp_stun_chance` | 30 | 30 |
| Ultimate Weapon | Swamp Stun Time | `swamp_stun_time` | 30 | 30 |
| Utility | Cash / Wave | `cash_wave` | 99 | 99 |
| Utility | Cash Bonus | `cash_bonus` | 99 | 99 |
| Utility | Coins / Kill Bonus | `coins_kill_bonus` | 99 | 99 |
| Utility | Coins / Wave | `coins_per_wave` | 99 | 99 |
| Utility | Enemy Attack Level Skip | `enemy_attack_level_skip` | 20 | 20 |
| Utility | Enemy Health Level Skip | `enemy_health_level_skip` | 20 | 20 |
| Utility | Interest | `interest` | 99 | 99 |
| Utility | Max Interest | `max_interest` | 15 | 15 |
| Utility | Package After Boss | `package_after_boss` | 1 | 1 |
| Utility | Recovery Package Amount | `recovery_package_amount` | 20 | 20 |
| Utility | Recovery Package Chance | `recovery_package_chance` | 20 | 20 |
| Utility | Recovery Package Max | `recovery_package_max` | 20 | 20 |

## Complete level tables

### Attack Speed

Category: Attack · SDK slug: `attack_speed` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 30 | 00:00:14 |
| 2 | 1.04 | 71 | 00:06:24 |
| 3 | 1.06 | 178 | 00:16:24 |
| 4 | 1.08 | 398 | 00:31:32 |
| 5 | 1.1 | 772 | 00:52:45 |
| 6 | 1.12 | 1340 | 01:20:00 |
| 7 | 1.14 | 2120 | 01:56:00 |
| 8 | 1.16 | 3170 | 02:39:00 |
| 9 | 1.18 | 4510 | 03:31:00 |
| 10 | 1.2 | 6170 | 04:32:00 |
| 11 | 1.22 | 8170 | 05:43:00 |
| 12 | 1.24 | 10560 | 07:03:00 |
| 13 | 1.26 | 13350 | 08:34:00 |
| 14 | 1.28 | 16580 | 10:15:00 |
| 15 | 1.3 | 20270 | 12:07:00 |
| 16 | 1.32 | 24440 | 14:10:00 |
| 17 | 1.34 | 29130 | 16:25:00 |
| 18 | 1.36 | 34360 | 18:52:00 |
| 19 | 1.38 | 40160 | 21:31:00 |
| 20 | 1.4 | 46540 | 24:22:00 |
| 21 | 1.42 | 53530 | 27:26:00 |
| 22 | 1.44 | 61160 | 30:44:00 |
| 23 | 1.46 | 69460 | 34:14:00 |
| 24 | 1.48 | 78430 | 37:58:00 |
| 25 | 1.5 | 88120 | 41:56:00 |
| 26 | 1.52 | 98530 | 46:07:00 |
| 27 | 1.54 | 109700 | 50:33:00 |
| 28 | 1.56 | 121650 | 55:13:00 |
| 29 | 1.58 | 134390 | 60:08:00 |
| 30 | 1.6 | 147950 | 65:18:00 |
| 31 | 1.62 | 162350 | 70:43:00 |
| 32 | 1.64 | 177620 | 76:23:00 |
| 33 | 1.66 | 193780 | 82:18:00 |
| 34 | 1.68 | 210830 | 88:30:00 |
| 35 | 1.7 | 228820 | 94:57:00 |
| 36 | 1.72 | 247760 | 101:40:00 |
| 37 | 1.74 | 267660 | 108:40:00 |
| 38 | 1.76 | 288560 | 115:55:00 |
| 39 | 1.78 | 310470 | 123:28:00 |
| 40 | 1.8 | 333400 | 131:17:00 |
| 41 | 1.82 | 357390 | 139:24:00 |
| 42 | 1.84 | 382450 | 147:47:00 |
| 43 | 1.86 | 408600 | 156:28:00 |
| 44 | 1.88 | 435870 | 165:26:00 |
| 45 | 1.9 | 464260 | 174:42:00 |
| 46 | 1.92 | 493810 | 184:15:00 |
| 47 | 1.94 | 524530 | 194:07:00 |
| 48 | 1.96 | 556430 | 204:17:00 |
| 49 | 1.98 | 589550 | 214:45:00 |
| 50 | 2 | 623890 | 225:31:00 |
| 51 | 2.02 | 659490 | 236:37:00 |
| 52 | 2.04 | 696340 | 248:00:00 |
| 53 | 2.06 | 734490 | 259:43:00 |
| 54 | 2.08 | 773940 | 271:45:00 |
| 55 | 2.1 | 814710 | 284:06:00 |
| 56 | 2.12 | 856830 | 296:46:00 |
| 57 | 2.14 | 900300 | 309:46:00 |
| 58 | 2.16 | 945160 | 323:05:00 |
| 59 | 2.18 | 991410 | 336:44:00 |
| 60 | 2.2 | 1040000 | 350:43:00 |
| 61 | 2.22 | 1090000 | 365:03:00 |
| 62 | 2.24 | 1140000 | 379:42:00 |
| 63 | 2.26 | 1190000 | 394:41:00 |
| 64 | 2.28 | 1240000 | 410:01:00 |
| 65 | 2.3 | 1300000 | 425:42:00 |
| 66 | 2.32 | 1360000 | 441:43:00 |
| 67 | 2.34 | 1410000 | 458:05:00 |
| 68 | 2.36 | 1470000 | 474:48:00 |
| 69 | 2.38 | 1530000 | 491:52:00 |
| 70 | 2.4 | 1600000 | 509:17:00 |
| 71 | 2.42 | 1660000 | 527:04:00 |
| 72 | 2.44 | 1730000 | 545:12:00 |
| 73 | 2.46 | 1800000 | 563:41:00 |
| 74 | 2.48 | 1870000 | 582:32:00 |
| 75 | 2.5 | 1940000 | 601:46:00 |
| 76 | 2.52 | 2010000 | 621:20:00 |
| 77 | 2.54 | 2080000 | 641:18:00 |
| 78 | 2.56 | 2160000 | 661:37:00 |
| 79 | 2.58 | 2240000 | 682:18:00 |
| 80 | 2.6 | 2320000 | 703:22:00 |
| 81 | 2.62 | 2400000 | 724:48:00 |
| 82 | 2.64 | 2480000 | 746:37:00 |
| 83 | 2.66 | 2570000 | 768:49:00 |
| 84 | 2.68 | 2650000 | 791:24:00 |
| 85 | 2.7 | 2740000 | 814:21:00 |
| 86 | 2.72 | 2830000 | 837:42:00 |
| 87 | 2.74 | 2930000 | 861:26:00 |
| 88 | 2.76 | 3020000 | 885:33:00 |
| 89 | 2.78 | 3120000 | 910:03:00 |
| 90 | 2.8 | 3220000 | 934:57:00 |
| 91 | 2.82 | 3320000 | 960:15:00 |
| 92 | 2.84 | 3420000 | 985:56:00 |
| 93 | 2.86 | 3520000 | 1012:01:00 |
| 94 | 2.88 | 3630000 | 1038:30:00 |
| 95 | 2.9 | 3740000 | 1065:23:00 |
| 96 | 2.92 | 3850000 | 1092:40:00 |
| 97 | 2.94 | 3960000 | 1120:22:00 |
| 98 | 2.96 | 4070000 | 1148:27:00 |
| 99 | 2.98 | 4190000 | 1176:57:00 |

### Critical Factor

Category: Attack · SDK slug: `critical_factor` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.03 | 30 | 00:00:14 |
| 2 | 1.06 | 71 | 00:06:24 |
| 3 | 1.09 | 178 | 00:16:24 |
| 4 | 1.12 | 398 | 00:31:32 |
| 5 | 1.15 | 772 | 00:52:45 |
| 6 | 1.18 | 1340 | 01:20:00 |
| 7 | 1.21 | 2120 | 01:56:00 |
| 8 | 1.24 | 3170 | 02:39:00 |
| 9 | 1.27 | 4510 | 03:31:00 |
| 10 | 1.3 | 6170 | 04:32:00 |
| 11 | 1.33 | 8170 | 05:43:00 |
| 12 | 1.36 | 10560 | 07:03:00 |
| 13 | 1.39 | 13350 | 08:34:00 |
| 14 | 1.42 | 16580 | 10:15:00 |
| 15 | 1.45 | 20270 | 12:07:00 |
| 16 | 1.48 | 24440 | 14:10:00 |
| 17 | 1.51 | 29130 | 16:25:00 |
| 18 | 1.54 | 34360 | 18:52:00 |
| 19 | 1.57 | 40160 | 21:31:00 |
| 20 | 1.6 | 46540 | 24:22:00 |
| 21 | 1.63 | 53530 | 27:26:00 |
| 22 | 1.66 | 61160 | 30:44:00 |
| 23 | 1.69 | 69460 | 34:14:00 |
| 24 | 1.72 | 78430 | 37:58:00 |
| 25 | 1.75 | 88120 | 41:56:00 |
| 26 | 1.78 | 98530 | 46:07:00 |
| 27 | 1.81 | 109700 | 50:33:00 |
| 28 | 1.84 | 121650 | 55:13:00 |
| 29 | 1.87 | 134390 | 60:08:00 |
| 30 | 1.9 | 147950 | 65:18:00 |
| 31 | 1.93 | 162350 | 70:43:00 |
| 32 | 1.96 | 177620 | 76:23:00 |
| 33 | 1.99 | 193780 | 82:18:00 |
| 34 | 2.02 | 210830 | 88:30:00 |
| 35 | 2.05 | 228820 | 94:57:00 |
| 36 | 2.08 | 247760 | 101:40:00 |
| 37 | 2.11 | 267660 | 108:40:00 |
| 38 | 2.14 | 288560 | 115:55:00 |
| 39 | 2.17 | 310470 | 123:28:00 |
| 40 | 2.2 | 333400 | 131:17:00 |
| 41 | 2.23 | 357390 | 139:24:00 |
| 42 | 2.26 | 382450 | 147:47:00 |
| 43 | 2.29 | 408600 | 156:28:00 |
| 44 | 2.32 | 435870 | 165:26:00 |
| 45 | 2.35 | 464260 | 174:42:00 |
| 46 | 2.38 | 493810 | 184:15:00 |
| 47 | 2.41 | 524530 | 194:07:00 |
| 48 | 2.44 | 556430 | 204:17:00 |
| 49 | 2.47 | 589550 | 214:45:00 |
| 50 | 2.5 | 623890 | 225:31:00 |
| 51 | 2.53 | 659490 | 236:37:00 |
| 52 | 2.56 | 696340 | 248:00:00 |
| 53 | 2.59 | 734490 | 259:43:00 |
| 54 | 2.62 | 773940 | 271:45:00 |
| 55 | 2.65 | 814710 | 284:06:00 |
| 56 | 2.68 | 856830 | 296:46:00 |
| 57 | 2.71 | 900300 | 309:46:00 |
| 58 | 2.74 | 945160 | 323:05:00 |
| 59 | 2.77 | 991410 | 336:44:00 |
| 60 | 2.8 | 1040000 | 350:43:00 |
| 61 | 2.83 | 1090000 | 365:03:00 |
| 62 | 2.86 | 1140000 | 379:42:00 |
| 63 | 2.89 | 1190000 | 394:41:00 |
| 64 | 2.92 | 1240000 | 410:01:00 |
| 65 | 2.95 | 1300000 | 425:42:00 |
| 66 | 2.98 | 1360000 | 441:43:00 |
| 67 | 3.01 | 1410000 | 458:05:00 |
| 68 | 3.04 | 1470000 | 474:48:00 |
| 69 | 3.07 | 1530000 | 491:52:00 |
| 70 | 3.1 | 1600000 | 509:17:00 |
| 71 | 3.13 | 1660000 | 527:04:00 |
| 72 | 3.16 | 1730000 | 545:12:00 |
| 73 | 3.19 | 1800000 | 563:41:00 |
| 74 | 3.22 | 1870000 | 582:32:00 |
| 75 | 3.25 | 1940000 | 601:46:00 |
| 76 | 3.28 | 2010000 | 621:20:00 |
| 77 | 3.31 | 2080000 | 641:18:00 |
| 78 | 3.34 | 2160000 | 661:37:00 |
| 79 | 3.37 | 2240000 | 682:18:00 |
| 80 | 3.4 | 2320000 | 703:22:00 |
| 81 | 3.43 | 2400000 | 724:48:00 |
| 82 | 3.46 | 2480000 | 746:37:00 |
| 83 | 3.49 | 2570000 | 768:49:00 |
| 84 | 3.52 | 2650000 | 791:24:00 |
| 85 | 3.55 | 2740000 | 814:21:00 |
| 86 | 3.58 | 2830000 | 837:42:00 |
| 87 | 3.61 | 2930000 | 861:26:00 |
| 88 | 3.64 | 3020000 | 885:33:00 |
| 89 | 3.67 | 3120000 | 910:03:00 |
| 90 | 3.7 | 3220000 | 934:57:00 |
| 91 | 3.73 | 3320000 | 960:15:00 |
| 92 | 3.76 | 3420000 | 985:56:00 |
| 93 | 3.79 | 3520000 | 1012:01:00 |
| 94 | 3.82 | 3630000 | 1038:30:00 |
| 95 | 3.85 | 3740000 | 1065:23:00 |
| 96 | 3.88 | 3850000 | 1092:40:00 |
| 97 | 3.91 | 3960000 | 1120:22:00 |
| 98 | 3.94 | 4070000 | 1148:27:00 |
| 99 | 3.97 | 4190000 | 1176:57:00 |

### Damage

Category: Attack · SDK slug: `damage` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 30 | 00:00:14 |
| 2 | 1.04 | 71 | 00:06:24 |
| 3 | 1.06 | 178 | 00:16:24 |
| 4 | 1.08 | 398 | 00:31:32 |
| 5 | 1.1 | 772 | 00:52:45 |
| 6 | 1.12 | 1340 | 01:20:00 |
| 7 | 1.14 | 2120 | 01:56:00 |
| 8 | 1.16 | 3170 | 02:39:00 |
| 9 | 1.18 | 4510 | 03:31:00 |
| 10 | 1.2 | 6170 | 04:32:00 |
| 11 | 1.22 | 8170 | 05:43:00 |
| 12 | 1.24 | 10560 | 07:03:00 |
| 13 | 1.26 | 13350 | 08:34:00 |
| 14 | 1.28 | 16580 | 10:15:00 |
| 15 | 1.3 | 20270 | 12:07:00 |
| 16 | 1.32 | 24440 | 14:10:00 |
| 17 | 1.34 | 29130 | 16:25:00 |
| 18 | 1.36 | 34360 | 18:52:00 |
| 19 | 1.38 | 40160 | 21:31:00 |
| 20 | 1.4 | 46540 | 24:22:00 |
| 21 | 1.42 | 53530 | 27:26:00 |
| 22 | 1.44 | 61160 | 30:44:00 |
| 23 | 1.46 | 69460 | 34:14:00 |
| 24 | 1.48 | 78430 | 37:58:00 |
| 25 | 1.5 | 88120 | 41:56:00 |
| 26 | 1.52 | 98530 | 46:07:00 |
| 27 | 1.54 | 109700 | 50:33:00 |
| 28 | 1.56 | 121650 | 55:13:00 |
| 29 | 1.58 | 134390 | 60:08:00 |
| 30 | 1.6 | 147950 | 65:18:00 |
| 31 | 1.62 | 162350 | 70:43:00 |
| 32 | 1.64 | 177620 | 76:23:00 |
| 33 | 1.66 | 193780 | 82:18:00 |
| 34 | 1.68 | 210830 | 88:30:00 |
| 35 | 1.7 | 228820 | 94:57:00 |
| 36 | 1.72 | 247760 | 101:40:00 |
| 37 | 1.74 | 267660 | 108:40:00 |
| 38 | 1.76 | 288560 | 115:55:00 |
| 39 | 1.78 | 310470 | 123:28:00 |
| 40 | 1.8 | 333400 | 131:17:00 |
| 41 | 1.82 | 357390 | 139:24:00 |
| 42 | 1.84 | 382450 | 147:47:00 |
| 43 | 1.86 | 408600 | 156:28:00 |
| 44 | 1.88 | 435870 | 165:26:00 |
| 45 | 1.9 | 464260 | 174:42:00 |
| 46 | 1.92 | 493810 | 184:15:00 |
| 47 | 1.94 | 524530 | 194:07:00 |
| 48 | 1.96 | 556430 | 204:17:00 |
| 49 | 1.98 | 589550 | 214:45:00 |
| 50 | 2 | 623890 | 225:31:00 |
| 51 | 2.02 | 659490 | 236:37:00 |
| 52 | 2.04 | 696340 | 248:00:00 |
| 53 | 2.06 | 734490 | 259:43:00 |
| 54 | 2.08 | 773940 | 271:45:00 |
| 55 | 2.1 | 814710 | 284:06:00 |
| 56 | 2.12 | 856830 | 296:46:00 |
| 57 | 2.14 | 900300 | 309:46:00 |
| 58 | 2.16 | 945160 | 323:05:00 |
| 59 | 2.18 | 991410 | 336:44:00 |
| 60 | 2.2 | 1040000 | 350:43:00 |
| 61 | 2.22 | 1090000 | 365:03:00 |
| 62 | 2.24 | 1140000 | 379:42:00 |
| 63 | 2.26 | 1190000 | 394:41:00 |
| 64 | 2.28 | 1240000 | 410:01:00 |
| 65 | 2.3 | 1300000 | 425:42:00 |
| 66 | 2.32 | 1360000 | 441:43:00 |
| 67 | 2.34 | 1410000 | 458:05:00 |
| 68 | 2.36 | 1470000 | 474:48:00 |
| 69 | 2.38 | 1530000 | 491:52:00 |
| 70 | 2.4 | 1600000 | 509:17:00 |
| 71 | 2.42 | 1660000 | 527:04:00 |
| 72 | 2.44 | 1730000 | 545:12:00 |
| 73 | 2.46 | 1800000 | 563:41:00 |
| 74 | 2.48 | 1870000 | 582:32:00 |
| 75 | 2.5 | 1940000 | 601:46:00 |
| 76 | 2.52 | 2010000 | 621:20:00 |
| 77 | 2.54 | 2080000 | 641:18:00 |
| 78 | 2.56 | 2160000 | 661:37:00 |
| 79 | 2.58 | 2240000 | 682:18:00 |
| 80 | 2.6 | 2320000 | 703:22:00 |
| 81 | 2.62 | 2400000 | 724:48:00 |
| 82 | 2.64 | 2480000 | 746:37:00 |
| 83 | 2.66 | 2570000 | 768:49:00 |
| 84 | 2.68 | 2650000 | 791:24:00 |
| 85 | 2.7 | 2740000 | 814:21:00 |
| 86 | 2.72 | 2830000 | 837:42:00 |
| 87 | 2.74 | 2930000 | 861:26:00 |
| 88 | 2.76 | 3020000 | 885:33:00 |
| 89 | 2.78 | 3120000 | 910:03:00 |
| 90 | 2.8 | 3220000 | 934:57:00 |
| 91 | 2.82 | 3320000 | 960:15:00 |
| 92 | 2.84 | 3420000 | 985:56:00 |
| 93 | 2.86 | 3520000 | 1012:01:00 |
| 94 | 2.88 | 3630000 | 1038:30:00 |
| 95 | 2.9 | 3740000 | 1065:23:00 |
| 96 | 2.92 | 3850000 | 1092:40:00 |
| 97 | 2.94 | 3960000 | 1120:22:00 |
| 98 | 2.96 | 4070000 | 1148:27:00 |
| 99 | 2.98 | 4190000 | 1176:57:00 |
| 100 | 3 | 4310000 | 1205:52:00 |

### Damage / Meter

Category: Attack · SDK slug: `damage_meter` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 30 | 00:00:14 |
| 2 | 1.04 | 71 | 00:06:24 |
| 3 | 1.06 | 178 | 00:16:24 |
| 4 | 1.08 | 398 | 00:31:32 |
| 5 | 1.1 | 782 | 00:52:50 |
| 6 | 1.12 | 1350 | 01:20:00 |
| 7 | 1.14 | 2130 | 01:56:00 |
| 8 | 1.16 | 3180 | 02:39:00 |
| 9 | 1.18 | 4520 | 03:31:00 |
| 10 | 1.2 | 6180 | 04:32:00 |
| 11 | 1.22 | 8180 | 05:43:00 |
| 12 | 1.24 | 10570 | 07:03:00 |
| 13 | 1.26 | 13360 | 08:34:00 |
| 14 | 1.28 | 16590 | 10:15:00 |
| 15 | 1.3 | 20280 | 12:07:00 |
| 16 | 1.32 | 24450 | 14:10:00 |
| 17 | 1.34 | 29140 | 16:25:00 |
| 18 | 1.36 | 34370 | 18:52:00 |
| 19 | 1.38 | 40170 | 21:31:00 |
| 20 | 1.4 | 46550 | 24:22:00 |
| 21 | 1.42 | 53540 | 27:27:00 |
| 22 | 1.44 | 61170 | 30:44:00 |
| 23 | 1.46 | 69470 | 34:14:00 |
| 24 | 1.48 | 78440 | 37:58:00 |
| 25 | 1.5 | 88130 | 41:56:00 |
| 26 | 1.52 | 98540 | 46:07:00 |
| 27 | 1.54 | 109710 | 50:33:00 |
| 28 | 1.56 | 121660 | 55:13:00 |
| 29 | 1.58 | 134400 | 60:08:00 |
| 30 | 1.6 | 147960 | 65:18:00 |
| 31 | 1.62 | 162360 | 70:43:00 |
| 32 | 1.64 | 177630 | 76:23:00 |
| 33 | 1.66 | 193790 | 82:19:00 |
| 34 | 1.68 | 210840 | 88:30:00 |
| 35 | 1.7 | 228830 | 94:57:00 |
| 36 | 1.72 | 247770 | 101:40:00 |
| 37 | 1.74 | 267670 | 108:40:00 |
| 38 | 1.76 | 288570 | 115:55:00 |
| 39 | 1.78 | 310480 | 123:28:00 |
| 40 | 1.8 | 333410 | 131:17:00 |
| 41 | 1.82 | 357400 | 139:24:00 |
| 42 | 1.84 | 382460 | 147:47:00 |
| 43 | 1.86 | 408610 | 156:28:00 |
| 44 | 1.88 | 435880 | 165:26:00 |
| 45 | 1.9 | 464270 | 174:42:00 |
| 46 | 1.92 | 493820 | 184:16:00 |
| 47 | 1.94 | 524540 | 194:07:00 |
| 48 | 1.96 | 556440 | 204:17:00 |
| 49 | 1.98 | 589560 | 214:45:00 |
| 50 | 2 | 623890 | 225:32:00 |
| 51 | 2.02 | 659500 | 236:37:00 |
| 52 | 2.04 | 696350 | 248:00:00 |
| 53 | 2.06 | 734500 | 259:43:00 |
| 54 | 2.08 | 773950 | 271:45:00 |
| 55 | 2.1 | 814720 | 284:06:00 |
| 56 | 2.12 | 856840 | 296:46:00 |
| 57 | 2.14 | 900310 | 309:46:00 |
| 58 | 2.16 | 945160 | 323:05:00 |
| 59 | 2.18 | 991420 | 336:45:00 |
| 60 | 2.2 | 1040000 | 350:44:00 |
| 61 | 2.22 | 1090000 | 365:03:00 |
| 62 | 2.24 | 1140000 | 379:42:00 |
| 63 | 2.26 | 1190000 | 394:41:00 |
| 64 | 2.28 | 1240000 | 410:01:00 |
| 65 | 2.3 | 1300000 | 425:42:00 |
| 66 | 2.32 | 1360000 | 441:43:00 |
| 67 | 2.34 | 1410000 | 458:05:00 |
| 68 | 2.36 | 1470000 | 474:48:00 |
| 69 | 2.38 | 1530000 | 491:52:00 |
| 70 | 2.4 | 1600000 | 509:17:00 |
| 71 | 2.42 | 1660000 | 527:04:00 |
| 72 | 2.44 | 1730000 | 545:12:00 |
| 73 | 2.46 | 1800000 | 563:41:00 |
| 74 | 2.48 | 1870000 | 582:33:00 |
| 75 | 2.5 | 1940000 | 601:46:00 |
| 76 | 2.52 | 2010000 | 621:21:00 |
| 77 | 2.54 | 2080000 | 641:18:00 |
| 78 | 2.56 | 2160000 | 661:37:00 |
| 79 | 2.58 | 2240000 | 682:18:00 |
| 80 | 2.6 | 2320000 | 703:22:00 |
| 81 | 2.62 | 2400000 | 724:48:00 |
| 82 | 2.64 | 2480000 | 746:37:00 |
| 83 | 2.66 | 2570000 | 768:49:00 |
| 84 | 2.68 | 2650000 | 791:24:00 |
| 85 | 2.7 | 2740000 | 814:21:00 |
| 86 | 2.72 | 2830000 | 837:42:00 |
| 87 | 2.74 | 2930000 | 861:26:00 |
| 88 | 2.76 | 3020000 | 885:33:00 |
| 89 | 2.78 | 3120000 | 910:03:00 |
| 90 | 2.8 | 3220000 | 934:57:00 |
| 91 | 2.82 | 3320000 | 960:15:00 |
| 92 | 2.84 | 3420000 | 985:56:00 |
| 93 | 2.86 | 3520000 | 1012:01:00 |
| 94 | 2.88 | 3630000 | 1038:30:00 |
| 95 | 2.9 | 3740000 | 1065:23:00 |
| 96 | 2.92 | 3850000 | 1092:40:00 |
| 97 | 2.94 | 3960000 | 1120:22:00 |
| 98 | 2.96 | 4070000 | 1148:27:00 |
| 99 | 2.98 | 4190000 | 1176:57:00 |

### Light Speed Shots

Category: Attack · SDK slug: `light_speed_shots` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 3000000 | 19:59:00 |

### Max Rend Armor Multiplier

Category: Attack · SDK slug: `max_rend_armor_multiplier` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 825 | 200000000000 | 83:19:00 |
| 2 | 850 | 240000000000 | 97:14:00 |
| 3 | 875 | 280010000000 | 111:12:00 |
| 4 | 900 | 320030000000 | 125:13:00 |
| 5 | 925 | 360100000000 | 139:17:00 |
| 6 | 950 | 400230000000 | 153:26:00 |
| 7 | 975 | 440450000000 | 167:40:00 |
| 8 | 1000 | 480810000000 | 181:57:00 |
| 9 | 1025 | 521350000000 | 196:19:00 |
| 10 | 1050 | 562110000000 | 210:46:00 |
| 11 | 1075 | 603150000000 | 225:18:00 |
| 12 | 1100 | 644530000000 | 239:54:00 |
| 13 | 1125 | 686310000000 | 254:36:00 |
| 14 | 1150 | 728550000000 | 269:22:00 |
| 15 | 1175 | 771330000000 | 284:14:00 |
| 16 | 1200 | 814730000000 | 299:11:00 |
| 17 | 1225 | 858820000000 | 314:13:00 |
| 18 | 1250 | 903700000000 | 329:20:00 |
| 19 | 1275 | 949440000000 | 344:33:00 |
| 20 | 1300 | 996160000000 | 359:52:00 |
| 21 | 1325 | 1040000000000 | 375:16:00 |
| 22 | 1350 | 1090000000000 | 390:45:00 |
| 23 | 1375 | 1140000000000 | 406:21:00 |
| 24 | 1400 | 1190000000000 | 422:02:00 |
| 25 | 1425 | 1250000000000 | 437:48:00 |
| 26 | 1450 | 1300000000000 | 453:41:00 |
| 27 | 1475 | 1360000000000 | 469:39:00 |
| 28 | 1500 | 1420000000000 | 485:44:00 |
| 29 | 1525 | 1480000000000 | 501:54:00 |
| 30 | 1550 | 1540000000000 | 518:10:00 |

### Range

Category: Attack · SDK slug: `range` · max level: 80

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 30 | 00:00:14 |
| 2 | 1.04 | 71 | 00:06:24 |
| 3 | 1.06 | 178 | 00:16:24 |
| 4 | 1.08 | 398 | 00:31:32 |
| 5 | 1.1 | 772 | 00:52:45 |
| 6 | 1.12 | 1340 | 01:20:00 |
| 7 | 1.14 | 2120 | 01:56:00 |
| 8 | 1.16 | 3170 | 02:39:00 |
| 9 | 1.18 | 4510 | 03:31:00 |
| 10 | 1.2 | 6170 | 04:32:00 |
| 11 | 1.22 | 8170 | 05:43:00 |
| 12 | 1.24 | 10560 | 07:03:00 |
| 13 | 1.26 | 13350 | 08:34:00 |
| 14 | 1.28 | 16580 | 10:15:00 |
| 15 | 1.3 | 20270 | 12:07:00 |
| 16 | 1.32 | 24440 | 14:10:00 |
| 17 | 1.34 | 29130 | 16:25:00 |
| 18 | 1.36 | 34360 | 18:52:00 |
| 19 | 1.38 | 40160 | 21:31:00 |
| 20 | 1.4 | 46540 | 24:22:00 |
| 21 | 1.42 | 53530 | 27:26:00 |
| 22 | 1.44 | 61160 | 30:44:00 |
| 23 | 1.46 | 69460 | 34:14:00 |
| 24 | 1.48 | 78430 | 37:58:00 |
| 25 | 1.5 | 88120 | 41:56:00 |
| 26 | 1.52 | 98530 | 46:07:00 |
| 27 | 1.54 | 109700 | 50:33:00 |
| 28 | 1.56 | 121650 | 55:13:00 |
| 29 | 1.58 | 134390 | 60:08:00 |
| 30 | 1.6 | 147950 | 65:18:00 |
| 31 | 1.62 | 162350 | 70:43:00 |
| 32 | 1.64 | 177620 | 76:23:00 |
| 33 | 1.66 | 193780 | 82:18:00 |
| 34 | 1.68 | 210830 | 88:30:00 |
| 35 | 1.7 | 228820 | 94:57:00 |
| 36 | 1.72 | 247760 | 101:40:00 |
| 37 | 1.74 | 267660 | 108:40:00 |
| 38 | 1.76 | 288560 | 115:55:00 |
| 39 | 1.78 | 310470 | 123:28:00 |
| 40 | 1.8 | 333400 | 131:17:00 |
| 41 | 1.82 | 357390 | 139:24:00 |
| 42 | 1.84 | 382450 | 147:47:00 |
| 43 | 1.86 | 408600 | 156:28:00 |
| 44 | 1.88 | 435870 | 165:26:00 |
| 45 | 1.9 | 464260 | 174:42:00 |
| 46 | 1.92 | 493810 | 184:15:00 |
| 47 | 1.94 | 524530 | 194:07:00 |
| 48 | 1.96 | 556430 | 204:17:00 |
| 49 | 1.98 | 589550 | 214:45:00 |
| 50 | 2 | 623890 | 225:31:00 |
| 51 | 2.02 | 659490 | 236:37:00 |
| 52 | 2.04 | 696340 | 248:00:00 |
| 53 | 2.06 | 734490 | 259:43:00 |
| 54 | 2.08 | 773940 | 271:45:00 |
| 55 | 2.1 | 814710 | 284:06:00 |
| 56 | 2.12 | 856830 | 296:46:00 |
| 57 | 2.14 | 900300 | 309:46:00 |
| 58 | 2.16 | 945160 | 323:05:00 |
| 59 | 2.18 | 991410 | 336:44:00 |
| 60 | 2.2 | 1040000 | 350:43:00 |
| 61 | 2.22 | 1090000 | 365:03:00 |
| 62 | 2.24 | 1140000 | 379:42:00 |
| 63 | 2.26 | 1190000 | 394:41:00 |
| 64 | 2.28 | 1240000 | 410:01:00 |
| 65 | 2.3 | 1300000 | 425:42:00 |
| 66 | 2.32 | 1360000 | 441:43:00 |
| 67 | 2.34 | 1410000 | 458:05:00 |
| 68 | 2.36 | 1470000 | 474:48:00 |
| 69 | 2.38 | 1530000 | 491:52:00 |
| 70 | 2.4 | 1600000 | 509:17:00 |
| 71 | 2.42 | 1660000 | 527:04:00 |
| 72 | 2.44 | 1730000 | 545:12:00 |
| 73 | 2.46 | 1800000 | 563:41:00 |
| 74 | 2.48 | 1870000 | 582:32:00 |
| 75 | 2.5 | 1940000 | 601:46:00 |
| 76 | 2.52 | 2010000 | 621:20:00 |
| 77 | 2.54 | 2080000 | 641:18:00 |
| 78 | 2.56 | 2160000 | 661:37:00 |
| 79 | 2.58 | 2240000 | 682:18:00 |
| 80 | 2.6 | 2320000 | 703:22:00 |

### Super Crit Chance

Category: Attack · SDK slug: `super_crit_chance` · max level: 50

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.1 | 200000 | 27:46:00 |
| 2 | 0.2 | 401000 | 41:41:00 |
| 3 | 0.3 | 625990 | 55:54:00 |
| 4 | 0.4 | 974770 | 71:24:00 |
| 5 | 0.5 | 1680000 | 89:54:00 |
| 6 | 0.6 | 3130000 | 113:59:00 |
| 7 | 0.7 | 5940000 | 147:10:00 |
| 8 | 0.8 | 10970000 | 193:53:00 |
| 9 | 0.9 | 19360000 | 259:36:00 |
| 10 | 1 | 32540000 | 350:45:00 |
| 11 | 1.1 | 52320000 | 474:50:00 |
| 12 | 1.2 | 80840000 | 640:26:00 |
| 13 | 1.3 | 120670000 | 857:12:00 |
| 14 | 1.4 | 174800000 | 1135:55:00 |
| 15 | 1.5 | 246670000 | 1488:30:00 |
| 16 | 1.6 | 340200000 | 1928:01:00 |
| 17 | 1.7 | 459820000 | 2468:42:00 |
| 18 | 1.8 | 610490000 | 3125:57:00 |
| 19 | 1.9 | 797730000 | 3916:25:00 |
| 20 | 2 | 1030000000 | 4857:55:00 |
| 21 | 2.1 | 1310000000 | 5969:31:00 |
| 22 | 2.2 | 1640000000 | 7271:32:00 |
| 23 | 2.3 | 2040000000 | 8785:32:00 |
| 24 | 2.4 | 2520000000 | 10534:21:00 |
| 25 | 2.5 | 3070000000 | 12542:05:00 |
| 26 | 2.6 | 3720000000 | 14834:10:00 |
| 27 | 2.7 | 4480000000 | 17437:16:00 |
| 28 | 2.8 | 5340000000 | 20379:26:00 |
| 29 | 2.9 | 6340000000 | 23690:01:00 |
| 30 | 3 | 7480000000 | 27399:40:00 |
| 31 | 3.1 | 8700000000 | 31540:26:00 |
| 32 | 3.2 | 10230000000 | 36145:41:00 |
| 33 | 3.3 | 11870000000 | 41250:09:00 |
| 34 | 3.4 | 13720000000 | 46889:56:00 |
| 35 | 3.5 | 15780000000 | 53102:32:00 |
| 36 | 3.6 | 18080000000 | 59926:49:00 |
| 37 | 3.7 | 20640000000 | 67403:04:00 |
| 38 | 3.8 | 23480000000 | 75572:58:00 |
| 39 | 3.9 | 26610000000 | 84479:34:00 |
| 40 | 4 | 30070000000 | 94167:26:00 |
| 41 | 4.1 | 33870000000 | 104682:29:00 |
| 42 | 4.2 | 38030000000 | 116072:04:00 |
| 43 | 4.3 | 42600000000 | 128385:02:00 |
| 44 | 4.4 | 47580000000 | 141671:38:00 |
| 45 | 4.5 | 53000000000 | 155983:36:00 |
| 46 | 4.6 | 58910000000 | 171374:06:00 |
| 47 | 4.7 | 65320000000 | 187897:48:00 |
| 48 | 4.8 | 72260000000 | 205610:52:00 |
| 49 | 4.9 | 79780000000 | 224570:52:00 |
| 50 | 5 | 87900000000 | 244836:58:00 |

### Super Crit Mult

Category: Attack · SDK slug: `super_crit_multi` · max level: 40

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 200000 | 27:46:00 |
| 2 | 1.04 | 401000 | 41:41:00 |
| 3 | 1.06 | 625990 | 55:51:00 |
| 4 | 1.08 | 974770 | 71:01:00 |
| 5 | 1.1 | 1680000 | 88:18:00 |
| 6 | 1.12 | 3130000 | 109:22:00 |
| 7 | 1.14 | 5940000 | 136:18:00 |
| 8 | 1.16 | 10970000 | 171:41:00 |
| 9 | 1.18 | 19360000 | 218:31:00 |
| 10 | 1.2 | 32540000 | 280:21:00 |
| 11 | 1.22 | 52320000 | 361:06:00 |
| 12 | 1.24 | 80840000 | 465:14:00 |
| 13 | 1.26 | 120670000 | 597:38:00 |
| 14 | 1.28 | 174800000 | 763:41:00 |
| 15 | 1.3 | 246670000 | 969:11:00 |
| 16 | 1.32 | 340200000 | 1220:29:00 |
| 17 | 1.34 | 459820000 | 1524:18:00 |
| 18 | 1.36 | 610490000 | 1887:54:00 |
| 19 | 1.38 | 797730000 | 2318:58:00 |
| 20 | 1.4 | 1030000000 | 2825:41:00 |
| 21 | 1.42 | 1310000000 | 3416:39:00 |
| 22 | 1.44 | 1640000000 | 4101:01:00 |
| 23 | 1.46 | 2040000000 | 4888:18:00 |
| 24 | 1.48 | 2520000000 | 5788:34:00 |
| 25 | 1.5 | 3070000000 | 6812:18:00 |
| 26 | 1.52 | 3720000000 | 7970:29:00 |
| 27 | 1.54 | 4480000000 | 9274:31:00 |
| 28 | 1.56 | 5340000000 | 10736:21:00 |
| 29 | 1.58 | 6340000000 | 12368:18:00 |
| 30 | 1.6 | 7480000000 | 14183:14:00 |
| 31 | 1.62 | 8770000000 | 16194:26:00 |
| 32 | 1.64 | 10230000000 | 18415:41:00 |
| 33 | 1.66 | 11870000000 | 20861:11:00 |
| 34 | 1.68 | 13720000000 | 23545:41:00 |
| 35 | 1.7 | 15780000000 | 26484:18:00 |
| 36 | 1.72 | 18080000000 | 29692:42:00 |
| 37 | 1.74 | 20640000000 | 33186:58:00 |
| 38 | 1.76 | 23480000000 | 36983:41:00 |
| 39 | 1.78 | 26610000000 | 41099:51:00 |
| 40 | 1.8 | 30070000000 | 45553:01:00 |

### Death Defy Down

Category: Battle Condition (Durations/Reductions) · SDK slug: `death_defy_down` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 2000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 4000000000000000000 | 44d 19h 37m |
| 3 | 0.03 | 8000000000000000000 | 62d 15h 17m |
| 4 | 0.04 | 16000000000000000000 | 80d 10h 57m |
| 5 | 0.05 | 32000000000000000000 | 98d 6h 36m |
| 6 | 0.06 | 64000000000000000000 | 116d 2h 16m |
| 7 | 0.07 | 128000000000000000000 | 133d 21h 56m |
| 8 | 0.08 | 256000000000000000000 | 151d 17h 35m |
| 9 | 0.09 | 512000000000000000000 | 169d 13h 15m |
| 10 | 0.1 | 1.024e+21 | 187d 8h 55m |

### Enemy Level Skip Reduction

Category: Battle Condition (Durations/Reductions) · SDK slug: `enemy_level_skip_reduction` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 2000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 4000000000000000000 | 44d 19h 37m |
| 3 | 0.03 | 8000000000000000000 | 62d 15h 17m |
| 4 | 0.04 | 16000000000000000000 | 80d 10h 57m |
| 5 | 0.05 | 32000000000000000000 | 98d 6h 36m |
| 6 | 0.06 | 64000000000000000000 | 116d 2h 16m |
| 7 | 0.07 | 128000000000000000000 | 133d 21h 56m |
| 8 | 0.08 | 256000000000000000000 | 151d 17h 35m |
| 9 | 0.09 | 512000000000000000000 | 169d 13h 15m |
| 10 | 0.1 | 1.024e+21 | 187d 8h 55m |

### Energy Shields Down

Category: Battle Condition (Durations/Reductions) · SDK slug: `energy_shields_down` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 2000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 4000000000000000000 | 44d 19h 37m |
| 3 | 0.03 | 8000000000000000000 | 62d 15h 17m |
| 4 | 0.04 | 16000000000000000000 | 80d 10h 57m |
| 5 | 0.05 | 32000000000000000000 | 98d 6h 36m |
| 6 | 0.06 | 64000000000000000000 | 116d 2h 16m |
| 7 | 0.07 | 128000000000000000000 | 133d 21h 56m |
| 8 | 0.08 | 256000000000000000000 | 151d 17h 35m |
| 9 | 0.09 | 512000000000000000000 | 169d 13h 15m |
| 10 | 0.1 | 1.024e+21 | 187d 8h 55m |

### Ultimate Weapon Durations

Category: Battle Condition (Durations/Reductions) · SDK slug: `ultimate_weapon_durations` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 2000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 4000000000000000000 | 44d 19h 37m |
| 3 | 0.03 | 8000000000000000000 | 62d 15h 17m |
| 4 | 0.04 | 16000000000000000000 | 80d 10h 57m |
| 5 | 0.05 | 32000000000000000000 | 98d 6h 36m |
| 6 | 0.06 | 64000000000000000000 | 116d 2h 16m |
| 7 | 0.07 | 128000000000000000000 | 133d 21h 56m |
| 8 | 0.08 | 256000000000000000000 | 151d 17h 35m |
| 9 | 0.09 | 512000000000000000000 | 169d 13h 15m |
| 10 | 0.1 | 1.024e+21 | 187d 8h 55m |

### Basic's Ultimate

Category: Battle Condition (Enemy Ultimates) · SDK slug: `basics_ultimate` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 1500000000000000000 | 37d 19h 9m |
| 3 | 0.03 | 2250000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 3375000000000000000 | 59d 9h 32m |
| 5 | 0.05 | 5062500000000000000 | 70d 4h 43m |
| 6 | 0.06 | 7593750000000000000 | 80d 23h 54m |
| 7 | 0.07 | 11390625000000000000 | 91d 19h 6m |
| 8 | 0.08 | 17085937500000000000 | 102d 14h 17m |
| 9 | 0.09 | 25628906250000000000 | 113d 9h 28m |
| 10 | 0.1 | 38443359380000000000 | 124d 4h 40m |

### Boss's Ultimate

Category: Battle Condition (Enemy Ultimates) · SDK slug: `bosss_ultimate` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 1500000000000000000 | 37d 19h 9m |
| 3 | 0.03 | 2250000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 3375000000000000000 | 59d 9h 32m |
| 5 | 0.05 | 5062500000000000000 | 70d 4h 43m |
| 6 | 0.06 | 7593750000000000000 | 80d 23h 54m |
| 7 | 0.07 | 11390625000000000000 | 91d 19h 6m |
| 8 | 0.08 | 17085937500000000000 | 102d 14h 17m |
| 9 | 0.09 | 25628906250000000000 | 113d 9h 28m |
| 10 | 0.1 | 38443359380000000000 | 124d 4h 40m |

### Fast's Ultimate

Category: Battle Condition (Enemy Ultimates) · SDK slug: `fasts_ultimate` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 1500000000000000000 | 37d 19h 9m |
| 3 | 0.03 | 2250000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 3375000000000000000 | 59d 9h 32m |
| 5 | 0.05 | 5062500000000000000 | 70d 4h 43m |
| 6 | 0.06 | 7593750000000000000 | 80d 23h 54m |
| 7 | 0.07 | 11390625000000000000 | 91d 19h 6m |
| 8 | 0.08 | 17085937500000000000 | 102d 14h 17m |
| 9 | 0.09 | 25628906250000000000 | 113d 9h 28m |
| 10 | 0.1 | 38443359380000000000 | 124d 4h 40m |

### Protector's Ultimate

Category: Battle Condition (Enemy Ultimates) · SDK slug: `protectors_ultimate` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 1500000000000000000 | 37d 19h 9m |
| 3 | 0.03 | 2250000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 3375000000000000000 | 59d 9h 32m |
| 5 | 0.05 | 5062500000000000000 | 70d 4h 43m |
| 6 | 0.06 | 7593750000000000000 | 80d 23h 54m |
| 7 | 0.07 | 11390625000000000000 | 91d 19h 6m |
| 8 | 0.08 | 17085937500000000000 | 102d 14h 17m |
| 9 | 0.09 | 25628906250000000000 | 113d 9h 28m |
| 10 | 0.1 | 38443359380000000000 | 124d 4h 40m |

### Ranged Ultimate

Category: Battle Condition (Enemy Ultimates) · SDK slug: `ranged_ultimate` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 1500000000000000000 | 37d 19h 9m |
| 3 | 0.03 | 2250000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 3375000000000000000 | 59d 9h 32m |
| 5 | 0.05 | 5062500000000000000 | 70d 4h 43m |
| 6 | 0.06 | 7593750000000000000 | 80d 23h 54m |
| 7 | 0.07 | 11390625000000000000 | 91d 19h 6m |
| 8 | 0.08 | 17085937500000000000 | 102d 14h 17m |
| 9 | 0.09 | 25628906250000000000 | 113d 9h 28m |
| 10 | 0.1 | 38443359380000000000 | 124d 4h 40m |

### Tank's Ultimate

Category: Battle Condition (Enemy Ultimates) · SDK slug: `tanks_ultimate` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000000 | 26d 23h 58m |
| 2 | 0.02 | 1500000000000000000 | 37d 19h 9m |
| 3 | 0.03 | 2250000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 3375000000000000000 | 59d 9h 32m |
| 5 | 0.05 | 5062500000000000000 | 70d 4h 43m |
| 6 | 0.06 | 7593750000000000000 | 80d 23h 54m |
| 7 | 0.07 | 11390625000000000000 | 91d 19h 6m |
| 8 | 0.08 | 17085937500000000000 | 102d 14h 17m |
| 9 | 0.09 | 25628906250000000000 | 113d 9h 28m |
| 10 | 0.1 | 38443359380000000000 | 124d 4h 40m |

### Armored Enemies

Category: Battle Condition (Enemy/Spawn Buffs) · SDK slug: `armored_enemies` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 500000000000000000 | 16d 4h 46m |
| 2 | 0.02 | 1000000000000000000 | 32d 9h 33m |
| 3 | 0.03 | 1500000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 2000000000000000000 | 64d 19h 7m |
| 5 | 0.05 | 2500000000000000000 | 80d 23h 54m |
| 6 | 0.06 | 3000000000000000000 | 97d 4h 41m |
| 7 | 0.07 | 3500000000000000000 | 113d 9h 28m |
| 8 | 0.08 | 4000000000000000000 | 129d 14h 15m |
| 9 | 0.09 | 4500000000000000000 | 145d 19h 2m |
| 10 | 0.1 | 5000000000000000000 | 161d 23h 49m |
| 11 | 0.11 | 5500000000000000000 | 178d 4h 36m |
| 12 | 0.12 | 6000000000000000000 | 194d 9h 23m |
| 13 | 0.13 | 6500000000000000000 | 210d 14h 10m |
| 14 | 0.14 | 7000000000000000000 | 226d 18h 57m |
| 15 | 0.15 | 7500000000000000000 | 242d 23h 44m |
| 16 | 0.16 | 8000000000000000000 | 259d 4h 31m |
| 17 | 0.17 | 8500000000000000000 | 275d 9h 18m |
| 18 | 0.18 | 9000000000000000000 | 291d 14h 5m |
| 19 | 0.19 | 9500000000000000000 | 307d 18h 52m |
| 20 | 0.2 | 10000000000000000000 | 323d 23h 39m |

### Enemy Attack Speed

Category: Battle Condition (Enemy/Spawn Buffs) · SDK slug: `enemy_attack_speed` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 500000000000000000 | 16d 4h 46m |
| 2 | 0.02 | 1000000000000000000 | 32d 9h 33m |
| 3 | 0.03 | 1500000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 2000000000000000000 | 64d 19h 7m |
| 5 | 0.05 | 2500000000000000000 | 80d 23h 54m |
| 6 | 0.06 | 3000000000000000000 | 97d 4h 41m |
| 7 | 0.07 | 3500000000000000000 | 113d 9h 28m |
| 8 | 0.08 | 4000000000000000000 | 129d 14h 15m |
| 9 | 0.09 | 4500000000000000000 | 145d 19h 2m |
| 10 | 0.1 | 5000000000000000000 | 161d 23h 49m |
| 11 | 0.11 | 5500000000000000000 | 178d 4h 36m |
| 12 | 0.12 | 6000000000000000000 | 194d 9h 23m |
| 13 | 0.13 | 6500000000000000000 | 210d 14h 10m |
| 14 | 0.14 | 7000000000000000000 | 226d 18h 57m |
| 15 | 0.15 | 7500000000000000000 | 242d 23h 44m |
| 16 | 0.16 | 8000000000000000000 | 259d 4h 31m |
| 17 | 0.17 | 8500000000000000000 | 275d 9h 18m |
| 18 | 0.18 | 9000000000000000000 | 291d 14h 5m |
| 19 | 0.19 | 9500000000000000000 | 307d 18h 52m |
| 20 | 0.2 | 10000000000000000000 | 323d 23h 39m |

### Enemy Speed

Category: Battle Condition (Enemy/Spawn Buffs) · SDK slug: `enemy_speed` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 500000000000000000 | 16d 4h 46m |
| 2 | 0.02 | 1000000000000000000 | 32d 9h 33m |
| 3 | 0.03 | 1500000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 2000000000000000000 | 64d 19h 7m |
| 5 | 0.05 | 2500000000000000000 | 80d 23h 54m |
| 6 | 0.06 | 3000000000000000000 | 97d 4h 41m |
| 7 | 0.07 | 3500000000000000000 | 113d 9h 28m |
| 8 | 0.08 | 4000000000000000000 | 129d 14h 15m |
| 9 | 0.09 | 4500000000000000000 | 145d 19h 2m |
| 10 | 0.1 | 5000000000000000000 | 161d 23h 49m |
| 11 | 0.11 | 5500000000000000000 | 178d 4h 36m |
| 12 | 0.12 | 6000000000000000000 | 194d 9h 23m |
| 13 | 0.13 | 6500000000000000000 | 210d 14h 10m |
| 14 | 0.14 | 7000000000000000000 | 226d 18h 57m |
| 15 | 0.15 | 7500000000000000000 | 242d 23h 44m |
| 16 | 0.16 | 8000000000000000000 | 259d 4h 31m |
| 17 | 0.17 | 8500000000000000000 | 275d 9h 18m |
| 18 | 0.18 | 9000000000000000000 | 291d 14h 5m |
| 19 | 0.19 | 9500000000000000000 | 307d 18h 52m |
| 20 | 0.2 | 10000000000000000000 | 323d 23h 39m |

### More Enemies

Category: Battle Condition (Enemy/Spawn Buffs) · SDK slug: `more_enemies` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 500000000000000000 | 16d 4h 46m |
| 2 | 0.02 | 1000000000000000000 | 32d 9h 33m |
| 3 | 0.03 | 1500000000000000000 | 48d 14h 20m |
| 4 | 0.04 | 2000000000000000000 | 64d 19h 7m |
| 5 | 0.05 | 2500000000000000000 | 80d 23h 54m |
| 6 | 0.06 | 3000000000000000000 | 97d 4h 41m |
| 7 | 0.07 | 3500000000000000000 | 113d 9h 28m |
| 8 | 0.08 | 4000000000000000000 | 129d 14h 15m |
| 9 | 0.09 | 4500000000000000000 | 145d 19h 2m |
| 10 | 0.1 | 5000000000000000000 | 161d 23h 49m |
| 11 | 0.11 | 5500000000000000000 | 178d 4h 36m |
| 12 | 0.12 | 6000000000000000000 | 194d 9h 23m |
| 13 | 0.13 | 6500000000000000000 | 210d 14h 10m |
| 14 | 0.14 | 7000000000000000000 | 226d 18h 57m |
| 15 | 0.15 | 7500000000000000000 | 242d 23h 44m |
| 16 | 0.16 | 8000000000000000000 | 259d 4h 31m |
| 17 | 0.17 | 8500000000000000000 | 275d 9h 18m |
| 18 | 0.18 | 9000000000000000000 | 291d 14h 5m |
| 19 | 0.19 | 9500000000000000000 | 307d 18h 52m |
| 20 | 0.2 | 10000000000000000000 | 323d 23h 39m |

### Death Ray Resistance

Category: Battle Condition (Resistances) · SDK slug: `death_ray_resistance` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 200000000000000000 | 13d 11h 59m |
| 2 | 0.02 | 400000000000000000 | 26d 23h 58m |
| 3 | 0.03 | 600000000000000100 | 40d 11h 57m |
| 4 | 0.04 | 800000000000000000 | 53d 23h 56m |
| 5 | 0.05 | 1000000000000000000 | 67d 11h 55m |
| 6 | 0.06 | 1200000000000000300 | 80d 23h 54m |
| 7 | 0.07 | 1400000000000000300 | 94d 11h 53m |
| 8 | 0.08 | 1600000000000000000 | 107d 23h 53m |
| 9 | 0.09 | 1800000000000000000 | 121d 11h 52m |
| 10 | 0.1 | 2000000000000000000 | 134d 23h 51m |
| 11 | 0.11 | 2200000000000000300 | 148d 11h 50m |
| 12 | 0.12 | 2400000000000000500 | 161d 23h 49m |
| 13 | 0.13 | 2600000000000000000 | 175d 11h 48m |
| 14 | 0.14 | 2800000000000000500 | 188d 23h 47m |
| 15 | 0.15 | 3000000000000000000 | 202d 11h 47m |
| 16 | 0.16 | 3200000000000000000 | 215d 23h 46m |
| 17 | 0.17 | 3400000000000000500 | 229d 11h 45m |
| 18 | 0.18 | 3600000000000000000 | 242d 23h 44m |
| 19 | 0.19 | 3800000000000000500 | 256d 11h 43m |
| 20 | 0.2 | 4000000000000000000 | 269d 23h 42m |

### Knockback Resistance

Category: Battle Condition (Resistances) · SDK slug: `knockback_resistance` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 200000000000000000 | 13d 11h 59m |
| 2 | 0.02 | 400000000000000000 | 26d 23h 58m |
| 3 | 0.03 | 600000000000000100 | 40d 11h 57m |
| 4 | 0.04 | 800000000000000000 | 53d 23h 56m |
| 5 | 0.05 | 1000000000000000000 | 67d 11h 55m |
| 6 | 0.06 | 1200000000000000300 | 80d 23h 54m |
| 7 | 0.07 | 1400000000000000300 | 94d 11h 53m |
| 8 | 0.08 | 1600000000000000000 | 107d 23h 53m |
| 9 | 0.09 | 1800000000000000000 | 121d 11h 52m |
| 10 | 0.1 | 2000000000000000000 | 134d 23h 51m |
| 11 | 0.11 | 2200000000000000300 | 148d 11h 50m |
| 12 | 0.12 | 2400000000000000500 | 161d 23h 49m |
| 13 | 0.13 | 2600000000000000000 | 175d 11h 48m |
| 14 | 0.14 | 2800000000000000500 | 188d 23h 47m |
| 15 | 0.15 | 3000000000000000000 | 202d 11h 47m |
| 16 | 0.16 | 3200000000000000000 | 215d 23h 46m |
| 17 | 0.17 | 3400000000000000500 | 229d 11h 45m |
| 18 | 0.18 | 3600000000000000000 | 242d 23h 44m |
| 19 | 0.19 | 3800000000000000500 | 256d 11h 43m |
| 20 | 0.2 | 4000000000000000000 | 269d 23h 42m |

### Orb Resistance

Category: Battle Condition (Resistances) · SDK slug: `orb_resistance` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 200000000000000000 | 13d 11h 59m |
| 2 | 0.02 | 400000000000000000 | 26d 23h 58m |
| 3 | 0.03 | 600000000000000100 | 40d 11h 57m |
| 4 | 0.04 | 800000000000000000 | 53d 23h 56m |
| 5 | 0.05 | 1000000000000000000 | 67d 11h 55m |
| 6 | 0.06 | 1200000000000000300 | 80d 23h 54m |
| 7 | 0.07 | 1400000000000000300 | 94d 11h 53m |
| 8 | 0.08 | 1600000000000000000 | 107d 23h 53m |
| 9 | 0.09 | 1800000000000000000 | 121d 11h 52m |
| 10 | 0.1 | 2000000000000000000 | 134d 23h 51m |
| 11 | 0.11 | 2200000000000000300 | 148d 11h 50m |
| 12 | 0.12 | 2400000000000000500 | 161d 23h 49m |
| 13 | 0.13 | 2600000000000000000 | 175d 11h 48m |
| 14 | 0.14 | 2800000000000000500 | 188d 23h 47m |
| 15 | 0.15 | 3000000000000000000 | 202d 11h 47m |
| 16 | 0.16 | 3200000000000000000 | 215d 23h 46m |
| 17 | 0.17 | 3400000000000000500 | 229d 11h 45m |
| 18 | 0.18 | 3600000000000000000 | 242d 23h 44m |
| 19 | 0.19 | 3800000000000000500 | 256d 11h 43m |
| 20 | 0.2 | 4000000000000000000 | 269d 23h 42m |

### Plasma Cannon Resistance

Category: Battle Condition (Resistances) · SDK slug: `plasma_cannon_resistance` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 200000000000000000 | 13d 11h 59m |
| 2 | 0.02 | 400000000000000000 | 26d 23h 58m |
| 3 | 0.03 | 600000000000000100 | 40d 11h 57m |
| 4 | 0.04 | 800000000000000000 | 53d 23h 56m |
| 5 | 0.05 | 1000000000000000000 | 67d 11h 55m |
| 6 | 0.06 | 1200000000000000300 | 80d 23h 54m |
| 7 | 0.07 | 1400000000000000300 | 94d 11h 53m |
| 8 | 0.08 | 1600000000000000000 | 107d 23h 53m |
| 9 | 0.09 | 1800000000000000000 | 121d 11h 52m |
| 10 | 0.1 | 2000000000000000000 | 134d 23h 51m |
| 11 | 0.11 | 2200000000000000300 | 148d 11h 50m |
| 12 | 0.12 | 2400000000000000500 | 161d 23h 49m |
| 13 | 0.13 | 2600000000000000000 | 175d 11h 48m |
| 14 | 0.14 | 2800000000000000500 | 188d 23h 47m |
| 15 | 0.15 | 3000000000000000000 | 202d 11h 47m |
| 16 | 0.16 | 3200000000000000000 | 215d 23h 46m |
| 17 | 0.17 | 3400000000000000500 | 229d 11h 45m |
| 18 | 0.18 | 3600000000000000000 | 242d 23h 44m |
| 19 | 0.19 | 3800000000000000500 | 256d 11h 43m |
| 20 | 0.2 | 4000000000000000000 | 269d 23h 42m |

### Thorns Resistance

Category: Battle Condition (Resistances) · SDK slug: `thorns_resistance` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 200000000000000000 | 13d 11h 59m |
| 2 | 0.02 | 400000000000000000 | 26d 23h 58m |
| 3 | 0.03 | 600000000000000100 | 40d 11h 57m |
| 4 | 0.04 | 800000000000000000 | 53d 23h 56m |
| 5 | 0.05 | 1000000000000000000 | 67d 11h 55m |
| 6 | 0.06 | 1200000000000000300 | 80d 23h 54m |
| 7 | 0.07 | 1400000000000000300 | 94d 11h 53m |
| 8 | 0.08 | 1600000000000000000 | 107d 23h 53m |
| 9 | 0.09 | 1800000000000000000 | 121d 11h 52m |
| 10 | 0.1 | 2000000000000000000 | 134d 23h 51m |
| 11 | 0.11 | 2200000000000000300 | 148d 11h 50m |
| 12 | 0.12 | 2400000000000000500 | 161d 23h 49m |
| 13 | 0.13 | 2600000000000000000 | 175d 11h 48m |
| 14 | 0.14 | 2800000000000000500 | 188d 23h 47m |
| 15 | 0.15 | 3000000000000000000 | 202d 11h 47m |
| 16 | 0.16 | 3200000000000000000 | 215d 23h 46m |
| 17 | 0.17 | 3400000000000000500 | 229d 11h 45m |
| 18 | 0.18 | 3600000000000000000 | 242d 23h 44m |
| 19 | 0.19 | 3800000000000000500 | 256d 11h 43m |
| 20 | 0.2 | 4000000000000000000 | 269d 23h 42m |

### Amplify Bot - Cooldown

Category: Bots · SDK slug: `amp_bot_cooldown` · max level: 25

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 30000000 | 38:53:00 |
| 2 | 2 | 60050000 | 47:14:00 |
| 3 | 3 | 91600000 | 55:47:00 |
| 4 | 4 | 132150000 | 64:54:00 |
| 5 | 5 | 201200000 | 75:04:00 |
| 6 | 6 | 336250000 | 86:56:00 |
| 7 | 7 | 598800000 | 101:11:00 |
| 8 | 8 | 1080000000 | 118:39:00 |
| 9 | 9 | 1910000000 | 140:13:00 |
| 10 | 10 | 3250000000 | 166:51:00 |
| 11 | 11 | 5330000000 | 199:37:00 |
| 12 | 12 | 8410000000 | 239:39:00 |
| 13 | 13 | 12830000000 | 288:06:00 |
| 14 | 14 | 18980000000 | 346:17:00 |
| 15 | 15 | 27340000000 | 415:29:00 |
| 16 | 16 | 38450000000 | 497:06:00 |
| 17 | 17 | 52940000000 | 592:35:00 |
| 18 | 18 | 71530000000 | 703:26:00 |
| 19 | 19 | 95050000000 | 831:14:00 |
| 20 | 20 | 124400000000 | 977:36:00 |
| 21 | 21 | 160630000000 | 1144:12:17 |
| 22 | 22 | 204870000000 | 1332:46:20 |
| 23 | 23 | 258370000000 | 1545:05:30 |
| 24 | 24 | 322540000000 | 1782:59:54 |
| 25 | 25 | 398880000000 | 2048:22:39 |

### Amplify Bot - Duration

Category: Bots · SDK slug: `amp_bot_duration` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.5 | 100000000000 | 200:00:00 |
| 2 | 1 | 150000000000 | 230:00:00 |
| 3 | 1.5 | 225000000000 | 264:30:00 |
| 4 | 2 | 337500000000 | 304:10:29 |
| 5 | 2.5 | 506250000000 | 349:48:04 |
| 6 | 3 | 759380000000 | 402:16:16 |
| 7 | 3.5 | 1140000000000 | 462:36:43 |
| 8 | 4 | 1710000000000 | 532:00:13 |
| 9 | 4.5 | 2560000000000 | 611:48:15 |
| 10 | 5 | 3840000000000 | 703:34:30 |
| 11 | 5.5 | 5770000000000 | 809:06:40 |
| 12 | 6 | 8650000000000 | 930:28:41 |
| 13 | 6.5 | 12970000000000 | 1070:02:58 |
| 14 | 7 | 19460000000000 | 1230:33:25 |
| 15 | 7.5 | 29190000000000 | 1415:08:26 |
| 16 | 8 | 43790000000000 | 1627:24:42 |
| 17 | 8.5 | 65680000000000 | 1871:31:24 |
| 18 | 9 | 98530000000000 | 2152:15:06 |
| 19 | 9.5 | 147790000000000 | 2475:05:22 |
| 20 | 10 | 221680000000000 | 2846:21:10 |

### Bot Bot - Cooldown

Category: Bots · SDK slug: `bot_bot_cooldown` · max level: 25

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 30000000 | 38:53:00 |
| 2 | 2 | 60050000 | 47:14:00 |
| 3 | 3 | 91600000 | 55:47:00 |
| 4 | 4 | 132150000 | 64:54:00 |
| 5 | 5 | 201200000 | 75:04:00 |
| 6 | 6 | 336250000 | 86:56:00 |
| 7 | 7 | 598800000 | 101:11:00 |
| 8 | 8 | 1080000000 | 118:39:00 |
| 9 | 9 | 1910000000 | 140:13:00 |
| 10 | 10 | 3250000000 | 166:51:00 |
| 11 | 11 | 5330000000 | 199:37:00 |
| 12 | 12 | 8410000000 | 239:39:00 |
| 13 | 13 | 12830000000 | 288:06:00 |
| 14 | 14 | 18980000000 | 346:17:00 |
| 15 | 15 | 27340000000 | 415:29:00 |
| 16 | 16 | 38450000000 | 497:06:00 |
| 17 | 17 | 52940000000 | 592:35:00 |
| 18 | 18 | 71530000000 | 703:26:00 |
| 19 | 19 | 95050000000 | 831:14:00 |
| 20 | 20 | 124400000000 | 977:36:00 |
| 21 | 21 | 160630000000 | 1144:12:17 |
| 22 | 22 | 204870000000 | 1332:46:20 |
| 23 | 23 | 258370000000 | 1545:05:30 |
| 24 | 24 | 322540000000 | 1782:59:54 |
| 25 | 25 | 398880000000 | 2048:22:39 |

### Bot Bot - Duration

Category: Bots · SDK slug: `bot_bot_duration` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.5 | 100000000000 | 200:00:00 |
| 2 | 1 | 150000000000 | 230:00:00 |
| 3 | 1.5 | 225000000000 | 264:30:00 |
| 4 | 2 | 337500000000 | 304:10:29 |
| 5 | 2.5 | 506250000000 | 349:48:04 |
| 6 | 3 | 759380000000 | 402:16:16 |
| 7 | 3.5 | 1140000000000 | 462:36:43 |
| 8 | 4 | 1710000000000 | 532:00:13 |
| 9 | 4.5 | 2560000000000 | 611:48:15 |
| 10 | 5 | 3840000000000 | 703:34:30 |
| 11 | 5.5 | 5770000000000 | 809:06:40 |
| 12 | 6 | 8650000000000 | 930:28:41 |
| 13 | 6.5 | 12970000000000 | 1070:02:58 |
| 14 | 7 | 19460000000000 | 1230:33:25 |
| 15 | 7.5 | 29190000000000 | 1415:08:26 |
| 16 | 8 | 43790000000000 | 1627:24:42 |
| 17 | 8.5 | 65680000000000 | 1871:31:24 |
| 18 | 9 | 98530000000000 | 2152:15:06 |
| 19 | 9.5 | 147790000000000 | 2475:05:22 |
| 20 | 10 | 221680000000000 | 2846:21:10 |

### Flame Bot - Burn Stack

Category: Bots · SDK slug: `flame_bot_burn_stack` · max level: 5

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 3 | 43000000000000 | 1095:00:00 |
| 2 | 4 | 64500000000000 | 1259:15:00 |
| 3 | 5 | 96750000000000 | 1448:08:14 |
| 4 | 6 | 145130000000000 | 1665:21:28 |
| 5 | 7 | 217690000000000 | 1915:09:41 |

### Flame Bot - Cooldown

Category: Bots · SDK slug: `flame_bot_cooldown` · max level: 25

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 30000000 | 38:53:00 |
| 2 | 2 | 60050000 | 47:14:00 |
| 3 | 3 | 91600000 | 55:47:00 |
| 4 | 4 | 132150000 | 64:54:00 |
| 5 | 5 | 201200000 | 75:04:00 |
| 6 | 6 | 336250000 | 86:56:00 |
| 7 | 7 | 598800000 | 101:11:00 |
| 8 | 8 | 1080000000 | 118:39:00 |
| 9 | 9 | 1910000000 | 140:13:00 |
| 10 | 10 | 3250000000 | 166:51:00 |
| 11 | 11 | 5330000000 | 199:37:00 |
| 12 | 12 | 8410000000 | 239:39:00 |
| 13 | 13 | 12830000000 | 288:06:00 |
| 14 | 14 | 18980000000 | 346:17:00 |
| 15 | 15 | 27340000000 | 415:29:00 |
| 16 | 16 | 38450000000 | 497:06:00 |
| 17 | 17 | 52940000000 | 592:35:00 |
| 18 | 18 | 71530000000 | 703:26:00 |
| 19 | 19 | 95050000000 | 831:14:00 |
| 20 | 20 | 124400000000 | 977:36:00 |
| 21 | 21 | 160630000000 | 1144:12:17.000 |
| 22 | 22 | 204870000000 | 1332:46:20.000 |
| 23 | 23 | 258370000000 | 1545:05:30.000 |
| 24 | 24 | 322540000000 | 1782:59:54.000 |
| 25 | 25 | 398880000000 | 2048:22:39.000 |

### Golden Bot - Cooldown

Category: Bots · SDK slug: `gold_bot_cooldown` · max level: 25

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 30000000 | 38:53:00 |
| 2 | 2 | 60050000 | 47:14:00 |
| 3 | 3 | 91600000 | 55:47:00 |
| 4 | 4 | 132150000 | 64:54:00 |
| 5 | 5 | 201200000 | 75:04:00 |
| 6 | 6 | 336250000 | 86:56:00 |
| 7 | 7 | 598800000 | 101:11:00 |
| 8 | 8 | 1080000000 | 118:39:00 |
| 9 | 9 | 1910000000 | 140:13:00 |
| 10 | 10 | 3250000000 | 166:51:00 |
| 11 | 11 | 5330000000 | 199:37:00 |
| 12 | 12 | 8410000000 | 239:39:00 |
| 13 | 13 | 12830000000 | 288:06:00 |
| 14 | 14 | 18980000000 | 346:17:00 |
| 15 | 15 | 27340000000 | 415:29:00 |
| 16 | 16 | 38450000000 | 497:06:00 |
| 17 | 17 | 52940000000 | 592:35:00 |
| 18 | 18 | 71530000000 | 703:26:00 |
| 19 | 19 | 95050000000 | 831:14:00 |
| 20 | 20 | 124400000000 | 977:36:00 |
| 21 | 21 | 160630000000 | 1144:12:17.000 |
| 22 | 22 | 204870000000 | 1332:46:20.000 |
| 23 | 23 | 258370000000 | 1545:05:30.000 |
| 24 | 24 | 322540000000 | 1782:59:54.000 |
| 25 | 25 | 398880000000 | 2048:22:39.000 |

### Golden Bot - Duration

Category: Bots · SDK slug: `gold_bot_duration` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.5 | 100000000000 | 200:00:00 |
| 2 | 1 | 150000000000 | 230:00:00 |
| 3 | 1.5 | 225000000000 | 264:30:00 |
| 4 | 2 | 337500000000 | 304:10:29 |
| 5 | 2.5 | 506250000000 | 349:48:04 |
| 6 | 3 | 759380000000 | 402:16:16 |
| 7 | 3.5 | 1140000000000 | 462:36:43 |
| 8 | 4 | 1710000000000 | 532:00:13 |
| 9 | 4.5 | 2560000000000 | 611:48:15 |
| 10 | 5 | 3840000000000 | 703:34:30 |
| 11 | 5.5 | 5770000000000 | 809:06:40 |
| 12 | 6 | 8650000000000 | 930:28:41 |
| 13 | 6.5 | 12970000000000 | 1070:02:58 |
| 14 | 7 | 19460000000000 | 1230:33:25 |
| 15 | 7.5 | 29190000000000 | 1415:08:26 |
| 16 | 8 | 43790000000000 | 1627:24:42 |
| 17 | 8.5 | 65680000000000 | 1871:31:24 |
| 18 | 9 | 98530000000000 | 2152:15:06 |
| 19 | 9.5 | 147790000000000 | 2475:05:22 |
| 20 | 10 | 221680000000000 | 2846:21:10 |

### Thunder Bot - Cooldown

Category: Bots · SDK slug: `thunder_bot_cooldown` · max level: 25

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 30000000 | 38:53:00 |
| 2 | 2 | 60050000 | 47:14:00 |
| 3 | 3 | 91600000 | 55:47:00 |
| 4 | 4 | 132150000 | 64:54:00 |
| 5 | 5 | 201200000 | 75:04:00 |
| 6 | 6 | 336250000 | 86:56:00 |
| 7 | 7 | 598800000 | 101:11:00 |
| 8 | 8 | 1080000000 | 118:39:00 |
| 9 | 9 | 1910000000 | 140:13:00 |
| 10 | 10 | 3250000000 | 166:51:00 |
| 11 | 11 | 5330000000 | 199:37:00 |
| 12 | 12 | 8410000000 | 239:39:00 |
| 13 | 13 | 12830000000 | 288:06:00 |
| 14 | 14 | 18980000000 | 346:17:00 |
| 15 | 15 | 27340000000 | 415:29:00 |
| 16 | 16 | 38450000000 | 497:06:00 |
| 17 | 17 | 52940000000 | 592:35:00 |
| 18 | 18 | 71530000000 | 703:26:00 |
| 19 | 19 | 95050000000 | 831:14:00 |
| 20 | 20 | 124400000000 | 977:36:00 |
| 21 | 21 | 160630000000 | 1144:12:17.000 |
| 22 | 22 | 204870000000 | 1332:46:20.000 |
| 23 | 23 | 258370000000 | 1545:05:30.000 |
| 24 | 24 | 322540000000 | 1782:59:54.000 |
| 25 | 25 | 398880000000 | 2048:22:39.000 |

### Thunder Bot - Linger Time

Category: Bots · SDK slug: `thunder_bot_linger_time` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 3.5 | 100000000000 | 200:00:00 |
| 2 | 4 | 150000000000 | 230:00:00 |
| 3 | 4.5 | 225000000000 | 264:30:00 |
| 4 | 5 | 337500000000 | 304:10:29 |
| 5 | 5.5 | 506250000000 | 349:48:04 |
| 6 | 6 | 759380000000 | 402:16:16 |
| 7 | 6.5 | 1140000000000 | 462:36:43 |
| 8 | 7 | 1710000000000 | 532:00:13 |
| 9 | 7.5 | 2560000000000 | 611:48:15 |
| 10 | 8 | 3840000000000 | 703:34:30 |
| 11 | 8.5 | 5770000000000 | 809:06:40 |
| 12 | 9 | 8650000000000 | 930:28:41 |
| 13 | 9.5 | 12970000000000 | 1070:02:58 |
| 14 | 10 | 19460000000000 | 1230:33:25 |
| 15 | 10.5 | 29190000000000 | 1415:08:26 |
| 16 | 11 | 43790000000000 | 1627:24:42 |
| 17 | 11.5 | 65680000000000 | 1871:31:24 |
| 18 | 12 | 98530000000000 | 2152:15:06 |
| 19 | 12.5 | 147790000000000 | 2475:05:22 |
| 20 | 13 | 221680000000000 | 2846:21:10 |

### Area of Effect Mastery

Category: Card Mastery · SDK slug: `area_of_effect_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 5 | 1100000000000000 | 500:00:00 |
| 2 | 7.5 | 1300000000000000 | 750:00:00 |
| 3 | 10 | 2000000000000000 | 1000:00:00 |
| 4 | 12.5 | 3400000000000000 | 1250:00:00 |
| 5 | 15 | 5600000000000000 | 1500:00:00 |
| 6 | 17.5 | 7700000000000000 | 1750:00:00 |
| 7 | 20 | 9100000000000000 | 2000:00:00 |
| 8 | 22.5 | 9800000000000000 | 2250:00:00 |
| 9 | 25 | 10000000000000000 | 2500:00:00 |

### Attack Speed Mastery

Category: Card Mastery · SDK slug: `attack_speed_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.06 | 1100000000000000 | 500:00:00 |
| 2 | 1.09 | 1300000000000000 | 750:00:00 |
| 3 | 1.12 | 2000000000000000 | 1000:00:00 |
| 4 | 1.15 | 3400000000000000 | 1250:00:00 |
| 5 | 1.18 | 5600000000000000 | 1500:00:00 |
| 6 | 1.21 | 7700000000000000 | 1750:00:00 |
| 7 | 1.24 | 9100000000000000 | 2000:00:00 |
| 8 | 1.27 | 9800000000000000 | 2250:00:00 |
| 9 | 1.3 | 10000000000000000 | 2500:00:00 |

### Berzerker Mastery

Category: Card Mastery · SDK slug: `berserker_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 60 | 1100000000000000 | 500:00:00 |
| 2 | 90 | 1300000000000000 | 750:00:00 |
| 3 | 120 | 2000000000000000 | 1000:00:00 |
| 4 | 150 | 3400000000000000 | 1250:00:00 |
| 5 | 180 | 5600000000000000 | 1500:00:00 |
| 6 | 210 | 7700000000000000 | 1750:00:00 |
| 7 | 240 | 9100000000000000 | 2000:00:00 |
| 8 | 270 | 9800000000000000 | 2250:00:00 |
| 9 | 300 | 10000000000000000 | 2500:00:00 |

### Cash Mastery

Category: Card Mastery · SDK slug: `cash_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.8 | 1100000000000000 | 500:00:00 |
| 2 | 1.2 | 1300000000000000 | 750:00:00 |
| 3 | 1.6 | 2000000000000000 | 1000:00:00 |
| 4 | 2 | 3400000000000000 | 1250:00:00 |
| 5 | 2.24 | 5600000000000000 | 1500:00:00 |
| 6 | 2.8 | 7700000000000000 | 1750:00:00 |
| 7 | 3.2 | 9100000000000000 | 2000:00:00 |
| 8 | 3.6 | 9800000000000000 | 2250:00:00 |
| 9 | 4 | 10000000000000000 | 2500:00:00 |

### Cells Mastery

Category: Card Mastery · SDK slug: `cells_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.08 | 1100000000000000 | 500:00:00 |
| 2 | 1.11 | 1300000000000000 | 750:00:00 |
| 3 | 1.14 | 2000000000000000 | 1000:00:00 |
| 4 | 1.17 | 3400000000000000 | 1250:00:00 |
| 5 | 1.2 | 5600000000000000 | 1500:00:00 |
| 6 | 1.23 | 7700000000000000 | 1750:00:00 |
| 7 | 1.26 | 9100000000000000 | 2000:00:00 |
| 8 | 1.29 | 9800000000000000 | 2250:00:00 |
| 9 | 1.32 | 10000000000000000 | 2500:00:00 |

### Coins Mastery

Category: Card Mastery · SDK slug: `coins_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.06 | 1100000000000000 | 500:00:00 |
| 2 | 1.09 | 1300000000000000 | 750:00:00 |
| 3 | 1.12 | 2000000000000000 | 1000:00:00 |
| 4 | 1.15 | 3400000000000000 | 1250:00:00 |
| 5 | 1.18 | 5600000000000000 | 1500:00:00 |
| 6 | 1.21 | 7700000000000000 | 1750:00:00 |
| 7 | 1.24 | 9100000000000000 | 2000:00:00 |
| 8 | 1.27 | 9800000000000000 | 2250:00:00 |
| 9 | 1.3 | 10000000000000000 | 2500:00:00 |

### Critical Chance Mastery

Category: Card Mastery · SDK slug: `critical_chance_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 2 | 1100000000000000 | 500:00:00 |
| 2 | 3 | 1300000000000000 | 750:00:00 |
| 3 | 4 | 2000000000000000 | 1000:00:00 |
| 4 | 5 | 3400000000000000 | 1250:00:00 |
| 5 | 6 | 5600000000000000 | 1500:00:00 |
| 6 | 7 | 7700000000000000 | 1750:00:00 |
| 7 | 8 | 9100000000000000 | 2000:00:00 |
| 8 | 9 | 9800000000000000 | 2250:00:00 |
| 9 | 10 | 10000000000000000 | 2500:00:00 |

### Critical Coin Mastery

Category: Card Mastery · SDK slug: `critical_coin_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 20 | 1100000000000000 | 500:00:00 |
| 2 | 30 | 1300000000000000 | 750:00:00 |
| 3 | 40 | 2000000000000000 | 1000:00:00 |
| 4 | 50 | 3400000000000000 | 1250:00:00 |
| 5 | 60 | 5600000000000000 | 1500:00:00 |
| 6 | 70 | 7700000000000000 | 1750:00:00 |
| 7 | 80 | 9100000000000000 | 2000:00:00 |
| 8 | 90 | 9800000000000000 | 2250:00:00 |
| 9 | 100 | 10000000000000000 | 2500:00:00 |

### Damage Mastery

Category: Card Mastery · SDK slug: `damage_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.8 | 1100000000000000 | 500:00:00 |
| 2 | 2.2 | 1300000000000000 | 750:00:00 |
| 3 | 2.6 | 2000000000000000 | 1000:00:00 |
| 4 | 3 | 3400000000000000 | 1250:00:00 |
| 5 | 3.4 | 5600000000000000 | 1500:00:00 |
| 6 | 3.8 | 7700000000000000 | 1750:00:00 |
| 7 | 4.2 | 9100000000000000 | 2000:00:00 |
| 8 | 4.6 | 9800000000000000 | 2250:00:00 |
| 9 | 5 | 10000000000000000 | 2500:00:00 |

### Death Ray Mastery

Category: Card Mastery · SDK slug: `death_ray_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10 | 1100000000000000 | 500:00:00 |
| 2 | 15 | 1300000000000000 | 750:00:00 |
| 3 | 20 | 2000000000000000 | 1000:00:00 |
| 4 | 25 | 3400000000000000 | 1250:00:00 |
| 5 | 30 | 5600000000000000 | 1500:00:00 |
| 6 | 35 | 7700000000000000 | 1750:00:00 |
| 7 | 40 | 9100000000000000 | 2000:00:00 |
| 8 | 45 | 9800000000000000 | 2250:00:00 |
| 9 | 50 | 10000000000000000 | 2500:00:00 |

### Demon Mode Mastery

Category: Card Mastery · SDK slug: `demon_mode_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 2 | 1100000000000000 | 500:00:00 |
| 2 | 2.5 | 1300000000000000 | 750:00:00 |
| 3 | 3 | 2000000000000000 | 1000:00:00 |
| 4 | 3.5 | 3400000000000000 | 1250:00:00 |
| 5 | 4 | 5600000000000000 | 1500:00:00 |
| 6 | 4.5 | 7700000000000000 | 1750:00:00 |
| 7 | 5 | 9100000000000000 | 2000:00:00 |
| 8 | 5.5 | 9800000000000000 | 2250:00:00 |
| 9 | 6 | 10000000000000000 | 2500:00:00 |

### Enemy Balance Mastery

Category: Card Mastery · SDK slug: `enemy_balance_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 12 | 1100000000000000 | 500:00:00 |
| 2 | 18 | 1300000000000000 | 750:00:00 |
| 3 | 24 | 2000000000000000 | 1000:00:00 |
| 4 | 30 | 3400000000000000 | 1250:00:00 |
| 5 | 36 | 5600000000000000 | 1500:00:00 |
| 6 | 42 | 7700000000000000 | 1750:00:00 |
| 7 | 28 | 9100000000000000 | 2000:00:00 |
| 8 | 54 | 9800000000000000 | 2250:00:00 |
| 9 | 60 | 10000000000000000 | 2500:00:00 |

### Energy Net Mastery

Category: Card Mastery · SDK slug: `energy_net_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 4 | 1100000000000000 | 500:00:00 |
| 2 | 6 | 1300000000000000 | 750:00:00 |
| 3 | 8 | 2000000000000000 | 1000:00:00 |
| 4 | 10 | 3400000000000000 | 1250:00:00 |
| 5 | 12 | 5600000000000000 | 1500:00:00 |
| 6 | 14 | 7700000000000000 | 1750:00:00 |
| 7 | 16 | 9100000000000000 | 2000:00:00 |
| 8 | 18 | 9800000000000000 | 2250:00:00 |
| 9 | 20 | 10000000000000000 | 2500:00:00 |

### Energy Shield Mastery

Category: Card Mastery · SDK slug: `energy_shield_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10 | 1100000000000000 | 500:00:00 |
| 2 | 15 | 1300000000000000 | 750:00:00 |
| 3 | 20 | 2000000000000000 | 1000:00:00 |
| 4 | 25 | 3400000000000000 | 1250:00:00 |
| 5 | 30 | 5600000000000000 | 1500:00:00 |
| 6 | 35 | 7700000000000000 | 1750:00:00 |
| 7 | 40 | 9100000000000000 | 2000:00:00 |
| 8 | 45 | 9800000000000000 | 2250:00:00 |
| 9 | 50 | 10000000000000000 | 2500:00:00 |

### Extra Defense Mastery

Category: Card Mastery · SDK slug: `extra_defense_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.4 | 1100000000000000 | 500:00:00 |
| 2 | 2.1 | 1300000000000000 | 750:00:00 |
| 3 | 2.8 | 2000000000000000 | 1000:00:00 |
| 4 | 3.5 | 3400000000000000 | 1250:00:00 |
| 5 | 4.2 | 5600000000000000 | 1500:00:00 |
| 6 | 4.9 | 7700000000000000 | 1750:00:00 |
| 7 | 5.6 | 9100000000000000 | 2000:00:00 |
| 8 | 6.3 | 9800000000000000 | 2250:00:00 |
| 9 | 7 | 10000000000000000 | 2500:00:00 |

### Extra Orb Mastery

Category: Card Mastery · SDK slug: `extra_orb_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.08 | 1100000000000000 | 500:00:00 |
| 2 | 1.12 | 1300000000000000 | 750:00:00 |
| 3 | 1.16 | 2000000000000000 | 1000:00:00 |
| 4 | 1.2 | 3400000000000000 | 1250:00:00 |
| 5 | 1.24 | 5600000000000000 | 1500:00:00 |
| 6 | 1.28 | 7700000000000000 | 1750:00:00 |
| 7 | 1.32 | 9100000000000000 | 2000:00:00 |
| 8 | 1.36 | 9800000000000000 | 2250:00:00 |
| 9 | 1.4 | 10000000000000000 | 2500:00:00 |

### Fortress Mastery

Category: Card Mastery · SDK slug: `fortress_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 20 | 1100000000000000 | 500:00:00 |
| 2 | 30 | 1300000000000000 | 750:00:00 |
| 3 | 40 | 2000000000000000 | 1000:00:00 |
| 4 | 50 | 3400000000000000 | 1250:00:00 |
| 5 | 60 | 5600000000000000 | 1500:00:00 |
| 6 | 70 | 7700000000000000 | 1750:00:00 |
| 7 | 80 | 9100000000000000 | 2000:00:00 |
| 8 | 90 | 9800000000000000 | 2250:00:00 |
| 9 | 100 | 10000000000000000 | 2500:00:00 |

### Free Upgrades Mastery

Category: Card Mastery · SDK slug: `free_upgrades_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 2 | 1100000000000000 | 500:00:00 |
| 2 | 3 | 1300000000000000 | 750:00:00 |
| 3 | 4 | 2000000000000000 | 1000:00:00 |
| 4 | 5 | 3400000000000000 | 1250:00:00 |
| 5 | 6 | 5600000000000000 | 1500:00:00 |
| 6 | 7 | 7700000000000000 | 1750:00:00 |
| 7 | 8 | 9100000000000000 | 2000:00:00 |
| 8 | 9 | 9800000000000000 | 2250:00:00 |
| 9 | 10 | 10000000000000000 | 2500:00:00 |

### Health Mastery

Category: Card Mastery · SDK slug: `health_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.4 | 1100000000000000 | 500:00:00 |
| 2 | 1.6 | 1300000000000000 | 750:00:00 |
| 3 | 1.8 | 2000000000000000 | 1000:00:00 |
| 4 | 2 | 3400000000000000 | 1250:00:00 |
| 5 | 2.2 | 5600000000000000 | 1500:00:00 |
| 6 | 2.4 | 7700000000000000 | 1750:00:00 |
| 7 | 2.6 | 9100000000000000 | 2000:00:00 |
| 8 | 2.8 | 9800000000000000 | 2250:00:00 |
| 9 | 3 | 10000000000000000 | 2500:00:00 |

### Health Regen Mastery

Category: Card Mastery · SDK slug: `health_regen_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.8 | 1100000000000000 | 500:00:00 |
| 2 | 2.2 | 1300000000000000 | 750:00:00 |
| 3 | 2.6 | 2000000000000000 | 1000:00:00 |
| 4 | 3 | 3400000000000000 | 1250:00:00 |
| 5 | 3.4 | 5600000000000000 | 1500:00:00 |
| 6 | 3.8 | 7700000000000000 | 1750:00:00 |
| 7 | 4.2 | 9100000000000000 | 2000:00:00 |
| 8 | 4.6 | 9800000000000000 | 2250:00:00 |
| 9 | 5 | 10000000000000000 | 2500:00:00 |

### Intro Sprint Mastery

Category: Card Mastery · SDK slug: `intro_sprint_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 3.6 | 1100000000000000 | 500:00:00 |
| 2 | 5.4 | 1300000000000000 | 750:00:00 |
| 3 | 7.2 | 2000000000000000 | 1000:00:00 |
| 4 | 9 | 3400000000000000 | 1250:00:00 |
| 5 | 10.8 | 5600000000000000 | 1500:00:00 |
| 6 | 12.6 | 7700000000000000 | 1750:00:00 |
| 7 | 14.4 | 9100000000000000 | 2000:00:00 |
| 8 | 16.2 | 9800000000000000 | 2250:00:00 |
| 9 | 18 | 10000000000000000 | 2500:00:00 |

### Land Mine Stun Mastery

Category: Card Mastery · SDK slug: `land_mine_stun_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 5.4 | 1100000000000000 | 500:00:00 |
| 2 | 8.1 | 1300000000000000 | 750:00:00 |
| 3 | 10.8 | 2000000000000000 | 1000:00:00 |
| 4 | 13.5 | 3400000000000000 | 1250:00:00 |
| 5 | 16.2 | 5600000000000000 | 1500:00:00 |
| 6 | 18.9 | 7700000000000000 | 1750:00:00 |
| 7 | 21.6 | 9100000000000000 | 2000:00:00 |
| 8 | 24.3 | 9800000000000000 | 2250:00:00 |
| 9 | 27 | 10000000000000000 | 2500:00:00 |

### Nuke Mastery

Category: Card Mastery · SDK slug: `nuke_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10 | 1100000000000000 | 500:00:00 |
| 2 | 15 | 1300000000000000 | 750:00:00 |
| 3 | 20 | 2000000000000000 | 1000:00:00 |
| 4 | 25 | 3400000000000000 | 1250:00:00 |
| 5 | 30 | 5600000000000000 | 1500:00:00 |
| 6 | 35 | 7700000000000000 | 1750:00:00 |
| 7 | 40 | 9100000000000000 | 2000:00:00 |
| 8 | 45 | 9800000000000000 | 2250:00:00 |
| 9 | 50 | 10000000000000000 | 2500:00:00 |

### Plasma Cannon Mastery

Category: Card Mastery · SDK slug: `plasma_cannon_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10 | 1100000000000000 | 500:00:00 |
| 2 | 15 | 1300000000000000 | 750:00:00 |
| 3 | 20 | 2000000000000000 | 1000:00:00 |
| 4 | 25 | 3400000000000000 | 1250:00:00 |
| 5 | 30 | 5600000000000000 | 1500:00:00 |
| 6 | 35 | 7700000000000000 | 1750:00:00 |
| 7 | 40 | 9100000000000000 | 2000:00:00 |
| 8 | 45 | 9800000000000000 | 2250:00:00 |
| 9 | 50 | 10000000000000000 | 2500:00:00 |

### Range Mastery

Category: Card Mastery · SDK slug: `range_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.4 | 1100000000000000 | 500:00:00 |
| 2 | 1.6 | 1300000000000000 | 750:00:00 |
| 3 | 1.8 | 2000000000000000 | 1000:00:00 |
| 4 | 2 | 3400000000000000 | 1250:00:00 |
| 5 | 2.2 | 5600000000000000 | 1500:00:00 |
| 6 | 2.4 | 7700000000000000 | 1750:00:00 |
| 7 | 2.6 | 9100000000000000 | 2000:00:00 |
| 8 | 2.8 | 9800000000000000 | 2250:00:00 |
| 9 | 3 | 10000000000000000 | 2500:00:00 |

### Recovery Package Chance Mastery

Category: Card Mastery · SDK slug: `recovery_package_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.8 | 1100000000000000 | 500:00:00 |
| 2 | 1.2 | 1300000000000000 | 750:00:00 |
| 3 | 1.4 | 2000000000000000 | 1000:00:00 |
| 4 | 1.8 | 3400000000000000 | 1250:00:00 |
| 5 | 2.4 | 5600000000000000 | 1500:00:00 |
| 6 | 2.8 | 7700000000000000 | 1750:00:00 |
| 7 | 3.2 | 9100000000000000 | 2000:00:00 |
| 8 | 3.6 | 9800000000000000 | 2250:00:00 |
| 9 | 4 | 10000000000000000 | 2500:00:00 |

### Second Wind Mastery

Category: Card Mastery · SDK slug: `second_wind_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 2.8 | 1100000000000000 | 500:00:00 |
| 2 | 3.7 | 1300000000000000 | 750:00:00 |
| 3 | 4.6 | 2000000000000000 | 1000:00:00 |
| 4 | 5.5 | 3400000000000000 | 1250:00:00 |
| 5 | 6.4 | 5600000000000000 | 1500:00:00 |
| 6 | 7.3 | 7700000000000000 | 1750:00:00 |
| 7 | 8.2 | 9100000000000000 | 2000:00:00 |
| 8 | 9.1 | 9800000000000000 | 2250:00:00 |
| 9 | 10 | 10000000000000000 | 2500:00:00 |

### Slow Aura Mastery

Category: Card Mastery · SDK slug: `slow_aura_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10 | 1100000000000000 | 500:00:00 |
| 2 | 15 | 1300000000000000 | 750:00:00 |
| 3 | 20 | 2000000000000000 | 1000:00:00 |
| 4 | 25 | 3400000000000000 | 1250:00:00 |
| 5 | 30 | 5600000000000000 | 1500:00:00 |
| 6 | 35 | 7700000000000000 | 1750:00:00 |
| 7 | 40 | 9100000000000000 | 2000:00:00 |
| 8 | 45 | 9800000000000000 | 2250:00:00 |
| 9 | 50 | 10000000000000000 | 2500:00:00 |

### Super Tower Mastery

Category: Card Mastery · SDK slug: `super_tower_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 6 | 1100000000000000 | 500:00:00 |
| 2 | 9 | 1300000000000000 | 750:00:00 |
| 3 | 12 | 2000000000000000 | 1000:00:00 |
| 4 | 15 | 3400000000000000 | 1250:00:00 |
| 5 | 18 | 5600000000000000 | 1500:00:00 |
| 6 | 21 | 7700000000000000 | 1750:00:00 |
| 7 | 24 | 9100000000000000 | 2000:00:00 |
| 8 | 27 | 9800000000000000 | 2250:00:00 |
| 9 | 30 | 10000000000000000 | 2500:00:00 |

### Ultimate Crit Mastery

Category: Card Mastery · SDK slug: `ultimate_crit_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.7 | 1100000000000000 | 500:00:00 |
| 2 | 1 | 1300000000000000 | 750:00:00 |
| 3 | 1.3 | 2000000000000000 | 1000:00:00 |
| 4 | 1.7 | 3400000000000000 | 1250:00:00 |
| 5 | 2 | 5600000000000000 | 1500:00:00 |
| 6 | 2.3 | 7700000000000000 | 1750:00:00 |
| 7 | 2.7 | 9100000000000000 | 2000:00:00 |
| 8 | 3 | 9800000000000000 | 2250:00:00 |
| 9 | 3.3 | 10000000000000000 | 2500:00:00 |

### Wave Accelerator Mastery

Category: Card Mastery · SDK slug: `wave_accelerator_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 120 | 1100000000000000 | 500:00:00 |
| 2 | 130 | 1300000000000000 | 750:00:00 |
| 3 | 140 | 2000000000000000 | 1000:00:00 |
| 4 | 150 | 3400000000000000 | 1250:00:00 |
| 5 | 160 | 5600000000000000 | 1500:00:00 |
| 6 | 170 | 7700000000000000 | 1750:00:00 |
| 7 | 180 | 9100000000000000 | 2000:00:00 |
| 8 | 190 | 9800000000000000 | 2250:00:00 |
| 9 | 200 | 10000000000000000 | 2500:00:00 |

### Wave Skip Mastery

Category: Card Mastery · SDK slug: `wave_skip_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0 | 1100000000000000 | 500:00:00 |
| 2 | 0 | 1300000000000000 | 750:00:00 |
| 3 | 0 | 2000000000000000 | 1000:00:00 |
| 4 | 0 | 3400000000000000 | 1250:00:00 |
| 5 | 0 | 5600000000000000 | 1500:00:00 |
| 6 | 0 | 7700000000000000 | 1750:00:00 |
| 7 | 0 | 9100000000000000 | 2000:00:00 |
| 8 | 0 | 9800000000000000 | 2250:00:00 |
| 9 | 0 | 10000000000000000 | 2500:00:00 |

### Card Mastery

Category: Cards · SDK slug: `card_mastery` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.5 | 1100000000000000 | 500:00:00 |
| 2 | 2 | 1300000000000000 | 750:00:00 |
| 3 | 2.5 | 2000000000000000 | 1000:00:00 |
| 4 | 3 | 3400000000000000 | 1250:00:00 |
| 5 | 3.5 | 5600000000000000 | 1500:00:00 |
| 6 | 4 | 7700000000000000 | 1750:00:00 |
| 7 | 4.5 | 9100000000000000 | 2000:00:00 |
| 8 | 5 | 9800000000000000 | 2250:00:00 |
| 9 | 5.5 | 10000000000000000 | 2500:00:00 |

### Double Death Ray

Category: Cards · SDK slug: `double_death_ray` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 2500000 | 00:59:59 |
| 2 | 2 | 2810000 | 09:21:00 |
| 3 | 3 | 3420000 | 17:53:00 |
| 4 | 4 | 5830000 | 26:54:00 |
| 5 | 5 | 13940000 | 36:49:00 |
| 6 | 6 | 35250000 | 48:06:00 |
| 7 | 7 | 82060000 | 61:17:00 |
| 8 | 8 | 172670000 | 76:58:00 |
| 9 | 9 | 332580000 | 95:49:00 |
| 10 | 10 | 595690000 | 118:31:00 |
| 11 | 11 | 1010000000 | 145:49:00 |
| 12 | 12 | 1620000000 | 178:30:00 |
| 13 | 13 | 2490000000 | 217:23:00 |
| 14 | 14 | 3720000000 | 263:21:00 |
| 15 | 15 | 5380000000 | 317:18:00 |
| 16 | 16 | 7600000000 | 380:09:00 |
| 17 | 17 | 10490000000 | 452:54:00 |
| 18 | 18 | 14210000000 | 536:32:00 |
| 19 | 19 | 18900000000 | 632:06:00 |
| 20 | 20 | 24770000000 | 740:40:00 |
| 21 | 21 | 32010000000 | 863:19:00 |
| 22 | 22 | 40850000000 | 1001:12:00 |
| 23 | 23 | 51550000000 | 1155:27:00 |
| 24 | 24 | 64370000000 | 1327:16:00 |
| 25 | 25 | 79640000000 | 1517:50:00 |
| 26 | 26 | 97670000000 | 1728:25:00 |
| 27 | 27 | 118820000000 | 1960:17:00 |
| 28 | 28 | 143500000000 | 2214:41:00 |
| 29 | 29 | 172110000000 | 2492:58:00 |
| 30 | 30 | 205120000000 | 2796:28:00 |

### Energy Shield Extra Hit

Category: Cards · SDK slug: `energy_shield_extra_hit` · max level: 2

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 40000000000 | 277:46:00 |
| 2 | 2 | 850000000000 | 777:46:00 |

### Extra Extra Orbs

Category: Cards · SDK slug: `extra_extra_orbs` · max level: 2

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 25000000 | 38:53:00 |
| 2 | 2 | 900000000 | 138:53:00 |

### Extra Orb Adjuster

Category: Cards · SDK slug: `extra_orb_adjuster` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1500000 | 49:59:00 |

### Recharge Demon Mode

Category: Cards · SDK slug: `recharge_demon_mode` · max level: 7

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | — | 550000000000 | 124:59:59 |
| 2 | — | 1050000000000 | 158:21:09 |
| 3 | — | 1550000000000 | 192:54:39 |
| 4 | — | 2050000000000 | 239:10:29 |
| 5 | — | 2560000000000 | 337:58:39 |
| 6 | — | 3070000000000 | 595:29:09 |
| 7 | — | 3600000000000 | 1232:11:59 |

### Recharge Nuke

Category: Cards · SDK slug: `recharge_nuke` · max level: 7

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | — | 550000000000 | 125:00:00 |
| 2 | — | 1050000000000 | 158:21:09 |
| 3 | — | 1550000000000 | 192:54:39 |
| 4 | — | 2050000000000 | 239:10:29 |
| 5 | — | 2560000000000 | 337:58:39 |
| 6 | — | 3070000000000 | 595:29:09 |
| 7 | — | 3600000000000 | 1232:12:00 |

### Recharge Second Wind

Category: Cards · SDK slug: `recharge_second_wind` · max level: 7

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | — | 550000000000 | 124:59:59 |
| 2 | — | 1050000000000 | 158:21:09 |
| 3 | — | 1550000000000 | 192:54:39 |
| 4 | — | 2050000000000 | 239:10:29 |
| 5 | — | 2560000000000 | 337:58:39 |
| 6 | — | 3070000000000 | 595:29:09 |
| 7 | — | 3600000000000 | 1232:11:59 |

### Second Wind Blast

Category: Cards · SDK slug: `second_wind_blast` · max level: 4

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.25 | 1800000 | 27:46:00 |
| 2 | 0.5 | 3000000 | 41:39:00 |
| 3 | 0.75 | 4500000 | 55:33:00 |
| 4 | 1 | 75000000 | 83:19:00 |

### Super Tower Bonus

Category: Cards · SDK slug: `super_tower_bonus` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.03 | 2000000000 | 04:59:00 |
| 2 | 1.06 | 3010000000 | 13:21:00 |
| 3 | 1.09 | 4070000000 | 21:53:00 |
| 4 | 1.12 | 5330000000 | 30:54:00 |
| 5 | 1.15 | 6970000000 | 40:49:00 |
| 6 | 1.18 | 9260000000 | 52:06:00 |
| 7 | 1.21 | 8230000000 | 65:17:00 |
| 8 | 1.24 | 12530000000 | 80:58:00 |
| 9 | 1.27 | 17130000000 | 99:49:00 |
| 10 | 1.3 | 32140000000 | 122:31:00 |
| 11 | 1.33 | 43550000000 | 149:49:00 |
| 12 | 1.36 | 58320000000 | 182:30:00 |
| 13 | 1.39 | 77080000000 | 221:23:00 |
| 14 | 1.42 | 100500000000 | 267:21:00 |
| 15 | 1.45 | 129310000000 | 321:18:00 |
| 16 | 1.48 | 164270000000 | 384:09:00 |
| 17 | 1.51 | 206200000000 | 456:54:00 |
| 18 | 1.54 | 255960000000 | 540:32:00 |
| 19 | 1.57 | 314450000000 | 636:06:00 |
| 20 | 1.6 | 382600000000 | 744:40:00 |
| 21 | 1.63 | 461420000000 | 867:19:00 |
| 22 | 1.66 | 551940000000 | 1005:12:00 |
| 23 | 1.69 | 655210000000 | 1159:27:00 |
| 24 | 1.72 | 750900000000 | 1331:16:00 |
| 25 | 1.75 | 772370000000 | 1521:50:00 |
| 26 | 1.78 | 904560000000 | 1732:25:00 |
| 27 | 1.81 | 1220000000000 | 1964:17:00 |
| 28 | 1.84 | 1400000000000 | 2218:41:00 |
| 29 | 1.87 | 1610000000000 | 2496:58:00 |
| 30 | 1.9 | 1830000000000 | 2800:28:00 |

### Defense %

Category: Defense · SDK slug: `defense` · max level: 50

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.2 | 5000 | 00:59:59 |
| 2 | 0.4 | 7500 | 01:51:00 |
| 3 | 0.6 | 24000 | 02:51:00 |
| 4 | 0.8 | 90500 | 04:13:00 |
| 5 | 1 | 267000 | 06:13:00 |
| 6 | 1.2 | 637500 | 09:06:00 |
| 7 | 1.4 | 1310000 | 13:11:00 |
| 8 | 1.6 | 2420000 | 18:47:00 |
| 9 | 1.8 | 4110000 | 26:14:00 |
| 10 | 2 | 6580000 | 35:54:00 |
| 11 | 2.2 | 10020000 | 48:07:00 |
| 12 | 2.4 | 14660000 | 63:18:00 |
| 13 | 2.6 | 20760000 | 81:48:00 |
| 14 | 2.8 | 28590000 | 104:02:00 |
| 15 | 3 | 38440000 | 130:25:00 |
| 16 | 3.2 | 50650000 | 161:22:00 |
| 17 | 3.4 | 65570000 | 197:18:00 |
| 18 | 3.6 | 83550000 | 238:39:00 |
| 19 | 3.8 | 105010000 | 285:53:00 |
| 20 | 4 | 130350000 | 339:26:00 |
| 21 | 4.2 | 160040000 | 399:46:00 |
| 22 | 4.4 | 194520000 | 467:22:00 |
| 23 | 4.6 | 234290000 | 542:40:00 |
| 24 | 4.8 | 279880000 | 626:12:00 |
| 25 | 5 | 331820000 | 718:25:00 |
| 26 | 5.2 | 390670000 | 819:49:00 |
| 27 | 5.4 | 457020000 | 930:55:00 |
| 28 | 5.6 | 531490000 | 1052:13:00 |
| 29 | 5.8 | 614700000 | 1184:13:00 |
| 30 | 6 | 707330000 | 1327:27:00 |
| 31 | 6.2 | 810050000 | 1482:27:00 |
| 32 | 6.4 | 923570000 | 1649:43:00 |
| 33 | 6.6 | 1050000000 | 1829:48:00 |
| 34 | 6.8 | 1190000000 | 2023:15:00 |
| 35 | 7 | 1340000000 | 2230:36:00 |
| 36 | 7.2 | 1500000000 | 2452:25:00 |
| 37 | 7.4 | 1680000000 | 2689:14:00 |
| 38 | 7.6 | 1870000000 | 2941:37:00 |
| 39 | 7.8 | 2090000000 | 3210:08:00 |
| 40 | 8 | 2310000000 | 3480:21:00 |
| 41 | 8.2 | 2560000000 | 3797:50:00 |
| 42 | 8.4 | 2830000000 | 4118:11:00 |
| 43 | 8.6 | 3110000000 | 4456:58:00 |
| 44 | 8.8 | 3420000000 | 4814:46:00 |
| 45 | 9 | 3750000000 | 5192:11:00 |
| 46 | 9.2 | 4100000000 | 5579:49:00 |
| 47 | 9.4 | 4480000000 | 6008:15:00 |
| 48 | 9.6 | 4880000000 | 6448:06:00 |
| 49 | 9.8 | 5310000000 | 6909:58:00 |
| 50 | 10 | 5760000000 | 7394:27:00 |

### Defense Absolute

Category: Defense · SDK slug: `defense_absolute` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.03 | 30 | 00:00:14 |
| 2 | 1.06 | 71 | 00:06:24 |
| 3 | 1.09 | 178 | 00:16:24 |
| 4 | 1.12 | 398 | 00:31:32 |
| 5 | 1.15 | 772 | 00:52:45 |
| 6 | 1.18 | 1340 | 01:20:00 |
| 7 | 1.21 | 2120 | 01:56:00 |
| 8 | 1.24 | 3170 | 02:39:00 |
| 9 | 1.27 | 4510 | 03:31:00 |
| 10 | 1.3 | 6170 | 04:32:00 |
| 11 | 1.33 | 8170 | 05:43:00 |
| 12 | 1.36 | 10560 | 07:03:00 |
| 13 | 1.39 | 13350 | 08:34:00 |
| 14 | 1.42 | 16580 | 10:15:00 |
| 15 | 1.45 | 20270 | 12:07:00 |
| 16 | 1.48 | 24440 | 14:10:00 |
| 17 | 1.51 | 29130 | 16:25:00 |
| 18 | 1.54 | 34360 | 18:52:00 |
| 19 | 1.57 | 40160 | 21:31:00 |
| 20 | 1.6 | 46540 | 24:22:00 |
| 21 | 1.63 | 53530 | 27:26:00 |
| 22 | 1.66 | 61160 | 30:44:00 |
| 23 | 1.69 | 69460 | 34:14:00 |
| 24 | 1.72 | 78430 | 37:58:00 |
| 25 | 1.75 | 88120 | 41:56:00 |
| 26 | 1.78 | 98530 | 46:07:00 |
| 27 | 1.81 | 109700 | 50:33:00 |
| 28 | 1.84 | 121650 | 55:13:00 |
| 29 | 1.87 | 134390 | 60:08:00 |
| 30 | 1.9 | 147950 | 65:18:00 |
| 31 | 1.93 | 162350 | 70:43:00 |
| 32 | 1.96 | 177620 | 76:23:00 |
| 33 | 1.99 | 193780 | 82:18:00 |
| 34 | 2.02 | 210830 | 88:30:00 |
| 35 | 2.05 | 228820 | 94:57:00 |
| 36 | 2.08 | 247760 | 101:40:00 |
| 37 | 2.11 | 267660 | 108:40:00 |
| 38 | 2.14 | 288560 | 115:55:00 |
| 39 | 2.17 | 310470 | 123:28:00 |
| 40 | 2.2 | 333400 | 131:17:00 |
| 41 | 2.23 | 357390 | 139:24:00 |
| 42 | 2.26 | 382450 | 147:47:00 |
| 43 | 2.29 | 408600 | 156:28:00 |
| 44 | 2.32 | 435870 | 165:26:00 |
| 45 | 2.35 | 464260 | 174:42:00 |
| 46 | 2.38 | 493810 | 184:15:00 |
| 47 | 2.41 | 524530 | 194:07:00 |
| 48 | 2.44 | 556430 | 204:17:00 |
| 49 | 2.47 | 589550 | 214:45:00 |
| 50 | 2.5 | 623890 | 225:31:00 |
| 51 | 2.53 | 659490 | 236:37:00 |
| 52 | 2.56 | 696340 | 248:00:00 |
| 53 | 2.59 | 734490 | 259:43:00 |
| 54 | 2.62 | 773940 | 271:45:00 |
| 55 | 2.65 | 814710 | 284:06:00 |
| 56 | 2.68 | 856830 | 296:46:00 |
| 57 | 2.71 | 900300 | 309:46:00 |
| 58 | 2.74 | 945160 | 323:05:00 |
| 59 | 2.77 | 991410 | 336:44:00 |
| 60 | 2.8 | 1040000 | 350:43:00 |
| 61 | 2.83 | 1090000 | 365:03:00 |
| 62 | 2.86 | 1140000 | 379:42:00 |
| 63 | 2.89 | 1190000 | 394:41:00 |
| 64 | 2.92 | 1240000 | 410:01:00 |
| 65 | 2.95 | 1300000 | 425:42:00 |
| 66 | 2.98 | 1360000 | 441:43:00 |
| 67 | 3.01 | 1410000 | 458:05:00 |
| 68 | 3.04 | 1470000 | 474:48:00 |
| 69 | 3.07 | 1530000 | 491:52:00 |
| 70 | 3.1 | 1600000 | 509:17:00 |
| 71 | 3.13 | 1660000 | 527:04:00 |
| 72 | 3.16 | 1730000 | 545:12:00 |
| 73 | 3.19 | 1800000 | 563:41:00 |
| 74 | 3.22 | 1870000 | 582:32:00 |
| 75 | 3.25 | 1940000 | 601:46:00 |
| 76 | 3.28 | 2010000 | 621:20:00 |
| 77 | 3.31 | 2080000 | 641:18:00 |
| 78 | 3.34 | 2160000 | 661:37:00 |
| 79 | 3.37 | 2240000 | 682:18:00 |
| 80 | 3.4 | 2320000 | 703:22:00 |
| 81 | 3.43 | 2400000 | 724:48:00 |
| 82 | 3.46 | 2480000 | 746:37:00 |
| 83 | 3.49 | 2570000 | 768:49:00 |
| 84 | 3.52 | 2650000 | 791:24:00 |
| 85 | 3.55 | 2740000 | 814:21:00 |
| 86 | 3.58 | 2830000 | 837:42:00 |
| 87 | 3.61 | 2930000 | 861:26:00 |
| 88 | 3.64 | 3020000 | 885:33:00 |
| 89 | 3.67 | 3120000 | 910:03:00 |
| 90 | 3.7 | 3220000 | 934:57:00 |
| 91 | 3.73 | 3320000 | 960:15:00 |
| 92 | 3.76 | 3420000 | 985:56:00 |
| 93 | 3.79 | 3520000 | 1012:01:00 |
| 94 | 3.82 | 3630000 | 1038:30:00 |
| 95 | 3.85 | 3740000 | 1065:23:00 |
| 96 | 3.88 | 3850000 | 1092:40:00 |
| 97 | 3.91 | 3960000 | 1120:22:00 |
| 98 | 3.94 | 4070000 | 1148:27:00 |
| 99 | 3.97 | 4190000 | 1176:57:00 |
| 100 | 4 | 4310000 | 1205:52:00 |

### Garlic Thorns

Category: Defense · SDK slug: `garlic_thorns` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.5 | 4500 | 27:13:19 |
| 2 | 1 | 7100 | 30:05:00 |
| 3 | 1.5 | 13300 | 33:49:08 |
| 4 | 2 | 26700 | 38:59:53 |
| 5 | 2.5 | 50900 | 46:05:56 |
| 6 | 3 | 89500 | 55:33:10 |
| 7 | 3.5 | 146100 | 67:45:29 |
| 8 | 4 | 224300 | 83:05:25 |
| 9 | 4.5 | 327700 | 101:54:21 |
| 10 | 5 | 459900 | 124:32:48 |

### Health

Category: Defense · SDK slug: `health` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.03 | 30 | 00:00:14 |
| 2 | 1.06 | 71 | 00:06:24 |
| 3 | 1.09 | 178 | 00:16:24 |
| 4 | 1.12 | 398 | 00:31:32 |
| 5 | 1.15 | 772 | 00:52:45 |
| 6 | 1.18 | 1340 | 01:20:00 |
| 7 | 1.21 | 2120 | 01:56:00 |
| 8 | 1.24 | 3170 | 02:39:00 |
| 9 | 1.27 | 4510 | 03:31:00 |
| 10 | 1.3 | 6170 | 04:32:00 |
| 11 | 1.33 | 8170 | 05:43:00 |
| 12 | 1.36 | 10560 | 07:03:00 |
| 13 | 1.39 | 13350 | 08:34:00 |
| 14 | 1.42 | 16580 | 10:15:00 |
| 15 | 1.45 | 20270 | 12:07:00 |
| 16 | 1.48 | 24440 | 14:10:00 |
| 17 | 1.51 | 29130 | 16:25:00 |
| 18 | 1.54 | 34360 | 18:52:00 |
| 19 | 1.57 | 40160 | 21:31:00 |
| 20 | 1.6 | 46540 | 24:22:00 |
| 21 | 1.63 | 53530 | 27:26:00 |
| 22 | 1.66 | 61160 | 30:44:00 |
| 23 | 1.69 | 69460 | 34:14:00 |
| 24 | 1.72 | 78430 | 37:58:00 |
| 25 | 1.75 | 88120 | 41:56:00 |
| 26 | 1.78 | 98530 | 46:07:00 |
| 27 | 1.81 | 109700 | 50:33:00 |
| 28 | 1.84 | 121650 | 55:13:00 |
| 29 | 1.87 | 134390 | 60:08:00 |
| 30 | 1.9 | 147950 | 65:18:00 |
| 31 | 1.93 | 162350 | 70:43:00 |
| 32 | 1.96 | 177620 | 76:23:00 |
| 33 | 1.99 | 193780 | 82:18:00 |
| 34 | 2.02 | 210830 | 88:30:00 |
| 35 | 2.05 | 228820 | 94:57:00 |
| 36 | 2.08 | 247760 | 101:40:00 |
| 37 | 2.11 | 267660 | 108:40:00 |
| 38 | 2.14 | 288560 | 115:55:00 |
| 39 | 2.17 | 310470 | 123:28:00 |
| 40 | 2.2 | 333400 | 131:17:00 |
| 41 | 2.23 | 357390 | 139:24:00 |
| 42 | 2.26 | 382450 | 147:47:00 |
| 43 | 2.29 | 408600 | 156:28:00 |
| 44 | 2.32 | 435870 | 165:26:00 |
| 45 | 2.35 | 464260 | 174:42:00 |
| 46 | 2.38 | 493810 | 184:15:00 |
| 47 | 2.41 | 524530 | 194:07:00 |
| 48 | 2.44 | 556430 | 204:17:00 |
| 49 | 2.47 | 589550 | 214:45:00 |
| 50 | 2.5 | 623890 | 225:31:00 |
| 51 | 2.53 | 659490 | 236:37:00 |
| 52 | 2.56 | 696340 | 248:00:00 |
| 53 | 2.59 | 734490 | 259:43:00 |
| 54 | 2.62 | 773940 | 271:45:00 |
| 55 | 2.65 | 814710 | 284:06:00 |
| 56 | 2.68 | 856830 | 296:46:00 |
| 57 | 2.71 | 900300 | 309:46:00 |
| 58 | 2.74 | 945160 | 323:05:00 |
| 59 | 2.77 | 991410 | 336:44:00 |
| 60 | 2.8 | 1040000 | 350:43:00 |
| 61 | 2.83 | 1090000 | 365:03:00 |
| 62 | 2.86 | 1140000 | 379:42:00 |
| 63 | 2.89 | 1190000 | 394:41:00 |
| 64 | 2.92 | 1240000 | 410:01:00 |
| 65 | 2.95 | 1300000 | 425:42:00 |
| 66 | 2.98 | 1360000 | 441:43:00 |
| 67 | 3.01 | 1410000 | 458:05:00 |
| 68 | 3.04 | 1470000 | 474:48:00 |
| 69 | 3.07 | 1530000 | 491:52:00 |
| 70 | 3.1 | 1600000 | 509:17:00 |
| 71 | 3.13 | 1660000 | 527:04:00 |
| 72 | 3.16 | 1730000 | 545:12:00 |
| 73 | 3.19 | 1800000 | 563:41:00 |
| 74 | 3.22 | 1870000 | 582:32:00 |
| 75 | 3.25 | 1940000 | 601:46:00 |
| 76 | 3.28 | 2010000 | 621:20:00 |
| 77 | 3.31 | 2080000 | 641:18:00 |
| 78 | 3.34 | 2160000 | 661:37:00 |
| 79 | 3.37 | 2240000 | 682:18:00 |
| 80 | 3.4 | 2320000 | 703:22:00 |
| 81 | 3.43 | 2400000 | 724:48:00 |
| 82 | 3.46 | 2480000 | 746:37:00 |
| 83 | 3.49 | 2570000 | 768:49:00 |
| 84 | 3.52 | 2650000 | 791:24:00 |
| 85 | 3.55 | 2740000 | 814:21:00 |
| 86 | 3.58 | 2830000 | 837:42:00 |
| 87 | 3.61 | 2930000 | 861:26:00 |
| 88 | 3.64 | 3020000 | 885:33:00 |
| 89 | 3.67 | 3120000 | 910:03:00 |
| 90 | 3.7 | 3220000 | 934:57:00 |
| 91 | 3.73 | 3320000 | 960:15:00 |
| 92 | 3.76 | 3420000 | 985:56:00 |
| 93 | 3.79 | 3520000 | 1012:01:00 |
| 94 | 3.82 | 3630000 | 1038:30:00 |
| 95 | 3.85 | 3740000 | 1065:23:00 |
| 96 | 3.88 | 3850000 | 1092:40:00 |
| 97 | 3.91 | 3960000 | 1120:22:00 |
| 98 | 3.94 | 4070000 | 1148:27:00 |
| 99 | 3.97 | 4190000 | 1176:57:00 |
| 100 | 4 | 4310000 | 1205:52:00 |

### Health Regen

Category: Defense · SDK slug: `health_regen` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.03 | 30 | 00:00:14 |
| 2 | 1.06 | 71 | 00:06:24 |
| 3 | 1.09 | 178 | 00:16:24 |
| 4 | 1.12 | 398 | 00:31:32 |
| 5 | 1.15 | 772 | 00:52:45 |
| 6 | 1.18 | 1340 | 01:20:00 |
| 7 | 1.21 | 2120 | 01:56:00 |
| 8 | 1.24 | 3170 | 02:39:00 |
| 9 | 1.27 | 4510 | 03:31:00 |
| 10 | 1.3 | 6170 | 04:32:00 |
| 11 | 1.33 | 8170 | 05:43:00 |
| 12 | 1.36 | 10560 | 07:03:00 |
| 13 | 1.39 | 13350 | 08:34:00 |
| 14 | 1.42 | 16580 | 10:15:00 |
| 15 | 1.45 | 20270 | 12:07:00 |
| 16 | 1.48 | 24440 | 14:10:00 |
| 17 | 1.51 | 29130 | 16:25:00 |
| 18 | 1.54 | 34360 | 18:52:00 |
| 19 | 1.57 | 40160 | 21:31:00 |
| 20 | 1.6 | 46540 | 24:22:00 |
| 21 | 1.63 | 53530 | 27:26:00 |
| 22 | 1.66 | 61160 | 30:44:00 |
| 23 | 1.69 | 69460 | 34:14:00 |
| 24 | 1.72 | 78430 | 37:58:00 |
| 25 | 1.75 | 88120 | 41:56:00 |
| 26 | 1.78 | 98530 | 46:07:00 |
| 27 | 1.81 | 109700 | 50:33:00 |
| 28 | 1.84 | 121650 | 55:13:00 |
| 29 | 1.87 | 134390 | 60:08:00 |
| 30 | 1.9 | 147950 | 65:18:00 |
| 31 | 1.93 | 162350 | 70:43:00 |
| 32 | 1.96 | 177620 | 76:23:00 |
| 33 | 1.99 | 193780 | 82:18:00 |
| 34 | 2.02 | 210830 | 88:30:00 |
| 35 | 2.05 | 228820 | 94:57:00 |
| 36 | 2.08 | 247760 | 101:40:00 |
| 37 | 2.11 | 267660 | 108:40:00 |
| 38 | 2.14 | 288560 | 115:55:00 |
| 39 | 2.17 | 310470 | 123:28:00 |
| 40 | 2.2 | 333400 | 131:17:00 |
| 41 | 2.23 | 357390 | 139:24:00 |
| 42 | 2.26 | 382450 | 147:47:00 |
| 43 | 2.29 | 408600 | 156:28:00 |
| 44 | 2.32 | 435870 | 165:26:00 |
| 45 | 2.35 | 464260 | 174:42:00 |
| 46 | 2.38 | 493810 | 184:15:00 |
| 47 | 2.41 | 524530 | 194:07:00 |
| 48 | 2.44 | 556430 | 204:17:00 |
| 49 | 2.47 | 589550 | 214:45:00 |
| 50 | 2.5 | 623890 | 225:31:00 |
| 51 | 2.53 | 659490 | 236:37:00 |
| 52 | 2.56 | 696340 | 248:00:00 |
| 53 | 2.59 | 734490 | 259:43:00 |
| 54 | 2.62 | 773940 | 271:45:00 |
| 55 | 2.65 | 814710 | 284:06:00 |
| 56 | 2.68 | 856830 | 296:46:00 |
| 57 | 2.71 | 900300 | 309:46:00 |
| 58 | 2.74 | 945160 | 323:05:00 |
| 59 | 2.77 | 991410 | 336:44:00 |
| 60 | 2.8 | 1040000 | 350:43:00 |
| 61 | 2.83 | 1090000 | 365:03:00 |
| 62 | 2.86 | 1140000 | 379:42:00 |
| 63 | 2.89 | 1190000 | 394:41:00 |
| 64 | 2.92 | 1240000 | 410:01:00 |
| 65 | 2.95 | 1300000 | 425:42:00 |
| 66 | 2.98 | 1360000 | 441:43:00 |
| 67 | 3.01 | 1410000 | 458:05:00 |
| 68 | 3.04 | 1470000 | 474:48:00 |
| 69 | 3.07 | 1530000 | 491:52:00 |
| 70 | 3.1 | 1600000 | 509:17:00 |
| 71 | 3.13 | 1660000 | 527:04:00 |
| 72 | 3.16 | 1730000 | 545:12:00 |
| 73 | 3.19 | 1800000 | 563:41:00 |
| 74 | 3.22 | 1870000 | 582:32:00 |
| 75 | 3.25 | 1940000 | 601:46:00 |
| 76 | 3.28 | 2010000 | 621:20:00 |
| 77 | 3.31 | 2080000 | 641:18:00 |
| 78 | 3.34 | 2160000 | 661:37:00 |
| 79 | 3.37 | 2240000 | 682:18:00 |
| 80 | 3.4 | 2320000 | 703:22:00 |
| 81 | 3.43 | 2400000 | 724:48:00 |
| 82 | 3.46 | 2480000 | 746:37:00 |
| 83 | 3.49 | 2570000 | 768:49:00 |
| 84 | 3.52 | 2650000 | 791:24:00 |
| 85 | 3.55 | 2740000 | 814:21:00 |
| 86 | 3.58 | 2830000 | 837:42:00 |
| 87 | 3.61 | 2930000 | 861:26:00 |
| 88 | 3.64 | 3020000 | 885:33:00 |
| 89 | 3.67 | 3120000 | 910:03:00 |
| 90 | 3.7 | 3220000 | 934:57:00 |
| 91 | 3.73 | 3320000 | 960:15:00 |
| 92 | 3.76 | 3420000 | 985:56:00 |
| 93 | 3.79 | 3520000 | 1012:01:00 |
| 94 | 3.82 | 3630000 | 1038:30:00 |
| 95 | 3.85 | 3740000 | 1065:23:00 |
| 96 | 3.88 | 3850000 | 1092:40:00 |
| 97 | 3.91 | 3960000 | 1120:22:00 |
| 98 | 3.94 | 4070000 | 1148:27:00 |
| 99 | 3.97 | 4190000 | 1176:57:00 |
| 100 | 4 | 4310000 | 1205:52:00 |

### Land Mine Damage

Category: Defense · SDK slug: `land_mine_damage` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10 | 25000 | 01:39:00 |
| 2 | 20 | 40000 | 05:01:00 |
| 3 | 30 | 231980 | 08:33:00 |
| 4 | 40 | 1170000 | 12:34:00 |
| 5 | 50 | 3930000 | 17:29:00 |
| 6 | 60 | 10180000 | 23:46:00 |
| 7 | 70 | 22240000 | 31:57:00 |
| 8 | 80 | 43100000 | 42:38:00 |
| 9 | 90 | 76500000 | 56:29:00 |
| 10 | 100 | 126910000 | 74:11:00 |
| 11 | 110 | 199600000 | 96:29:00 |
| 12 | 120 | 300680000 | 124:10:00 |
| 13 | 130 | 437080000 | 158:03:00 |
| 14 | 140 | 616620000 | 199:01:00 |
| 15 | 150 | 848010000 | 247:58:00 |
| 16 | 160 | 1140000000 | 305:49:00 |
| 17 | 170 | 1510000000 | 373:34:00 |
| 18 | 180 | 1950000000 | 452:12:00 |
| 19 | 190 | 2500000000 | 542:46:00 |
| 20 | 200 | 3150000000 | 646:20:00 |

### Land Mine Decay

Category: Defense · SDK slug: `land_mine_decay` · max level: 35

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.5 | 25000 | 01:39:00 |
| 2 | 1 | 40000 | 05:01:00 |
| 3 | 1.5 | 231980 | 08:33:00 |
| 4 | 2 | 1170000 | 12:34:00 |
| 5 | 2.5 | 3930000 | 17:29:00 |
| 6 | 3 | 10180000 | 23:46:00 |
| 7 | 3.5 | 22240000 | 31:57:00 |
| 8 | 4 | 43100000 | 42:38:00 |
| 9 | 4.5 | 76500000 | 56:29:00 |
| 10 | 5 | 126910000 | 74:11:00 |
| 11 | 5.5 | 199600000 | 96:29:00 |
| 12 | 6 | 300680000 | 124:10:00 |
| 13 | 6.5 | 437080000 | 158:03:00 |
| 14 | 7 | 616620000 | 199:01:00 |
| 15 | 7.5 | 848010000 | 247:58:00 |
| 16 | 8 | 1140000000 | 305:49:00 |
| 17 | 8.5 | 1510000000 | 373:34:00 |
| 18 | 9 | 1950000000 | 452:12:00 |
| 19 | 9.5 | 2500000000 | 542:46:00 |
| 20 | 10 | 3150000000 | 646:20:00 |
| 21 | 10.5 | 3930000000 | 763:59:00 |
| 22 | 11 | 4850000000 | 896:52:00 |
| 23 | 11.5 | 5920000000 | 1046:07:00 |
| 24 | 12 | 7170000000 | 1212:56:00 |
| 25 | 12.5 | 8610000000 | 1398:30:00 |
| 26 | 13 | 10260000000 | 1604:05:00 |
| 27 | 13.5 | 12140000000 | 1830:57:00 |
| 28 | 14 | 14280000000 | 2080:21:00 |
| 29 | 14.5 | 16700000000 | 2353:38:00 |
| 30 | 15 | 19420000000 | 2652:08:00 |
| 31 | 15.5 | 22470000000 | 2977:12:00 |
| 32 | 16 | 25870000000 | 3330:14:00 |
| 33 | 16.5 | 29660000000 | 3712:37:00 |
| 34 | 17 | 33850000000 | 4125:49:00 |
| 35 | 17.5 | 38490000000 | 4571:16:00 |

### Orbs Boss Hit

Category: Defense · SDK slug: `orb_boss_hit` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.2 | 800000000 | 27:46:00 |
| 2 | 0.4 | 1210000000 | 36:07:00 |
| 3 | 0.6 | 1670000000 | 44:40:00 |
| 4 | 0.8 | 2330000000 | 53:47:00 |
| 5 | 1 | 3370000000 | 63:58:00 |
| 6 | 1.2 | 5060000000 | 75:49:00 |
| 7 | 1.4 | 7730000000 | 90:05:00 |
| 8 | 1.6 | 11730000000 | 107:32:00 |
| 9 | 1.8 | 17510000000 | 129:06:00 |
| 10 | 2 | 25540000000 | 155:45:00 |

### Orbs Speed

Category: Defense · SDK slug: `orbs_speed` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.1 | 15000 | 01:19:00 |
| 2 | 0.2 | 22500 | 03:01:00 |
| 3 | 0.3 | 105740 | 04:52:00 |
| 4 | 0.4 | 474530 | 07:08:00 |
| 5 | 0.5 | 1500000 | 10:10:00 |
| 6 | 0.6 | 3700000 | 14:17:00 |
| 7 | 0.7 | 7780000 | 19:56:00 |
| 8 | 0.8 | 14620000 | 27:31:00 |
| 9 | 0.9 | 25250000 | 37:32:00 |
| 10 | 1 | 40900000 | 50:28:00 |
| 11 | 1.1 | 62990000 | 66:50:00 |
| 12 | 1.2 | 93080000 | 87:12:00 |
| 13 | 1.3 | 132970000 | 112:07:00 |
| 14 | 1.4 | 184610000 | 142:10:00 |
| 15 | 1.5 | 250140000 | 177:59:00 |
| 16 | 1.6 | 331900000 | 220:12:00 |
| 17 | 1.7 | 432430000 | 269:26:00 |
| 18 | 1.8 | 554440000 | 326:22:00 |
| 19 | 1.9 | 700850000 | 391:40:00 |
| 20 | 2 | 874760000 | 466:10:00 |

### Shockwave Size

Category: Defense · SDK slug: `shockwave_size` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.05 | 100000 | 02:46:00 |
| 2 | 0.1 | 119000 | 06:41:00 |
| 3 | 0.15 | 314980 | 10:47:00 |
| 4 | 0.2 | 1250000 | 15:31:00 |
| 5 | 0.25 | 4020000 | 21:23:00 |
| 6 | 0.3 | 10270000 | 29:08:00 |
| 7 | 0.35 | 22340000 | 39:34:00 |
| 8 | 0.4 | 43210000 | 53:37:00 |
| 9 | 0.45 | 76610000 | 72:21:00 |
| 10 | 0.5 | 127020000 | 96:54:00 |
| 11 | 0.55 | 199720000 | 128:31:00 |
| 12 | 0.6 | 300800000 | 168:32:00 |
| 13 | 0.65 | 437210000 | 218:24:00 |
| 14 | 0.7 | 616750000 | 279:38:00 |
| 15 | 0.75 | 848140000 | 353:48:00 |
| 16 | 0.8 | 1140000000 | 442:38:00 |
| 17 | 0.85 | 1510000000 | 547:52:00 |
| 18 | 0.9 | 1950000000 | 671:21:00 |
| 19 | 0.95 | 2500000000 | 815:00:00 |
| 20 | 1 | 3150000000 | 980:49:00 |

### Wall Fortification

Category: Defense · SDK slug: `wall_fortification` · max level: 60

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 20 | 300000000000 | 55:33:19 |
| 2 | 40 | 300070000000 | 58:04:29 |
| 3 | 60 | 300440000000 | 60:40:54 |
| 4 | 80 | 301410000000 | 63:25:59 |
| 5 | 100 | 303280000000 | 66:22:35 |
| 6 | 120 | 306350000000 | 69:33:18 |
| 7 | 140 | 310920000000 | 73:00:32 |
| 8 | 160 | 317290000000 | 76:46:32 |
| 9 | 180 | 325760000000 | 80:53:25 |
| 10 | 200 | 336620000000 | 85:23:16 |
| 11 | 220 | 350200000000 | 90:18:02 |
| 12 | 240 | 366770000000 | 95:39:39 |
| 13 | 260 | 386640000000 | 101:29:56 |
| 14 | 280 | 410110000000 | 107:50:43 |
| 15 | 300 | 437480000000 | 114:43:44 |
| 16 | 320 | 469050000000 | 122:10:44 |
| 17 | 340 | 505120000000 | 130:13:22 |
| 18 | 360 | 545990000000 | 138:53:17 |
| 19 | 380 | 591960000000 | 148:12:07 |
| 20 | 400 | 643330000000 | 158:11:27 |
| 21 | 420 | 700400000000 | 168:52:50 |
| 22 | 440 | 763470000000 | 180:17:49 |
| 23 | 460 | 832840000000 | 192:27:55 |
| 24 | 480 | 908810000000 | 205:24:38 |
| 25 | 500 | 991680000000 | 219:09:25 |
| 26 | 520 | 1080000000000 | 233:43:44 |
| 27 | 540 | 1180000000000 | 249:09:01 |
| 28 | 560 | 1280000000000 | 265:26:41 |
| 29 | 580 | 1400000000000 | 282:38:09 |
| 30 | 600 | 1520000000000 | 300:44:47 |
| 31 | 620 | 1650000000000 | 319:47:59 |
| 32 | 640 | 1790000000000 | 339:49:05 |
| 33 | 660 | 1940000000000 | 360:49:26 |
| 34 | 680 | 2100000000000 | 382:50:22 |
| 35 | 700 | 2270000000000 | 405:53:12 |
| 36 | 720 | 2440000000000 | 429:59:15 |
| 37 | 740 | 2630000000000 | 455:09:49 |
| 38 | 760 | 2830000000000 | 481:26:09 |
| 39 | 780 | 3040000000000 | 508:49:34 |
| 40 | 800 | 3270000000000 | 537:21:18 |
| 41 | 820 | 3500000000000 | 567:02:38 |
| 42 | 840 | 3750000000000 | 597:54:46 |
| 43 | 860 | 4010000000000 | 629:58:59 |
| 44 | 880 | 4280000000000 | 663:16:29 |
| 45 | 900 | 4560000000000 | 697:48:29 |
| 46 | 920 | 4860000000000 | 733:36:12 |
| 47 | 940 | 5170000000000 | 770:40:50 |
| 48 | 960 | 5490000000000 | 809:03:34 |
| 49 | 980 | 5830000000000 | 848:45:35 |
| 50 | 1000 | 6180000000000 | 889:48:05 |
| 51 | 1020 | 6550000000000 | 932:12:13 |
| 52 | 1040 | 6930000000000 | 975:59:09 |
| 53 | 1060 | 7330000000000 | 1021:10:02 |
| 54 | 1080 | 7740000000000 | 1067:46:02 |
| 55 | 1100 | 8170000000000 | 1115:48:17 |
| 56 | 1120 | 8620000000000 | 1165:17:54 |
| 57 | 1140 | 9080000000000 | 1216:16:03 |
| 58 | 1160 | 9560000000000 | 1268:43:50 |
| 59 | 1180 | 10060000000000 | 1322:42:22 |
| 60 | 1200 | 10570000000000 | 1378:12:46 |

### Wall Health

Category: Defense · SDK slug: `wall_health` · max level: 50

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 2 | 1000000000 | 05:33:00 |
| 2 | 4 | 1200000000 | 05:37:00 |
| 3 | 6 | 1400000000 | 05:46:00 |
| 4 | 8 | 1600000000 | 05:59:00 |
| 5 | 10 | 1810000000 | 06:19:00 |
| 6 | 12 | 2020000000 | 06:45:00 |
| 7 | 14 | 2240000000 | 07:19:00 |
| 8 | 16 | 2460000000 | 08:01:00 |
| 9 | 18 | 2700000000 | 08:51:00 |
| 10 | 20 | 2940000000 | 09:50:00 |
| 11 | 22 | 3200000000 | 10:59:00 |
| 12 | 24 | 3470000000 | 12:18:00 |
| 13 | 26 | 3760000000 | 13:47:00 |
| 14 | 28 | 4070000000 | 15:26:00 |
| 15 | 30 | 4410000000 | 17:17:00 |
| 16 | 32 | 4760000000 | 19:18:00 |
| 17 | 34 | 5140000000 | 21:32:00 |
| 18 | 36 | 5550000000 | 23:57:00 |
| 19 | 38 | 5990000000 | 26:34:00 |
| 20 | 40 | 6460000000 | 29:24:00 |
| 21 | 42 | 6970000000 | 32:26:00 |
| 22 | 44 | 7510000000 | 35:42:00 |
| 23 | 46 | 8090000000 | 39:10:00 |
| 24 | 48 | 8720000000 | 42:53:00 |
| 25 | 50 | 9390000000 | 46:49:00 |
| 26 | 52 | 10100000000 | 50:59:00 |
| 27 | 54 | 10870000000 | 55:23:00 |
| 28 | 56 | 11690000000 | 60:01:00 |
| 29 | 58 | 12570000000 | 64:55:00 |
| 30 | 60 | 13500000000 | 70:03:00 |
| 31 | 62 | 14490000000 | 75:26:00 |
| 32 | 64 | 15550000000 | 81:04:00 |
| 33 | 66 | 16670000000 | 86:58:00 |
| 34 | 68 | 17860000000 | 93:08:00 |
| 35 | 70 | 19120000000 | 99:33:00 |
| 36 | 72 | 20460000000 | 106:15:00 |
| 37 | 74 | 21870000000 | 113:13:00 |
| 38 | 76 | 23360000000 | 120:27:00 |
| 39 | 78 | 24940000000 | 127:58:00 |
| 40 | 80 | 26600000000 | 135:45:00 |
| 41 | 82 | 28360000000 | 143:50:00 |
| 42 | 84 | 30200000000 | 152:12:00 |
| 43 | 86 | 32140000000 | 160:51:00 |
| 44 | 88 | 34170000000 | 169:47:00 |
| 45 | 90 | 36310000000 | 179:02:00 |
| 46 | 92 | 38550000000 | 188:34:00 |
| 47 | 94 | 40900000000 | 198:24:00 |
| 48 | 96 | 43360000000 | 208:32:00 |
| 49 | 98 | 45930000000 | 218:58:00 |
| 50 | 100 | 48610000000 | 229:43:00 |

### Wall Invincibility

Category: Defense · SDK slug: `wall_invincibility` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 300000000000 | 83:19:00 |
| 2 | 2 | 351000000000 | 97:14:00 |
| 3 | 3 | 403030000000 | 111:29:00 |
| 4 | 4 | 455800000000 | 127:11:00 |
| 5 | 5 | 509190000000 | 146:26:00 |
| 6 | 6 | 563130000000 | 172:28:00 |
| 7 | 7 | 617580000000 | 209:48:00 |
| 8 | 8 | 672500000000 | 264:15:00 |
| 9 | 9 | 727860000000 | 343:03:00 |
| 10 | 10 | 783630000000 | 454:57:00 |

### Wall Rebuild

Category: Defense · SDK slug: `wall_rebuild` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10 | 1600000000 | 13:53:00 |
| 2 | 20 | 1910000000 | 25:01:00 |
| 3 | 30 | 2230000000 | 36:20:00 |
| 4 | 40 | 2610000000 | 48:14:00 |
| 5 | 50 | 3040000000 | 61:11:00 |
| 6 | 60 | 3550000000 | 75:49:00 |
| 7 | 70 | 4150000000 | 92:51:00 |
| 8 | 80 | 4860000000 | 113:06:00 |
| 9 | 90 | 5690000000 | 137:26:00 |
| 10 | 100 | 6650000000 | 166:51:00 |
| 11 | 110 | 7750000000 | 202:24:00 |
| 12 | 120 | 9020000000 | 245:12:00 |
| 13 | 130 | 10460000000 | 296:26:00 |
| 14 | 140 | 12080000000 | 357:23:00 |
| 15 | 150 | 13890000000 | 429:22:00 |
| 16 | 160 | 15920000000 | 513:46:00 |
| 17 | 170 | 18160000000 | 612:01:00 |
| 18 | 180 | 20640000000 | 725:40:00 |
| 19 | 190 | 23360000000 | 856:14:00 |
| 20 | 200 | 26330000000 | 1005:23:00 |

### Wall Regen

Category: Defense · SDK slug: `wall_regen` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10 | 30000000000 | 27:46:00 |
| 2 | 20 | 35100000000 | 33:21:00 |
| 3 | 30 | 40350000000 | 39:16:00 |
| 4 | 40 | 45720000000 | 46:38:00 |
| 5 | 50 | 51210000000 | 57:32:00 |
| 6 | 60 | 56810000000 | 75:15:00 |
| 7 | 70 | 62520000000 | 104:14:00 |
| 8 | 80 | 68320000000 | 150:21:00 |
| 9 | 90 | 74220000000 | 220:50:00 |
| 10 | 100 | 80220000000 | 324:24:00 |
| 11 | 110 | 86310000000 | 471:18:03 |
| 12 | 120 | 92490000000 | 541:59:46 |
| 13 | 130 | 98760000000 | 623:17:44 |
| 14 | 140 | 105120000000 | 716:47:24 |
| 15 | 150 | 111560000000 | 824:18:30 |
| 16 | 160 | 118090000000 | 947:57:17 |
| 17 | 170 | 124700000000 | 1090:08:52 |
| 18 | 180 | 131400000000 | 1253:40:12 |
| 19 | 190 | 138180000000 | 1441:43:14 |
| 20 | 200 | 145030000000 | 1657:58:43 |
| 21 | 210 | 151970000000 | 1906:40:32 |
| 22 | 220 | 158990000000 | 2192:40:37 |
| 23 | 230 | 166080000000 | 2521:34:42 |
| 24 | 240 | 173260000000 | 2899:48:55 |
| 25 | 250 | 180510000000 | 3334:47:14 |
| 26 | 260 | 187830000000 | 3835:00:19 |
| 27 | 270 | 195230000000 | 4410:15:21 |
| 28 | 280 | 202710000000 | 5071:47:39 |
| 29 | 290 | 210260000000 | 5832:33:49 |
| 30 | 300 | 217890000000 | 6707:26:51 |

### Wall Thorns

Category: Defense · SDK slug: `wall_thorns` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 30000000000 | 27:46:00 |
| 2 | 2 | 38100000000 | 36:07:00 |
| 3 | 3 | 46350000000 | 44:49:00 |
| 4 | 4 | 54720000000 | 54:58:00 |
| 5 | 5 | 63210000000 | 68:39:00 |
| 6 | 6 | 71810000000 | 89:08:00 |
| 7 | 7 | 80520000000 | 120:54:00 |
| 8 | 8 | 89320000000 | 169:48:00 |
| 9 | 9 | 98220000000 | 243:03:00 |
| 10 | 10 | 107220000000 | 349:24:00 |
| 11 | 11 | 116310000000 | 499:04:00 |
| 12 | 12 | 125490000000 | 703:56:00 |
| 13 | 13 | 134760000000 | 977:29:00 |
| 14 | 14 | 144120000000 | 1334:55:00 |
| 15 | 15 | 153560000000 | 1793:09:00 |
| 16 | 16 | 163090000000 | 2370:54:00 |
| 17 | 17 | 172700000000 | 3088:42:00 |
| 18 | 18 | 182400000000 | 3968:56:00 |
| 19 | 19 | 192180000000 | 5035:53:00 |
| 20 | 20 | 202030000000 | 6315:46:00 |

### Basic Enemy Attack

Category: Enemies · SDK slug: `common_enemy_attack` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 20000000000 | 55:33:00 |
| 2 | 0.8 | 40000000000 | 63:54:00 |
| 3 | 1.2 | 60070000000 | 72:27:00 |
| 4 | 1.6 | 80330000000 | 81:34:00 |
| 5 | 2 | 100970000000 | 91:44:00 |
| 6 | 2.4 | 122260000000 | 103:36:00 |
| 7 | 2.8 | 144530000000 | 117:51:00 |
| 8 | 3.2 | 168130000000 | 135:19:00 |
| 9 | 3.6 | 193510000000 | 156:53:00 |
| 10 | 4 | 221140000000 | 183:31:00 |
| 11 | 4.4 | 251550000000 | 216:17:00 |
| 12 | 4.8 | 285320000000 | 256:19:00 |
| 13 | 5.2 | 323080000000 | 304:46:00 |
| 14 | 5.6 | 365500000000 | 362:57:00 |
| 15 | 6 | 413310000000 | 432:09:00 |
| 16 | 6.4 | 467270000000 | 513:46:00 |
| 17 | 6.8 | 528200000000 | 609:15:00 |
| 18 | 7.2 | 596960000000 | 720:06:00 |
| 19 | 7.6 | 674450000000 | 847:54:00 |
| 20 | 8 | 761600000000 | 994:16:00 |
| 21 | 8.4 | 859420000000 | 1160:52:00 |
| 22 | 8.8 | 968940000000 | 1349:26:00 |
| 23 | 9.2 | 1090000000000 | 1561:45:00 |
| 24 | 9.6 | 1230000000000 | 1799:39:00 |
| 25 | 10 | 1380000000000 | 2065:02:00 |
| 26 | 10.4 | 1550000000000 | 2359:49:00 |
| 27 | 10.8 | 1730000000000 | 2686:00:00 |
| 28 | 11.2 | 1930000000000 | 3045:37:00 |
| 29 | 11.6 | 2160000000000 | 3440:43:00 |
| 30 | 12 | 2400000000000 | 3873:28:00 |

### Basic Enemy Health

Category: Enemies · SDK slug: `common_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 20000000000 | 55:33:00 |
| 2 | 0.8 | 40000000000 | 63:54:00 |
| 3 | 1.2 | 60070000000 | 72:27:00 |
| 4 | 1.6 | 80330000000 | 81:34:00 |
| 5 | 2 | 100970000000 | 91:44:00 |
| 6 | 2.4 | 122260000000 | 103:36:00 |
| 7 | 2.8 | 144530000000 | 117:51:00 |
| 8 | 3.2 | 168130000000 | 135:19:00 |
| 9 | 3.6 | 193510000000 | 156:53:00 |
| 10 | 4 | 221140000000 | 183:31:00 |
| 11 | 4.4 | 251550000000 | 216:17:00 |
| 12 | 4.8 | 285320000000 | 256:19:00 |
| 13 | 5.2 | 323080000000 | 304:46:00 |
| 14 | 5.6 | 365500000000 | 362:57:00 |
| 15 | 6 | 413310000000 | 432:09:00 |
| 16 | 6.4 | 467270000000 | 513:46:00 |
| 17 | 6.8 | 528200000000 | 609:15:00 |
| 18 | 7.2 | 596960000000 | 720:06:00 |
| 19 | 7.6 | 674450000000 | 847:54:00 |
| 20 | 8 | 761600000000 | 994:16:00 |
| 21 | 8.4 | 859420000000 | 1160:52:00 |
| 22 | 8.8 | 968940000000 | 1349:26:00 |
| 23 | 9.2 | 1090000000000 | 1561:45:00 |
| 24 | 9.6 | 1230000000000 | 1799:39:00 |
| 25 | 10 | 1380000000000 | 2065:02:00 |
| 26 | 10.4 | 1550000000000 | 2359:49:00 |
| 27 | 10.8 | 1730000000000 | 2686:00:00 |
| 28 | 11.2 | 1930000000000 | 3045:37:00 |
| 29 | 11.6 | 2160000000000 | 3440:43:00 |
| 30 | 12 | 2400000000000 | 3873:28:00 |

### Boss Attack

Category: Enemies · SDK slug: `boss_attack` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.3 | 40000000000 | 55:33:00 |
| 2 | 0.6 | 80010000000 | 63:54:00 |
| 3 | 0.9 | 120070000000 | 72:27:00 |
| 4 | 1.2 | 160330000000 | 81:34:00 |
| 5 | 1.5 | 200970000000 | 91:44:00 |
| 6 | 1.8 | 242260000000 | 103:36:00 |
| 7 | 2.1 | 284530000000 | 117:51:00 |
| 8 | 2.4 | 328130000000 | 135:19:00 |
| 9 | 2.7 | 373510000000 | 156:53:00 |
| 10 | 3 | 421140000000 | 183:31:00 |
| 11 | 3.3 | 471550000000 | 216:17:00 |
| 12 | 3.6 | 525320000000 | 256:19:00 |
| 13 | 3.9 | 583080000000 | 304:46:00 |
| 14 | 4.2 | 645500000000 | 362:57:00 |
| 15 | 4.5 | 713310000000 | 432:09:00 |
| 16 | 4.8 | 787270000000 | 513:46:00 |
| 17 | 5.1 | 868200000000 | 609:15:00 |
| 18 | 5.4 | 956960000000 | 720:06:00 |
| 19 | 5.7 | 1050000000000 | 847:54:00 |
| 20 | 6 | 1160000000000 | 994:16:00 |
| 21 | 6.3 | 1280000000000 | 1160:52:00 |
| 22 | 6.6 | 1410000000000 | 1349:26:00 |
| 23 | 6.9 | 1550000000000 | 1561:45:00 |
| 24 | 7.2 | 1710000000000 | 1799:39:00 |
| 25 | 7.5 | 1880000000000 | 2065:02:00 |
| 26 | 7.8 | 2070000000000 | 2359:49:00 |
| 27 | 8.1 | 2270000000000 | 2686:00:00 |
| 28 | 8.4 | 2490000000000 | 3045:37:00 |
| 29 | 8.7 | 2740000000000 | 3440:43:00 |
| 30 | 9 | 3000000000000 | 3873:28:00 |

### Boss Health

Category: Enemies · SDK slug: `boss_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.3 | 40000000000 | 55:33:00 |
| 2 | 0.6 | 80010000000 | 63:54:00 |
| 3 | 0.9 | 120070000000 | 72:27:00 |
| 4 | 1.2 | 160330000000 | 81:34:00 |
| 5 | 1.5 | 200970000000 | 91:44:00 |
| 6 | 1.8 | 242260000000 | 103:36:00 |
| 7 | 2.1 | 284530000000 | 117:51:00 |
| 8 | 2.4 | 328130000000 | 135:19:00 |
| 9 | 2.7 | 373510000000 | 156:53:00 |
| 10 | 3 | 421140000000 | 183:31:00 |
| 11 | 3.3 | 471550000000 | 216:17:00 |
| 12 | 3.6 | 525320000000 | 256:19:00 |
| 13 | 3.9 | 583080000000 | 304:46:00 |
| 14 | 4.2 | 645500000000 | 362:57:00 |
| 15 | 4.5 | 713310000000 | 432:09:00 |
| 16 | 4.8 | 787270000000 | 513:46:00 |
| 17 | 5.1 | 868200000000 | 609:15:00 |
| 18 | 5.4 | 956960000000 | 720:06:00 |
| 19 | 5.7 | 1050000000000 | 847:54:00 |
| 20 | 6 | 1160000000000 | 994:16:00 |
| 21 | 6.3 | 1280000000000 | 1160:52:00 |
| 22 | 6.6 | 1410000000000 | 1349:26:00 |
| 23 | 6.9 | 1550000000000 | 1561:45:00 |
| 24 | 7.2 | 1710000000000 | 1799:39:00 |
| 25 | 7.5 | 1880000000000 | 2065:02:00 |
| 26 | 7.8 | 2070000000000 | 2359:49:00 |
| 27 | 8.1 | 2270000000000 | 2686:00:00 |
| 28 | 8.4 | 2490000000000 | 3045:37:00 |
| 29 | 8.7 | 2740000000000 | 3440:43:00 |
| 30 | 9 | 3000000000000 | 3873:28:00 |

### Commander Enemy Health

Category: Enemies · SDK slug: `commander_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 1000000000000000000 | 350:00:00 |
| 2 | 0.8 | 1500000000000000000 | 700:00:00 |
| 3 | 1.2 | 2300000000000000000 | 1050:00:00 |
| 4 | 1.6 | 3400000000000000000 | 1400:00:00 |
| 5 | 2 | 5100000000000000000 | 1750:00:00 |
| 6 | 2.4 | 7600000000000000000 | 2100:00:00 |
| 7 | 2.8 | 11400000000000000000 | 2450:00:00 |
| 8 | 3.2 | 17100000000000000000 | 2800:00:00 |
| 9 | 3.6 | 25600000000000000000 | 3150:00:00 |
| 10 | 4 | 38400000000000000000 | 3500:00:00 |
| 11 | 4.4 | 57700000000000000000 | 3850:00:00 |
| 12 | 4.8 | 86500000000000000000 | 4200:00:00 |
| 13 | 5.2 | 129700000000000000000 | 4550:00:00 |
| 14 | 5.6 | 194600000000000000000 | 4900:00:00 |
| 15 | 6 | 291900000000000000000 | 5250:00:00 |
| 16 | 6.4 | 437900000000000000000 | 5600:00:00 |
| 17 | 6.8 | 656800000000000000000 | 5950:00:00 |
| 18 | 7.2 | 985300000000000000000 | 6300:00:00 |
| 19 | 7.6 | 1.4779e+21 | 6650:00:00 |
| 20 | 8 | 2.2168e+21 | 7000:00:00 |
| 21 | 8.4 | 3.3253e+21 | 7350:00:00 |
| 22 | 8.8 | 4.9879e+21 | 7700:00:00 |
| 23 | 9.2 | 7.4818e+21 | 8050:00:00 |
| 24 | 9.6 | 1.12227e+22 | 8400:00:00 |
| 25 | 10 | 1.68341e+22 | 8750:00:00 |
| 26 | 10.4 | 2.52512e+22 | 9100:00:00 |
| 27 | 10.8 | 3.78768e+22 | 9450:00:00 |
| 28 | 11.2 | 5.68151e+22 | 9800:00:00 |
| 29 | 11.6 | 8.52227e+22 | 10150:00:00 |
| 30 | 12 | 1.27834e+23 | 10500:00:00 |

### Commander Radius

Category: Enemies · SDK slug: `commander_radius` · max level: -Infinity

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|

### Fast Enemy Attack

Category: Enemies · SDK slug: `fast_enemy_attack` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 30000000000 | 55:33:00 |
| 2 | 0.8 | 60010000000 | 63:54:00 |
| 3 | 1.2 | 90070000000 | 72:27:00 |
| 4 | 1.6 | 120330000000 | 81:34:00 |
| 5 | 2 | 150970000000 | 91:44:00 |
| 6 | 2.4 | 182260000000 | 103:36:00 |
| 7 | 2.8 | 214530000000 | 117:51:00 |
| 8 | 3.2 | 248130000000 | 135:19:00 |
| 9 | 3.6 | 283510000000 | 156:53:00 |
| 10 | 4 | 321140000000 | 183:31:00 |
| 11 | 4.4 | 361550000000 | 216:17:00 |
| 12 | 4.8 | 405320000000 | 256:19:00 |
| 13 | 5.2 | 453080000000 | 304:46:00 |
| 14 | 5.6 | 505500000000 | 362:57:00 |
| 15 | 6 | 563310000000 | 432:09:00 |
| 16 | 6.4 | 627270000000 | 513:46:00 |
| 17 | 6.8 | 698200000000 | 609:15:00 |
| 18 | 7.2 | 776960000000 | 720:06:00 |
| 19 | 7.6 | 864450000000 | 847:54:00 |
| 20 | 8 | 961600000000 | 994:16:00 |
| 21 | 8.4 | 1070000000000 | 1160:52:00 |
| 22 | 8.8 | 1190000000000 | 1349:26:00 |
| 23 | 9.2 | 1320000000000 | 1561:45:00 |
| 24 | 9.6 | 1470000000000 | 1799:39:00 |
| 25 | 10 | 1630000000000 | 2065:02:00 |
| 26 | 10.4 | 1810000000000 | 2359:49:00 |
| 27 | 10.8 | 2000000000000 | 2686:00:00 |
| 28 | 11.2 | 2210000000000 | 3045:37:00 |
| 29 | 11.6 | 2450000000000 | 3440:43:00 |
| 30 | 12 | 2700000000000 | 3873:28:00 |

### Fast Enemy Health

Category: Enemies · SDK slug: `fast_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 30000000000 | 55:33:00 |
| 2 | 0.8 | 60010000000 | 63:54:00 |
| 3 | 1.2 | 90070000000 | 72:27:00 |
| 4 | 1.6 | 120330000000 | 81:34:00 |
| 5 | 2 | 150970000000 | 91:44:00 |
| 6 | 2.4 | 182260000000 | 103:36:00 |
| 7 | 2.8 | 214530000000 | 117:51:00 |
| 8 | 3.2 | 248130000000 | 135:19:00 |
| 9 | 3.6 | 283510000000 | 156:53:00 |
| 10 | 4 | 321140000000 | 183:31:00 |
| 11 | 4.4 | 361550000000 | 216:17:00 |
| 12 | 4.8 | 405320000000 | 256:19:00 |
| 13 | 5.2 | 453080000000 | 304:46:00 |
| 14 | 5.6 | 505500000000 | 362:57:00 |
| 15 | 6 | 563310000000 | 432:09:00 |
| 16 | 6.4 | 627270000000 | 513:46:00 |
| 17 | 6.8 | 698200000000 | 609:15:00 |
| 18 | 7.2 | 776960000000 | 720:06:00 |
| 19 | 7.6 | 864450000000 | 847:54:00 |
| 20 | 8 | 961600000000 | 994:16:00 |
| 21 | 8.4 | 1070000000000 | 1160:52:00 |
| 22 | 8.8 | 1190000000000 | 1349:26:00 |
| 23 | 9.2 | 1320000000000 | 1561:45:00 |
| 24 | 9.6 | 1470000000000 | 1799:39:00 |
| 25 | 10 | 1630000000000 | 2065:02:00 |
| 26 | 10.4 | 1810000000000 | 2359:49:00 |
| 27 | 10.8 | 2000000000000 | 2686:00:00 |
| 28 | 11.2 | 2210000000000 | 3045:37:00 |
| 29 | 11.6 | 2450000000000 | 3440:43:00 |
| 30 | 12 | 2700000000000 | 3873:28:00 |

### Fast Enemy Speed

Category: Enemies · SDK slug: `fast_enemy_speed` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 60000000000 | 66:39:00 |
| 2 | 0.8 | 120010000000 | 75:01:00 |
| 3 | 1.2 | 180070000000 | 83:34:00 |
| 4 | 1.6 | 240330000000 | 92:40:00 |
| 5 | 2 | 300970000000 | 102:51:00 |
| 6 | 2.4 | 362260000000 | 114:43:00 |
| 7 | 2.8 | 424530000000 | 128:58:00 |
| 8 | 3.2 | 488130000000 | 146:26:00 |
| 9 | 3.6 | 553510000000 | 168:00:00 |
| 10 | 4 | 621140000000 | 194:38:00 |
| 11 | 4.4 | 691550000000 | 227:24:00 |
| 12 | 4.8 | 765320000000 | 267:25:00 |
| 13 | 5.2 | 843080000000 | 315:53:00 |
| 14 | 5.6 | 925500000000 | 374:03:00 |
| 15 | 6 | 1010000000000 | 443:15:00 |
| 16 | 6.4 | 1110000000000 | 524:52:00 |
| 17 | 6.8 | 1210000000000 | 620:21:00 |
| 18 | 7.2 | 1320000000000 | 731:13:00 |
| 19 | 7.6 | 1430000000000 | 859:01:00 |
| 20 | 8 | 1560000000000 | 1005:23:00 |
| 21 | 8.4 | 1700000000000 | 1171:58:00 |
| 22 | 8.8 | 1850000000000 | 1360:33:00 |
| 23 | 9.2 | 2010000000000 | 1572:52:00 |
| 24 | 9.6 | 2190000000000 | 1810:46:00 |
| 25 | 10 | 2380000000000 | 2076:09:00 |
| 26 | 10.4 | 2590000000000 | 2370:56:00 |
| 27 | 10.8 | 2810000000000 | 2697:07:00 |
| 28 | 11.2 | 3050000000000 | 3056:43:00 |
| 29 | 11.6 | 3320000000000 | 3451:50:00 |
| 30 | 12 | 3600000000000 | 3884:35:00 |

### Overcharge Enemy Damage

Category: Enemies · SDK slug: `overcharge_enemy_damage` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 1000000000000000000 | 350:00:00 |
| 2 | 0.8 | 1500000000000000000 | 700:00:00 |
| 3 | 1.2 | 2300000000000000000 | 1050:00:00 |
| 4 | 1.6 | 3400000000000000000 | 1400:00:00 |
| 5 | 2 | 5100000000000000000 | 1750:00:00 |
| 6 | 2.4 | 7600000000000000000 | 2100:00:00 |
| 7 | 2.8 | 11400000000000000000 | 2450:00:00 |
| 8 | 3.2 | 17100000000000000000 | 2800:00:00 |
| 9 | 3.6 | 25600000000000000000 | 3150:00:00 |
| 10 | 4 | 38400000000000000000 | 3500:00:00 |
| 11 | 4.4 | 57700000000000000000 | 3850:00:00 |
| 12 | 4.8 | 86500000000000000000 | 4200:00:00 |
| 13 | 5.2 | 129700000000000000000 | 4550:00:00 |
| 14 | 5.6 | 194600000000000000000 | 4900:00:00 |
| 15 | 6 | 291900000000000000000 | 5250:00:00 |
| 16 | 6.4 | 437900000000000000000 | 5600:00:00 |
| 17 | 6.8 | 656800000000000000000 | 5950:00:00 |
| 18 | 7.2 | 985300000000000000000 | 6300:00:00 |
| 19 | 7.6 | 1.4779e+21 | 6650:00:00 |
| 20 | 8 | 2.2168e+21 | 7000:00:00 |
| 21 | 8.4 | 3.3253e+21 | 7350:00:00 |
| 22 | 8.8 | 4.9879e+21 | 7700:00:00 |
| 23 | 9.2 | 7.4818e+21 | 8050:00:00 |
| 24 | 9.6 | 1.12227e+22 | 8400:00:00 |
| 25 | 10 | 1.68341e+22 | 8750:00:00 |
| 26 | 10.4 | 2.52512e+22 | 9100:00:00 |
| 27 | 10.8 | 3.78768e+22 | 9450:00:00 |
| 28 | 11.2 | 5.68151e+22 | 9800:00:00 |
| 29 | 11.6 | 8.52227e+22 | 10150:00:00 |
| 30 | 12 | 1.27834e+23 | 10500:00:00 |

### Overcharge Enemy Health

Category: Enemies · SDK slug: `overcharge_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 1000000000000000000 | 350:00:00 |
| 2 | 0.8 | 1500000000000000000 | 700:00:00 |
| 3 | 1.2 | 2300000000000000000 | 1050:00:00 |
| 4 | 1.6 | 3400000000000000000 | 1400:00:00 |
| 5 | 2 | 5100000000000000000 | 1750:00:00 |
| 6 | 2.4 | 7600000000000000000 | 2100:00:00 |
| 7 | 2.8 | 11400000000000000000 | 2450:00:00 |
| 8 | 3.2 | 17100000000000000000 | 2800:00:00 |
| 9 | 3.6 | 25600000000000000000 | 3150:00:00 |
| 10 | 4 | 38400000000000000000 | 3500:00:00 |
| 11 | 4.4 | 57700000000000000000 | 3850:00:00 |
| 12 | 4.8 | 86500000000000000000 | 4200:00:00 |
| 13 | 5.2 | 129700000000000000000 | 4550:00:00 |
| 14 | 5.6 | 194600000000000000000 | 4900:00:00 |
| 15 | 6 | 291900000000000000000 | 5250:00:00 |
| 16 | 6.4 | 437900000000000000000 | 5600:00:00 |
| 17 | 6.8 | 656800000000000000000 | 5950:00:00 |
| 18 | 7.2 | 985300000000000000000 | 6300:00:00 |
| 19 | 7.6 | 1.4779e+21 | 6650:00:00 |
| 20 | 8 | 2.2168e+21 | 7000:00:00 |
| 21 | 8.4 | 3.3253e+21 | 7350:00:00 |
| 22 | 8.8 | 4.9879e+21 | 7700:00:00 |
| 23 | 9.2 | 7.4818e+21 | 8050:00:00 |
| 24 | 9.6 | 1.12227e+22 | 8400:00:00 |
| 25 | 10 | 1.68341e+22 | 8750:00:00 |
| 26 | 10.4 | 2.52512e+22 | 9100:00:00 |
| 27 | 10.8 | 3.78768e+22 | 9450:00:00 |
| 28 | 11.2 | 5.68151e+22 | 9800:00:00 |
| 29 | 11.6 | 8.52227e+22 | 10150:00:00 |
| 30 | 12 | 1.27834e+23 | 10500:00:00 |

### Overcharge Exponent Reducer

Category: Enemies · SDK slug: `overcharge_exponent_reducer` · max level: -Infinity

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|

### Protector Damage Reduction

Category: Enemies · SDK slug: `protector_damage_reduction` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.3 | 80000000000 | 66:39:00 |
| 2 | 0.6 | 150000000000 | 75:01:00 |
| 3 | 0.9 | 220070000000 | 83:34:00 |
| 4 | 1.2 | 290330000000 | 92:40:00 |
| 5 | 1.5 | 360970000000 | 102:51:00 |
| 6 | 1.8 | 432260000000 | 114:43:00 |
| 7 | 2.1 | 504530000000 | 128:58:00 |
| 8 | 2.4 | 578130000000 | 146:26:00 |
| 9 | 2.7 | 653510000000 | 168:00:00 |
| 10 | 3 | 731140000000 | 194:38:00 |
| 11 | 3.3 | 811550000000 | 227:24:00 |
| 12 | 3.6 | 895320000000 | 267:25:00 |
| 13 | 3.9 | 983080000000 | 315:53:00 |
| 14 | 4.2 | 1080000000000 | 374:03:00 |
| 15 | 4.5 | 1170000000000 | 443:15:00 |
| 16 | 4.8 | 1280000000000 | 524:52:00 |
| 17 | 5.1 | 1390000000000 | 620:21:00 |
| 18 | 5.4 | 1510000000000 | 731:13:00 |
| 19 | 5.7 | 1630000000000 | 859:01:00 |
| 20 | 6 | 1770000000000 | 1005:23:00 |

### Protector Health

Category: Enemies · SDK slug: `protector_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.3 | 40000000000 | 55:33:00 |
| 2 | 0.6 | 80010000000 | 63:54:00 |
| 3 | 0.9 | 120070000000 | 72:27:00 |
| 4 | 1.2 | 160330000000 | 81:34:00 |
| 5 | 1.5 | 200970000000 | 91:44:00 |
| 6 | 1.8 | 242260000000 | 103:36:00 |
| 7 | 2.1 | 284530000000 | 117:51:00 |
| 8 | 2.4 | 328130000000 | 135:19:00 |
| 9 | 2.7 | 373510000000 | 156:53:00 |
| 10 | 3 | 421140000000 | 183:31:00 |
| 11 | 3.3 | 471550000000 | 216:17:00 |
| 12 | 3.6 | 525320000000 | 256:19:00 |
| 13 | 3.9 | 583080000000 | 304:46:00 |
| 14 | 4.2 | 645500000000 | 362:57:00 |
| 15 | 4.5 | 713310000000 | 432:09:00 |
| 16 | 4.8 | 787270000000 | 513:46:00 |
| 17 | 5.1 | 868200000000 | 609:15:00 |
| 18 | 5.4 | 956960000000 | 720:06:00 |
| 19 | 5.7 | 1050000000000 | 847:54:00 |
| 20 | 6 | 1160000000000 | 994:16:00 |
| 21 | 6.3 | 1280000000000 | 1160:52:00 |
| 22 | 6.6 | 1410000000000 | 1349:26:00 |
| 23 | 6.9 | 1550000000000 | 1561:45:00 |
| 24 | 7.2 | 1710000000000 | 1799:39:00 |
| 25 | 7.5 | 1880000000000 | 2065:02:00 |
| 26 | 7.8 | 2070000000000 | 2359:49:00 |
| 27 | 8.1 | 2270000000000 | 2686:00:00 |
| 28 | 8.4 | 2490000000000 | 3045:37:00 |
| 29 | 8.7 | 2740000000000 | 3440:43:00 |
| 30 | 9 | 3000000000000 | 3873:28:00 |

### Protector Radius

Category: Enemies · SDK slug: `protector_radius` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.3 | 40000000000 | 55:33:00 |
| 2 | 0.6 | 80010000000 | 63:54:00 |
| 3 | 0.9 | 120070000000 | 72:27:00 |
| 4 | 1.2 | 160330000000 | 81:34:00 |
| 5 | 1.5 | 200970000000 | 91:44:00 |
| 6 | 1.8 | 242260000000 | 103:36:00 |
| 7 | 2.1 | 284530000000 | 117:51:00 |
| 8 | 2.4 | 328130000000 | 135:19:00 |
| 9 | 2.7 | 373510000000 | 156:53:00 |
| 10 | 3 | 421140000000 | 183:31:00 |
| 11 | 3.3 | 471550000000 | 216:17:00 |
| 12 | 3.6 | 525320000000 | 256:19:00 |
| 13 | 3.9 | 583080000000 | 304:46:00 |
| 14 | 4.2 | 645500000000 | 362:57:00 |
| 15 | 4.5 | 713310000000 | 432:09:00 |
| 16 | 4.8 | 787270000000 | 513:46:00 |
| 17 | 5.1 | 868200000000 | 609:15:00 |
| 18 | 5.4 | 956960000000 | 720:06:00 |
| 19 | 5.7 | 1050000000000 | 847:54:00 |
| 20 | 6 | 1160000000000 | 994:16:00 |
| 21 | 6.3 | 1280000000000 | 1160:52:00 |
| 22 | 6.6 | 1410000000000 | 1349:26:00 |
| 23 | 6.9 | 1550000000000 | 1561:45:00 |
| 24 | 7.2 | 1710000000000 | 1799:39:00 |
| 25 | 7.5 | 1880000000000 | 2065:02:00 |
| 26 | 7.8 | 2070000000000 | 2359:49:00 |
| 27 | 8.1 | 2270000000000 | 2686:00:00 |
| 28 | 8.4 | 2490000000000 | 3045:37:00 |
| 29 | 8.7 | 2740000000000 | 3440:43:00 |
| 30 | 9 | 3000000000000 | 3873:28:00 |

### Ranged Enemy Attack

Category: Enemies · SDK slug: `ranged_enemy_attack` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 30000000000 | 55:33:00 |
| 2 | 0.8 | 60010000000 | 63:54:00 |
| 3 | 1.2 | 90070000000 | 72:27:00 |
| 4 | 1.6 | 120330000000 | 81:34:00 |
| 5 | 2 | 150970000000 | 91:44:00 |
| 6 | 2.4 | 182260000000 | 103:36:00 |
| 7 | 2.8 | 214530000000 | 117:51:00 |
| 8 | 3.2 | 248130000000 | 135:19:00 |
| 9 | 3.6 | 283510000000 | 156:53:00 |
| 10 | 4 | 321140000000 | 183:31:00 |
| 11 | 4.4 | 361550000000 | 216:17:00 |
| 12 | 4.8 | 405320000000 | 256:19:00 |
| 13 | 5.2 | 453080000000 | 304:46:00 |
| 14 | 5.6 | 505500000000 | 362:57:00 |
| 15 | 6 | 563310000000 | 432:09:00 |
| 16 | 6.4 | 627270000000 | 513:46:00 |
| 17 | 6.8 | 698200000000 | 609:15:00 |
| 18 | 7.2 | 776960000000 | 720:06:00 |
| 19 | 7.6 | 864450000000 | 847:54:00 |
| 20 | 8 | 961600000000 | 994:16:00 |
| 21 | 8.4 | 1070000000000 | 1160:52:00 |
| 22 | 8.8 | 1190000000000 | 1349:26:00 |
| 23 | 9.2 | 1320000000000 | 1561:45:00 |
| 24 | 9.6 | 1470000000000 | 1799:39:00 |
| 25 | 10 | 1630000000000 | 2065:02:00 |
| 26 | 10.4 | 1810000000000 | 2359:49:00 |
| 27 | 10.8 | 2000000000000 | 2686:00:00 |
| 28 | 11.2 | 2210000000000 | 3045:37:00 |
| 29 | 11.6 | 2450000000000 | 3440:43:00 |
| 30 | 12 | 2700000000000 | 3873:28:00 |

### Ranged Enemy Health

Category: Enemies · SDK slug: `ranged_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 30000000000 | 55:33:00 |
| 2 | 0.8 | 60010000000 | 63:54:00 |
| 3 | 1.2 | 90070000000 | 72:27:00 |
| 4 | 1.6 | 120330000000 | 81:34:00 |
| 5 | 2 | 150970000000 | 91:44:00 |
| 6 | 2.4 | 182260000000 | 103:36:00 |
| 7 | 2.8 | 214530000000 | 117:51:00 |
| 8 | 3.2 | 248130000000 | 135:19:00 |
| 9 | 3.6 | 283510000000 | 156:53:00 |
| 10 | 4 | 321140000000 | 183:31:00 |
| 11 | 4.4 | 361550000000 | 216:17:00 |
| 12 | 4.8 | 405320000000 | 256:19:00 |
| 13 | 5.2 | 453080000000 | 304:46:00 |
| 14 | 5.6 | 505500000000 | 362:57:00 |
| 15 | 6 | 563310000000 | 432:09:00 |
| 16 | 6.4 | 627270000000 | 513:46:00 |
| 17 | 6.8 | 698200000000 | 609:15:00 |
| 18 | 7.2 | 776960000000 | 720:06:00 |
| 19 | 7.6 | 864450000000 | 847:54:00 |
| 20 | 8 | 961600000000 | 994:16:00 |
| 21 | 8.4 | 1070000000000 | 1160:52:00 |
| 22 | 8.8 | 1190000000000 | 1349:26:00 |
| 23 | 9.2 | 1320000000000 | 1561:45:00 |
| 24 | 9.6 | 1470000000000 | 1799:39:00 |
| 25 | 10 | 1630000000000 | 2065:02:00 |
| 26 | 10.4 | 1810000000000 | 2359:49:00 |
| 27 | 10.8 | 2000000000000 | 2686:00:00 |
| 28 | 11.2 | 2210000000000 | 3045:37:00 |
| 29 | 11.6 | 2450000000000 | 3440:43:00 |
| 30 | 12 | 2700000000000 | 3873:28:00 |

### Ranged Enemy Range

Category: Enemies · SDK slug: `ranged_enemy_range` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.005 | 1000000000000 | 2d 16h 47m |
| 2 | -0.01 | 1400000000000 | 5d 9h 35m |
| 3 | -0.015 | 1960000000000 | 8d 2h 23m |
| 4 | -0.02 | 2744000000000 | 10d 19h 11m |
| 5 | -0.025 | 3841600000000 | 13d 11h 59m |
| 6 | -0.03 | 5378240000000 | 16d 4h 46m |
| 7 | -0.035 | 7529536000000 | 18d 21h 34m |
| 8 | -0.04 | 10541350400000 | 21d 14h 22m |
| 9 | -0.045 | 14757890560000 | 24d 7h 10m |
| 10 | -0.05 | 20661046780000 | 26d 23h 58m |
| 11 | -0.055 | 28925465500000 | 29d 16h 46m |
| 12 | -0.06 | 40495651700000 | 32d 9h 33m |
| 13 | -0.065 | 56693912380000 | 35d 2h 21m |
| 14 | -0.07 | 79371477330000 | 37d 19h 9m |
| 15 | -0.075 | 111120068300000 | 40d 11h 57m |
| 16 | -0.08 | 155568095600000 | 43d 4h 45m |
| 17 | -0.085 | 217795333800000 | 45d 21h 33m |
| 18 | -0.09 | 304913467300000 | 48d 14h 20m |
| 19 | -0.095 | 426878854200000 | 51d 7h 8m |
| 20 | -0.1 | 597630395900000 | 53d 23h 56m |
| 21 | -0.105 | 836682554300000 | 56d 16h 44m |
| 22 | -0.11 | 1171355576000000 | 59d 9h 32m |
| 23 | -0.115 | 1639897806000000 | 62d 2h 20m |
| 24 | -0.12 | 2295856929000000 | 64d 19h 7m |
| 25 | -0.125 | 3214199700000000 | 67d 11h 55m |
| 26 | -0.13 | 4499879581000000 | 70d 4h 43m |
| 27 | -0.135 | 6299831413000000 | 72d 21h 31m |
| 28 | -0.14 | 8819763978000001 | 75d 14h 19m |
| 29 | -0.145 | 12347669570000000 | 78d 7h 6m |
| 30 | -0.15 | 17286737400000002 | 80d 23h 54m |

### Ray Enemy Attack

Category: Enemies · SDK slug: `ray_enemy_attack` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Ray Enemy Defense

Category: Enemies · SDK slug: `ray_enemy_defense` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Ray Enemy Health

Category: Enemies · SDK slug: `ray_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Saboteur Attack Speed

Category: Enemies · SDK slug: `saboteur_attack_speed` · max level: -Infinity

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|

### Saboteur Enemy Health

Category: Enemies · SDK slug: `saboteur_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 1000000000000000000 | 350:00:00 |
| 2 | 0.8 | 1500000000000000000 | 700:00:00 |
| 3 | 1.2 | 2300000000000000000 | 1050:00:00 |
| 4 | 1.6 | 3400000000000000000 | 1400:00:00 |
| 5 | 2 | 5100000000000000000 | 1750:00:00 |
| 6 | 2.4 | 7600000000000000000 | 2100:00:00 |
| 7 | 2.8 | 11400000000000000000 | 2450:00:00 |
| 8 | 3.2 | 17100000000000000000 | 2800:00:00 |
| 9 | 3.6 | 25600000000000000000 | 3150:00:00 |
| 10 | 4 | 38400000000000000000 | 3500:00:00 |
| 11 | 4.4 | 57700000000000000000 | 3850:00:00 |
| 12 | 4.8 | 86500000000000000000 | 4200:00:00 |
| 13 | 5.2 | 129700000000000000000 | 4550:00:00 |
| 14 | 5.6 | 194600000000000000000 | 4900:00:00 |
| 15 | 6 | 291900000000000000000 | 5250:00:00 |
| 16 | 6.4 | 437900000000000000000 | 5600:00:00 |
| 17 | 6.8 | 656800000000000000000 | 5950:00:00 |
| 18 | 7.2 | 985300000000000000000 | 6300:00:00 |
| 19 | 7.6 | 1.4779e+21 | 6650:00:00 |
| 20 | 8 | 2.2168e+21 | 7000:00:00 |
| 21 | 8.4 | 3.3253e+21 | 7350:00:00 |
| 22 | 8.8 | 4.9879e+21 | 7700:00:00 |
| 23 | 9.2 | 7.4818e+21 | 8050:00:00 |
| 24 | 9.6 | 1.12227e+22 | 8400:00:00 |
| 25 | 10 | 1.68341e+22 | 8750:00:00 |
| 26 | 10.4 | 2.52512e+22 | 9100:00:00 |
| 27 | 10.8 | 3.78768e+22 | 9450:00:00 |
| 28 | 11.2 | 5.68151e+22 | 9800:00:00 |
| 29 | 11.6 | 8.52227e+22 | 10150:00:00 |
| 30 | 12 | 1.27834e+23 | 10500:00:00 |

### Scatter Enemy Attack

Category: Enemies · SDK slug: `scatter_enemy_attack` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Scatter Enemy Defense

Category: Enemies · SDK slug: `scatter_enemy_defense` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Scatter Enemy Health

Category: Enemies · SDK slug: `scatter_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Tank Enemy Attack

Category: Enemies · SDK slug: `tank_enemy_attack` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 30000000000 | 55:33:00 |
| 2 | 0.8 | 60010000000 | 63:54:00 |
| 3 | 1.2 | 90070000000 | 72:27:00 |
| 4 | 1.6 | 120330000000 | 81:34:00 |
| 5 | 2 | 150970000000 | 91:44:00 |
| 6 | 2.4 | 182260000000 | 103:36:00 |
| 7 | 2.8 | 214530000000 | 117:51:00 |
| 8 | 3.2 | 248130000000 | 135:19:00 |
| 9 | 3.6 | 283510000000 | 156:53:00 |
| 10 | 4 | 321140000000 | 183:31:00 |
| 11 | 4.4 | 361550000000 | 216:17:00 |
| 12 | 4.8 | 405320000000 | 256:19:00 |
| 13 | 5.2 | 453080000000 | 304:46:00 |
| 14 | 5.6 | 505500000000 | 362:57:00 |
| 15 | 6 | 563310000000 | 432:09:00 |
| 16 | 6.4 | 627270000000 | 513:46:00 |
| 17 | 6.8 | 698200000000 | 609:15:00 |
| 18 | 7.2 | 776960000000 | 720:06:00 |
| 19 | 7.6 | 864450000000 | 847:54:00 |
| 20 | 8 | 961600000000 | 994:16:00 |
| 21 | 8.4 | 1070000000000 | 1160:52:00 |
| 22 | 8.8 | 1190000000000 | 1349:26:00 |
| 23 | 9.2 | 1320000000000 | 1561:45:00 |
| 24 | 9.6 | 1470000000000 | 1799:39:00 |
| 25 | 10 | 1630000000000 | 2065:02:00 |
| 26 | 10.4 | 1810000000000 | 2359:49:00 |
| 27 | 10.8 | 2000000000000 | 2686:00:00 |
| 28 | 11.2 | 2210000000000 | 3045:37:00 |
| 29 | 11.6 | 2450000000000 | 3440:43:00 |
| 30 | 12 | 2700000000000 | 3873:28:00 |

### Tank Enemy Health

Category: Enemies · SDK slug: `tank_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.4 | 30000000000 | 55:33:00 |
| 2 | 0.8 | 60010000000 | 63:54:00 |
| 3 | 1.2 | 90070000000 | 72:27:00 |
| 4 | 1.6 | 120330000000 | 81:34:00 |
| 5 | 2 | 150970000000 | 91:44:00 |
| 6 | 2.4 | 182260000000 | 103:36:00 |
| 7 | 2.8 | 214530000000 | 117:51:00 |
| 8 | 3.2 | 248130000000 | 135:19:00 |
| 9 | 3.6 | 283510000000 | 156:53:00 |
| 10 | 4 | 321140000000 | 183:31:00 |
| 11 | 4.4 | 361550000000 | 216:17:00 |
| 12 | 4.8 | 405320000000 | 256:19:00 |
| 13 | 5.2 | 453080000000 | 304:46:00 |
| 14 | 5.6 | 505500000000 | 362:57:00 |
| 15 | 6 | 563310000000 | 432:09:00 |
| 16 | 6.4 | 627270000000 | 513:46:00 |
| 17 | 6.8 | 698200000000 | 609:15:00 |
| 18 | 7.2 | 776960000000 | 720:06:00 |
| 19 | 7.6 | 864450000000 | 847:54:00 |
| 20 | 8 | 961600000000 | 994:16:00 |
| 21 | 8.4 | 1070000000000 | 1160:52:00 |
| 22 | 8.8 | 1190000000000 | 1349:26:00 |
| 23 | 9.2 | 1320000000000 | 1561:45:00 |
| 24 | 9.6 | 1470000000000 | 1799:39:00 |
| 25 | 10 | 1630000000000 | 2065:02:00 |
| 26 | 10.4 | 1810000000000 | 2359:49:00 |
| 27 | 10.8 | 2000000000000 | 2686:00:00 |
| 28 | 11.2 | 2210000000000 | 3045:37:00 |
| 29 | 11.6 | 2450000000000 | 3440:43:00 |
| 30 | 12 | 2700000000000 | 3873:28:00 |

### Vampire Enemy Attack

Category: Enemies · SDK slug: `vampire_enemy_attack` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Vampire Enemy Defense

Category: Enemies · SDK slug: `vampire_enemy_defense` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Vampire Enemy Health

Category: Enemies · SDK slug: `vampire_enemy_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | -0.004 | 250000000000000000 | 10d 19h 11m |
| 2 | -0.008 | 500000000000000000 | 21d 14h 22m |
| 3 | -0.012 | 750000000000000000 | 32d 9h 33m |
| 4 | -0.016 | 1000000000000000000 | 43d 4h 45m |
| 5 | -0.02 | 1250000000000000000 | 53d 23h 56m |
| 6 | -0.024 | 1500000000000000000 | 64d 19h 7m |
| 7 | -0.028 | 1750000000000000000 | 75d 14h 19m |
| 8 | -0.032 | 2000000000000000000 | 86d 9h 30m |
| 9 | -0.036 | 2250000000000000000 | 97d 4h 41m |
| 10 | -0.04 | 2500000000000000000 | 107d 23h 53m |
| 11 | -0.044 | 2750000000000000000 | 118d 19h 4m |
| 12 | -0.048 | 3000000000000000000 | 129d 14h 15m |
| 13 | -0.052 | 3250000000000000000 | 140d 9h 27m |
| 14 | -0.056 | 3500000000000000000 | 151d 4h 38m |
| 15 | -0.06 | 3750000000000000000 | 161d 23h 49m |
| 16 | -0.064 | 4000000000000000000 | 172d 19h 0m |
| 17 | -0.068 | 4250000000000000000 | 183d 14h 12m |
| 18 | -0.072 | 4500000000000000000 | 194d 9h 23m |
| 19 | -0.076 | 4750000000000000000 | 205d 4h 34m |
| 20 | -0.08 | 5000000000000000000 | 215d 23h 46m |
| 21 | -0.084 | 5250000000000000000 | 226d 18h 57m |
| 22 | -0.088 | 5500000000000000000 | 237d 14h 8m |
| 23 | -0.092 | 5750000000000000000 | 248d 9h 20m |
| 24 | -0.096 | 6000000000000000000 | 259d 4h 31m |
| 25 | -0.1 | 6250000000000000000 | 269d 23h 42m |
| 26 | -0.104 | 6500000000000000000 | 280d 18h 54m |
| 27 | -0.108 | 6750000000000000000 | 291d 14h 5m |
| 28 | -0.112 | 7000000000000000000 | 302d 9h 16m |
| 29 | -0.116 | 7250000000000000000 | 313d 4h 27m |
| 30 | -0.12 | 7500000000000000000 | 323d 23h 39m |

### Battle Condition Reduction

Category: Main · SDK slug: `battle_condition_reduction` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1000000000000000 | 400:00:00 |
| 2 | 2 | 2100000000000000 | 800:00:00 |
| 3 | 3 | 4200000000000000 | 1200:00:00 |
| 4 | 4 | 8600000000000000 | 1600:00:00 |
| 5 | 5 | 17700000000000000 | 2000:00:00 |
| 6 | 6 | 36200000000000000 | 2400:00:00 |
| 7 | 7 | 74200000000000000 | 2800:00:00 |
| 8 | 8 | 152200000000000000 | 3200:00:00 |
| 9 | 9 | 311900000000000000 | 3600:00:00 |
| 10 | 10 | 639400000000000000 | 4000:00:00 |

### Buy Multiplier

Category: Main · SDK slug: `buy_multiplier` · max level: 4

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 2500 | 00:59:59 |
| 2 | 2 | 10000 | 05:33:00 |
| 3 | 3 | 50000 | 27:46:00 |
| 4 | 4 | 500000 | 55:33:00 |

### Card Presets

Category: Main · SDK slug: `card_presets` · max level: 5

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 350000 | 13:53:20 |
| 2 | 2 | 35000000 | 4d 0h 0m |
| 3 | 3 | 3500000000 | 7d 0h 0m |
| 4 | 4 | 350000000000 | 10d 0h 0m |
| 5 | 5 | 35000000000000 | 14d 0h 0m |

### Dissonant Echo - Attack

Category: Main · SDK slug: `dissonant_echo_attack` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000 | 20d 20h 0m |
| 2 | 0.015 | 2250000000000000 | 41d 16h 0m |
| 3 | 0.02 | 5062500000000000 | 62d 12h 0m |
| 4 | 0.025 | 11390625000000000 | 83d 8h 0m |
| 5 | 0.03 | 25628906250000000 | 104d 4h 0m |
| 6 | 0.035 | 57665039060000000 | 125d 0h 0m |
| 7 | 0.04 | 129746337890000000 | 145d 20h 0m |
| 8 | 0.045 | 291929260250000000 | 166d 16h 0m |
| 9 | 0.05 | 656840835570000000 | 187d 12h 0m |
| 10 | 0.055 | 1477891880040000000 | 208d 8h 0m |
| 11 | 0.06 | 3325256730080000000 | 229d 4h 0m |
| 12 | 0.065 | 7481827642680000000 | 250d 0h 0m |
| 13 | 0.07 | 16834112196030001000 | 270d 20h 0m |
| 14 | 0.075 | 37876752441060000000 | 291d 16h 0m |
| 15 | 0.08 | 85222692992390000000 | 312d 12h 0m |
| 16 | 0.085 | 191751059232880000000 | 333d 8h 0m |
| 17 | 0.09 | 431439883273990000000 | 354d 4h 0m |
| 18 | 0.095 | 970739737366480000000 | 375d 0h 0m |
| 19 | 0.1 | 2.18416440907457e+21 | 395d 20h 0m |
| 20 | 0.105 | 4.91436992041778e+21 | 416d 16h 0m |

### Dissonant Echo - Defense

Category: Main · SDK slug: `dissonant_echo_defense` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000 | 20d 20h 0m |
| 2 | 0.015 | 2250000000000000 | 41d 16h 0m |
| 3 | 0.02 | 5062500000000000 | 62d 12h 0m |
| 4 | 0.025 | 11390625000000000 | 83d 8h 0m |
| 5 | 0.03 | 25628906250000000 | 104d 4h 0m |
| 6 | 0.035 | 57665039060000000 | 125d 0h 0m |
| 7 | 0.04 | 129746337890000000 | 145d 20h 0m |
| 8 | 0.045 | 291929260250000000 | 166d 16h 0m |
| 9 | 0.05 | 656840835570000000 | 187d 12h 0m |
| 10 | 0.055 | 1477891880040000000 | 208d 8h 0m |
| 11 | 0.06 | 3325256730080000000 | 229d 4h 0m |
| 12 | 0.065 | 7481827642680000000 | 250d 0h 0m |
| 13 | 0.07 | 16834112196030001000 | 270d 20h 0m |
| 14 | 0.075 | 37876752441060000000 | 291d 16h 0m |
| 15 | 0.08 | 85222692992390000000 | 312d 12h 0m |
| 16 | 0.085 | 191751059232880000000 | 333d 8h 0m |
| 17 | 0.09 | 431439883273990000000 | 354d 4h 0m |
| 18 | 0.095 | 970739737366480000000 | 375d 0h 0m |
| 19 | 0.1 | 2.18416440907457e+21 | 395d 20h 0m |
| 20 | 0.105 | 4.91436992041778e+21 | 416d 16h 0m |

### Dissonant Echo - Ultimate Weapons

Category: Main · SDK slug: `dissonant_echo_ultimate_weapons` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000 | 20d 20h 0m |
| 2 | 0.015 | 2250000000000000 | 41d 16h 0m |
| 3 | 0.02 | 5062500000000000 | 62d 12h 0m |
| 4 | 0.025 | 11390625000000000 | 83d 8h 0m |
| 5 | 0.03 | 25628906250000000 | 104d 4h 0m |
| 6 | 0.035 | 57665039060000000 | 125d 0h 0m |
| 7 | 0.04 | 129746337890000000 | 145d 20h 0m |
| 8 | 0.045 | 291929260250000000 | 166d 16h 0m |
| 9 | 0.05 | 656840835570000000 | 187d 12h 0m |
| 10 | 0.055 | 1477891880040000000 | 208d 8h 0m |
| 11 | 0.06 | 3325256730080000000 | 229d 4h 0m |
| 12 | 0.065 | 7481827642680000000 | 250d 0h 0m |
| 13 | 0.07 | 16834112196030001000 | 270d 20h 0m |
| 14 | 0.075 | 37876752441060000000 | 291d 16h 0m |
| 15 | 0.08 | 85222692992390000000 | 312d 12h 0m |
| 16 | 0.085 | 191751059232880000000 | 333d 8h 0m |
| 17 | 0.09 | 431439883273990000000 | 354d 4h 0m |
| 18 | 0.095 | 970739737366480000000 | 375d 0h 0m |
| 19 | 0.1 | 2.18416440907457e+21 | 395d 20h 0m |
| 20 | 0.105 | 4.91436992041778e+21 | 416d 16h 0m |

### Dissonant Echo - Utility

Category: Main · SDK slug: `dissonant_echo_utility` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 1000000000000000 | 20d 20h 0m |
| 2 | 0.015 | 2250000000000000 | 41d 16h 0m |
| 3 | 0.02 | 5062500000000000 | 62d 12h 0m |
| 4 | 0.025 | 11390625000000000 | 83d 8h 0m |
| 5 | 0.03 | 25628906250000000 | 104d 4h 0m |
| 6 | 0.035 | 57665039060000000 | 125d 0h 0m |
| 7 | 0.04 | 129746337890000000 | 145d 20h 0m |
| 8 | 0.045 | 291929260250000000 | 166d 16h 0m |
| 9 | 0.05 | 656840835570000000 | 187d 12h 0m |
| 10 | 0.055 | 1477891880040000000 | 208d 8h 0m |
| 11 | 0.06 | 3325256730080000000 | 229d 4h 0m |
| 12 | 0.065 | 7481827642680000000 | 250d 0h 0m |
| 13 | 0.07 | 16834112196030001000 | 270d 20h 0m |
| 14 | 0.075 | 37876752441060000000 | 291d 16h 0m |
| 15 | 0.08 | 85222692992390000000 | 312d 12h 0m |
| 16 | 0.085 | 191751059232880000000 | 333d 8h 0m |
| 17 | 0.09 | 431439883273990000000 | 354d 4h 0m |
| 18 | 0.095 | 970739737366480000000 | 375d 0h 0m |
| 19 | 0.1 | 2.18416440907457e+21 | 395d 20h 0m |
| 20 | 0.105 | 4.91436992041778e+21 | 416d 16h 0m |

### Enhancement Attack - Coin Discount

Category: Main · SDK slug: `enhancement_attack_coin_discount` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.003 | 1000000000 | 1d 1h 55m |
| 2 | 0.006 | 1300000000 | 2d 3h 50m |
| 3 | 0.009 | 1690000000 | 3d 5h 45m |
| 4 | 0.012 | 2197000000 | 4d 7h 40m |
| 5 | 0.015 | 2856100000 | 5d 9h 35m |
| 6 | 0.018 | 3712930000 | 6d 11h 30m |
| 7 | 0.021 | 4826809000 | 7d 13h 25m |
| 8 | 0.024 | 6274851700 | 8d 15h 21m |
| 9 | 0.027 | 8157307210 | 9d 17h 16m |
| 10 | 0.03 | 10604499370 | 10d 19h 11m |
| 11 | 0.033 | 13785849180 | 11d 21h 6m |
| 12 | 0.036 | 17921603940 | 12d 23h 1m |
| 13 | 0.039 | 23298085120 | 14d 0h 56m |
| 14 | 0.042 | 30287510660 | 15d 2h 51m |
| 15 | 0.045 | 39373763860 | 16d 4h 46m |
| 16 | 0.048 | 51185893010 | 17d 6h 42m |
| 17 | 0.051 | 66541660920 | 18d 8h 37m |
| 18 | 0.054 | 86504159190 | 19d 10h 32m |
| 19 | 0.057 | 112455407000 | 20d 12h 27m |
| 20 | 0.06 | 146192029000 | 21d 14h 22m |
| 21 | 0.063 | 190049637700 | 22d 16h 17m |
| 22 | 0.066 | 247064529100 | 23d 18h 12m |
| 23 | 0.069 | 321183887800 | 24d 20h 8m |
| 24 | 0.072 | 417539054100 | 25d 22h 3m |
| 25 | 0.075 | 542800770400 | 26d 23h 58m |
| 26 | 0.078 | 705641001500 | 28d 1h 53m |
| 27 | 0.081 | 917333301900 | 29d 3h 48m |
| 28 | 0.084 | 1192533293000 | 30d 5h 43m |
| 29 | 0.087 | 1550293280000 | 31d 7h 38m |
| 30 | 0.09 | 2015381264000 | 32d 9h 33m |
| 31 | 0.093 | 2619995644000 | 33d 11h 29m |
| 32 | 0.096 | 3405994337000 | 34d 13h 24m |
| 33 | 0.099 | 4427792638000 | 35d 15h 19m |
| 34 | 0.102 | 5756130429000 | 36d 17h 14m |
| 35 | 0.105 | 7482969558000 | 37d 19h 9m |
| 36 | 0.108 | 9727860425000 | 38d 21h 4m |
| 37 | 0.111 | 12646218550000 | 39d 22h 59m |
| 38 | 0.114 | 16440084120000 | 41d 0h 54m |
| 39 | 0.117 | 21372109350000 | 42d 2h 50m |
| 40 | 0.12 | 27783742160000 | 43d 4h 45m |
| 41 | 0.123 | 36118864810000 | 44d 6h 40m |
| 42 | 0.126 | 46954524250000 | 45d 8h 35m |
| 43 | 0.129 | 61040881530000 | 46d 10h 30m |
| 44 | 0.132 | 79353145980000 | 47d 12h 25m |
| 45 | 0.135 | 103159089800000 | 48d 14h 20m |
| 46 | 0.138 | 134106816700000 | 49d 16h 16m |
| 47 | 0.141 | 174338861700000 | 50d 18h 11m |
| 48 | 0.144 | 226640520200000 | 51d 20h 6m |
| 49 | 0.147 | 294632676300000 | 52d 22h 1m |
| 50 | 0.15 | 383022479200000 | 53d 23h 56m |
| 51 | 0.153 | 497929223000000 | 55d 1h 51m |
| 52 | 0.156 | 647307989900000 | 56d 3h 46m |
| 53 | 0.159 | 841500386800000 | 57d 5h 41m |
| 54 | 0.162 | 1093950503000000 | 58d 7h 37m |
| 55 | 0.165 | 1422135654000000 | 59d 9h 32m |
| 56 | 0.168 | 1848776350000000 | 60d 11h 27m |
| 57 | 0.171 | 2403409255000000 | 61d 13h 22m |
| 58 | 0.174 | 3124432031000000 | 62d 15h 17m |
| 59 | 0.177 | 4061761641000000 | 63d 17h 12m |
| 60 | 0.18 | 5280290133000000 | 64d 19h 7m |
| 61 | 0.183 | 6864377173000000 | 65d 21h 2m |
| 62 | 0.186 | 8923690324999999 | 66d 22h 58m |
| 63 | 0.189 | 11600797420000000 | 68d 0h 53m |
| 64 | 0.192 | 15081036650000000 | 69d 2h 48m |
| 65 | 0.195 | 19605347640000000 | 70d 4h 43m |
| 66 | 0.198 | 25486951940000000 | 71d 6h 38m |
| 67 | 0.201 | 33133037520000000 | 72d 8h 33m |
| 68 | 0.204 | 43072948770000000 | 73d 10h 28m |
| 69 | 0.207 | 55994833400000000 | 74d 12h 24m |
| 70 | 0.21 | 72793283420000000 | 75d 14h 19m |
| 71 | 0.213 | 94631268450000000 | 76d 16h 14m |
| 72 | 0.216 | 123020649000000000 | 77d 18h 9m |
| 73 | 0.219 | 159926843700000000 | 78d 20h 4m |
| 74 | 0.222 | 207904896800000000 | 79d 21h 59m |
| 75 | 0.225 | 270276365800000000 | 80d 23h 54m |
| 76 | 0.228 | 351359275600000000 | 82d 1h 49m |
| 77 | 0.231 | 456767058200000000 | 83d 3h 45m |
| 78 | 0.234 | 593797175700000000 | 84d 5h 40m |
| 79 | 0.237 | 771936328400000000 | 85d 7h 35m |
| 80 | 0.24 | 1003517227000000000 | 86d 9h 30m |
| 81 | 0.243 | 1304572395000000000 | 87d 11h 25m |
| 82 | 0.246 | 1695944114000000000 | 88d 13h 20m |
| 83 | 0.249 | 2204727348000000000 | 89d 15h 15m |
| 84 | 0.252 | 2866145552000000000 | 90d 17h 10m |
| 85 | 0.255 | 3725989218000000000 | 91d 19h 6m |
| 86 | 0.258 | 4843785983000000000 | 92d 21h 1m |
| 87 | 0.261 | 6296921778000000000 | 93d 22h 56m |
| 88 | 0.264 | 8185998311000000000 | 95d 0h 51m |
| 89 | 0.267 | 10641797804000000000 | 96d 2h 46m |
| 90 | 0.27 | 13834337145000000000 | 97d 4h 41m |
| 91 | 0.273 | 17984638289000000000 | 98d 6h 36m |
| 92 | 0.276 | 23380029776000000000 | 99d 8h 32m |
| 93 | 0.279 | 30394038708000000000 | 100d 10h 27m |
| 94 | 0.282 | 39512250321000000000 | 101d 12h 22m |
| 95 | 0.285 | 51365925417000000000 | 102d 14h 17m |
| 96 | 0.288 | 66775703042000000000 | 103d 16h 12m |
| 97 | 0.291 | 86808413955000000000 | 104d 18h 7m |
| 98 | 0.294 | 112850938141000000000 | 105d 20h 2m |
| 99 | 0.297 | 146706219584000000000 | 106d 21h 57m |
| 100 | 0.3 | 190718085459000000000 | 107d 23h 53m |

### Enhancement Defense - Coin Discount

Category: Main · SDK slug: `enhancement_defense_coin_discount` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.003 | 1000000000 | 1d 1h 55m |
| 2 | 0.006 | 1300000000 | 2d 3h 50m |
| 3 | 0.009 | 1690000000 | 3d 5h 45m |
| 4 | 0.012 | 2197000000 | 4d 7h 40m |
| 5 | 0.015 | 2856100000 | 5d 9h 35m |
| 6 | 0.018 | 3712930000 | 6d 11h 30m |
| 7 | 0.021 | 4826809000 | 7d 13h 25m |
| 8 | 0.024 | 6274851700 | 8d 15h 21m |
| 9 | 0.027 | 8157307210 | 9d 17h 16m |
| 10 | 0.03 | 10604499370 | 10d 19h 11m |
| 11 | 0.033 | 13785849180 | 11d 21h 6m |
| 12 | 0.036 | 17921603940 | 12d 23h 1m |
| 13 | 0.039 | 23298085120 | 14d 0h 56m |
| 14 | 0.042 | 30287510660 | 15d 2h 51m |
| 15 | 0.045 | 39373763860 | 16d 4h 46m |
| 16 | 0.048 | 51185893010 | 17d 6h 42m |
| 17 | 0.051 | 66541660920 | 18d 8h 37m |
| 18 | 0.054 | 86504159190 | 19d 10h 32m |
| 19 | 0.057 | 112455407000 | 20d 12h 27m |
| 20 | 0.06 | 146192029000 | 21d 14h 22m |
| 21 | 0.063 | 190049637700 | 22d 16h 17m |
| 22 | 0.066 | 247064529100 | 23d 18h 12m |
| 23 | 0.069 | 321183887800 | 24d 20h 8m |
| 24 | 0.072 | 417539054100 | 25d 22h 3m |
| 25 | 0.075 | 542800770400 | 26d 23h 58m |
| 26 | 0.078 | 705641001500 | 28d 1h 53m |
| 27 | 0.081 | 917333301900 | 29d 3h 48m |
| 28 | 0.084 | 1192533293000 | 30d 5h 43m |
| 29 | 0.087 | 1550293280000 | 31d 7h 38m |
| 30 | 0.09 | 2015381264000 | 32d 9h 33m |
| 31 | 0.093 | 2619995644000 | 33d 11h 29m |
| 32 | 0.096 | 3405994337000 | 34d 13h 24m |
| 33 | 0.099 | 4427792638000 | 35d 15h 19m |
| 34 | 0.102 | 5756130429000 | 36d 17h 14m |
| 35 | 0.105 | 7482969558000 | 37d 19h 9m |
| 36 | 0.108 | 9727860425000 | 38d 21h 4m |
| 37 | 0.111 | 12646218550000 | 39d 22h 59m |
| 38 | 0.114 | 16440084120000 | 41d 0h 54m |
| 39 | 0.117 | 21372109350000 | 42d 2h 50m |
| 40 | 0.12 | 27783742160000 | 43d 4h 45m |
| 41 | 0.123 | 36118864810000 | 44d 6h 40m |
| 42 | 0.126 | 46954524250000 | 45d 8h 35m |
| 43 | 0.129 | 61040881530000 | 46d 10h 30m |
| 44 | 0.132 | 79353145980000 | 47d 12h 25m |
| 45 | 0.135 | 103159089800000 | 48d 14h 20m |
| 46 | 0.138 | 134106816700000 | 49d 16h 16m |
| 47 | 0.141 | 174338861700000 | 50d 18h 11m |
| 48 | 0.144 | 226640520200000 | 51d 20h 6m |
| 49 | 0.147 | 294632676300000 | 52d 22h 1m |
| 50 | 0.15 | 383022479200000 | 53d 23h 56m |
| 51 | 0.153 | 497929223000000 | 55d 1h 51m |
| 52 | 0.156 | 647307989900000 | 56d 3h 46m |
| 53 | 0.159 | 841500386800000 | 57d 5h 41m |
| 54 | 0.162 | 1093950503000000 | 58d 7h 37m |
| 55 | 0.165 | 1422135654000000 | 59d 9h 32m |
| 56 | 0.168 | 1848776350000000 | 60d 11h 27m |
| 57 | 0.171 | 2403409255000000 | 61d 13h 22m |
| 58 | 0.174 | 3124432031000000 | 62d 15h 17m |
| 59 | 0.177 | 4061761641000000 | 63d 17h 12m |
| 60 | 0.18 | 5280290133000000 | 64d 19h 7m |
| 61 | 0.183 | 6864377173000000 | 65d 21h 2m |
| 62 | 0.186 | 8923690324999999 | 66d 22h 58m |
| 63 | 0.189 | 11600797420000000 | 68d 0h 53m |
| 64 | 0.192 | 15081036650000000 | 69d 2h 48m |
| 65 | 0.195 | 19605347640000000 | 70d 4h 43m |
| 66 | 0.198 | 25486951940000000 | 71d 6h 38m |
| 67 | 0.201 | 33133037520000000 | 72d 8h 33m |
| 68 | 0.204 | 43072948770000000 | 73d 10h 28m |
| 69 | 0.207 | 55994833400000000 | 74d 12h 24m |
| 70 | 0.21 | 72793283420000000 | 75d 14h 19m |
| 71 | 0.213 | 94631268450000000 | 76d 16h 14m |
| 72 | 0.216 | 123020649000000000 | 77d 18h 9m |
| 73 | 0.219 | 159926843700000000 | 78d 20h 4m |
| 74 | 0.222 | 207904896800000000 | 79d 21h 59m |
| 75 | 0.225 | 270276365800000000 | 80d 23h 54m |
| 76 | 0.228 | 351359275600000000 | 82d 1h 49m |
| 77 | 0.231 | 456767058200000000 | 83d 3h 45m |
| 78 | 0.234 | 593797175700000000 | 84d 5h 40m |
| 79 | 0.237 | 771936328400000000 | 85d 7h 35m |
| 80 | 0.24 | 1003517227000000000 | 86d 9h 30m |
| 81 | 0.243 | 1304572395000000000 | 87d 11h 25m |
| 82 | 0.246 | 1695944114000000000 | 88d 13h 20m |
| 83 | 0.249 | 2204727348000000000 | 89d 15h 15m |
| 84 | 0.252 | 2866145552000000000 | 90d 17h 10m |
| 85 | 0.255 | 3725989218000000000 | 91d 19h 6m |
| 86 | 0.258 | 4843785983000000000 | 92d 21h 1m |
| 87 | 0.261 | 6296921778000000000 | 93d 22h 56m |
| 88 | 0.264 | 8185998311000000000 | 95d 0h 51m |
| 89 | 0.267 | 10641797804000000000 | 96d 2h 46m |
| 90 | 0.27 | 13834337145000000000 | 97d 4h 41m |
| 91 | 0.273 | 17984638289000000000 | 98d 6h 36m |
| 92 | 0.276 | 23380029776000000000 | 99d 8h 32m |
| 93 | 0.279 | 30394038708000000000 | 100d 10h 27m |
| 94 | 0.282 | 39512250321000000000 | 101d 12h 22m |
| 95 | 0.285 | 51365925417000000000 | 102d 14h 17m |
| 96 | 0.288 | 66775703042000000000 | 103d 16h 12m |
| 97 | 0.291 | 86808413955000000000 | 104d 18h 7m |
| 98 | 0.294 | 112850938141000000000 | 105d 20h 2m |
| 99 | 0.297 | 146706219584000000000 | 106d 21h 57m |
| 100 | 0.3 | 190718085459000000000 | 107d 23h 53m |

### Enhancement Utility - Coin Discount

Category: Main · SDK slug: `enhancement_utility_coin_discount` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.003 | 1000000000 | 1d 1h 55m |
| 2 | 0.006 | 1300000000 | 2d 3h 50m |
| 3 | 0.009 | 1690000000 | 3d 5h 45m |
| 4 | 0.012 | 2197000000 | 4d 7h 40m |
| 5 | 0.015 | 2856100000 | 5d 9h 35m |
| 6 | 0.018 | 3712930000 | 6d 11h 30m |
| 7 | 0.021 | 4826809000 | 7d 13h 25m |
| 8 | 0.024 | 6274851700 | 8d 15h 21m |
| 9 | 0.027 | 8157307210 | 9d 17h 16m |
| 10 | 0.03 | 10604499370 | 10d 19h 11m |
| 11 | 0.033 | 13785849180 | 11d 21h 6m |
| 12 | 0.036 | 17921603940 | 12d 23h 1m |
| 13 | 0.039 | 23298085120 | 14d 0h 56m |
| 14 | 0.042 | 30287510660 | 15d 2h 51m |
| 15 | 0.045 | 39373763860 | 16d 4h 46m |
| 16 | 0.048 | 51185893010 | 17d 6h 42m |
| 17 | 0.051 | 66541660920 | 18d 8h 37m |
| 18 | 0.054 | 86504159190 | 19d 10h 32m |
| 19 | 0.057 | 112455407000 | 20d 12h 27m |
| 20 | 0.06 | 146192029000 | 21d 14h 22m |
| 21 | 0.063 | 190049637700 | 22d 16h 17m |
| 22 | 0.066 | 247064529100 | 23d 18h 12m |
| 23 | 0.069 | 321183887800 | 24d 20h 8m |
| 24 | 0.072 | 417539054100 | 25d 22h 3m |
| 25 | 0.075 | 542800770400 | 26d 23h 58m |
| 26 | 0.078 | 705641001500 | 28d 1h 53m |
| 27 | 0.081 | 917333301900 | 29d 3h 48m |
| 28 | 0.084 | 1192533293000 | 30d 5h 43m |
| 29 | 0.087 | 1550293280000 | 31d 7h 38m |
| 30 | 0.09 | 2015381264000 | 32d 9h 33m |
| 31 | 0.093 | 2619995644000 | 33d 11h 29m |
| 32 | 0.096 | 3405994337000 | 34d 13h 24m |
| 33 | 0.099 | 4427792638000 | 35d 15h 19m |
| 34 | 0.102 | 5756130429000 | 36d 17h 14m |
| 35 | 0.105 | 7482969558000 | 37d 19h 9m |
| 36 | 0.108 | 9727860425000 | 38d 21h 4m |
| 37 | 0.111 | 12646218550000 | 39d 22h 59m |
| 38 | 0.114 | 16440084120000 | 41d 0h 54m |
| 39 | 0.117 | 21372109350000 | 42d 2h 50m |
| 40 | 0.12 | 27783742160000 | 43d 4h 45m |
| 41 | 0.123 | 36118864810000 | 44d 6h 40m |
| 42 | 0.126 | 46954524250000 | 45d 8h 35m |
| 43 | 0.129 | 61040881530000 | 46d 10h 30m |
| 44 | 0.132 | 79353145980000 | 47d 12h 25m |
| 45 | 0.135 | 103159089800000 | 48d 14h 20m |
| 46 | 0.138 | 134106816700000 | 49d 16h 16m |
| 47 | 0.141 | 174338861700000 | 50d 18h 11m |
| 48 | 0.144 | 226640520200000 | 51d 20h 6m |
| 49 | 0.147 | 294632676300000 | 52d 22h 1m |
| 50 | 0.15 | 383022479200000 | 53d 23h 56m |
| 51 | 0.153 | 497929223000000 | 55d 1h 51m |
| 52 | 0.156 | 647307989900000 | 56d 3h 46m |
| 53 | 0.159 | 841500386800000 | 57d 5h 41m |
| 54 | 0.162 | 1093950503000000 | 58d 7h 37m |
| 55 | 0.165 | 1422135654000000 | 59d 9h 32m |
| 56 | 0.168 | 1848776350000000 | 60d 11h 27m |
| 57 | 0.171 | 2403409255000000 | 61d 13h 22m |
| 58 | 0.174 | 3124432031000000 | 62d 15h 17m |
| 59 | 0.177 | 4061761641000000 | 63d 17h 12m |
| 60 | 0.18 | 5280290133000000 | 64d 19h 7m |
| 61 | 0.183 | 6864377173000000 | 65d 21h 2m |
| 62 | 0.186 | 8923690324999999 | 66d 22h 58m |
| 63 | 0.189 | 11600797420000000 | 68d 0h 53m |
| 64 | 0.192 | 15081036650000000 | 69d 2h 48m |
| 65 | 0.195 | 19605347640000000 | 70d 4h 43m |
| 66 | 0.198 | 25486951940000000 | 71d 6h 38m |
| 67 | 0.201 | 33133037520000000 | 72d 8h 33m |
| 68 | 0.204 | 43072948770000000 | 73d 10h 28m |
| 69 | 0.207 | 55994833400000000 | 74d 12h 24m |
| 70 | 0.21 | 72793283420000000 | 75d 14h 19m |
| 71 | 0.213 | 94631268450000000 | 76d 16h 14m |
| 72 | 0.216 | 123020649000000000 | 77d 18h 9m |
| 73 | 0.219 | 159926843700000000 | 78d 20h 4m |
| 74 | 0.222 | 207904896800000000 | 79d 21h 59m |
| 75 | 0.225 | 270276365800000000 | 80d 23h 54m |
| 76 | 0.228 | 351359275600000000 | 82d 1h 49m |
| 77 | 0.231 | 456767058200000000 | 83d 3h 45m |
| 78 | 0.234 | 593797175700000000 | 84d 5h 40m |
| 79 | 0.237 | 771936328400000000 | 85d 7h 35m |
| 80 | 0.24 | 1003517227000000000 | 86d 9h 30m |
| 81 | 0.243 | 1304572395000000000 | 87d 11h 25m |
| 82 | 0.246 | 1695944114000000000 | 88d 13h 20m |
| 83 | 0.249 | 2204727348000000000 | 89d 15h 15m |
| 84 | 0.252 | 2866145552000000000 | 90d 17h 10m |
| 85 | 0.255 | 3725989218000000000 | 91d 19h 6m |
| 86 | 0.258 | 4843785983000000000 | 92d 21h 1m |
| 87 | 0.261 | 6296921778000000000 | 93d 22h 56m |
| 88 | 0.264 | 8185998311000000000 | 95d 0h 51m |
| 89 | 0.267 | 10641797804000000000 | 96d 2h 46m |
| 90 | 0.27 | 13834337145000000000 | 97d 4h 41m |
| 91 | 0.273 | 17984638289000000000 | 98d 6h 36m |
| 92 | 0.276 | 23380029776000000000 | 99d 8h 32m |
| 93 | 0.279 | 30394038708000000000 | 100d 10h 27m |
| 94 | 0.282 | 39512250321000000000 | 101d 12h 22m |
| 95 | 0.285 | 51365925417000000000 | 102d 14h 17m |
| 96 | 0.288 | 66775703042000000000 | 103d 16h 12m |
| 97 | 0.291 | 86808413955000000000 | 104d 18h 7m |
| 98 | 0.294 | 112850938141000000000 | 105d 20h 2m |
| 99 | 0.297 | 146706219584000000000 | 106d 21h 57m |
| 100 | 0.3 | 190718085459000000000 | 107d 23h 53m |

### Game Speed

Category: Main · SDK slug: `game_speed` · max level: 7

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.5 | 300 | 00:09:59 |
| 2 | 2 | 2500 | 02:29:00 |
| 3 | 2.5 | 12000 | 09:59:00 |
| 4 | 3 | 50000 | 34:43:00 |
| 5 | 3.5 | 150000 | 91:39:00 |
| 6 | 4 | 500000 | 337:46:00 |
| 7 | 4.5 | 1000000 | 611:06:00 |

### Global Presets

Category: Main · SDK slug: `global_presets` · max level: -Infinity

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|

### Labs Coin Discount

Category: Main · SDK slug: `labs_coin_discount` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.3 | 40 | 00:00:19 |
| 2 | 0.6 | 83 | 00:09:49 |
| 3 | 0.9 | 210 | 00:23:49 |
| 4 | 1.2 | 517 | 00:44:32 |
| 5 | 1.5 | 1100 | 01:13:00 |
| 6 | 1.8 | 2070 | 01:52:00 |
| 7 | 2.1 | 3510 | 02:42:00 |
| 8 | 2.4 | 5550 | 03:45:00 |
| 9 | 2.7 | 8270 | 05:01:00 |
| 10 | 3 | 11790 | 06:31:00 |
| 11 | 3.3 | 16200 | 08:17:00 |
| 12 | 3.6 | 21620 | 10:19:00 |
| 13 | 3.9 | 28150 | 12:39:00 |
| 14 | 4.2 | 35890 | 15:16:00 |
| 15 | 4.5 | 44940 | 18:13:00 |
| 16 | 4.8 | 55400 | 21:29:00 |
| 17 | 5.1 | 67380 | 25:05:00 |
| 18 | 5.4 | 80990 | 29:03:00 |
| 19 | 5.7 | 96310 | 33:33:00 |
| 20 | 6 | 113450 | 38:05:00 |
| 21 | 6.3 | 132510 | 43:11:00 |
| 22 | 6.6 | 153580 | 48:40:00 |
| 23 | 6.9 | 176770 | 54:34:00 |
| 24 | 7.2 | 202170 | 60:54:00 |
| 25 | 7.5 | 229870 | 67:39:00 |
| 26 | 7.8 | 259970 | 74:51:00 |
| 27 | 8.1 | 292560 | 82:29:00 |
| 28 | 8.4 | 327730 | 90:36:00 |
| 29 | 8.7 | 365580 | 99:11:00 |
| 30 | 9 | 406200 | 108:14:00 |
| 31 | 9.3 | 449660 | 117:47:00 |
| 32 | 9.6 | 496070 | 127:50:00 |
| 33 | 9.9 | 545500 | 138:23:00 |
| 34 | 10.2 | 598050 | 149:28:00 |
| 35 | 10.5 | 653790 | 161:03:00 |
| 36 | 10.8 | 712810 | 173:11:00 |
| 37 | 11.1 | 775190 | 185:52:00 |
| 38 | 11.4 | 841010 | 199:06:00 |
| 39 | 11.7 | 910340 | 212:53:00 |
| 40 | 12 | 983280 | 227:14:00 |
| 41 | 12.3 | 1060000 | 242:10:00 |
| 42 | 12.6 | 1140000 | 257:41:00 |
| 43 | 12.9 | 1220000 | 273:48:00 |
| 44 | 13.2 | 1310000 | 290:30:00 |
| 45 | 13.5 | 1400000 | 307:50:00 |
| 46 | 13.8 | 1500000 | 325:46:00 |
| 47 | 14.1 | 1600000 | 344:19:00 |
| 48 | 14.4 | 1710000 | 363:30:00 |
| 49 | 14.7 | 1810000 | 383:20:00 |
| 50 | 15 | 1930000 | 403:48:00 |
| 51 | 15.3 | 2040000 | 424:59:00 |
| 52 | 15.6 | 2170000 | 446:43:00 |
| 53 | 15.9 | 2290000 | 469:11:00 |
| 54 | 16.2 | 2420000 | 492:19:00 |
| 55 | 16.5 | 2560000 | 516:07:00 |
| 56 | 16.8 | 2700000 | 540:38:00 |
| 57 | 17.1 | 2840000 | 565:50:00 |
| 58 | 17.4 | 2990000 | 591:44:00 |
| 59 | 17.7 | 3150000 | 618:21:00 |
| 60 | 18 | 3310000 | 645:40:00 |
| 61 | 18.3 | 3470000 | 673:44:00 |
| 62 | 18.6 | 3640000 | 702:31:00 |
| 63 | 18.9 | 3810000 | 732:02:00 |
| 64 | 19.2 | 3990000 | 762:18:00 |
| 65 | 19.5 | 4180000 | 793:19:00 |
| 66 | 19.8 | 4360000 | 825:05:00 |
| 67 | 20.1 | 4560000 | 857:38:00 |
| 68 | 20.4 | 4760000 | 890:56:00 |
| 69 | 20.7 | 4960000 | 925:01:00 |
| 70 | 21 | 5170000 | 959:53:00 |
| 71 | 21.3 | 5390000 | 995:32:00 |
| 72 | 21.6 | 5610000 | 1031:59:00 |
| 73 | 21.9 | 5840000 | 1069:14:00 |
| 74 | 22.2 | 6070000 | 1107:18:00 |
| 75 | 22.5 | 6300000 | 1146:10:00 |
| 76 | 22.8 | 6550000 | 1185:51:00 |
| 77 | 23.1 | 6800000 | 1226:23:00 |
| 78 | 23.4 | 7050000 | 1267:43:00 |
| 79 | 23.7 | 7310000 | 1309:55:00 |
| 80 | 24 | 7570000 | 1352:57:00 |
| 81 | 24.3 | 7840000 | 1396:50:00 |
| 82 | 24.6 | 8120000 | 1441:34:00 |
| 83 | 24.9 | 8400000 | 1487:10:00 |
| 84 | 25.2 | 8690000 | 1533:38:00 |
| 85 | 25.5 | 8980000 | 1580:58:00 |
| 86 | 25.8 | 9280000 | 1629:11:00 |
| 87 | 26.1 | 9580000 | 1678:18:00 |
| 88 | 26.4 | 9890000 | 1728:17:00 |
| 89 | 26.7 | 10200000 | 1779:11:00 |
| 90 | 27 | 10530000 | 1830:58:00 |
| 91 | 27.3 | 10850000 | 1883:40:00 |
| 92 | 27.6 | 11180000 | 1937:17:00 |
| 93 | 27.9 | 11520000 | 1991:49:00 |
| 94 | 28.2 | 11860000 | 2047:16:00 |
| 95 | 28.5 | 12210000 | 2103:39:00 |
| 96 | 28.8 | 12570000 | 2160:59:00 |
| 97 | 29.1 | 12930000 | 2219:14:00 |
| 98 | 29.4 | 13290000 | 2278:27:00 |
| 99 | 29.7 | 13670000 | 2338:36:00 |

### Labs Speed

Category: Main · SDK slug: `labs_speed` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 40 | 00:00:24 |
| 2 | 1.04 | 83 | 00:09:43 |
| 3 | 1.06 | 211 | 00:22:59 |
| 4 | 1.08 | 522 | 00:42:06 |
| 5 | 1.1 | 1120 | 01:08:00 |
| 6 | 1.12 | 2100 | 01:42:00 |
| 7 | 1.14 | 3580 | 02:25:00 |
| 8 | 1.16 | 5670 | 03:17:00 |
| 9 | 1.18 | 8470 | 04:19:00 |
| 10 | 1.2 | 12120 | 05:32:00 |
| 11 | 1.22 | 16710 | 06:54:00 |
| 12 | 1.24 | 22360 | 08:28:00 |
| 13 | 1.26 | 29200 | 10:12:00 |
| 14 | 1.28 | 37340 | 12:07:00 |
| 15 | 1.3 | 46910 | 14:14:00 |
| 16 | 1.32 | 58010 | 16:31:00 |
| 17 | 1.34 | 70780 | 19:00:00 |
| 18 | 1.36 | 85340 | 21:41:00 |
| 19 | 1.38 | 101810 | 24:33:00 |
| 20 | 1.4 | 120310 | 27:36:00 |
| 21 | 1.42 | 140970 | 30:50:00 |
| 22 | 1.44 | 163910 | 34:16:00 |
| 23 | 1.46 | 189260 | 37:54:00 |
| 24 | 1.48 | 217150 | 41:42:00 |
| 25 | 1.5 | 247700 | 45:42:00 |
| 26 | 1.52 | 281050 | 49:54:00 |
| 27 | 1.54 | 317310 | 54:16:00 |
| 28 | 1.56 | 356620 | 58:50:00 |
| 29 | 1.58 | 399110 | 63:34:00 |
| 30 | 1.6 | 444900 | 68:30:00 |
| 31 | 1.62 | 494140 | 73:37:00 |
| 32 | 1.64 | 546930 | 78:54:00 |
| 33 | 1.66 | 603430 | 84:23:00 |
| 34 | 1.68 | 663760 | 90:02:00 |
| 35 | 1.7 | 728050 | 95:52:00 |
| 36 | 1.72 | 796430 | 101:52:00 |
| 37 | 1.74 | 869040 | 108:04:00 |
| 38 | 1.76 | 946010 | 114:25:00 |
| 39 | 1.78 | 1030000 | 120:57:00 |
| 40 | 1.8 | 1110000 | 127:40:00 |
| 41 | 1.82 | 1200000 | 134:32:00 |
| 42 | 1.84 | 1300000 | 141:35:00 |
| 43 | 1.86 | 1400000 | 148:48:00 |
| 44 | 1.88 | 1510000 | 156:11:00 |
| 45 | 1.9 | 1620000 | 163:44:00 |
| 46 | 1.92 | 1730000 | 171:27:00 |
| 47 | 1.94 | 1860000 | 179:20:00 |
| 48 | 1.96 | 1990000 | 187:22:00 |
| 49 | 1.98 | 2120000 | 195:34:00 |
| 50 | 2 | 2260000 | 203:56:00 |
| 51 | 2.02 | 2400000 | 212:28:00 |
| 52 | 2.04 | 2560000 | 221:09:00 |
| 53 | 2.06 | 2720000 | 229:59:00 |
| 54 | 2.08 | 2880000 | 238:59:00 |
| 55 | 2.1 | 3050000 | 248:08:00 |
| 56 | 2.12 | 3230000 | 257:26:00 |
| 57 | 2.14 | 3420000 | 266:54:00 |
| 58 | 2.16 | 3610000 | 276:30:00 |
| 59 | 2.18 | 3810000 | 286:16:00 |
| 60 | 2.2 | 4020000 | 296:11:00 |
| 61 | 2.22 | 4230000 | 306:14:00 |
| 62 | 2.24 | 4450000 | 316:27:00 |
| 63 | 2.26 | 4680000 | 326:48:00 |
| 64 | 2.28 | 4920000 | 337:18:00 |
| 65 | 2.3 | 5170000 | 347:57:00 |
| 66 | 2.32 | 5420000 | 358:44:00 |
| 67 | 2.34 | 5680000 | 369:40:00 |
| 68 | 2.36 | 5960000 | 380:44:00 |
| 69 | 2.38 | 6240000 | 391:57:00 |
| 70 | 2.4 | 6520000 | 403:18:00 |
| 71 | 2.42 | 6820000 | 414:48:00 |
| 72 | 2.44 | 7130000 | 426:26:00 |
| 73 | 2.46 | 7440000 | 438:12:00 |
| 74 | 2.48 | 7770000 | 450:07:00 |
| 75 | 2.5 | 8100000 | 462:10:00 |
| 76 | 2.52 | 8450000 | 474:20:00 |
| 77 | 2.54 | 8800000 | 486:39:00 |
| 78 | 2.56 | 9170000 | 499:06:00 |
| 79 | 2.58 | 9540000 | 511:41:00 |
| 80 | 2.6 | 9920000 | 524:24:00 |
| 81 | 2.62 | 10320000 | 537:14:00 |
| 82 | 2.64 | 10720000 | 550:13:00 |
| 83 | 2.66 | 11140000 | 563:19:00 |
| 84 | 2.68 | 11570000 | 576:33:00 |
| 85 | 2.7 | 12000000 | 589:55:00 |
| 86 | 2.72 | 12450000 | 603:24:00 |
| 87 | 2.74 | 12910000 | 617:01:00 |
| 88 | 2.76 | 13380000 | 630:45:00 |
| 89 | 2.78 | 13870000 | 644:37:00 |
| 90 | 2.8 | 14360000 | 658:37:00 |
| 91 | 2.82 | 14870000 | 672:44:00 |
| 92 | 2.84 | 15380000 | 686:58:00 |
| 93 | 2.86 | 15910000 | 701:20:00 |
| 94 | 2.88 | 16460000 | 715:49:00 |
| 95 | 2.9 | 17010000 | 730:26:00 |
| 96 | 2.92 | 17580000 | 745:10:00 |
| 97 | 2.94 | 18160000 | 760:00:00 |
| 98 | 2.96 | 18750000 | 774:59:00 |
| 99 | 2.98 | 19360000 | 790:04:00 |

### More Round Stats

Category: Main · SDK slug: `more_round_stats` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 250000 | 11:59:00 |

### Reroll Daily Mission

Category: Main · SDK slug: `reroll_daily_mission` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 20000000 | 39:59:59 |

### Starting Cash

Category: Main · SDK slug: `starting_cash` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 5 | 30 | 00:00:14 |
| 2 | 10 | 71 | 00:06:24 |
| 3 | 15 | 178 | 00:16:24 |
| 4 | 20 | 398 | 00:31:32 |
| 5 | 25 | 772 | 00:52:45 |
| 6 | 30 | 1340 | 01:20:00 |
| 7 | 35 | 2120 | 01:56:00 |
| 8 | 40 | 3170 | 02:39:00 |
| 9 | 45 | 4510 | 03:31:00 |
| 10 | 50 | 6170 | 04:32:00 |
| 11 | 55 | 8170 | 05:43:00 |
| 12 | 60 | 10560 | 07:03:00 |
| 13 | 65 | 13350 | 08:34:00 |
| 14 | 70 | 16580 | 10:15:00 |
| 15 | 75 | 20270 | 12:07:00 |
| 16 | 80 | 24440 | 14:10:00 |
| 17 | 85 | 29130 | 16:25:00 |
| 18 | 90 | 34360 | 18:52:00 |
| 19 | 95 | 40160 | 21:31:00 |
| 20 | 100 | 46540 | 24:22:00 |
| 21 | 105 | 53530 | 27:26:00 |
| 22 | 110 | 61160 | 30:44:00 |
| 23 | 115 | 69460 | 34:14:00 |
| 24 | 120 | 78430 | 37:58:00 |
| 25 | 125 | 88120 | 41:56:00 |
| 26 | 130 | 98530 | 46:07:00 |
| 27 | 135 | 109700 | 50:33:00 |
| 28 | 140 | 121650 | 55:13:00 |
| 29 | 145 | 134390 | 60:08:00 |
| 30 | 150 | 147950 | 65:18:00 |
| 31 | 155 | 162350 | 70:43:00 |
| 32 | 160 | 177620 | 76:23:00 |
| 33 | 165 | 193780 | 82:18:00 |
| 34 | 170 | 210830 | 88:30:00 |
| 35 | 175 | 228820 | 94:57:00 |
| 36 | 180 | 247760 | 101:40:00 |
| 37 | 185 | 267660 | 108:40:00 |
| 38 | 190 | 288560 | 115:55:00 |
| 39 | 195 | 310470 | 123:28:00 |
| 40 | 200 | 333400 | 131:17:00 |
| 41 | 205 | 357390 | 139:24:00 |
| 42 | 210 | 382450 | 147:47:00 |
| 43 | 215 | 408600 | 156:28:00 |
| 44 | 220 | 435870 | 165:26:00 |
| 45 | 225 | 464260 | 174:42:00 |
| 46 | 230 | 493810 | 184:15:00 |
| 47 | 235 | 524530 | 194:07:00 |
| 48 | 240 | 556430 | 204:17:00 |
| 49 | 245 | 589550 | 214:45:00 |
| 50 | 250 | 623890 | 225:31:00 |
| 51 | 255 | 659490 | 236:37:00 |
| 52 | 260 | 696340 | 248:00:00 |
| 53 | 265 | 734490 | 259:43:00 |
| 54 | 270 | 773940 | 271:45:00 |
| 55 | 275 | 814710 | 284:06:00 |
| 56 | 280 | 856830 | 296:46:00 |
| 57 | 285 | 900300 | 309:46:00 |
| 58 | 290 | 945160 | 323:05:00 |
| 59 | 295 | 991410 | 336:44:00 |
| 60 | 300 | 1040000 | 350:43:00 |
| 61 | 305 | 1090000 | 365:03:00 |
| 62 | 310 | 1140000 | 379:42:00 |
| 63 | 315 | 1190000 | 394:41:00 |
| 64 | 320 | 1240000 | 410:01:00 |
| 65 | 325 | 1300000 | 425:42:00 |
| 66 | 330 | 1360000 | 441:43:00 |
| 67 | 335 | 1410000 | 458:05:00 |
| 68 | 340 | 1470000 | 474:48:00 |
| 69 | 345 | 1530000 | 491:52:00 |
| 70 | 350 | 1600000 | 509:17:00 |
| 71 | 355 | 1660000 | 527:04:00 |
| 72 | 360 | 1730000 | 545:12:00 |
| 73 | 365 | 1800000 | 563:41:00 |
| 74 | 370 | 1870000 | 582:32:00 |
| 75 | 375 | 1940000 | 601:46:00 |
| 76 | 380 | 2010000 | 621:20:00 |
| 77 | 385 | 2080000 | 641:18:00 |
| 78 | 390 | 2160000 | 661:37:00 |
| 79 | 395 | 2240000 | 682:18:00 |
| 80 | 400 | 2320000 | 703:22:00 |
| 81 | 405 | 2400000 | 724:48:00 |
| 82 | 410 | 2480000 | 746:37:00 |
| 83 | 415 | 2570000 | 768:49:00 |
| 84 | 420 | 2650000 | 791:24:00 |
| 85 | 425 | 2740000 | 814:21:00 |
| 86 | 430 | 2830000 | 837:42:00 |
| 87 | 435 | 2930000 | 861:26:00 |
| 88 | 440 | 3020000 | 885:33:00 |
| 89 | 445 | 3120000 | 910:03:00 |
| 90 | 450 | 3220000 | 934:57:00 |
| 91 | 455 | 3320000 | 960:15:00 |
| 92 | 460 | 3420000 | 985:56:00 |
| 93 | 465 | 3520000 | 1012:01:00 |
| 94 | 470 | 3630000 | 1038:30:00 |
| 95 | 475 | 3740000 | 1065:23:00 |
| 96 | 480 | 3850000 | 1092:40:00 |
| 97 | 485 | 3960000 | 1120:22:00 |
| 98 | 490 | 4070000 | 1148:27:00 |
| 99 | 495 | 4180000 | 1176:57:00 |

### Target Priority

Category: Main · SDK slug: `target_priority` · max level: 2

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1000000 | 47:59:00 |
| 2 | 2 | 1000000000 | 192:00:00 |

### Workshop Attack Discount

Category: Main · SDK slug: `workshop_attack_discount` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.5 | 30 | 00:00:14 |
| 2 | 1 | 71 | 00:06:24 |
| 3 | 1.5 | 178 | 00:16:24 |
| 4 | 2 | 398 | 00:31:32 |
| 5 | 2.5 | 772 | 00:52:45 |
| 6 | 3 | 1340 | 01:20:00 |
| 7 | 3.5 | 2120 | 01:56:00 |
| 8 | 4 | 3170 | 02:39:00 |
| 9 | 4.5 | 4510 | 03:31:00 |
| 10 | 5 | 6170 | 04:32:00 |
| 11 | 5.5 | 8170 | 05:43:00 |
| 12 | 6 | 10560 | 07:03:00 |
| 13 | 6.5 | 13350 | 08:34:00 |
| 14 | 7 | 16580 | 10:15:00 |
| 15 | 7.5 | 20270 | 12:07:00 |
| 16 | 8 | 24440 | 14:10:00 |
| 17 | 8.5 | 29130 | 16:25:00 |
| 18 | 9 | 34360 | 18:52:00 |
| 19 | 9.5 | 40160 | 21:31:00 |
| 20 | 10 | 46540 | 24:22:00 |
| 21 | 10.5 | 53530 | 27:26:00 |
| 22 | 11 | 61160 | 30:44:00 |
| 23 | 11.5 | 69460 | 34:14:00 |
| 24 | 12 | 78430 | 37:58:00 |
| 25 | 12.5 | 88120 | 41:56:00 |
| 26 | 13 | 98530 | 46:07:00 |
| 27 | 13.5 | 109700 | 50:33:00 |
| 28 | 14 | 121650 | 55:13:00 |
| 29 | 14.5 | 134390 | 60:08:00 |
| 30 | 15 | 147950 | 65:18:00 |
| 31 | 15.5 | 162350 | 70:43:00 |
| 32 | 16 | 177620 | 76:23:00 |
| 33 | 16.5 | 193780 | 82:18:00 |
| 34 | 17 | 210830 | 88:30:00 |
| 35 | 17.5 | 228820 | 94:57:00 |
| 36 | 18 | 247760 | 101:40:00 |
| 37 | 18.5 | 267660 | 108:40:00 |
| 38 | 19 | 288560 | 115:55:00 |
| 39 | 19.5 | 310470 | 123:28:00 |
| 40 | 20 | 333400 | 131:17:00 |
| 41 | 20.5 | 357390 | 139:24:00 |
| 42 | 21 | 382450 | 147:47:00 |
| 43 | 21.5 | 408600 | 156:28:00 |
| 44 | 22 | 435870 | 165:26:00 |
| 45 | 22.5 | 464260 | 174:42:00 |
| 46 | 23 | 493810 | 184:15:00 |
| 47 | 23.5 | 524530 | 194:07:00 |
| 48 | 24 | 556430 | 204:17:00 |
| 49 | 24.5 | 589550 | 214:45:00 |
| 50 | 25 | 623890 | 225:31:00 |
| 51 | 25.5 | 659490 | 236:37:00 |
| 52 | 26 | 696340 | 248:00:00 |
| 53 | 26.5 | 734490 | 259:43:00 |
| 54 | 27 | 773940 | 271:45:00 |
| 55 | 27.5 | 814710 | 284:06:00 |
| 56 | 28 | 856830 | 296:46:00 |
| 57 | 28.5 | 900300 | 309:46:00 |
| 58 | 29 | 945160 | 323:05:00 |
| 59 | 29.5 | 991410 | 336:44:00 |
| 60 | 30 | 1040000 | 350:43:00 |
| 61 | 30.5 | 1090000 | 365:03:00 |
| 62 | 31 | 1140000 | 379:42:00 |
| 63 | 31.5 | 1190000 | 394:41:00 |
| 64 | 32 | 1240000 | 410:01:00 |
| 65 | 32.5 | 1300000 | 425:42:00 |
| 66 | 33 | 1360000 | 441:43:00 |
| 67 | 33.5 | 1410000 | 458:05:00 |
| 68 | 34 | 1470000 | 474:48:00 |
| 69 | 34.5 | 1530000 | 491:52:00 |
| 70 | 35 | 1600000 | 509:17:00 |
| 71 | 35.5 | 1660000 | 527:04:00 |
| 72 | 36 | 1730000 | 545:12:00 |
| 73 | 36.5 | 1800000 | 563:41:00 |
| 74 | 37 | 1870000 | 582:32:00 |
| 75 | 37.5 | 1940000 | 601:46:00 |
| 76 | 38 | 2010000 | 621:20:00 |
| 77 | 38.5 | 2080000 | 641:18:00 |
| 78 | 39 | 2160000 | 661:37:00 |
| 79 | 39.5 | 2240000 | 682:18:00 |
| 80 | 40 | 2320000 | 703:22:00 |
| 81 | 40.5 | 2400000 | 724:48:00 |
| 82 | 41 | 2480000 | 746:37:00 |
| 83 | 41.5 | 2570000 | 768:49:00 |
| 84 | 42 | 2650000 | 791:24:00 |
| 85 | 42.5 | 2740000 | 814:21:00 |
| 86 | 43 | 2830000 | 837:42:00 |
| 87 | 43.5 | 2930000 | 861:26:00 |
| 88 | 44 | 3020000 | 885:33:00 |
| 89 | 44.5 | 3120000 | 910:03:00 |
| 90 | 45 | 3220000 | 934:57:00 |
| 91 | 45.5 | 3320000 | 960:15:00 |
| 92 | 46 | 3420000 | 985:56:00 |
| 93 | 46.5 | 3520000 | 1012:01:00 |
| 94 | 47 | 3630000 | 1038:30:00 |
| 95 | 47.5 | 3740000 | 1065:23:00 |
| 96 | 48 | 3850000 | 1092:40:00 |
| 97 | 48.5 | 3960000 | 1120:22:00 |
| 98 | 49 | 4070000 | 1148:27:00 |
| 99 | 49.5 | 4180000 | 1176:57:00 |

### Workshop Defense Discount

Category: Main · SDK slug: `workshop_defense_discount` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.5 | 30 | 00:00:14 |
| 2 | 1 | 71 | 00:06:24 |
| 3 | 1.5 | 178 | 00:16:24 |
| 4 | 2 | 398 | 00:31:32 |
| 5 | 2.5 | 772 | 00:52:45 |
| 6 | 3 | 1340 | 01:20:00 |
| 7 | 3.5 | 2120 | 01:56:00 |
| 8 | 4 | 3170 | 02:39:00 |
| 9 | 4.5 | 4510 | 03:31:00 |
| 10 | 5 | 6170 | 04:32:00 |
| 11 | 5.5 | 8170 | 05:43:00 |
| 12 | 6 | 10560 | 07:03:00 |
| 13 | 6.5 | 13350 | 08:34:00 |
| 14 | 7 | 16580 | 10:15:00 |
| 15 | 7.5 | 20270 | 12:07:00 |
| 16 | 8 | 24440 | 14:10:00 |
| 17 | 8.5 | 29130 | 16:25:00 |
| 18 | 9 | 34360 | 18:52:00 |
| 19 | 9.5 | 40160 | 21:31:00 |
| 20 | 10 | 46540 | 24:22:00 |
| 21 | 10.5 | 53530 | 27:26:00 |
| 22 | 11 | 61160 | 30:44:00 |
| 23 | 11.5 | 69460 | 34:14:00 |
| 24 | 12 | 78430 | 37:58:00 |
| 25 | 12.5 | 88120 | 41:56:00 |
| 26 | 13 | 98530 | 46:07:00 |
| 27 | 13.5 | 109700 | 50:33:00 |
| 28 | 14 | 121650 | 55:13:00 |
| 29 | 14.5 | 134390 | 60:08:00 |
| 30 | 15 | 147950 | 65:18:00 |
| 31 | 15.5 | 162350 | 70:43:00 |
| 32 | 16 | 177620 | 76:23:00 |
| 33 | 16.5 | 193780 | 82:18:00 |
| 34 | 17 | 210830 | 88:30:00 |
| 35 | 17.5 | 228820 | 94:57:00 |
| 36 | 18 | 247760 | 101:40:00 |
| 37 | 18.5 | 267660 | 108:40:00 |
| 38 | 19 | 288560 | 115:55:00 |
| 39 | 19.5 | 310470 | 123:28:00 |
| 40 | 20 | 333400 | 131:17:00 |
| 41 | 20.5 | 357390 | 139:24:00 |
| 42 | 21 | 382450 | 147:47:00 |
| 43 | 21.5 | 408600 | 156:28:00 |
| 44 | 22 | 435870 | 165:26:00 |
| 45 | 22.5 | 464260 | 174:42:00 |
| 46 | 23 | 493810 | 184:15:00 |
| 47 | 23.5 | 524530 | 194:07:00 |
| 48 | 24 | 556430 | 204:17:00 |
| 49 | 24.5 | 589550 | 214:45:00 |
| 50 | 25 | 623890 | 225:31:00 |
| 51 | 25.5 | 659490 | 236:37:00 |
| 52 | 26 | 696340 | 248:00:00 |
| 53 | 26.5 | 734490 | 259:43:00 |
| 54 | 27 | 773940 | 271:45:00 |
| 55 | 27.5 | 814710 | 284:06:00 |
| 56 | 28 | 856830 | 296:46:00 |
| 57 | 28.5 | 900300 | 309:46:00 |
| 58 | 29 | 945160 | 323:05:00 |
| 59 | 29.5 | 991410 | 336:44:00 |
| 60 | 30 | 1040000 | 350:43:00 |
| 61 | 30.5 | 1090000 | 365:03:00 |
| 62 | 31 | 1140000 | 379:42:00 |
| 63 | 31.5 | 1190000 | 394:41:00 |
| 64 | 32 | 1240000 | 410:01:00 |
| 65 | 32.5 | 1300000 | 425:42:00 |
| 66 | 33 | 1360000 | 441:43:00 |
| 67 | 33.5 | 1410000 | 458:05:00 |
| 68 | 34 | 1470000 | 474:48:00 |
| 69 | 34.5 | 1530000 | 491:52:00 |
| 70 | 35 | 1600000 | 509:17:00 |
| 71 | 35.5 | 1660000 | 527:04:00 |
| 72 | 36 | 1730000 | 545:12:00 |
| 73 | 36.5 | 1800000 | 563:41:00 |
| 74 | 37 | 1870000 | 582:32:00 |
| 75 | 37.5 | 1940000 | 601:46:00 |
| 76 | 38 | 2010000 | 621:20:00 |
| 77 | 38.5 | 2080000 | 641:18:00 |
| 78 | 39 | 2160000 | 661:37:00 |
| 79 | 39.5 | 2240000 | 682:18:00 |
| 80 | 40 | 2320000 | 703:22:00 |
| 81 | 40.5 | 2400000 | 724:48:00 |
| 82 | 41 | 2480000 | 746:37:00 |
| 83 | 41.5 | 2570000 | 768:49:00 |
| 84 | 42 | 2650000 | 791:24:00 |
| 85 | 42.5 | 2740000 | 814:21:00 |
| 86 | 43 | 2830000 | 837:42:00 |
| 87 | 43.5 | 2930000 | 861:26:00 |
| 88 | 44 | 3020000 | 885:33:00 |
| 89 | 44.5 | 3120000 | 910:03:00 |
| 90 | 45 | 3220000 | 934:57:00 |
| 91 | 45.5 | 3320000 | 960:15:00 |
| 92 | 46 | 3420000 | 985:56:00 |
| 93 | 46.5 | 3520000 | 1012:01:00 |
| 94 | 47 | 3630000 | 1038:30:00 |
| 95 | 47.5 | 3740000 | 1065:23:00 |
| 96 | 48 | 3850000 | 1092:40:00 |
| 97 | 48.5 | 3960000 | 1120:22:00 |
| 98 | 49 | 4070000 | 1148:27:00 |
| 99 | 49.5 | 4180000 | 1176:57:00 |

### Workshop Enhancements

Category: Main · SDK slug: `workshop_enhancements` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 5000000000 | 159:59:59 |

### Workshop Respec

Category: Main · SDK slug: `workshop_respec` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 3000000 | 61:06:00 |

### Workshop Utility Discount

Category: Main · SDK slug: `workshop_utility_discount` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.5 | 30 | 00:00:14 |
| 2 | 1 | 71 | 00:06:24 |
| 3 | 1.5 | 178 | 00:16:24 |
| 4 | 2 | 398 | 00:31:32 |
| 5 | 2.5 | 772 | 00:52:45 |
| 6 | 3 | 1340 | 01:20:00 |
| 7 | 3.5 | 2120 | 01:56:00 |
| 8 | 4 | 3170 | 02:39:00 |
| 9 | 4.5 | 4510 | 03:31:00 |
| 10 | 5 | 6170 | 04:32:00 |
| 11 | 5.5 | 8170 | 05:43:00 |
| 12 | 6 | 10560 | 07:03:00 |
| 13 | 6.5 | 13350 | 08:34:00 |
| 14 | 7 | 16580 | 10:15:00 |
| 15 | 7.5 | 20270 | 12:07:00 |
| 16 | 8 | 24440 | 14:10:00 |
| 17 | 8.5 | 29130 | 16:25:00 |
| 18 | 9 | 34360 | 18:52:00 |
| 19 | 9.5 | 40160 | 21:31:00 |
| 20 | 10 | 46540 | 24:22:00 |
| 21 | 10.5 | 53530 | 27:26:00 |
| 22 | 11 | 61160 | 30:44:00 |
| 23 | 11.5 | 69460 | 34:14:00 |
| 24 | 12 | 78430 | 37:58:00 |
| 25 | 12.5 | 88120 | 41:56:00 |
| 26 | 13 | 98530 | 46:07:00 |
| 27 | 13.5 | 109700 | 50:33:00 |
| 28 | 14 | 121650 | 55:13:00 |
| 29 | 14.5 | 134390 | 60:08:00 |
| 30 | 15 | 147950 | 65:18:00 |
| 31 | 15.5 | 162350 | 70:43:00 |
| 32 | 16 | 177620 | 76:23:00 |
| 33 | 16.5 | 193780 | 82:18:00 |
| 34 | 17 | 210830 | 88:30:00 |
| 35 | 17.5 | 228820 | 94:57:00 |
| 36 | 18 | 247760 | 101:40:00 |
| 37 | 18.5 | 267660 | 108:40:00 |
| 38 | 19 | 288560 | 115:55:00 |
| 39 | 19.5 | 310470 | 123:28:00 |
| 40 | 20 | 333400 | 131:17:00 |
| 41 | 20.5 | 357390 | 139:24:00 |
| 42 | 21 | 382450 | 147:47:00 |
| 43 | 21.5 | 408600 | 156:28:00 |
| 44 | 22 | 435870 | 165:26:00 |
| 45 | 22.5 | 464260 | 174:42:00 |
| 46 | 23 | 493810 | 184:15:00 |
| 47 | 23.5 | 524530 | 194:07:00 |
| 48 | 24 | 556430 | 204:17:00 |
| 49 | 24.5 | 589550 | 214:45:00 |
| 50 | 25 | 623890 | 225:31:00 |
| 51 | 25.5 | 659490 | 236:37:00 |
| 52 | 26 | 696340 | 248:00:00 |
| 53 | 26.5 | 734490 | 259:43:00 |
| 54 | 27 | 773940 | 271:45:00 |
| 55 | 27.5 | 814710 | 284:06:00 |
| 56 | 28 | 856830 | 296:46:00 |
| 57 | 28.5 | 900300 | 309:46:00 |
| 58 | 29 | 945160 | 323:05:00 |
| 59 | 29.5 | 991410 | 336:44:00 |
| 60 | 30 | 1040000 | 350:43:00 |
| 61 | 30.5 | 1090000 | 365:03:00 |
| 62 | 31 | 1140000 | 379:42:00 |
| 63 | 31.5 | 1190000 | 394:41:00 |
| 64 | 32 | 1240000 | 410:01:00 |
| 65 | 32.5 | 1300000 | 425:42:00 |
| 66 | 33 | 1360000 | 441:43:00 |
| 67 | 33.5 | 1410000 | 458:05:00 |
| 68 | 34 | 1470000 | 474:48:00 |
| 69 | 34.5 | 1530000 | 491:52:00 |
| 70 | 35 | 1600000 | 509:17:00 |
| 71 | 35.5 | 1660000 | 527:04:00 |
| 72 | 36 | 1730000 | 545:12:00 |
| 73 | 36.5 | 1800000 | 563:41:00 |
| 74 | 37 | 1870000 | 582:32:00 |
| 75 | 37.5 | 1940000 | 601:46:00 |
| 76 | 38 | 2010000 | 621:20:00 |
| 77 | 38.5 | 2080000 | 641:18:00 |
| 78 | 39 | 2160000 | 661:37:00 |
| 79 | 39.5 | 2240000 | 682:18:00 |
| 80 | 40 | 2320000 | 703:22:00 |
| 81 | 40.5 | 2400000 | 724:48:00 |
| 82 | 41 | 2480000 | 746:37:00 |
| 83 | 41.5 | 2570000 | 768:49:00 |
| 84 | 42 | 2650000 | 791:24:00 |
| 85 | 42.5 | 2740000 | 814:21:00 |
| 86 | 43 | 2830000 | 837:42:00 |
| 87 | 43.5 | 2930000 | 861:26:00 |
| 88 | 44 | 3020000 | 885:33:00 |
| 89 | 44.5 | 3120000 | 910:03:00 |
| 90 | 45 | 3220000 | 934:57:00 |
| 91 | 45.5 | 3320000 | 960:15:00 |
| 92 | 46 | 3420000 | 985:56:00 |
| 93 | 46.5 | 3520000 | 1012:01:00 |
| 94 | 47 | 3630000 | 1038:30:00 |
| 95 | 47.5 | 3740000 | 1065:23:00 |
| 96 | 48 | 3850000 | 1092:40:00 |
| 97 | 48.5 | 3960000 | 1120:22:00 |
| 98 | 49 | 4070000 | 1148:27:00 |
| 99 | 49.5 | 4180000 | 1176:57:00 |

### Armor Effect Bans

Category: Modules · SDK slug: `armor_effect_bans` · max level: 4

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 500000000000 | 900:00:00 |
| 2 | 2 | 50000000000000 | 2200:00:00 |
| 3 | 3 | 5000000000000000 | 3900:00:00 |
| 4 | 4 | 50000000000000000 | 4900:00:00 |

### Assist Module Bonus - Armor

Category: Modules · SDK slug: `assist_module_bonus_armor` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 250000000000000000 | 10d 19h 11m |
| 2 | 0.02 | 500000000000000000 | 21d 14h 22m |
| 3 | 0.03 | 750000000000000000 | 32d 9h 33m |
| 4 | 0.04 | 1000000000000000000 | 43d 4h 45m |
| 5 | 0.05 | 1250000000000000000 | 53d 23h 56m |
| 6 | 0.06 | 1500000000000000000 | 64d 19h 7m |
| 7 | 0.07 | 1750000000000000000 | 75d 14h 19m |
| 8 | 0.08 | 2000000000000000000 | 86d 9h 30m |
| 9 | 0.09 | 2250000000000000000 | 97d 4h 41m |
| 10 | 0.1 | 2500000000000000000 | 107d 23h 53m |
| 11 | 0.11 | 2750000000000000000 | 118d 19h 4m |
| 12 | 0.12 | 3000000000000000000 | 129d 14h 15m |
| 13 | 0.13 | 3250000000000000000 | 140d 9h 27m |
| 14 | 0.14 | 3500000000000000000 | 151d 4h 38m |
| 15 | 0.15 | 3750000000000000000 | 161d 23h 49m |
| 16 | 0.16 | 4000000000000000000 | 172d 19h 0m |
| 17 | 0.17 | 4250000000000000000 | 183d 14h 12m |
| 18 | 0.18 | 4500000000000000000 | 194d 9h 23m |
| 19 | 0.19 | 4750000000000000000 | 205d 4h 34m |
| 20 | 0.2 | 5000000000000000000 | 215d 23h 46m |
| 21 | 0.21 | 5250000000000000000 | 226d 18h 57m |
| 22 | 0.22 | 5500000000000000000 | 237d 14h 8m |
| 23 | 0.23 | 5750000000000000000 | 248d 9h 20m |
| 24 | 0.24 | 6000000000000000000 | 259d 4h 31m |
| 25 | 0.25 | 6250000000000000000 | 269d 23h 42m |
| 26 | 0.26 | 6500000000000000000 | 280d 18h 54m |
| 27 | 0.27 | 6750000000000000000 | 291d 14h 5m |
| 28 | 0.28 | 7000000000000000000 | 302d 9h 16m |
| 29 | 0.29 | 7250000000000000000 | 313d 4h 27m |
| 30 | 0.3 | 7500000000000000000 | 323d 23h 39m |

### Assist Module Bonus - Cannon

Category: Modules · SDK slug: `assist_module_bonus_cannon` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 250000000000000000 | 10d 19h 11m |
| 2 | 0.02 | 500000000000000000 | 21d 14h 22m |
| 3 | 0.03 | 750000000000000000 | 32d 9h 33m |
| 4 | 0.04 | 1000000000000000000 | 43d 4h 45m |
| 5 | 0.05 | 1250000000000000000 | 53d 23h 56m |
| 6 | 0.06 | 1500000000000000000 | 64d 19h 7m |
| 7 | 0.07 | 1750000000000000000 | 75d 14h 19m |
| 8 | 0.08 | 2000000000000000000 | 86d 9h 30m |
| 9 | 0.09 | 2250000000000000000 | 97d 4h 41m |
| 10 | 0.1 | 2500000000000000000 | 107d 23h 53m |
| 11 | 0.11 | 2750000000000000000 | 118d 19h 4m |
| 12 | 0.12 | 3000000000000000000 | 129d 14h 15m |
| 13 | 0.13 | 3250000000000000000 | 140d 9h 27m |
| 14 | 0.14 | 3500000000000000000 | 151d 4h 38m |
| 15 | 0.15 | 3750000000000000000 | 161d 23h 49m |
| 16 | 0.16 | 4000000000000000000 | 172d 19h 0m |
| 17 | 0.17 | 4250000000000000000 | 183d 14h 12m |
| 18 | 0.18 | 4500000000000000000 | 194d 9h 23m |
| 19 | 0.19 | 4750000000000000000 | 205d 4h 34m |
| 20 | 0.2 | 5000000000000000000 | 215d 23h 46m |
| 21 | 0.21 | 5250000000000000000 | 226d 18h 57m |
| 22 | 0.22 | 5500000000000000000 | 237d 14h 8m |
| 23 | 0.23 | 5750000000000000000 | 248d 9h 20m |
| 24 | 0.24 | 6000000000000000000 | 259d 4h 31m |
| 25 | 0.25 | 6250000000000000000 | 269d 23h 42m |
| 26 | 0.26 | 6500000000000000000 | 280d 18h 54m |
| 27 | 0.27 | 6750000000000000000 | 291d 14h 5m |
| 28 | 0.28 | 7000000000000000000 | 302d 9h 16m |
| 29 | 0.29 | 7250000000000000000 | 313d 4h 27m |
| 30 | 0.3 | 7500000000000000000 | 323d 23h 39m |

### Assist Module Bonus - Core

Category: Modules · SDK slug: `assist_module_bonus_core` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 250000000000000000 | 10d 19h 11m |
| 2 | 0.02 | 500000000000000000 | 21d 14h 22m |
| 3 | 0.03 | 750000000000000000 | 32d 9h 33m |
| 4 | 0.04 | 1000000000000000000 | 43d 4h 45m |
| 5 | 0.05 | 1250000000000000000 | 53d 23h 56m |
| 6 | 0.06 | 1500000000000000000 | 64d 19h 7m |
| 7 | 0.07 | 1750000000000000000 | 75d 14h 19m |
| 8 | 0.08 | 2000000000000000000 | 86d 9h 30m |
| 9 | 0.09 | 2250000000000000000 | 97d 4h 41m |
| 10 | 0.1 | 2500000000000000000 | 107d 23h 53m |
| 11 | 0.11 | 2750000000000000000 | 118d 19h 4m |
| 12 | 0.12 | 3000000000000000000 | 129d 14h 15m |
| 13 | 0.13 | 3250000000000000000 | 140d 9h 27m |
| 14 | 0.14 | 3500000000000000000 | 151d 4h 38m |
| 15 | 0.15 | 3750000000000000000 | 161d 23h 49m |
| 16 | 0.16 | 4000000000000000000 | 172d 19h 0m |
| 17 | 0.17 | 4250000000000000000 | 183d 14h 12m |
| 18 | 0.18 | 4500000000000000000 | 194d 9h 23m |
| 19 | 0.19 | 4750000000000000000 | 205d 4h 34m |
| 20 | 0.2 | 5000000000000000000 | 215d 23h 46m |
| 21 | 0.21 | 5250000000000000000 | 226d 18h 57m |
| 22 | 0.22 | 5500000000000000000 | 237d 14h 8m |
| 23 | 0.23 | 5750000000000000000 | 248d 9h 20m |
| 24 | 0.24 | 6000000000000000000 | 259d 4h 31m |
| 25 | 0.25 | 6250000000000000000 | 269d 23h 42m |
| 26 | 0.26 | 6500000000000000000 | 280d 18h 54m |
| 27 | 0.27 | 6750000000000000000 | 291d 14h 5m |
| 28 | 0.28 | 7000000000000000000 | 302d 9h 16m |
| 29 | 0.29 | 7250000000000000000 | 313d 4h 27m |
| 30 | 0.3 | 7500000000000000000 | 323d 23h 39m |

### Assist Module Bonus - Generator

Category: Modules · SDK slug: `assist_module_bonus_generator` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 250000000000000000 | 10d 19h 11m |
| 2 | 0.02 | 500000000000000000 | 21d 14h 22m |
| 3 | 0.03 | 750000000000000000 | 32d 9h 33m |
| 4 | 0.04 | 1000000000000000000 | 43d 4h 45m |
| 5 | 0.05 | 1250000000000000000 | 53d 23h 56m |
| 6 | 0.06 | 1500000000000000000 | 64d 19h 7m |
| 7 | 0.07 | 1750000000000000000 | 75d 14h 19m |
| 8 | 0.08 | 2000000000000000000 | 86d 9h 30m |
| 9 | 0.09 | 2250000000000000000 | 97d 4h 41m |
| 10 | 0.1 | 2500000000000000000 | 107d 23h 53m |
| 11 | 0.11 | 2750000000000000000 | 118d 19h 4m |
| 12 | 0.12 | 3000000000000000000 | 129d 14h 15m |
| 13 | 0.13 | 3250000000000000000 | 140d 9h 27m |
| 14 | 0.14 | 3500000000000000000 | 151d 4h 38m |
| 15 | 0.15 | 3750000000000000000 | 161d 23h 49m |
| 16 | 0.16 | 4000000000000000000 | 172d 19h 0m |
| 17 | 0.17 | 4250000000000000000 | 183d 14h 12m |
| 18 | 0.18 | 4500000000000000000 | 194d 9h 23m |
| 19 | 0.19 | 4750000000000000000 | 205d 4h 34m |
| 20 | 0.2 | 5000000000000000000 | 215d 23h 46m |
| 21 | 0.21 | 5250000000000000000 | 226d 18h 57m |
| 22 | 0.22 | 5500000000000000000 | 237d 14h 8m |
| 23 | 0.23 | 5750000000000000000 | 248d 9h 20m |
| 24 | 0.24 | 6000000000000000000 | 259d 4h 31m |
| 25 | 0.25 | 6250000000000000000 | 269d 23h 42m |
| 26 | 0.26 | 6500000000000000000 | 280d 18h 54m |
| 27 | 0.27 | 6750000000000000000 | 291d 14h 5m |
| 28 | 0.28 | 7000000000000000000 | 302d 9h 16m |
| 29 | 0.29 | 7250000000000000000 | 313d 4h 27m |
| 30 | 0.3 | 7500000000000000000 | 323d 23h 39m |

### Assist Module Substats - Armor

Category: Modules · SDK slug: `assist_module_substats_armor` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 250000000000000000 | 10d 19h 11m |
| 2 | 0.02 | 500000000000000000 | 21d 14h 22m |
| 3 | 0.03 | 750000000000000000 | 32d 9h 33m |
| 4 | 0.04 | 1000000000000000000 | 43d 4h 45m |
| 5 | 0.05 | 1250000000000000000 | 53d 23h 56m |
| 6 | 0.06 | 1500000000000000000 | 64d 19h 7m |
| 7 | 0.07 | 1750000000000000000 | 75d 14h 19m |
| 8 | 0.08 | 2000000000000000000 | 86d 9h 30m |
| 9 | 0.09 | 2250000000000000000 | 97d 4h 41m |
| 10 | 0.1 | 2500000000000000000 | 107d 23h 53m |
| 11 | 0.11 | 2750000000000000000 | 118d 19h 4m |
| 12 | 0.12 | 3000000000000000000 | 129d 14h 15m |
| 13 | 0.13 | 3250000000000000000 | 140d 9h 27m |
| 14 | 0.14 | 3500000000000000000 | 151d 4h 38m |
| 15 | 0.15 | 3750000000000000000 | 161d 23h 49m |
| 16 | 0.16 | 4000000000000000000 | 172d 19h 0m |
| 17 | 0.17 | 4250000000000000000 | 183d 14h 12m |
| 18 | 0.18 | 4500000000000000000 | 194d 9h 23m |
| 19 | 0.19 | 4750000000000000000 | 205d 4h 34m |
| 20 | 0.2 | 5000000000000000000 | 215d 23h 46m |
| 21 | 0.21 | 5250000000000000000 | 226d 18h 57m |
| 22 | 0.22 | 5500000000000000000 | 237d 14h 8m |
| 23 | 0.23 | 5750000000000000000 | 248d 9h 20m |
| 24 | 0.24 | 6000000000000000000 | 259d 4h 31m |
| 25 | 0.25 | 6250000000000000000 | 269d 23h 42m |
| 26 | 0.26 | 6500000000000000000 | 280d 18h 54m |
| 27 | 0.27 | 6750000000000000000 | 291d 14h 5m |
| 28 | 0.28 | 7000000000000000000 | 302d 9h 16m |
| 29 | 0.29 | 7250000000000000000 | 313d 4h 27m |
| 30 | 0.3 | 7500000000000000000 | 323d 23h 39m |

### Assist Module Substats - Cannon

Category: Modules · SDK slug: `assist_module_substats_cannon` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 250000000000000000 | 10d 19h 11m |
| 2 | 0.02 | 500000000000000000 | 21d 14h 22m |
| 3 | 0.03 | 750000000000000000 | 32d 9h 33m |
| 4 | 0.04 | 1000000000000000000 | 43d 4h 45m |
| 5 | 0.05 | 1250000000000000000 | 53d 23h 56m |
| 6 | 0.06 | 1500000000000000000 | 64d 19h 7m |
| 7 | 0.07 | 1750000000000000000 | 75d 14h 19m |
| 8 | 0.08 | 2000000000000000000 | 86d 9h 30m |
| 9 | 0.09 | 2250000000000000000 | 97d 4h 41m |
| 10 | 0.1 | 2500000000000000000 | 107d 23h 53m |
| 11 | 0.11 | 2750000000000000000 | 118d 19h 4m |
| 12 | 0.12 | 3000000000000000000 | 129d 14h 15m |
| 13 | 0.13 | 3250000000000000000 | 140d 9h 27m |
| 14 | 0.14 | 3500000000000000000 | 151d 4h 38m |
| 15 | 0.15 | 3750000000000000000 | 161d 23h 49m |
| 16 | 0.16 | 4000000000000000000 | 172d 19h 0m |
| 17 | 0.17 | 4250000000000000000 | 183d 14h 12m |
| 18 | 0.18 | 4500000000000000000 | 194d 9h 23m |
| 19 | 0.19 | 4750000000000000000 | 205d 4h 34m |
| 20 | 0.2 | 5000000000000000000 | 215d 23h 46m |
| 21 | 0.21 | 5250000000000000000 | 226d 18h 57m |
| 22 | 0.22 | 5500000000000000000 | 237d 14h 8m |
| 23 | 0.23 | 5750000000000000000 | 248d 9h 20m |
| 24 | 0.24 | 6000000000000000000 | 259d 4h 31m |
| 25 | 0.25 | 6250000000000000000 | 269d 23h 42m |
| 26 | 0.26 | 6500000000000000000 | 280d 18h 54m |
| 27 | 0.27 | 6750000000000000000 | 291d 14h 5m |
| 28 | 0.28 | 7000000000000000000 | 302d 9h 16m |
| 29 | 0.29 | 7250000000000000000 | 313d 4h 27m |
| 30 | 0.3 | 7500000000000000000 | 323d 23h 39m |

### Assist Module Substats - Core

Category: Modules · SDK slug: `assist_module_substats_core` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 250000000000000000 | 10d 19h 11m |
| 2 | 0.02 | 500000000000000000 | 21d 14h 22m |
| 3 | 0.03 | 750000000000000000 | 32d 9h 33m |
| 4 | 0.04 | 1000000000000000000 | 43d 4h 45m |
| 5 | 0.05 | 1250000000000000000 | 53d 23h 56m |
| 6 | 0.06 | 1500000000000000000 | 64d 19h 7m |
| 7 | 0.07 | 1750000000000000000 | 75d 14h 19m |
| 8 | 0.08 | 2000000000000000000 | 86d 9h 30m |
| 9 | 0.09 | 2250000000000000000 | 97d 4h 41m |
| 10 | 0.1 | 2500000000000000000 | 107d 23h 53m |
| 11 | 0.11 | 2750000000000000000 | 118d 19h 4m |
| 12 | 0.12 | 3000000000000000000 | 129d 14h 15m |
| 13 | 0.13 | 3250000000000000000 | 140d 9h 27m |
| 14 | 0.14 | 3500000000000000000 | 151d 4h 38m |
| 15 | 0.15 | 3750000000000000000 | 161d 23h 49m |
| 16 | 0.16 | 4000000000000000000 | 172d 19h 0m |
| 17 | 0.17 | 4250000000000000000 | 183d 14h 12m |
| 18 | 0.18 | 4500000000000000000 | 194d 9h 23m |
| 19 | 0.19 | 4750000000000000000 | 205d 4h 34m |
| 20 | 0.2 | 5000000000000000000 | 215d 23h 46m |
| 21 | 0.21 | 5250000000000000000 | 226d 18h 57m |
| 22 | 0.22 | 5500000000000000000 | 237d 14h 8m |
| 23 | 0.23 | 5750000000000000000 | 248d 9h 20m |
| 24 | 0.24 | 6000000000000000000 | 259d 4h 31m |
| 25 | 0.25 | 6250000000000000000 | 269d 23h 42m |
| 26 | 0.26 | 6500000000000000000 | 280d 18h 54m |
| 27 | 0.27 | 6750000000000000000 | 291d 14h 5m |
| 28 | 0.28 | 7000000000000000000 | 302d 9h 16m |
| 29 | 0.29 | 7250000000000000000 | 313d 4h 27m |
| 30 | 0.3 | 7500000000000000000 | 323d 23h 39m |

### Assist Module Substats - Generator

Category: Modules · SDK slug: `assist_module_substats_generator` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 250000000000000000 | 10d 19h 11m |
| 2 | 0.02 | 500000000000000000 | 21d 14h 22m |
| 3 | 0.03 | 750000000000000000 | 32d 9h 33m |
| 4 | 0.04 | 1000000000000000000 | 43d 4h 45m |
| 5 | 0.05 | 1250000000000000000 | 53d 23h 56m |
| 6 | 0.06 | 1500000000000000000 | 64d 19h 7m |
| 7 | 0.07 | 1750000000000000000 | 75d 14h 19m |
| 8 | 0.08 | 2000000000000000000 | 86d 9h 30m |
| 9 | 0.09 | 2250000000000000000 | 97d 4h 41m |
| 10 | 0.1 | 2500000000000000000 | 107d 23h 53m |
| 11 | 0.11 | 2750000000000000000 | 118d 19h 4m |
| 12 | 0.12 | 3000000000000000000 | 129d 14h 15m |
| 13 | 0.13 | 3250000000000000000 | 140d 9h 27m |
| 14 | 0.14 | 3500000000000000000 | 151d 4h 38m |
| 15 | 0.15 | 3750000000000000000 | 161d 23h 49m |
| 16 | 0.16 | 4000000000000000000 | 172d 19h 0m |
| 17 | 0.17 | 4250000000000000000 | 183d 14h 12m |
| 18 | 0.18 | 4500000000000000000 | 194d 9h 23m |
| 19 | 0.19 | 4750000000000000000 | 205d 4h 34m |
| 20 | 0.2 | 5000000000000000000 | 215d 23h 46m |
| 21 | 0.21 | 5250000000000000000 | 226d 18h 57m |
| 22 | 0.22 | 5500000000000000000 | 237d 14h 8m |
| 23 | 0.23 | 5750000000000000000 | 248d 9h 20m |
| 24 | 0.24 | 6000000000000000000 | 259d 4h 31m |
| 25 | 0.25 | 6250000000000000000 | 269d 23h 42m |
| 26 | 0.26 | 6500000000000000000 | 280d 18h 54m |
| 27 | 0.27 | 6750000000000000000 | 291d 14h 5m |
| 28 | 0.28 | 7000000000000000000 | 302d 9h 16m |
| 29 | 0.29 | 7250000000000000000 | 313d 4h 27m |
| 30 | 0.3 | 7500000000000000000 | 323d 23h 39m |

### Cannon Effect Bans

Category: Modules · SDK slug: `cannon_effect_bans` · max level: 4

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 500000000000 | 900:00:00 |
| 2 | 2 | 50000000000000 | 2200:00:00 |
| 3 | 3 | 5000000000000000 | 3900:00:00 |
| 4 | 4 | 50000000000000000 | 4900:00:00 |

### Common Drop Chance

Category: Modules · SDK slug: `common_drop_chance` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.1 | 5000000 | 99:59:59 |
| 2 | 0.2 | 40000000 | 108:21:09 |
| 3 | 0.3 | 114250000 | 116:50:42 |
| 4 | 0.4 | 282700000 | 125:39:14 |
| 5 | 0.5 | 610030000 | 134:58:31 |
| 6 | 0.6 | 1170000000 | 145:01:12 |
| 7 | 0.7 | 2030000000 | 156:00:35 |
| 8 | 0.8 | 3290000000 | 168:10:32 |
| 9 | 0.9 | 5020000000 | 181:45:23 |
| 10 | 1 | 7320000000 | 196:59:50 |

### Core Effect Bans

Category: Modules · SDK slug: `core_effect_bans` · max level: 7

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 50000000000 | 400:00:00 |
| 2 | 2 | 5000000000000 | 1500:00:00 |
| 3 | 3 | 50000000000000 | 2200:00:00 |
| 4 | 4 | 500000000000000 | 3000:00:00 |
| 5 | 5 | 5000000000000000 | 3900:00:00 |
| 6 | 6 | 50000000000000000 | 4900:00:00 |
| 7 | 7 | 500000000000000000 | 6000:00:00 |

### Daily Mission Shards

Category: Modules · SDK slug: `daily_mission_shards` · max level: 50

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1200000 | 33:19:59 |
| 2 | 2 | 4230000 | 34:11:10 |
| 3 | 3 | 25260000 | 35:06:09 |
| 4 | 4 | 82290000 | 36:06:17 |
| 5 | 5 | 192320000 | 37:12:30 |
| 6 | 6 | 376350000 | 38:25:31 |
| 7 | 7 | 649380000 | 39:46:00 |
| 8 | 8 | 1030000000 | 41:14:30 |
| 9 | 9 | 1540000000 | 42:51:32 |
| 10 | 10 | 2190000000 | 44:37:34 |
| 11 | 11 | 3000000000 | 46:33:03 |
| 12 | 12 | 3990000000 | 48:38:22 |
| 13 | 13 | 5190000000 | 50:53:54 |
| 14 | 14 | 6590000000 | 53:20:03 |
| 15 | 15 | 8230000000 | 55:57:07 |
| 16 | 16 | 10130000000 | 58:45:28 |
| 17 | 17 | 12290000000 | 61:45:23 |
| 18 | 18 | 14740000000 | 64:57:11 |
| 19 | 19 | 17500000000 | 68:21:10 |
| 20 | 20 | 20580000000 | 71:57:35 |
| 21 | 21 | 24000000000 | 75:46:44 |
| 22 | 22 | 27780000000 | 79:48:53 |
| 23 | 23 | 31950000000 | 84:04:17 |
| 24 | 24 | 36500000000 | 88:33:10 |
| 25 | 25 | 41470000000 | 93:15:48 |
| 26 | 26 | 46880000000 | 98:12:25 |
| 27 | 27 | 52730000000 | 103:23:14 |
| 28 | 28 | 59050000000 | 108:48:28 |
| 29 | 29 | 65860000000 | 114:28:12 |
| 30 | 30 | 73170000000 | 120:23:07 |
| 31 | 31 | 81000000000 | 126:32:58 |
| 32 | 32 | 89330000000 | 132:58:04 |
| 33 | 33 | 98310000000 | 139:38:39 |
| 34 | 34 | 107810000000 | 146:34:56 |
| 35 | 35 | 117910000000 | 153:47:05 |
| 36 | 36 | 128630000000 | 161:15:17 |
| 37 | 37 | 139970000000 | 168:59:46 |
| 38 | 38 | 151960000000 | 177:00:39 |
| 39 | 39 | 164620000000 | 185:18:10 |
| 40 | 40 | 177960000000 | 193:52:29 |
| 41 | 41 | 192000000000 | 202:43:46 |
| 42 | 42 | 206770000000 | 211:52:12 |
| 43 | 43 | 222270000000 | 221:17:56 |
| 44 | 44 | 238520000000 | 231:01:09 |
| 45 | 45 | 255550000000 | 241:02:02 |
| 46 | 46 | 273380000000 | 251:20:42 |
| 47 | 47 | 292010000000 | 261:57:21 |
| 48 | 48 | 311470000000 | 272:52:08 |
| 49 | 49 | 331780000000 | 284:05:12 |
| 50 | 50 | 352950000000 | 295:36:42 |

### Generator Effect Bans

Category: Modules · SDK slug: `generator_effect_bans` · max level: 3

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 5000000000000 | 1500:00:00 |
| 2 | 2 | 500000000000000 | 3900:00:00 |
| 3 | 3 | 50000000000000000 | 4900:00:00 |

### Module Coin Cost

Category: Modules · SDK slug: `module_coin_cost` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 5000000000 | 124:59:59 |
| 2 | 2 | 5120000000 | 129:11:09 |
| 3 | 3 | 5960000000 | 133:28:07 |
| 4 | 4 | 8420000000 | 137:55:17 |
| 5 | 5 | 13520000000 | 142:36:35 |
| 6 | 6 | 22350000000 | 147:35:42 |
| 7 | 7 | 36030000000 | 152:56:06 |
| 8 | 8 | 55760000000 | 158:41:09 |
| 9 | 9 | 82760000000 | 164:54:05 |
| 10 | 10 | 118310000000 | 171:38:03 |
| 11 | 11 | 163690000000 | 178:56:07 |
| 12 | 12 | 220230000000 | 186:51:16 |
| 13 | 13 | 289280000000 | 195:26:28 |
| 14 | 14 | 372220000000 | 204:44:34 |
| 15 | 15 | 470450000000 | 214:48:26 |
| 16 | 16 | 585390000000 | 235:40:52 |
| 17 | 17 | 718480000000 | 237:24:37 |
| 18 | 18 | 871180000000 | 250:02:24 |
| 19 | 19 | 1040000000000 | 263:36:53 |
| 20 | 20 | 1240000000000 | 278:10:45 |
| 21 | 21 | 1460000000000 | 293:46:36 |
| 22 | 22 | 1710000000000 | 310:27:04 |
| 23 | 23 | 1980000000000 | 328:14:40 |
| 24 | 24 | 2280000000000 | 347:12:00 |
| 25 | 25 | 2620000000000 | 367:21:34 |
| 26 | 26 | 2980000000000 | 388:45:53 |
| 27 | 27 | 3380000000000 | 411:27:23 |
| 28 | 28 | 3810000000000 | 435:28:36 |
| 29 | 29 | 4280000000000 | 460:51:55 |
| 30 | 30 | 4790000000000 | 487:39:47 |

### Module Shard Cost

Category: Modules · SDK slug: `module_shards_cost` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 5000000000 | 124:59:59 |
| 2 | 2 | 5120000000 | 129:11:09 |
| 3 | 3 | 5960000000 | 133:28:07 |
| 4 | 4 | 8420000000 | 137:55:17 |
| 5 | 5 | 13520000000 | 142:36:35 |
| 6 | 6 | 22350000000 | 147:35:42 |
| 7 | 7 | 36030000000 | 152:56:06 |
| 8 | 8 | 55760000000 | 158:41:09 |
| 9 | 9 | 82760000000 | 164:54:05 |
| 10 | 10 | 118310000000 | 171:38:03 |
| 11 | 11 | 163690000000 | 178:56:07 |
| 12 | 12 | 220230000000 | 186:51:16 |
| 13 | 13 | 289280000000 | 195:26:28 |
| 14 | 14 | 372220000000 | 204:44:34 |
| 15 | 15 | 470450000000 | 214:48:26 |
| 16 | 16 | 585390000000 | 235:40:52 |
| 17 | 17 | 718480000000 | 237:24:37 |
| 18 | 18 | 871180000000 | 250:02:24 |
| 19 | 19 | 1040000000000 | 263:36:53 |
| 20 | 20 | 1240000000000 | 278:10:45 |
| 21 | 21 | 1460000000000 | 293:46:36 |
| 22 | 22 | 1710000000000 | 310:27:04 |
| 23 | 23 | 1980000000000 | 328:14:40 |
| 24 | 24 | 2280000000000 | 347:12:00 |
| 25 | 25 | 2620000000000 | 367:21:34 |
| 26 | 26 | 2980000000000 | 388:45:53 |
| 27 | 27 | 3380000000000 | 411:27:23 |
| 28 | 28 | 3810000000000 | 435:28:36 |
| 29 | 29 | 4280000000000 | 460:51:55 |
| 30 | 30 | 4790000000000 | 487:39:47 |

### Primary Module Bonus - Armor

Category: Modules · SDK slug: `primary_module_bonus_armor` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.01 | 100000000000000000000 | 16d 16h 0m |
| 2 | 1.02 | 150000000000000000000 | 33d 8h 0m |
| 3 | 1.03 | 225000000000000000000 | 50d 0h 0m |
| 4 | 1.04 | 337500000000000000000 | 66d 16h 0m |
| 5 | 1.05 | 506250000000000000000 | 83d 8h 0m |
| 6 | 1.06 | 759375000000000000000 | 100d 0h 0m |
| 7 | 1.07 | 1.1390625e+21 | 116d 16h 0m |
| 8 | 1.08 | 1.70859375e+21 | 133d 8h 0m |
| 9 | 1.09 | 2.562890625e+21 | 150d 0h 0m |
| 10 | 1.1 | 3.8443359375e+21 | 166d 16h 0m |
| 11 | 1.11 | 5.76650390625e+21 | 183d 8h 0m |
| 12 | 1.12 | 8.649755859375e+21 | 200d 0h 0m |
| 13 | 1.13 | 1.29746337890625e+22 | 216d 16h 0m |
| 14 | 1.14 | 1.946195068359375e+22 | 233d 8h 0m |
| 15 | 1.15 | 2.9192926025390624e+22 | 250d 0h 0m |
| 16 | 1.16 | 4.378938903808594e+22 | 266d 16h 0m |
| 17 | 1.17 | 6.568408203125e+22 | 283d 8h 0m |
| 18 | 1.18 | 9.8526123046875e+22 | 300d 0h 0m |
| 19 | 1.19 | 1.477891845703125e+23 | 316d 16h 0m |
| 20 | 1.2 | 2.216837890625e+23 | 333d 8h 0m |
| 21 | 1.21 | 3.3252568359375e+23 | 350d 0h 0m |
| 22 | 1.22 | 4.98788525390625e+23 | 366d 16h 0m |
| 23 | 1.23 | 7.48182763671875e+23 | 383d 8h 0m |
| 24 | 1.24 | 1.12227412109375e+24 | 400d 0h 0m |
| 25 | 1.25 | 1.6834111328125e+24 | 416d 16h 0m |
| 26 | 1.26 | 2.525116796875e+24 | 433d 8h 0m |
| 27 | 1.27 | 3.787675390625e+24 | 450d 0h 0m |
| 28 | 1.28 | 5.681512890625e+24 | 466d 16h 0m |
| 29 | 1.29 | 8.52226953125e+24 | 483d 8h 0m |
| 30 | 1.3 | 1.278340390625e+25 | 500d 0h 0m |

### Primary Module Bonus - Cannon

Category: Modules · SDK slug: `primary_module_bonus_cannon` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.01 | 100000000000000000000 | 16d 16h 0m |
| 2 | 1.02 | 150000000000000000000 | 33d 8h 0m |
| 3 | 1.03 | 225000000000000000000 | 50d 0h 0m |
| 4 | 1.04 | 337500000000000000000 | 66d 16h 0m |
| 5 | 1.05 | 506250000000000000000 | 83d 8h 0m |
| 6 | 1.06 | 759375000000000000000 | 100d 0h 0m |
| 7 | 1.07 | 1.1390625e+21 | 116d 16h 0m |
| 8 | 1.08 | 1.70859375e+21 | 133d 8h 0m |
| 9 | 1.09 | 2.562890625e+21 | 150d 0h 0m |
| 10 | 1.1 | 3.8443359375e+21 | 166d 16h 0m |
| 11 | 1.11 | 5.76650390625e+21 | 183d 8h 0m |
| 12 | 1.12 | 8.649755859375e+21 | 200d 0h 0m |
| 13 | 1.13 | 1.29746337890625e+22 | 216d 16h 0m |
| 14 | 1.14 | 1.946195068359375e+22 | 233d 8h 0m |
| 15 | 1.15 | 2.9192926025390624e+22 | 250d 0h 0m |
| 16 | 1.16 | 4.378938903808594e+22 | 266d 16h 0m |
| 17 | 1.17 | 6.568408203125e+22 | 283d 8h 0m |
| 18 | 1.18 | 9.8526123046875e+22 | 300d 0h 0m |
| 19 | 1.19 | 1.477891845703125e+23 | 316d 16h 0m |
| 20 | 1.2 | 2.216837890625e+23 | 333d 8h 0m |
| 21 | 1.21 | 3.3252568359375e+23 | 350d 0h 0m |
| 22 | 1.22 | 4.98788525390625e+23 | 366d 16h 0m |
| 23 | 1.23 | 7.48182763671875e+23 | 383d 8h 0m |
| 24 | 1.24 | 1.12227412109375e+24 | 400d 0h 0m |
| 25 | 1.25 | 1.6834111328125e+24 | 416d 16h 0m |
| 26 | 1.26 | 2.525116796875e+24 | 433d 8h 0m |
| 27 | 1.27 | 3.787675390625e+24 | 450d 0h 0m |
| 28 | 1.28 | 5.681512890625e+24 | 466d 16h 0m |
| 29 | 1.29 | 8.52226953125e+24 | 483d 8h 0m |
| 30 | 1.3 | 1.278340390625e+25 | 500d 0h 0m |

### Primary Module Bonus - Core

Category: Modules · SDK slug: `primary_module_bonus_core` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.01 | 100000000000000000000 | 16d 16h 0m |
| 2 | 1.02 | 150000000000000000000 | 33d 8h 0m |
| 3 | 1.03 | 225000000000000000000 | 50d 0h 0m |
| 4 | 1.04 | 337500000000000000000 | 66d 16h 0m |
| 5 | 1.05 | 506250000000000000000 | 83d 8h 0m |
| 6 | 1.06 | 759375000000000000000 | 100d 0h 0m |
| 7 | 1.07 | 1.1390625e+21 | 116d 16h 0m |
| 8 | 1.08 | 1.70859375e+21 | 133d 8h 0m |
| 9 | 1.09 | 2.562890625e+21 | 150d 0h 0m |
| 10 | 1.1 | 3.8443359375e+21 | 166d 16h 0m |
| 11 | 1.11 | 5.76650390625e+21 | 183d 8h 0m |
| 12 | 1.12 | 8.649755859375e+21 | 200d 0h 0m |
| 13 | 1.13 | 1.29746337890625e+22 | 216d 16h 0m |
| 14 | 1.14 | 1.946195068359375e+22 | 233d 8h 0m |
| 15 | 1.15 | 2.9192926025390624e+22 | 250d 0h 0m |
| 16 | 1.16 | 4.378938903808594e+22 | 266d 16h 0m |
| 17 | 1.17 | 6.568408203125e+22 | 283d 8h 0m |
| 18 | 1.18 | 9.8526123046875e+22 | 300d 0h 0m |
| 19 | 1.19 | 1.477891845703125e+23 | 316d 16h 0m |
| 20 | 1.2 | 2.216837890625e+23 | 333d 8h 0m |
| 21 | 1.21 | 3.3252568359375e+23 | 350d 0h 0m |
| 22 | 1.22 | 4.98788525390625e+23 | 366d 16h 0m |
| 23 | 1.23 | 7.48182763671875e+23 | 383d 8h 0m |
| 24 | 1.24 | 1.12227412109375e+24 | 400d 0h 0m |
| 25 | 1.25 | 1.6834111328125e+24 | 416d 16h 0m |
| 26 | 1.26 | 2.525116796875e+24 | 433d 8h 0m |
| 27 | 1.27 | 3.787675390625e+24 | 450d 0h 0m |
| 28 | 1.28 | 5.681512890625e+24 | 466d 16h 0m |
| 29 | 1.29 | 8.52226953125e+24 | 483d 8h 0m |
| 30 | 1.3 | 1.278340390625e+25 | 500d 0h 0m |

### Primary Module Bonus - Generator

Category: Modules · SDK slug: `primary_module_bonus_generator` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.01 | 100000000000000000000 | 16d 16h 0m |
| 2 | 1.02 | 150000000000000000000 | 33d 8h 0m |
| 3 | 1.03 | 225000000000000000000 | 50d 0h 0m |
| 4 | 1.04 | 337500000000000000000 | 66d 16h 0m |
| 5 | 1.05 | 506250000000000000000 | 83d 8h 0m |
| 6 | 1.06 | 759375000000000000000 | 100d 0h 0m |
| 7 | 1.07 | 1.1390625e+21 | 116d 16h 0m |
| 8 | 1.08 | 1.70859375e+21 | 133d 8h 0m |
| 9 | 1.09 | 2.562890625e+21 | 150d 0h 0m |
| 10 | 1.1 | 3.8443359375e+21 | 166d 16h 0m |
| 11 | 1.11 | 5.76650390625e+21 | 183d 8h 0m |
| 12 | 1.12 | 8.649755859375e+21 | 200d 0h 0m |
| 13 | 1.13 | 1.29746337890625e+22 | 216d 16h 0m |
| 14 | 1.14 | 1.946195068359375e+22 | 233d 8h 0m |
| 15 | 1.15 | 2.9192926025390624e+22 | 250d 0h 0m |
| 16 | 1.16 | 4.378938903808594e+22 | 266d 16h 0m |
| 17 | 1.17 | 6.568408203125e+22 | 283d 8h 0m |
| 18 | 1.18 | 9.8526123046875e+22 | 300d 0h 0m |
| 19 | 1.19 | 1.477891845703125e+23 | 316d 16h 0m |
| 20 | 1.2 | 2.216837890625e+23 | 333d 8h 0m |
| 21 | 1.21 | 3.3252568359375e+23 | 350d 0h 0m |
| 22 | 1.22 | 4.98788525390625e+23 | 366d 16h 0m |
| 23 | 1.23 | 7.48182763671875e+23 | 383d 8h 0m |
| 24 | 1.24 | 1.12227412109375e+24 | 400d 0h 0m |
| 25 | 1.25 | 1.6834111328125e+24 | 416d 16h 0m |
| 26 | 1.26 | 2.525116796875e+24 | 433d 8h 0m |
| 27 | 1.27 | 3.787675390625e+24 | 450d 0h 0m |
| 28 | 1.28 | 5.681512890625e+24 | 466d 16h 0m |
| 29 | 1.29 | 8.52226953125e+24 | 483d 8h 0m |
| 30 | 1.3 | 1.278340390625e+25 | 500d 0h 0m |

### Rare Drop Chance

Category: Modules · SDK slug: `rare_drop_chance` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.1 | 70000000000 | 208:19:59 |
| 2 | 0.2 | 76000000000 | 219:27:49 |
| 3 | 0.3 | 128570000000 | 230:44:03 |
| 4 | 0.4 | 306830000000 | 242:19:14 |
| 5 | 0.5 | 714000000000 | 254:25:11 |
| 6 | 0.6 | 1470000000000 | 267:14:32 |
| 7 | 0.7 | 2720000000000 | 281:00:36 |
| 8 | 0.8 | 4610000000000 | 295:57:13 |
| 9 | 0.9 | 7320000000000 | 312:18:43 |
| 10 | 1 | 11010000000000 | 330:19:50 |

### Reroll Shards

Category: Modules · SDK slug: `reroll_shards` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 900000 | 33:19:59 |
| 2 | 2 | 2920000 | 34:11:09 |
| 3 | 3 | 13940000 | 35:04:20 |
| 4 | 4 | 39800000 | 35:59:24 |
| 5 | 5 | 85430000 | 36:56:14 |
| 6 | 6 | 115260000 | 37:54:49 |
| 7 | 7 | 253390000 | 38:55:06 |
| 8 | 8 | 383680000 | 39:57:03 |
| 9 | 9 | 549810000 | 41:00:38 |
| 10 | 10 | 755280000 | 42:05:51 |
| 11 | 11 | 1000000000 | 43:12:39 |
| 12 | 12 | 1300000000 | 44:21:03 |
| 13 | 13 | 1640000000 | 45:31:02 |
| 14 | 14 | 2040000000 | 46:42:33 |
| 15 | 15 | 2490000000 | 47:55:37 |
| 16 | 16 | 3000000000 | 49:10:13 |
| 17 | 17 | 3570000000 | 50:26:20 |
| 18 | 18 | 4200000000 | 51:43:58 |
| 19 | 19 | 4900000000 | 53:03:06 |
| 20 | 20 | 5670000000 | 54:23:44 |
| 21 | 21 | 6510000000 | 55:45:51 |
| 22 | 22 | 7430000000 | 57:09:27 |
| 23 | 23 | 8430000000 | 58:34:31 |
| 24 | 24 | 9500000000 | 60:01:03 |
| 25 | 25 | 10660000000 | 61:29:02 |
| 26 | 26 | 11900000000 | 62:58:28 |
| 27 | 27 | 13230000000 | 64:29:22 |
| 28 | 28 | 14650000000 | 66:01:41 |
| 29 | 29 | 16160000000 | 67:35:27 |
| 30 | 30 | 17760000000 | 69:10:39 |
| 31 | 31 | 19470000000 | 70:47:16 |
| 32 | 32 | 21270000000 | 72:25:18 |
| 33 | 33 | 23170000000 | 74:04:45 |
| 34 | 34 | 25180000000 | 75:45:36 |
| 35 | 35 | 27290000000 | 77:27:52 |
| 36 | 36 | 29510000000 | 79:11:33 |
| 37 | 37 | 31850000000 | 80:56:37 |
| 38 | 38 | 34290000000 | 82:43:05 |
| 39 | 39 | 36850000000 | 84:30:56 |
| 40 | 40 | 39530000000 | 86:20:10 |
| 41 | 41 | 42330000000 | 88:10:48 |
| 42 | 42 | 45240000000 | 90:02:48 |
| 43 | 43 | 48290000000 | 91:56:11 |
| 44 | 44 | 51450000000 | 93:50:55 |
| 45 | 45 | 54750000000 | 95:47:03 |
| 46 | 46 | 58170000000 | 97:44:32 |
| 47 | 47 | 61730000000 | 99:43:23 |
| 48 | 48 | 65420000000 | 101:43:36 |
| 49 | 49 | 69250000000 | 103:45:10 |
| 50 | 50 | 73210000000 | 105:48:05 |
| 51 | 51 | 77310000000 | 107:52:22 |
| 52 | 52 | 81560000000 | 109:58:59 |
| 53 | 53 | 85950000000 | 112:04:58 |
| 54 | 54 | 90490000000 | 114:13:17 |
| 55 | 55 | 95170000000 | 116:22:56 |
| 56 | 56 | 100000000000 | 118:33:56 |
| 57 | 57 | 104990000000 | 120:46:15 |
| 58 | 58 | 110130000000 | 122:59:55 |
| 59 | 59 | 115420000000 | 125:14:55 |
| 60 | 60 | 120880000000 | 127:31:15 |
| 61 | 61 | 126490000000 | 129:48:54 |
| 62 | 62 | 132260000000 | 132:07:52 |
| 63 | 63 | 138200000000 | 134:28:10 |
| 64 | 64 | 144300000000 | 136:49:48 |
| 65 | 65 | 150560000000 | 139:12:45 |
| 66 | 66 | 157000000000 | 141:36:59 |
| 67 | 67 | 163610000000 | 144:02:33 |
| 68 | 68 | 170390000000 | 146:29:26 |
| 69 | 69 | 177340000000 | 148:57:38 |
| 70 | 70 | 184470000000 | 151:27:08 |
| 71 | 71 | 191780000000 | 153:57:56 |
| 72 | 72 | 199270000000 | 156:30:03 |
| 73 | 73 | 206930000000 | 159:03:28 |
| 74 | 74 | 214790000000 | 161:38:10 |
| 75 | 75 | 222820000000 | 164:14:11 |
| 76 | 76 | 231050000000 | 166:51:30 |
| 77 | 77 | 239460000000 | 169:30:06 |
| 78 | 78 | 248060000000 | 172:10:00 |
| 79 | 79 | 256860000000 | 174:51:12 |
| 80 | 80 | 265840000000 | 177:33:41 |
| 81 | 81 | 275030000000 | 180:17:27 |
| 82 | 82 | 284410000000 | 183:02:30 |
| 83 | 83 | 293990000000 | 185:48:51 |
| 84 | 84 | 303770000000 | 188:36:11 |
| 85 | 85 | 313750000000 | 191:25:24 |
| 86 | 86 | 323940000000 | 194:15:35 |
| 87 | 87 | 334330000000 | 197:07:03 |
| 88 | 88 | 344930000000 | 199:59:48 |
| 89 | 89 | 355740000000 | 202:53:49 |
| 90 | 90 | 366760000000 | 205:49:07 |
| 91 | 91 | 378000000000 | 208:45:42 |
| 92 | 92 | 389440000000 | 211:43:32 |
| 93 | 93 | 401110000000 | 214:42:39 |
| 94 | 94 | 412990000000 | 217:43:02 |
| 95 | 95 | 425090000000 | 220:44:41 |
| 96 | 96 | 437410000000 | 223:47:36 |
| 97 | 97 | 449950000000 | 226:51:48 |
| 98 | 98 | 462720000000 | 229:57:15 |
| 99 | 99 | 475710000000 | 233:03:57 |
| 100 | 100 | 488930000000 | 236:11:55 |

### Shatter Shards

Category: Modules · SDK slug: `shatter_shards` · max level: 5

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.2 | 10000000000000 | 3422:13:19 |
| 2 | 0.4 | 87000000000000 | 4588:53:19 |
| 3 | 0.6 | 229200000000000 | 6154:58:35 |
| 4 | 0.8 | 547360000000000 | 8624:09:07 |
| 5 | 1 | 1190000000000000 | 12558:15:03 |

### Unmerge Module

Category: Modules · SDK slug: `unmerge_module` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 10000000 | 48:00:00 |

### Auto Pick Perks

Category: Perks · SDK slug: `auto_pick_perks` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 100000000 | 119:26:00 |

### Auto Pick Ranking

Category: Perks · SDK slug: `auto_pick_ranking` · max level: 32

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 100000 | 47:46:39 |
| 2 | 2 | 180000 | 53:21:39 |
| 3 | 3 | 878820 | 59:18:12 |
| 4 | 4 | 4460000 | 66:27:37 |
| 5 | 5 | 15660000 | 76:11:26 |
| 6 | 6 | 42280000 | 90:20:08 |
| 7 | 7 | 95640000 | 111:12:20 |
| 8 | 8 | 191020000 | 141:34:03 |
| 9 | 9 | 348060000 | 184:38:18 |
| 10 | 10 | 591040000 | 244:04:38 |
| 11 | 11 | 949280000 | 323:58:48 |
| 12 | 12 | 1460000000 | 428:52:24 |
| 13 | 13 | 2160000000 | 563:42:40 |
| 14 | 14 | 3090000000 | 733:52:13 |
| 15 | 15 | 4310000000 | 945:08:45 |
| 16 | 16 | 5880000000 | 1203:44:59 |
| 17 | 17 | 7870000000 | 1516:18:21 |
| 18 | 18 | 10330000000 | 1889:50:52 |
| 19 | 19 | 13360000000 | 2331:49:59 |
| 20 | 20 | 17040000000 | 2850:03:30 |
| 21 | 21 | 21470000000 | 3452:49:14 |
| 22 | 22 | 26740000000 | 4148:45:07 |
| 23 | 23 | 32960000000 | 4946:53:58 |
| 24 | 24 | 40260000000 | 5856:42:18 |
| 25 | 25 | 48760000000 | 6888:00:19 |
| 26 | 26 | 58600000000 | 8051:01:55 |
| 27 | 27 | 69910000000 | 9356:24:15 |
| 28 | 28 | 82840000000 | 10815:07:56 |
| 29 | 29 | 97580000000 | 12438:36:52 |
| 30 | 30 | 114270000000 | 14238:38:07 |
| 31 | 31 | 133100000000 | 16227:21:52 |
| 32 | 32 | 154260000000 | 18417:21:15 |

### Ban Perks

Category: Perks · SDK slug: `ban_perks` · max level: 8

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 10000000 | 55:33:00 |
| 2 | 2 | 100000000 | 111:06:00 |
| 3 | 3 | 1000000000 | 222:13:00 |
| 4 | 4 | 15000000000 | 499:59:00 |
| 5 | 5 | 100000000000 | 1000:00:00 |
| 6 | 6 | 1000000000000 | 2000:00:00 |
| 7 | 7 | 100000000000000 | 3999:59:59 |
| 8 | 8 | 1000000000000000 | 8000:00:00 |

### First Perk Choice

Category: Perks · SDK slug: `first_perk_choice` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1000000000 | 111:06:00 |

### Improve Trade-off Perks

Category: Perks · SDK slug: `improve_trade_off_perks` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 600000000 | 24:59:00 |
| 2 | 2 | 700030000 | 38:54:00 |
| 3 | 3 | 801180000 | 53:00:00 |
| 4 | 4 | 910140000 | 67:40:00 |
| 5 | 5 | 1050000000 | 83:24:00 |
| 6 | 6 | 1250000000 | 100:49:00 |
| 7 | 7 | 1600000000 | 120:38:00 |
| 8 | 8 | 2200000000 | 143:39:00 |
| 9 | 9 | 3230000000 | 170:46:00 |
| 10 | 10 | 4920000000 | 202:58:00 |

### Perk Option Quantity

Category: Perks · SDK slug: `perk_option_quantity` · max level: 2

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 200000000 | 119:26:00 |
| 2 | 2 | 2000000000 | 244:26:00 |

### Standard Perks Bonus

Category: Perks · SDK slug: `standard_perks_bonus` · max level: 25

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 100000 | 01:39:00 |
| 2 | 2 | 280000 | 05:34:00 |
| 3 | 3 | 1360000 | 09:39:00 |
| 4 | 4 | 7840000 | 14:14:00 |
| 5 | 5 | 31420000 | 19:42:00 |
| 6 | 6 | 94600000 | 26:32:00 |
| 7 | 7 | 234280000 | 35:17:00 |
| 8 | 8 | 505360000 | 46:32:00 |
| 9 | 9 | 984340000 | 60:56:00 |
| 10 | 10 | 1770000000 | 79:11:00 |
| 11 | 11 | 3000000000 | 102:02:00 |
| 12 | 12 | 4830000000 | 130:16:00 |
| 13 | 13 | 7470000000 | 164:43:00 |
| 14 | 14 | 11140000000 | 206:14:00 |
| 15 | 15 | 16140000000 | 255:44:00 |
| 16 | 16 | 22780000000 | 314:09:00 |
| 17 | 17 | 31460000000 | 382:27:00 |
| 18 | 18 | 42600000000 | 461:39:00 |
| 19 | 19 | 56690000000 | 552:46:00 |
| 20 | 20 | 74290000000 | 656:53:00 |
| 21 | 21 | 96000000000 | 775:06:00 |
| 22 | 22 | 122530000000 | 908:32:00 |
| 23 | 23 | 154610000000 | 1058:20:00 |
| 24 | 24 | 193090000000 | 1225:42:00 |
| 25 | 25 | 238880000000 | 1411:50:00 |

### Unlock Perks

Category: Perks · SDK slug: `unlock_perks` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1500000 | 83:19:00 |

### Waves Required

Category: Perks · SDK slug: `waves_required` · max level: 100

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 100000 | 01:39:00 |
| 2 | 2 | 220000 | 05:01:00 |
| 3 | 3 | 940000 | 08:33:00 |
| 4 | 4 | 5260000 | 12:34:00 |
| 5 | 5 | 20980000 | 17:29:00 |
| 6 | 6 | 63100000 | 23:46:00 |
| 7 | 7 | 156220000 | 31:57:00 |
| 8 | 8 | 336940000 | 42:38:00 |
| 9 | 9 | 656260000 | 56:29:00 |
| 10 | 10 | 1180000000 | 74:11:00 |
| 11 | 11 | 2000000000 | 96:29:00 |
| 12 | 12 | 3220000000 | 124:10:00 |
| 13 | 13 | 4980000000 | 158:03:00 |
| 14 | 14 | 7430000000 | 199:01:00 |
| 15 | 15 | 10760000000 | 247:58:00 |
| 16 | 16 | 15190000000 | 305:49:00 |
| 17 | 17 | 20970000000 | 373:34:00 |
| 18 | 18 | 28400000000 | 452:12:00 |
| 19 | 19 | 37790000000 | 542:46:00 |
| 20 | 20 | 49520000000 | 646:20:00 |
| 21 | 21 | 64000000000 | 763:59:00 |
| 22 | 22 | 81680000000 | 896:53:00 |
| 23 | 23 | 103070000000 | 1046:07:00 |
| 24 | 24 | 128370000000 | 1212:56:00 |
| 25 | 25 | 159250000000 | 1398:30:00 |
| 26 | 26 | 195320000000 | 1604:05:00 |
| 27 | 27 | 237630000000 | 1830:57:00 |
| 28 | 28 | 286980000000 | 2080:21:00 |
| 29 | 29 | 344210000000 | 2353:38:00 |
| 30 | 30 | 410230000000 | 2652:08:00 |
| 31 | 31 | 486000000000 | 2977:12:00 |
| 32 | 32 | 572590000000 | 3330:14:00 |
| 33 | 33 | 671090000000 | 3712:37:00 |
| 34 | 34 | 782710000000 | 4125:49:00 |
| 35 | 35 | 908710000000 | 4571:16:00 |
| 36 | 36 | 1050000000000 | 5050:27:00 |
| 37 | 37 | 1210000000000 | 5564:51:00 |
| 38 | 38 | 1390000000000 | 6116:01:00 |
| 39 | 39 | 1580000000000 | 6705:29:00 |
| 40 | 40 | 1800000000000 | 7334:48:00 |
| 41 | 41 | 2050000000000 | 8005:33:00 |
| 42 | 42 | 2320000000000 | 8719:21:00 |
| 43 | 43 | 2610000000000 | 9477:49:00 |
| 44 | 44 | 2940000000000 | 10282:35:00 |
| 45 | 45 | 3300000000000 | 11135:21:00 |
| 46 | 46 | 3690000000000 | 12037:45:00 |
| 47 | 47 | 4120000000000 | 12991:32:00 |
| 48 | 48 | 4590000000000 | 13998:23:00 |
| 49 | 49 | 5100000000000 | 15060:04:00 |
| 50 | 50 | 5650000000000 | 16178:20:00 |
| 51 | 51 | 6250000000000 | 17354:57:00 |
| 52 | 52 | 6900000000000 | 18591:43:00 |
| 53 | 53 | 7600000000000 | 19890:28:00 |
| 54 | 54 | 8360000000000 | 21253:01:00 |
| 55 | 55 | 9180000000000 | 22681:12:00 |
| 56 | 56 | 10070000000000 | 24176:54:00 |
| 57 | 57 | 11010000000000 | 25742:01:00 |
| 58 | 58 | 12030000000000 | 27378:25:00 |
| 59 | 59 | 13130000000000 | 29088:03:00 |
| 60 | 60 | 14300000000000 | 30872:50:00 |
| 61 | 61 | 15550000000000 | 32734:43:00 |
| 62 | 62 | 16890000000000 | 34675:41:00 |
| 63 | 63 | 18320000000000 | 36697:42:00 |
| 64 | 64 | 19850000000000 | 38802:47:00 |
| 65 | 65 | 21470000000000 | 40992:57:00 |
| 66 | 66 | 23210000000000 | 43270:13:00 |
| 67 | 67 | 25050000000000 | 45636:39:00 |
| 68 | 68 | 27000000000000 | 48094:00:00 |
| 69 | 69 | 29080000000000 | 50645:18:00 |
| 70 | 70 | 31280000000000 | 53291:40:00 |
| 71 | 71 | 33610000000000 | 56035:34:00 |
| 72 | 72 | 36080000000000 | 58879:06:00 |
| 73 | 73 | 38700000000000 | 61824:26:00 |
| 74 | 74 | 41460000000000 | 64873:43:00 |
| 75 | 75 | 44380000000000 | 68029:06:00 |
| 76 | 76 | 47460000000000 | 71292:00:00 |
| 77 | 77 | 50710000000000 | 74667:01:00 |
| 78 | 78 | 54140000000000 | 78153:57:00 |
| 79 | 79 | 57740000000000 | 81755:51:00 |
| 80 | 80 | 61540000000000 | 85474:57:00 |
| 81 | 81 | 65540000000000 | 89313:31:00 |
| 82 | 82 | 69740000000000 | 93273:50:00 |
| 83 | 83 | 74150000000000 | 97358:11:00 |
| 84 | 84 | 78780000000000 | 101568:52:00 |
| 85 | 85 | 83640000000000 | 105908:12:00 |
| 86 | 86 | 88740000000000 | 111378:31:00 |
| 87 | 87 | 94090000000000 | 114980:00:00 |
| 88 | 88 | 99680000000000 | 118137:31:00 |
| 89 | 89 | 105550000000000 | 124598:55:00 |
| 90 | 90 | 111680000000000 | 129616:00:00 |
| 91 | 91 | 118100000000000 | 134777:30:00 |
| 92 | 92 | 124810000000000 | 140083:30:00 |
| 93 | 93 | 131820000000000 | 145537:11:00 |
| 94 | 94 | 139140000000000 | 151141:00:00 |
| 95 | 95 | 146780000000000 | 156897:25:00 |
| 96 | 96 | 154760000000000 | 162808:55:00 |
| 97 | 97 | 163070000000000 | 168877:55:00 |
| 98 | 98 | 171750000000000 | 175106:59:00 |
| 99 | 99 | 180780000000000 | 181498:32:00 |
| 100 | 100 | 190200000000000 | 188055:13:00 |

### Black Hole Coin Bonus

Category: Ultimate Weapon · SDK slug: `black_hole_coin_bonus` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.5 | 20000000 | 39:59:00 |
| 2 | 2 | 21405405 | 48:21:00 |
| 3 | 2.5 | 23124324 | 56:53:00 |
| 4 | 3 | 26627027 | 65:54:00 |
| 5 | 3.5 | 35837838 | 75:49:00 |
| 6 | 4 | 58248649 | 87:06:00 |
| 7 | 4.5 | 106162162 | 100:17:00 |
| 8 | 5 | 197870270 | 115:58:00 |
| 9 | 5.5 | 358875676 | 134:49:00 |
| 10 | 6 | 623091892 | 157:31:00 |
| 11 | 6.5 | 1030000000 | 184:49:00 |
| 12 | 7 | 1640000000 | 217:30:00 |
| 13 | 7.5 | 2520000000 | 256:23:00 |
| 14 | 8 | 3740000000 | 302:21:00 |
| 15 | 8.5 | 5410000000 | 356:18:00 |
| 16 | 9 | 7630000000 | 419:09:00 |
| 17 | 9.5 | 10520000000 | 491:54:00 |
| 18 | 10 | 14230000000 | 575:32:00 |
| 19 | 10.5 | 18930000000 | 671:05:31 |
| 20 | 11 | 24800000000 | 779:40:00 |

### Black Hole Damage

Category: Ultimate Weapon · SDK slug: `black_hole_damage` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.2 | 20000000 | 39:59:00 |
| 2 | 0.4 | 20810000 | 48:21:00 |
| 3 | 0.6 | 21850000 | 56:53:00 |
| 4 | 0.8 | 24050000 | 65:54:00 |
| 5 | 1 | 29500000 | 75:49:00 |
| 6 | 1.2 | 41790000 | 87:06:00 |
| 7 | 1.4 | 66330000 | 100:17:00 |
| 8 | 1.6 | 110660000 | 115:58:00 |
| 9 | 1.8 | 184660000 | 134:49:00 |
| 10 | 2 | 300870000 | 157:31:00 |

### Black Hole disable Ranged Enemies

Category: Ultimate Weapon · SDK slug: `black_hole_disable_ranged_enemies` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 550000000000 | 694:26:00 |

### Chain Lightning Shock

Category: Ultimate Weapon · SDK slug: `chain_lightning_shock` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 950000 | 23:53:00 |

### Chain Thunder

Category: Ultimate Weapon · SDK slug: `chain_thunder` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 3 | 100000000000 | 199:59:59 |
| 2 | 6 | 150000000000 | 224:00:00 |
| 3 | 9 | 225000000000 | 250:52:48 |
| 4 | 12 | 337500000000 | 280:59:08 |
| 5 | 15 | 506250000000 | 314:42:13 |
| 6 | 18 | 759380000000 | 352:28:05 |
| 7 | 21 | 1140000000000 | 394:45:52 |
| 8 | 24 | 1710000000000 | 442:08:10 |
| 9 | 27 | 2560000000000 | 495:11:33 |
| 10 | 30 | 3840000000000 | 554:36:56 |
| 11 | 33 | 5770000000000 | 621:10:10 |
| 12 | 36 | 8650000000000 | 695:42:36 |
| 13 | 39 | 12970000000000 | 779:11:42 |
| 14 | 42 | 19460000000000 | 872:41:55 |
| 15 | 45 | 29190000000000 | 977:25:20 |
| 16 | 48 | 43790000000000 | 1094:42:47 |
| 17 | 51 | 65680000000000 | 1226:04:43 |
| 18 | 54 | 98530000000000 | 1373:12:29 |
| 19 | 57 | 147790000000000 | 1537:59:35 |
| 20 | 60 | 221680000000000 | 1722:33:08 |
| 21 | 63 | 332530000000000 | 1929:15:31 |
| 22 | 66 | 498790000000000 | 2160:46:11 |
| 23 | 69 | 748180000000000 | 2420:03:43 |
| 24 | 72 | 1120000000000000 | 2710:28:10 |
| 25 | 75 | 1680000000000000 | 3035:43:33 |
| 26 | 78 | 2530000000000000 | 3400:00:47 |
| 27 | 81 | 3790000000000000 | 3808:00:52 |
| 28 | 84 | 5680000000000000 | 4264:58:34 |
| 29 | 87 | 8520000000000000 | 4776:46:25 |
| 30 | 90 | 12780000000000000 | 5349:59:11 |

### Chrono Field Damage Reduction

Category: Ultimate Weapon · SDK slug: `chrono_field_damage_reduction` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 750000 | 16:39:00 |

### Chrono Field Duration

Category: Ultimate Weapon · SDK slug: `chrono_field_duration` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 250000 | 19:59:00 |
| 2 | 2 | 285000 | 23:21:00 |
| 3 | 3 | 496980 | 26:53:00 |
| 4 | 4 | 1450000 | 30:54:00 |
| 5 | 5 | 4230000 | 35:49:00 |
| 6 | 6 | 10500000 | 42:06:00 |
| 7 | 7 | 22580000 | 50:17:00 |
| 8 | 8 | 43470000 | 60:58:00 |
| 9 | 9 | 76880000 | 74:49:00 |
| 10 | 10 | 127310000 | 92:31:00 |
| 11 | 11 | 200030000 | 114:49:00 |
| 12 | 12 | 301120000 | 142:30:00 |
| 13 | 13 | 437550000 | 176:23:00 |
| 14 | 14 | 617110000 | 217:21:00 |
| 15 | 15 | 848510000 | 266:18:00 |
| 16 | 16 | 1140000000 | 324:09:00 |
| 17 | 17 | 1510000000 | 391:54:00 |
| 18 | 18 | 1950000000 | 470:32:00 |
| 19 | 19 | 2500000000 | 561:06:00 |
| 20 | 20 | 3150000000 | 664:40:00 |
| 21 | 21 | 3930000000 | 782:19:00 |
| 22 | 22 | 4850000000 | 915:12:00 |
| 23 | 23 | 5920000000 | 1064:27:00 |
| 24 | 24 | 7170000000 | 1231:16:00 |
| 25 | 25 | 8610000000 | 1416:50:00 |
| 26 | 26 | 10260000000 | 1622:25:00 |
| 27 | 27 | 12150000000 | 1849:17:00 |
| 28 | 28 | 14290000000 | 2098:41:00 |
| 29 | 29 | 16700000000 | 2371:58:00 |
| 30 | 30 | 19420000000 | 2670:28:00 |

### Chrono Field Range

Category: Ultimate Weapon · SDK slug: `chrono_field_range` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 3 | 250000 | 20:00:00 |
| 2 | 6 | 560000 | 28:21:00 |
| 3 | 9 | 1100000 | 36:53:00 |
| 4 | 12 | 2800000 | 45:54:00 |
| 5 | 15 | 7750000 | 55:49:00 |
| 6 | 18 | 19540000 | 67:06:00 |
| 7 | 21 | 43580000 | 80:17:00 |
| 8 | 24 | 87410000 | 95:58:00 |
| 9 | 27 | 160910000 | 114:49:00 |
| 10 | 30 | 276620000 | 137:31:00 |
| 11 | 33 | 449930000 | 164:49:00 |
| 12 | 36 | 699340000 | 197:30:00 |
| 13 | 39 | 1050000000 | 236:23:00 |
| 14 | 42 | 1520000000 | 282:21:00 |
| 15 | 45 | 2140000000 | 336:18:00 |
| 16 | 48 | 2950000000 | 399:09:00 |
| 17 | 51 | 3980000000 | 471:54:00 |
| 18 | 54 | 5270000000 | 555:32:00 |
| 19 | 57 | 6880000000 | 651:06:00 |
| 20 | 60 | 8840000000 | 759:40:00 |

### Chrono Field Reduction %

Category: Ultimate Weapon · SDK slug: `chrono_field_reduction` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 10.5 | 250000 | 19:59:00 |
| 2 | 11 | 285000 | 23:21:00 |
| 3 | 11.5 | 496980 | 26:53:00 |
| 4 | 12 | 1450000 | 30:54:00 |
| 5 | 12.5 | 4230000 | 35:49:00 |
| 6 | 13 | 10500000 | 42:06:00 |
| 7 | 13.5 | 22580000 | 50:17:00 |
| 8 | 14 | 43470000 | 60:58:00 |
| 9 | 14.5 | 76880000 | 74:49:00 |
| 10 | 15 | 127310000 | 92:31:00 |
| 11 | 15.5 | 200030000 | 114:49:00 |
| 12 | 16 | 301120000 | 142:30:00 |
| 13 | 16.5 | 437550000 | 176:23:00 |
| 14 | 17 | 617110000 | 217:21:00 |
| 15 | 17.5 | 848510000 | 266:18:00 |
| 16 | 18 | 1140000000 | 324:09:00 |
| 17 | 18.5 | 1510000000 | 391:54:00 |
| 18 | 19 | 1950000000 | 470:32:00 |
| 19 | 19.5 | 2500000000 | 561:06:00 |
| 20 | 20 | 3150000000 | 664:40:00 |
| 21 | 20.5 | 3930000000 | 782:19:00 |
| 22 | 21 | 4850000000 | 915:12:00 |
| 23 | 21.5 | 5920000000 | 1064:27:00 |
| 24 | 22 | 7170000000 | 1231:16:00 |
| 25 | 22.5 | 8610000000 | 1416:50:00 |
| 26 | 23 | 10260000000 | 1622:25:00 |
| 27 | 23.5 | 12150000000 | 1849:17:00 |
| 28 | 24 | 14290000000 | 2098:41:00 |
| 29 | 24.5 | 16700000000 | 2371:58:00 |
| 30 | 25 | 19420000000 | 2670:28:00 |

### Death Wave Armor Stripping

Category: Ultimate Weapon · SDK slug: `death_wave_armor_stripping` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 100000000000 | 08:00:00 |
| 2 | 2 | 225000000000 | 10:53:00 |
| 3 | 3 | 506250000000 | 02:42:13 |
| 4 | 4 | 1140000000000 | 10:45:52 |
| 5 | 5 | 2560000000000 | 15:11:33 |
| 6 | 6 | 5770000000000 | 21:10:10 |
| 7 | 7 | 12970000000000 | 11:11:42 |
| 8 | 8 | 29190000000000 | 977:25:20 |
| 9 | 9 | 65680000000000 | 1226:04:43 |
| 10 | 10 | 147790000000000 | 1538:59:35 |

### Death Wave Cells Bonus

Category: Ultimate Weapon · SDK slug: `death_wave_cells_bonus` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.1 | 1000000000 | 77:05:46 |
| 2 | 1.2 | 1500000000 | 91:15:07 |
| 3 | 1.3 | 2250000000 | 97:01:34 |
| 4 | 1.4 | 3380000000 | 103:13:16 |
| 5 | 1.5 | 5060000000 | 122:02:05 |
| 6 | 1.6 | 7590000000 | 137:17:04 |
| 7 | 1.7 | 11390000000 | 153:09:30 |
| 8 | 1.8 | 17090000000 | 171:03:56 |
| 9 | 1.9 | 25630000000 | 207:34:29 |
| 10 | 2 | 38440000000 | 215:23:41 |
| 11 | 2.1 | 57670000000 | 241:01:34 |
| 12 | 2.2 | 86500000000 | 266:06:33 |
| 13 | 2.3 | 129750000000 | 291:15:01 |
| 14 | 2.4 | 194620000000 | 338:03:23 |
| 15 | 2.5 | 291930000000 | 375:20:06 |
| 16 | 2.6 | 437890000000 | 417:17:43 |
| 17 | 2.7 | 656840000000 | 463:20:48 |
| 18 | 2.8 | 985260000000 | 512:06:01 |
| 19 | 2.9 | 1480000000000 | 594:22:06 |
| 20 | 3 | 2220000000000 | 661:21:52 |

### Death Wave Coin Bonus

Category: Ultimate Weapon · SDK slug: `death_wave_coin_bonus` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.55 | 250000 | 20:00:00 |
| 2 | 1.6 | 560000 | 28:21:09 |
| 3 | 1.65 | 1100000 | 36:53:11 |
| 4 | 1.7 | 2800000 | 45:54:33 |
| 5 | 1.75 | 7750000 | 55:49:19 |
| 6 | 1.8 | 19540000 | 67:06:05 |
| 7 | 1.85 | 43580000 | 80:17:16 |
| 8 | 1.9 | 87410000 | 95:58:44 |
| 9 | 1.95 | 160910000 | 114:49:30 |
| 10 | 2 | 276620000 | 137:31:29 |
| 11 | 2.05 | 449930000 | 164:49:19 |
| 12 | 2.1 | 699340000 | 197:30:09 |
| 13 | 2.15 | 1050000000 | 236:23:37 |
| 14 | 2.2 | 1520000000 | 282:21:37 |
| 15 | 2.25 | 2140000000 | 338:18:17 |
| 16 | 2.3 | 2950000000 | 399:09:51 |
| 17 | 2.35 | 3980000000 | 471:54:39 |
| 18 | 2.4 | 5270000000 | 551:32:57 |
| 19 | 2.45 | 6880000000 | 651:06:55 |
| 20 | 2.5 | 8840000000 | 759:40:37 |

### Death Wave Damage Amplifier

Category: Ultimate Weapon · SDK slug: `death_wave_damage_amplifier` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 6.5 | 100000000000 | 200:00:00 |
| 2 | 8 | 150000000000 | 224:00:00 |
| 3 | 9.5 | 225000000000 | 250:53:00 |
| 4 | 11 | 337500000000 | 280:59:08 |
| 5 | 12.5 | 506250000000 | 314:42:13 |
| 6 | 14 | 759375000000 | 352:28:07 |
| 7 | 15.5 | 1140000000000 | 394:45:52 |
| 8 | 17 | 1710000000000 | 442:08:10 |
| 9 | 18.5 | 2560000000000 | 495:11:33 |
| 10 | 20 | 3840000000000 | 554:36:56 |
| 11 | 21.5 | 5770000000000 | 621:10:10 |
| 12 | 23 | 8650000000000 | 695:42:35 |
| 13 | 24.5 | 12975000000000 | 779:11:42 |
| 14 | 26 | 19462500000000 | 872:41:54 |
| 15 | 27.5 | 29187500000000 | 977:25:20 |
| 16 | 29 | 43792500000000 | 1094:42:47 |
| 17 | 30.5 | 65684000000000 | 1226:04:43 |
| 18 | 32 | 98526000000000 | 1373:12:29 |
| 19 | 33.5 | 147790000000000 | 1538:59:35 |
| 20 | 35 | 221680000000000 | 1722:33:08 |
| 21 | 36.5 | 332530000000000 | 1929:15:31 |
| 22 | 38 | 498790000000000 | 2160:46:11 |
| 23 | 39.5 | 748180000000000 | 2420:03:43 |
| 24 | 41 | 1120000000000000 | 2710:28:10 |
| 25 | 42.5 | 1680000000000000 | 3035:43:33 |
| 26 | 44 | 2530000000000000 | 3400:00:47 |
| 27 | 45.5 | 3790000000000000 | 3808:00:52 |
| 28 | 47 | 5680000000000000 | 4272:58:34 |
| 29 | 48.5 | 8520000000000000 | 4776:46:25 |
| 30 | 50 | 12780000000000000 | 5349:59:11 |

### Death Wave Health

Category: Ultimate Weapon · SDK slug: `death_wave_health` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 525 | 250000 | 19:59:59 |
| 2 | 550 | 560000 | 28:21:09 |
| 3 | 575 | 1100000 | 36:53:11 |
| 4 | 600 | 2800000 | 45:54:33 |
| 5 | 625 | 7750000 | 55:49:19 |
| 6 | 650 | 19540000 | 67:06:05 |
| 7 | 675 | 43580000 | 80:17:16 |
| 8 | 700 | 87410000 | 95:58:44 |
| 9 | 725 | 160910000 | 114:49:30 |
| 10 | 750 | 276620000 | 137:31:29 |
| 11 | 775 | 334620000 | 172:48:55 |
| 12 | 800 | 347440000 | 182:48:11 |
| 13 | 825 | 363460000 | 193:01:58 |
| 14 | 850 | 383110000 | 203:30:53 |
| 15 | 875 | 406870000 | 214:15:35 |
| 16 | 900 | 435210000 | 225:16:39 |
| 17 | 925 | 468640000 | 236:34:39 |
| 18 | 950 | 507670000 | 248:10:10 |
| 19 | 975 | 552830000 | 260:03:42 |
| 20 | 1000 | 604680000 | 272:15:49 |
| 21 | 1025 | 663770000 | 284:46:59 |
| 22 | 1050 | 730690000 | 297:37:43 |
| 23 | 1075 | 806040000 | 310:48:31 |
| 24 | 1100 | 890410000 | 324:19:49 |
| 25 | 1125 | 984430000 | 338:12:06 |
| 26 | 1150 | 1090000000 | 352:25:49 |
| 27 | 1175 | 1200000000 | 367:01:25 |
| 28 | 1200 | 1330000000 | 381:59:19 |
| 29 | 1225 | 1470000000 | 397:19:57 |
| 30 | 1250 | 1620000000 | 413:03:44 |

### Extra Black Hole

Category: Ultimate Weapon · SDK slug: `extra_black_hole` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 15000000000 | 416:39:00 |

### Golden Tower Bonus

Category: Ultimate Weapon · SDK slug: `golden_tower_bonus` · max level: 25

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.15 | 1000000 | 40:00:00 |
| 2 | 0.3 | 1310000 | 48:21:00 |
| 3 | 0.45 | 1850000 | 56:53:00 |
| 4 | 0.6 | 3550000 | 65:54:00 |
| 5 | 0.75 | 8500000 | 75:49:00 |
| 6 | 0.9 | 20290000 | 87:06:00 |
| 7 | 1.05 | 44330000 | 100:17:00 |
| 8 | 1.2 | 88160000 | 115:58:00 |
| 9 | 1.35 | 161660000 | 134:49:00 |
| 10 | 1.5 | 277370000 | 157:31:00 |
| 11 | 1.65 | 450680000 | 184:49:00 |
| 12 | 1.8 | 700090000 | 217:30:00 |
| 13 | 1.95 | 1050000000 | 256:23:00 |
| 14 | 2.1 | 1520000000 | 302:21:00 |
| 15 | 2.25 | 2140000000 | 356:18:00 |
| 16 | 2.4 | 2950000000 | 419:09:00 |
| 17 | 2.55 | 3980000000 | 491:54:00 |
| 18 | 2.7 | 5270000000 | 575:32:00 |
| 19 | 2.85 | 6880000000 | 671:06:00 |
| 20 | 3 | 8840000000 | 779:40:00 |
| 21 | 3.15 | 11220000000 | 902:19:00 |
| 22 | 3.3 | 14080000000 | 1040:12:00 |
| 23 | 3.45 | 17480000000 | 1194:27:00 |
| 24 | 3.6 | 21490000000 | 1366:16:00 |
| 25 | 3.75 | 26190000000 | 1556:50:00 |

### Golden Tower Duration

Category: Ultimate Weapon · SDK slug: `golden_tower_duration` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1000000 | 40:00:00 |
| 2 | 2 | 1310000 | 48:21:00 |
| 3 | 3 | 1850000 | 56:53:00 |
| 4 | 4 | 3550000 | 65:54:00 |
| 5 | 5 | 8500000 | 75:49:00 |
| 6 | 6 | 20290000 | 87:06:00 |
| 7 | 7 | 44330000 | 100:17:00 |
| 8 | 8 | 88160000 | 115:58:00 |
| 9 | 9 | 161660000 | 134:49:00 |
| 10 | 10 | 277370000 | 157:31:00 |
| 11 | 11 | 450680000 | 184:49:00 |
| 12 | 12 | 700090000 | 217:30:00 |
| 13 | 13 | 1050000000 | 256:23:00 |
| 14 | 14 | 1520000000 | 302:21:00 |
| 15 | 15 | 2140000000 | 356:18:00 |
| 16 | 16 | 2950000000 | 419:09:00 |
| 17 | 17 | 3980000000 | 491:54:00 |
| 18 | 18 | 5270000000 | 575:32:00 |
| 19 | 19 | 6880000000 | 671:06:00 |
| 20 | 20 | 8840000000 | 779:40:00 |

### Inner Land Mine - Chrono Jump

Category: Ultimate Weapon · SDK slug: `inner_land_mine_chrono_jump` · max level: 10

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 5 | 1000000000000000 | 400:00:00 |
| 2 | 10 | 2100000000000000 | 800:00:00 |
| 3 | 15 | 4200000000000000 | 1200:00:00 |
| 4 | 20 | 8600000000000000 | 1600:00:00 |
| 5 | 25 | 17700000000000000 | 2000:00:00 |
| 6 | 30 | 36200000000000000 | 2400:00:00 |
| 7 | 35 | 74200000000000000 | 2800:00:00 |
| 8 | 40 | 152200000000000000 | 3200:00:00 |
| 9 | 45 | 311900000000000000 | 3600:00:00 |
| 10 | 50 | 639400000000000000 | 4000:00:00 |

### Inner Mine Blast Radius

Category: Ultimate Weapon · SDK slug: `inner_mine_blast_radius` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.1 | 250000 | 20:00:00 |
| 2 | 0.2 | 560000 | 28:21:00 |
| 3 | 0.3 | 1100000 | 36:53:00 |
| 4 | 0.4 | 2800000 | 45:54:00 |
| 5 | 0.5 | 7750000 | 55:49:00 |
| 6 | 0.6 | 19540000 | 67:06:00 |
| 7 | 0.7 | 43580000 | 80:17:00 |
| 8 | 0.8 | 87410000 | 95:58:00 |
| 9 | 0.9 | 160910000 | 114:49:00 |
| 10 | 1 | 276620000 | 137:31:00 |
| 11 | 1.1 | 449930000 | 164:49:00 |
| 12 | 1.2 | 699340000 | 197:30:00 |
| 13 | 1.3 | 1050000000 | 236:23:00 |
| 14 | 1.4 | 1520000000 | 282:21:00 |
| 15 | 1.5 | 2140000000 | 336:18:00 |
| 16 | 1.6 | 2950000000 | 399:09:00 |
| 17 | 1.7 | 3980000000 | 471:54:00 |
| 18 | 1.8 | 5270000000 | 555:32:00 |
| 19 | 1.9 | 6880000000 | 651:06:00 |
| 20 | 2 | 8840000000 | 759:40:00 |

### Inner Mine Rotation Speed

Category: Ultimate Weapon · SDK slug: `inner_mine_rotation_speed` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.8 | 250000 | 20:00:00 |
| 2 | 1.6 | 560000 | 28:21:00 |
| 3 | 2.4 | 1100000 | 36:53:00 |
| 4 | 3.2 | 2800000 | 45:54:00 |
| 5 | 4 | 7750000 | 55:49:00 |
| 6 | 4.8 | 19540000 | 67:06:00 |
| 7 | 5.6 | 43580000 | 80:17:00 |
| 8 | 6.4 | 87410000 | 95:58:00 |
| 9 | 7.2 | 160910000 | 114:49:00 |
| 10 | 8 | 276620000 | 137:31:00 |
| 11 | 8.8 | 449930000 | 164:49:00 |
| 12 | 9.6 | 699340000 | 197:30:00 |
| 13 | 10.4 | 1050000000 | 236:23:00 |
| 14 | 11.2 | 1520000000 | 282:21:00 |
| 15 | 12 | 2140000000 | 336:18:00 |
| 16 | 12.8 | 2950000000 | 399:09:00 |
| 17 | 13.6 | 3980000000 | 471:54:00 |
| 18 | 14.4 | 5270000000 | 555:32:00 |
| 19 | 15.2 | 6880000000 | 651:06:00 |
| 20 | 16 | 8840000000 | 759:40:00 |

### Inner Mine Stun

Category: Ultimate Weapon · SDK slug: `inner_mine_stun` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 250000000 | 333:19:00 |

### Lightning Amplifier - Scatter

Category: Ultimate Weapon · SDK slug: `scatter_amp` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.25 | 100000000000 | 200:00:00 |
| 2 | 2.5 | 150000000000 | 224:00:00 |
| 3 | 3.75 | 225000000000 | 250:52:47 |
| 4 | 5 | 337500000000 | 280:59:08 |
| 5 | 6.25 | 506250000000 | 314:42:13 |
| 6 | 7.5 | 759380000000 | 352:28:05 |
| 7 | 8.75 | 1140000000000 | 394:45:52 |
| 8 | 10 | 1710000000000 | 442:08:10 |
| 9 | 11.25 | 2560000000000 | 495:11:33 |
| 10 | 12.5 | 3840000000000 | 554:36:56 |
| 11 | 13.75 | 5770000000000 | 621:10:10 |
| 12 | 15 | 8650000000000 | 695:42:36 |
| 13 | 16.25 | 12970000000000 | 779:11:42 |
| 14 | 17.5 | 19460000000000 | 872:41:55 |
| 15 | 18.75 | 29190000000000 | 977:25:20 |
| 16 | 20 | 43790000000000 | 1094:42:47 |
| 17 | 21.25 | 65680000000000 | 1226:04:43 |
| 18 | 22.5 | 98530000000000 | 1373:12:29 |
| 19 | 23.75 | 147790000000000 | 1537:59:35 |
| 20 | 25 | 221680000000000 | 1722:33:08 |
| 21 | 26.25 | 332530000000000 | 1929:15:31 |
| 22 | 27.5 | 498790000000000 | 2160:46:11 |
| 23 | 28.75 | 748180000000000 | 2420:03:43 |
| 24 | 30 | 1120000000000000 | 2710:28:10 |
| 25 | 31.25 | 1680000000000000 | 3035:43:33 |
| 26 | 32.5 | 2530000000000000 | 3400:00:47 |
| 27 | 33.75 | 3790000000000000 | 3808:00:52 |
| 28 | 35 | 5680000000000000 | 4264:58:34 |
| 29 | 36.25 | 8520000000000000 | 4776:46:25 |
| 30 | 37.5 | 12780000000000000 | 5349:59:11 |

### Missile Amplifier

Category: Ultimate Weapon · SDK slug: `missile_amplifier` · max level: 25

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 2.5 | 500000 | 19:59:00 |
| 2 | 4 | 860000 | 28:21:00 |
| 3 | 5.5 | 1450000 | 36:53:00 |
| 4 | 7 | 3200000 | 45:54:00 |
| 5 | 8.5 | 8200000 | 55:49:00 |
| 6 | 10 | 20040000 | 67:06:00 |
| 7 | 11.5 | 44130000 | 80:17:00 |
| 8 | 13 | 88010000 | 95:58:00 |
| 9 | 14.5 | 161560000 | 114:49:00 |
| 10 | 16 | 277320000 | 137:31:00 |
| 11 | 17.5 | 450680000 | 164:49:00 |
| 12 | 19 | 700140000 | 197:30:00 |
| 13 | 20.5 | 1050000000 | 236:23:00 |
| 14 | 22 | 1520000000 | 282:21:00 |
| 15 | 23.5 | 2140000000 | 336:18:00 |
| 16 | 25 | 2950000000 | 399:09:00 |
| 17 | 26.5 | 3980000000 | 471:54:00 |
| 18 | 28 | 5270000000 | 555:32:00 |
| 19 | 29.5 | 6880000000 | 651:06:00 |
| 20 | 31 | 8840000000 | 759:40:00 |
| 21 | 32.5 | 11220000000 | 882:19:00 |
| 22 | 34 | 14080000000 | 1020:12:00 |
| 23 | 35.5 | 17480000000 | 1174:27:00 |
| 24 | 37 | 21490000000 | 1346:16:00 |
| 25 | 38.5 | 26190000000 | 1536:50:00 |

### Missile Barrage

Category: Ultimate Weapon · SDK slug: `missile_barrage` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1500000 | 159:59:00 |

### Missile Barrage Quantity

Category: Ultimate Weapon · SDK slug: `missile_barrage_quantity` · max level: 6

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 25 | 750000 | 20:00:00 |
| 2 | 30 | 1660000 | 42:14:00 |
| 3 | 35 | 2860000 | 64:46:00 |
| 4 | 40 | 5750000 | 88:25:00 |
| 5 | 45 | 13900000 | 114:36:00 |
| 6 | 50 | 34080000 | 145:23:00 |

### Missiles Despawn Time

Category: Ultimate Weapon · SDK slug: `missile_despawn_time` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 250000 | 19:59:00 |
| 2 | 2 | 285000 | 23:21:00 |
| 3 | 3 | 496980 | 26:53:00 |
| 4 | 4 | 1450000 | 30:54:00 |
| 5 | 5 | 4230000 | 35:49:00 |
| 6 | 6 | 10500000 | 42:06:00 |
| 7 | 7 | 22580000 | 50:17:00 |
| 8 | 8 | 43470000 | 60:58:00 |
| 9 | 9 | 76880000 | 74:49:00 |
| 10 | 10 | 127310000 | 92:31:00 |
| 11 | 11 | 200030000 | 114:49:00 |
| 12 | 12 | 301120000 | 142:30:00 |
| 13 | 13 | 437550000 | 176:23:00 |
| 14 | 14 | 617110000 | 217:21:00 |
| 15 | 15 | 848510000 | 266:18:00 |
| 16 | 16 | 1140000000 | 324:09:00 |
| 17 | 17 | 1510000000 | 391:54:00 |
| 18 | 18 | 1950000000 | 470:32:00 |
| 19 | 19 | 2500000000 | 561:06:00 |
| 20 | 20 | 3150000000 | 664:40:00 |

### Missiles Explosion

Category: Ultimate Weapon · SDK slug: `missiles_explosion` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 900000 | 22:23:00 |

### Missiles Radius

Category: Ultimate Weapon · SDK slug: `missile_radius` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.35 | 800000 | 38:53:00 |
| 2 | 0.4 | 835000 | 42:14:00 |
| 3 | 0.45 | 1050000 | 45:46:00 |
| 4 | 0.5 | 2000000 | 49:47:00 |
| 5 | 0.55 | 4780000 | 54:42:00 |
| 6 | 0.6 | 11050000 | 60:59:00 |
| 7 | 0.65 | 23130000 | 69:10:00 |
| 8 | 0.7 | 44020000 | 79:52:00 |
| 9 | 0.75 | 77430000 | 93:42:00 |
| 10 | 0.8 | 127860000 | 111:24:00 |
| 11 | 0.85 | 200580000 | 133:42:00 |
| 12 | 0.9 | 301670000 | 161:23:00 |
| 13 | 0.95 | 438100000 | 195:16:00 |
| 14 | 1 | 617660000 | 236:14:00 |
| 15 | 1.05 | 849060000 | 285:11:00 |
| 16 | 1.1 | 1140000000 | 343:03:00 |
| 17 | 1.15 | 1510000000 | 410:48:00 |
| 18 | 1.2 | 1960000000 | 489:26:00 |
| 19 | 1.25 | 2500000000 | 580:00:00 |
| 20 | 1.3 | 3150000000 | 683:33:00 |

### Recharge Missile Barrage

Category: Ultimate Weapon · SDK slug: `recharge_missile_barrage` · max level: 7

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | — | 550000000000 | 125:00:00 |
| 2 | — | 1050000000000 | 158:21:09 |
| 3 | — | 1550000000000 | 192:54:39 |
| 4 | — | 2050000000000 | 239:10:29 |
| 5 | — | 2560000000000 | 337:58:39 |
| 6 | — | 3070000000000 | 595:29:09 |
| 7 | — | 3600000000000 | 1232:12:00 |

### Shock Chance

Category: Ultimate Weapon · SDK slug: `chain_lightning_shock_chance` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 3.5 | 250000 | 20:00:00 |
| 2 | 4 | 560000 | 28:21:00 |
| 3 | 4.5 | 1100000 | 36:53:00 |
| 4 | 5 | 2800000 | 45:54:00 |
| 5 | 5.5 | 7750000 | 55:49:00 |
| 6 | 6 | 19540000 | 67:06:00 |
| 7 | 6.5 | 43580000 | 80:17:00 |
| 8 | 7 | 87410000 | 95:58:00 |
| 9 | 7.5 | 160910000 | 114:49:00 |
| 10 | 8 | 276620000 | 137:31:00 |
| 11 | 8.5 | 449930000 | 164:49:00 |
| 12 | 9 | 699340000 | 197:30:00 |
| 13 | 9.5 | 1050000000 | 236:23:00 |
| 14 | 10 | 1520000000 | 282:21:00 |
| 15 | 10.5 | 2140000000 | 336:18:00 |
| 16 | 11 | 2950000000 | 399:09:00 |
| 17 | 11.5 | 3980000000 | 471:54:00 |
| 18 | 12 | 5270000000 | 555:32:00 |
| 19 | 12.5 | 6880000000 | 651:06:00 |
| 20 | 13 | 8840000000 | 759:40:00 |
| 21 | 13.5 | 11220000000 | 882:19:00 |
| 22 | 14 | 14080000000 | 1020:12:00 |
| 23 | 14.5 | 17480000000 | 1174:27:00 |
| 24 | 15 | 21490000000 | 1346:16:00 |
| 25 | 15.5 | 26190000000 | 1536:50:00 |
| 26 | 16 | 31660000000 | 1747:25:00 |
| 27 | 16.5 | 37990000000 | 1979:17:00 |
| 28 | 17 | 45280000000 | 2233:41:00 |
| 29 | 17.5 | 53620000000 | 2511:58:00 |
| 30 | 18 | 63130000000 | 2815:28:00 |

### Shock Multiplier

Category: Ultimate Weapon · SDK slug: `chain_lightning_shock_multiplier` · max level: 14

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 3.5 | 250000 | 20:00:00 |
| 2 | 4 | 560000 | 28:21:00 |
| 3 | 4.5 | 1100000 | 36:53:00 |
| 4 | 5 | 2800000 | 45:54:00 |
| 5 | 5.5 | 7750000 | 55:49:00 |
| 6 | 6 | 19540000 | 67:06:00 |
| 7 | 6.5 | 43580000 | 80:17:00 |
| 8 | 7 | 87410000 | 95:58:00 |
| 9 | 7.5 | 160910000 | 114:49:00 |
| 10 | 8 | 276620000 | 137:31:00 |
| 11 | 8.5 | 449930000 | 164:49:00 |
| 12 | 9 | 699340000 | 197:30:00 |
| 13 | 9.5 | 1050000000 | 236:23:00 |
| 14 | 10 | 1520000000 | 282:21:00 |

### Spotlight Coin Bonus

Category: Ultimate Weapon · SDK slug: `spotlight_coin_bonus` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.1 | 20000000 | 39:59:00 |
| 2 | 1.2 | 21405405 | 48:21:00 |
| 3 | 1.3 | 23124324 | 56:53:00 |
| 4 | 1.4 | 26627027 | 65:54:00 |
| 5 | 1.5 | 35837838 | 75:49:00 |
| 6 | 1.6 | 58248649 | 87:06:00 |
| 7 | 1.7 | 106162162 | 100:17:00 |
| 8 | 1.8 | 197870270 | 115:58:00 |
| 9 | 1.9 | 358875676 | 134:49:00 |
| 10 | 2 | 623091892 | 157:31:00 |
| 11 | 2.1 | 1030000000 | 184:49:00 |
| 12 | 2.2 | 1640000000 | 217:30:00 |
| 13 | 2.3 | 2520000000 | 256:23:00 |
| 14 | 2.4 | 3740000000 | 302:21:00 |
| 15 | 2.5 | 5410000000 | 356:18:00 |
| 16 | 2.6 | 7630000000 | 419:09:00 |
| 17 | 2.7 | 10520000000 | 491:54:00 |
| 18 | 2.8 | 14230000000 | 575:32:00 |
| 19 | 2.9 | 18930000000 | 671:05:31 |
| 20 | 3 | 24800000000 | 779:40:00 |

### Spotlight Missiles

Category: Ultimate Weapon · SDK slug: `spotlight_missiles` · max level: 18

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 2 | 200000000 | 159:58:12 |
| 2 | 3 | 200313514 | 168:20:02 |
| 3 | 4 | 200854054 | 176:52:05 |
| 4 | 5 | 202551351 | 185:52:41 |
| 5 | 6 | 207502703 | 195:48:22 |
| 6 | 7 | 219286486 | 207:05:38 |
| 7 | 8 | 243329730 | 220:17:10 |
| 8 | 9 | 287156757 | 235:57:36 |
| 9 | 10 | 360659459 | 254:47:46 |
| 10 | 11 | 476367568 | 277:30:29 |
| 11 | 12 | 649686486 | 304:48:36 |
| 12 | 13 | 899091892 | 337:29:02 |
| 13 | 14 | 1243243243 | 376:22:48 |
| 14 | 15 | 1718918919 | 422:20:53 |
| 15 | 16 | 2335135135 | 476:16:19 |
| 16 | 17 | 3145945946 | 539:08:17 |
| 17 | 18 | 4172972973 | 611:53:53 |
| 18 | 19 | 5470270270 | 695:32:17 |

### Swamp Radius

Category: Ultimate Weapon · SDK slug: `swamp_radius` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.04 | 250000 | 19:59:00 |
| 2 | 1.08 | 285000 | 23:21:00 |
| 3 | 1.12 | 496980 | 26:53:00 |
| 4 | 1.16 | 1450000 | 30:54:00 |
| 5 | 1.2 | 4230000 | 35:49:00 |
| 6 | 1.24 | 10500000 | 42:06:00 |
| 7 | 1.28 | 22580000 | 50:17:00 |
| 8 | 1.32 | 43470000 | 60:58:00 |
| 9 | 1.36 | 76880000 | 74:49:00 |
| 10 | 1.4 | 127310000 | 92:31:00 |
| 11 | 1.44 | 200030000 | 114:49:00 |
| 12 | 1.48 | 301120000 | 142:30:00 |
| 13 | 1.52 | 437550000 | 176:23:00 |
| 14 | 1.56 | 617110000 | 217:21:00 |
| 15 | 1.6 | 848510000 | 266:18:00 |
| 16 | 1.64 | 1140000000 | 324:09:00 |
| 17 | 1.68 | 1510000000 | 391:54:00 |
| 18 | 1.72 | 1950000000 | 470:32:00 |
| 19 | 1.76 | 2500000000 | 561:06:00 |
| 20 | 1.8 | 3150000000 | 664:40:00 |
| 21 | 1.84 | 3930000000 | 782:19:00 |
| 22 | 1.88 | 4850000000 | 915:12:00 |
| 23 | 1.92 | 5920000000 | 1064:27:00 |
| 24 | 1.96 | 7170000000 | 1231:16:00 |
| 25 | 2 | 8610000000 | 1416:50:00 |
| 26 | 2.04 | 10260000000 | 1622:25:00 |
| 27 | 2.08 | 12150000000 | 1849:17:00 |
| 28 | 2.12 | 14290000000 | 2098:41:00 |
| 29 | 2.16 | 16700000000 | 2371:58:00 |
| 30 | 2.2 | 19420000000 | 2670:28:00 |

### Swamp Rend - Additional Enemies

Category: Ultimate Weapon · SDK slug: `swamp_rend_additional_enemies` · max level: 9

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | — | 100000000000 | 199:59:59 |
| 2 | — | 150000000000 | 224:00:00 |
| 3 | — | 225000000000 | 250:52:47 |
| 4 | — | 337500000000 | 280:59:08 |
| 5 | — | 506250000000 | 314:42:13 |
| 6 | — | 759380000000 | 352:28:05 |
| 7 | — | 1139062500000 | 394:45:50 |
| 8 | — | 1708593750000 | 442:08:08 |
| 9 | — | 2562890625000 | 495:11:31 |

### Swamp Rend - Basic Enemies

Category: Ultimate Weapon · SDK slug: `swamp_rend` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 3 | 100000000000 | 200:00:00 |
| 2 | 6 | 150000000000 | 223:59:59 |
| 3 | 9 | 225000000000 | 250:52:48 |
| 4 | 12 | 337500000000 | 280:59:08 |
| 5 | 15 | 506250000000 | 314:42:13 |
| 6 | 18 | 759380000000 | 352:28:05 |
| 7 | 21 | 1140000000000 | 394:45:52 |
| 8 | 24 | 1710000000000 | 442:08:10 |
| 9 | 27 | 2560000000000 | 495:11:33 |
| 10 | 30 | 3840000000000 | 554:36:56 |
| 11 | 33 | 5770000000000 | 621:10:10 |
| 12 | 36 | 8650000000000 | 695:42:36 |
| 13 | 39 | 12970000000000 | 779:11:42 |
| 14 | 42 | 19460000000000 | 872:41:55 |
| 15 | 45 | 29190000000000 | 977:25:20 |
| 16 | 48 | 43790000000000 | 1094:42:47 |
| 17 | 51 | 65680000000000 | 1226:04:43 |
| 18 | 54 | 98530000000000 | 1373:12:29 |
| 19 | 57 | 147790000000000 | 1537:59:35 |
| 20 | 60 | 221680000000000 | 1722:33:08 |
| 21 | 63 | 332530000000000 | 1929:15:31 |
| 22 | 66 | 498790000000000 | 2160:46:11 |
| 23 | 69 | 748180000000000 | 2420:03:43 |
| 24 | 72 | 1120000000000000 | 2710:28:10 |
| 25 | 75 | 1680000000000000 | 3035:43:33 |
| 26 | 78 | 2530000000000000 | 3400:00:47 |
| 27 | 81 | 3790000000000000 | 3808:00:52 |
| 28 | 84 | 5680000000000000 | 4264:58:34 |
| 29 | 87 | 8520000000000000 | 4776:46:25 |
| 30 | 90 | 12780000000000000 | 5349:59:11 |

### Swamp Stun

Category: Ultimate Weapon · SDK slug: `swamp_stun` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 700000 | 19:59:00 |

### Swamp Stun Chance

Category: Ultimate Weapon · SDK slug: `swamp_stun_chance` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 7.5 | 250000 | 19:59:00 |
| 2 | 10 | 285000 | 23:21:00 |
| 3 | 12.5 | 496980 | 26:53:00 |
| 4 | 15 | 1450000 | 30:54:00 |
| 5 | 17.5 | 4230000 | 35:49:00 |
| 6 | 20 | 10500000 | 42:06:00 |
| 7 | 22.5 | 22580000 | 50:17:00 |
| 8 | 25 | 43470000 | 60:58:00 |
| 9 | 27.5 | 76880000 | 74:49:00 |
| 10 | 30 | 127310000 | 92:31:00 |
| 11 | 32.5 | 200030000 | 114:49:00 |
| 12 | 35 | 301120000 | 142:30:00 |
| 13 | 37.5 | 437550000 | 176:23:00 |
| 14 | 40 | 617110000 | 217:21:00 |
| 15 | 42.5 | 848510000 | 266:18:00 |
| 16 | 45 | 1140000000 | 324:09:00 |
| 17 | 47.5 | 1510000000 | 391:54:00 |
| 18 | 50 | 1950000000 | 470:32:00 |
| 19 | 52.5 | 2500000000 | 561:06:00 |
| 20 | 55 | 3150000000 | 664:40:00 |
| 21 | 57.5 | 3930000000 | 782:19:00 |
| 22 | 60 | 4850000000 | 915:12:00 |
| 23 | 62.5 | 5920000000 | 1064:27:00 |
| 24 | 65 | 7170000000 | 1231:16:00 |
| 25 | 67.5 | 8610000000 | 1416:50:00 |
| 26 | 70 | 10260000000 | 1622:25:00 |
| 27 | 72.5 | 12150000000 | 1849:17:00 |
| 28 | 75 | 14290000000 | 2098:41:00 |
| 29 | 77.5 | 16700000000 | 2371:58:00 |
| 30 | 80 | 19420000000 | 2670:28:00 |

### Swamp Stun Time

Category: Ultimate Weapon · SDK slug: `swamp_stun_time` · max level: 30

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.3 | 250000 | 19:59:00 |
| 2 | 1.6 | 285000 | 23:21:00 |
| 3 | 1.9 | 496980 | 26:53:00 |
| 4 | 2.2 | 1450000 | 30:54:00 |
| 5 | 2.5 | 4230000 | 35:49:00 |
| 6 | 2.8 | 10500000 | 42:06:00 |
| 7 | 3.1 | 22580000 | 50:17:00 |
| 8 | 3.4 | 43470000 | 60:58:00 |
| 9 | 3.7 | 76880000 | 74:49:00 |
| 10 | 4 | 127310000 | 92:31:00 |
| 11 | 4.3 | 200030000 | 114:49:00 |
| 12 | 4.6 | 301120000 | 142:30:00 |
| 13 | 4.9 | 437550000 | 176:23:00 |
| 14 | 5.2 | 617110000 | 217:21:00 |
| 15 | 5.5 | 848510000 | 266:18:00 |
| 16 | 5.8 | 1140000000 | 324:09:00 |
| 17 | 6.1 | 1510000000 | 391:54:00 |
| 18 | 6.4 | 1950000000 | 470:32:00 |
| 19 | 6.7 | 2500000000 | 561:06:00 |
| 20 | 7 | 3150000000 | 664:40:00 |
| 21 | 7.3 | 3930000000 | 782:19:00 |
| 22 | 7.6 | 4850000000 | 915:12:00 |
| 23 | 7.9 | 5920000000 | 1064:27:00 |
| 24 | 8.2 | 7170000000 | 1231:16:00 |
| 25 | 8.5 | 8610000000 | 1416:50:00 |
| 26 | 8.8 | 10260000000 | 1622:25:00 |
| 27 | 9.1 | 12150000000 | 1849:17:00 |
| 28 | 9.4 | 14290000000 | 2098:41:00 |
| 29 | 9.7 | 16700000000 | 2371:58:00 |
| 30 | 10 | 19420000000 | 2670:28:00 |

### Cash / Wave

Category: Utility · SDK slug: `cash_wave` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 30 | 00:00:14 |
| 2 | 1.04 | 71 | 00:06:24 |
| 3 | 1.06 | 178 | 00:16:24 |
| 4 | 1.08 | 398 | 00:31:32 |
| 5 | 1.1 | 782 | 00:52:50 |
| 6 | 1.12 | 1350 | 01:20:00 |
| 7 | 1.14 | 2130 | 01:56:00 |
| 8 | 1.16 | 3180 | 02:39:00 |
| 9 | 1.18 | 4520 | 03:31:00 |
| 10 | 1.2 | 6180 | 04:32:00 |
| 11 | 1.22 | 8180 | 05:43:00 |
| 12 | 1.24 | 10570 | 07:03:00 |
| 13 | 1.26 | 13360 | 08:34:00 |
| 14 | 1.28 | 16590 | 10:15:00 |
| 15 | 1.3 | 20280 | 12:07:00 |
| 16 | 1.32 | 24450 | 14:10:00 |
| 17 | 1.34 | 29140 | 16:25:00 |
| 18 | 1.36 | 34370 | 18:52:00 |
| 19 | 1.38 | 40170 | 21:31:00 |
| 20 | 1.4 | 46550 | 24:22:00 |
| 21 | 1.42 | 53540 | 27:27:00 |
| 22 | 1.44 | 61170 | 30:44:00 |
| 23 | 1.46 | 69470 | 34:14:00 |
| 24 | 1.48 | 78440 | 37:58:00 |
| 25 | 1.5 | 88130 | 41:56:00 |
| 26 | 1.52 | 98540 | 46:07:00 |
| 27 | 1.54 | 109710 | 50:33:00 |
| 28 | 1.56 | 121660 | 55:13:00 |
| 29 | 1.58 | 134400 | 60:08:00 |
| 30 | 1.6 | 147960 | 65:18:00 |
| 31 | 1.62 | 162360 | 70:43:00 |
| 32 | 1.64 | 177630 | 76:23:00 |
| 33 | 1.66 | 193790 | 82:19:00 |
| 34 | 1.68 | 210840 | 88:30:00 |
| 35 | 1.7 | 228830 | 94:57:00 |
| 36 | 1.72 | 247770 | 101:40:00 |
| 37 | 1.74 | 267670 | 108:40:00 |
| 38 | 1.76 | 288570 | 115:55:00 |
| 39 | 1.78 | 310480 | 123:28:00 |
| 40 | 1.8 | 333410 | 131:17:00 |
| 41 | 1.82 | 357400 | 139:24:00 |
| 42 | 1.84 | 382460 | 147:47:00 |
| 43 | 1.86 | 408610 | 156:28:00 |
| 44 | 1.88 | 435880 | 165:26:00 |
| 45 | 1.9 | 464270 | 174:42:00 |
| 46 | 1.92 | 493820 | 184:16:00 |
| 47 | 1.94 | 524540 | 194:07:00 |
| 48 | 1.96 | 556440 | 204:17:00 |
| 49 | 1.98 | 589560 | 214:45:00 |
| 50 | 2 | 623890 | 225:32:00 |
| 51 | 2.02 | 659500 | 236:37:00 |
| 52 | 2.04 | 696350 | 248:00:00 |
| 53 | 2.06 | 734500 | 259:43:00 |
| 54 | 2.08 | 773950 | 271:45:00 |
| 55 | 2.1 | 814720 | 284:06:00 |
| 56 | 2.12 | 856840 | 296:46:00 |
| 57 | 2.14 | 900310 | 309:46:00 |
| 58 | 2.16 | 945160 | 323:05:00 |
| 59 | 2.18 | 991420 | 336:45:00 |
| 60 | 2.2 | 1040000 | 350:44:00 |
| 61 | 2.22 | 1090000 | 365:03:00 |
| 62 | 2.24 | 1140000 | 379:42:00 |
| 63 | 2.26 | 1190000 | 394:41:00 |
| 64 | 2.28 | 1240000 | 410:01:00 |
| 65 | 2.3 | 1300000 | 425:42:00 |
| 66 | 2.32 | 1360000 | 441:43:00 |
| 67 | 2.34 | 1410000 | 458:05:00 |
| 68 | 2.36 | 1470000 | 474:48:00 |
| 69 | 2.38 | 1530000 | 491:52:00 |
| 70 | 2.4 | 1600000 | 509:17:00 |
| 71 | 2.42 | 1660000 | 527:04:00 |
| 72 | 2.44 | 1730000 | 545:12:00 |
| 73 | 2.46 | 1800000 | 563:41:00 |
| 74 | 2.48 | 1870000 | 582:33:00 |
| 75 | 2.5 | 1940000 | 601:46:00 |
| 76 | 2.52 | 2010000 | 621:21:00 |
| 77 | 2.54 | 2080000 | 641:18:00 |
| 78 | 2.56 | 2160000 | 661:37:00 |
| 79 | 2.58 | 2240000 | 682:18:00 |
| 80 | 2.6 | 2320000 | 703:22:00 |
| 81 | 2.62 | 2400000 | 724:48:00 |
| 82 | 2.64 | 2480000 | 746:37:00 |
| 83 | 2.66 | 2570000 | 768:49:00 |
| 84 | 2.68 | 2650000 | 791:24:00 |
| 85 | 2.7 | 2740000 | 814:21:00 |
| 86 | 2.72 | 2830000 | 837:42:00 |
| 87 | 2.74 | 2930000 | 861:26:00 |
| 88 | 2.76 | 3020000 | 885:33:00 |
| 89 | 2.78 | 3120000 | 910:03:00 |
| 90 | 2.8 | 3220000 | 934:57:00 |
| 91 | 2.82 | 3320000 | 960:15:00 |
| 92 | 2.84 | 3420000 | 985:56:00 |
| 93 | 2.86 | 3520000 | 1012:01:00 |
| 94 | 2.88 | 3630000 | 1038:30:00 |
| 95 | 2.9 | 3740000 | 1065:23:00 |
| 96 | 2.92 | 3850000 | 1092:40:00 |
| 97 | 2.94 | 3960000 | 1120:22:00 |
| 98 | 2.96 | 4070000 | 1148:27:00 |
| 99 | 2.98 | 4190000 | 1176:57:00 |

### Cash Bonus

Category: Utility · SDK slug: `cash_bonus` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 30 | 00:00:14 |
| 2 | 1.04 | 71 | 00:06:24 |
| 3 | 1.06 | 178 | 00:16:24 |
| 4 | 1.08 | 398 | 00:31:32 |
| 5 | 1.1 | 782 | 00:52:50 |
| 6 | 1.12 | 1350 | 01:20:00 |
| 7 | 1.14 | 2130 | 01:56:00 |
| 8 | 1.16 | 3180 | 02:39:00 |
| 9 | 1.18 | 4520 | 03:31:00 |
| 10 | 1.2 | 6180 | 04:32:00 |
| 11 | 1.22 | 8180 | 05:43:00 |
| 12 | 1.24 | 10570 | 07:03:00 |
| 13 | 1.26 | 13360 | 08:34:00 |
| 14 | 1.28 | 16590 | 10:15:00 |
| 15 | 1.3 | 20280 | 12:07:00 |
| 16 | 1.32 | 24450 | 14:10:00 |
| 17 | 1.34 | 29140 | 16:25:00 |
| 18 | 1.36 | 34370 | 18:52:00 |
| 19 | 1.38 | 40170 | 21:31:00 |
| 20 | 1.4 | 46550 | 24:22:00 |
| 21 | 1.42 | 53540 | 27:27:00 |
| 22 | 1.44 | 61170 | 30:44:00 |
| 23 | 1.46 | 69470 | 34:14:00 |
| 24 | 1.48 | 78440 | 37:58:00 |
| 25 | 1.5 | 88130 | 41:56:00 |
| 26 | 1.52 | 98540 | 46:07:00 |
| 27 | 1.54 | 109710 | 50:33:00 |
| 28 | 1.56 | 121660 | 55:13:00 |
| 29 | 1.58 | 134400 | 60:08:00 |
| 30 | 1.6 | 147960 | 65:18:00 |
| 31 | 1.62 | 162360 | 70:43:00 |
| 32 | 1.64 | 177630 | 76:23:00 |
| 33 | 1.66 | 193790 | 82:19:00 |
| 34 | 1.68 | 210840 | 88:30:00 |
| 35 | 1.7 | 228830 | 94:57:00 |
| 36 | 1.72 | 247770 | 101:40:00 |
| 37 | 1.74 | 267670 | 108:40:00 |
| 38 | 1.76 | 288570 | 115:55:00 |
| 39 | 1.78 | 310480 | 123:28:00 |
| 40 | 1.8 | 333410 | 131:17:00 |
| 41 | 1.82 | 357400 | 139:24:00 |
| 42 | 1.84 | 382460 | 147:47:00 |
| 43 | 1.86 | 408610 | 156:28:00 |
| 44 | 1.88 | 435880 | 165:26:00 |
| 45 | 1.9 | 464270 | 174:42:00 |
| 46 | 1.92 | 493820 | 184:16:00 |
| 47 | 1.94 | 524540 | 194:07:00 |
| 48 | 1.96 | 556440 | 204:17:00 |
| 49 | 1.98 | 589560 | 214:45:00 |
| 50 | 2 | 623890 | 225:32:00 |
| 51 | 2.02 | 659500 | 236:37:00 |
| 52 | 2.04 | 696350 | 248:00:00 |
| 53 | 2.06 | 734500 | 259:43:00 |
| 54 | 2.08 | 773950 | 271:45:00 |
| 55 | 2.1 | 814720 | 284:06:00 |
| 56 | 2.12 | 856840 | 296:46:00 |
| 57 | 2.14 | 900310 | 309:46:00 |
| 58 | 2.16 | 945160 | 323:05:00 |
| 59 | 2.18 | 991420 | 336:45:00 |
| 60 | 2.2 | 1040000 | 350:44:00 |
| 61 | 2.22 | 1090000 | 365:03:00 |
| 62 | 2.24 | 1140000 | 379:42:00 |
| 63 | 2.26 | 1190000 | 394:41:00 |
| 64 | 2.28 | 1240000 | 410:01:00 |
| 65 | 2.3 | 1300000 | 425:42:00 |
| 66 | 2.32 | 1360000 | 441:43:00 |
| 67 | 2.34 | 1410000 | 458:05:00 |
| 68 | 2.36 | 1470000 | 474:48:00 |
| 69 | 2.38 | 1530000 | 491:52:00 |
| 70 | 2.4 | 1600000 | 509:17:00 |
| 71 | 2.42 | 1660000 | 527:04:00 |
| 72 | 2.44 | 1730000 | 545:12:00 |
| 73 | 2.46 | 1800000 | 563:41:00 |
| 74 | 2.48 | 1870000 | 582:33:00 |
| 75 | 2.5 | 1940000 | 601:46:00 |
| 76 | 2.52 | 2010000 | 621:21:00 |
| 77 | 2.54 | 2080000 | 641:18:00 |
| 78 | 2.56 | 2160000 | 661:37:00 |
| 79 | 2.58 | 2240000 | 682:18:00 |
| 80 | 2.6 | 2320000 | 703:22:00 |
| 81 | 2.62 | 2400000 | 724:48:00 |
| 82 | 2.64 | 2480000 | 746:37:00 |
| 83 | 2.66 | 2570000 | 768:49:00 |
| 84 | 2.68 | 2650000 | 791:24:00 |
| 85 | 2.7 | 2740000 | 814:21:00 |
| 86 | 2.72 | 2830000 | 837:42:00 |
| 87 | 2.74 | 2930000 | 861:26:00 |
| 88 | 2.76 | 3020000 | 885:33:00 |
| 89 | 2.78 | 3120000 | 910:03:00 |
| 90 | 2.8 | 3220000 | 934:57:00 |
| 91 | 2.82 | 3320000 | 960:15:00 |
| 92 | 2.84 | 3420000 | 985:56:00 |
| 93 | 2.86 | 3520000 | 1012:01:00 |
| 94 | 2.88 | 3630000 | 1038:30:00 |
| 95 | 2.9 | 3740000 | 1065:23:00 |
| 96 | 2.92 | 3850000 | 1092:40:00 |
| 97 | 2.94 | 3960000 | 1120:22:00 |
| 98 | 2.96 | 4070000 | 1148:27:00 |
| 99 | 2.98 | 4190000 | 1176:57:00 |

### Coins / Kill Bonus

Category: Utility · SDK slug: `coins_kill_bonus` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 30 | 00:00:14 |
| 2 | 1.04 | 71 | 00:06:24 |
| 3 | 1.06 | 178 | 00:16:24 |
| 4 | 1.08 | 398 | 00:31:32 |
| 5 | 1.1 | 782 | 00:52:50 |
| 6 | 1.12 | 1350 | 01:20:00 |
| 7 | 1.14 | 2130 | 01:56:00 |
| 8 | 1.16 | 3180 | 02:39:00 |
| 9 | 1.18 | 4520 | 03:31:00 |
| 10 | 1.2 | 6180 | 04:32:00 |
| 11 | 1.22 | 8180 | 05:43:00 |
| 12 | 1.24 | 10570 | 07:03:00 |
| 13 | 1.26 | 13360 | 08:34:00 |
| 14 | 1.28 | 16590 | 10:15:00 |
| 15 | 1.3 | 20280 | 12:07:00 |
| 16 | 1.32 | 24450 | 14:10:00 |
| 17 | 1.34 | 29140 | 16:25:00 |
| 18 | 1.36 | 34370 | 18:52:00 |
| 19 | 1.38 | 40170 | 21:31:00 |
| 20 | 1.4 | 46550 | 24:22:00 |
| 21 | 1.42 | 53540 | 27:27:00 |
| 22 | 1.44 | 61170 | 30:44:00 |
| 23 | 1.46 | 69470 | 34:14:00 |
| 24 | 1.48 | 78440 | 37:58:00 |
| 25 | 1.5 | 88130 | 41:56:00 |
| 26 | 1.52 | 98540 | 46:07:00 |
| 27 | 1.54 | 109710 | 50:33:00 |
| 28 | 1.56 | 121660 | 55:13:00 |
| 29 | 1.58 | 134400 | 60:08:00 |
| 30 | 1.6 | 147960 | 65:18:00 |
| 31 | 1.62 | 162360 | 70:43:00 |
| 32 | 1.64 | 177630 | 76:23:00 |
| 33 | 1.66 | 193790 | 82:19:00 |
| 34 | 1.68 | 210840 | 88:30:00 |
| 35 | 1.7 | 228830 | 94:57:00 |
| 36 | 1.72 | 247770 | 101:40:00 |
| 37 | 1.74 | 267670 | 108:40:00 |
| 38 | 1.76 | 288570 | 115:55:00 |
| 39 | 1.78 | 310480 | 123:28:00 |
| 40 | 1.8 | 333410 | 131:17:00 |
| 41 | 1.82 | 357400 | 139:24:00 |
| 42 | 1.84 | 382460 | 147:47:00 |
| 43 | 1.86 | 408610 | 156:28:00 |
| 44 | 1.88 | 435880 | 165:26:00 |
| 45 | 1.9 | 464270 | 174:42:00 |
| 46 | 1.92 | 493820 | 184:16:00 |
| 47 | 1.94 | 524540 | 194:07:00 |
| 48 | 1.96 | 556440 | 204:17:00 |
| 49 | 1.98 | 589560 | 214:45:00 |
| 50 | 2 | 623890 | 225:32:00 |
| 51 | 2.02 | 659500 | 236:37:00 |
| 52 | 2.04 | 696350 | 248:00:00 |
| 53 | 2.06 | 734500 | 259:43:00 |
| 54 | 2.08 | 773950 | 271:45:00 |
| 55 | 2.1 | 814720 | 284:06:00 |
| 56 | 2.12 | 856840 | 296:46:00 |
| 57 | 2.14 | 900310 | 309:46:00 |
| 58 | 2.16 | 945160 | 323:05:00 |
| 59 | 2.18 | 991420 | 336:45:00 |
| 60 | 2.2 | 1040000 | 350:44:00 |
| 61 | 2.22 | 1090000 | 365:03:00 |
| 62 | 2.24 | 1140000 | 379:42:00 |
| 63 | 2.26 | 1190000 | 394:41:00 |
| 64 | 2.28 | 1240000 | 410:01:00 |
| 65 | 2.3 | 1300000 | 425:42:00 |
| 66 | 2.32 | 1360000 | 441:43:00 |
| 67 | 2.34 | 1410000 | 458:05:00 |
| 68 | 2.36 | 1470000 | 474:48:00 |
| 69 | 2.38 | 1530000 | 491:52:00 |
| 70 | 2.4 | 1600000 | 509:17:00 |
| 71 | 2.42 | 1660000 | 527:04:00 |
| 72 | 2.44 | 1730000 | 545:12:00 |
| 73 | 2.46 | 1800000 | 563:41:00 |
| 74 | 2.48 | 1870000 | 582:33:00 |
| 75 | 2.5 | 1940000 | 601:46:00 |
| 76 | 2.52 | 2010000 | 621:21:00 |
| 77 | 2.54 | 2080000 | 641:18:00 |
| 78 | 2.56 | 2160000 | 661:37:00 |
| 79 | 2.58 | 2240000 | 682:18:00 |
| 80 | 2.6 | 2320000 | 703:22:00 |
| 81 | 2.62 | 2400000 | 724:48:00 |
| 82 | 2.64 | 2480000 | 746:37:00 |
| 83 | 2.66 | 2570000 | 768:49:00 |
| 84 | 2.68 | 2650000 | 791:24:00 |
| 85 | 2.7 | 2740000 | 814:21:00 |
| 86 | 2.72 | 2830000 | 837:42:00 |
| 87 | 2.74 | 2930000 | 861:26:00 |
| 88 | 2.76 | 3020000 | 885:33:00 |
| 89 | 2.78 | 3120000 | 910:03:00 |
| 90 | 2.8 | 3220000 | 934:57:00 |
| 91 | 2.82 | 3320000 | 960:15:00 |
| 92 | 2.84 | 3420000 | 985:56:00 |
| 93 | 2.86 | 3520000 | 1012:01:00 |
| 94 | 2.88 | 3630000 | 1038:30:00 |
| 95 | 2.9 | 3740000 | 1065:23:00 |
| 96 | 2.92 | 3850000 | 1092:40:00 |
| 97 | 2.94 | 3960000 | 1120:22:00 |
| 98 | 2.96 | 4070000 | 1148:27:00 |
| 99 | 2.98 | 4190000 | 1176:57:00 |

### Coins / Wave

Category: Utility · SDK slug: `coins_per_wave` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 30 | 00:00:14 |
| 2 | 1.04 | 71 | 00:06:24 |
| 3 | 1.06 | 178 | 00:16:24 |
| 4 | 1.08 | 398 | 00:31:32 |
| 5 | 1.1 | 782 | 00:52:50 |
| 6 | 1.12 | 1350 | 01:20:00 |
| 7 | 1.14 | 2130 | 01:56:00 |
| 8 | 1.16 | 3180 | 02:39:00 |
| 9 | 1.18 | 4520 | 03:31:00 |
| 10 | 1.2 | 6180 | 04:32:00 |
| 11 | 1.22 | 8180 | 05:43:00 |
| 12 | 1.24 | 10570 | 07:03:00 |
| 13 | 1.26 | 13360 | 08:34:00 |
| 14 | 1.28 | 16590 | 10:15:00 |
| 15 | 1.3 | 20280 | 12:07:00 |
| 16 | 1.32 | 24450 | 14:10:00 |
| 17 | 1.34 | 29140 | 16:25:00 |
| 18 | 1.36 | 34370 | 18:52:00 |
| 19 | 1.38 | 40170 | 21:31:00 |
| 20 | 1.4 | 46550 | 24:22:00 |
| 21 | 1.42 | 53540 | 27:27:00 |
| 22 | 1.44 | 61170 | 30:44:00 |
| 23 | 1.46 | 69470 | 34:14:00 |
| 24 | 1.48 | 78440 | 37:58:00 |
| 25 | 1.5 | 88130 | 41:56:00 |
| 26 | 1.52 | 98540 | 46:07:00 |
| 27 | 1.54 | 109710 | 50:33:00 |
| 28 | 1.56 | 121660 | 55:13:00 |
| 29 | 1.58 | 134400 | 60:08:00 |
| 30 | 1.6 | 147960 | 65:18:00 |
| 31 | 1.62 | 162360 | 70:43:00 |
| 32 | 1.64 | 177630 | 76:23:00 |
| 33 | 1.66 | 193790 | 82:19:00 |
| 34 | 1.68 | 210840 | 88:30:00 |
| 35 | 1.7 | 228830 | 94:57:00 |
| 36 | 1.72 | 247770 | 101:40:00 |
| 37 | 1.74 | 267670 | 108:40:00 |
| 38 | 1.76 | 288570 | 115:55:00 |
| 39 | 1.78 | 310480 | 123:28:00 |
| 40 | 1.8 | 333410 | 131:17:00 |
| 41 | 1.82 | 357400 | 139:24:00 |
| 42 | 1.84 | 382460 | 147:47:00 |
| 43 | 1.86 | 408610 | 156:28:00 |
| 44 | 1.88 | 435880 | 165:26:00 |
| 45 | 1.9 | 464270 | 174:42:00 |
| 46 | 1.92 | 493820 | 184:16:00 |
| 47 | 1.94 | 524540 | 194:07:00 |
| 48 | 1.96 | 556440 | 204:17:00 |
| 49 | 1.98 | 589560 | 214:45:00 |
| 50 | 2 | 623890 | 225:32:00 |
| 51 | 2.02 | 659500 | 236:37:00 |
| 52 | 2.04 | 696350 | 248:00:00 |
| 53 | 2.06 | 734500 | 259:43:00 |
| 54 | 2.08 | 773950 | 271:45:00 |
| 55 | 2.1 | 814720 | 284:06:00 |
| 56 | 2.12 | 856840 | 296:46:00 |
| 57 | 2.14 | 900310 | 309:46:00 |
| 58 | 2.16 | 945160 | 323:05:00 |
| 59 | 2.18 | 991420 | 336:45:00 |
| 60 | 2.2 | 1040000 | 350:44:00 |
| 61 | 2.22 | 1090000 | 365:03:00 |
| 62 | 2.24 | 1140000 | 379:42:00 |
| 63 | 2.26 | 1190000 | 394:41:00 |
| 64 | 2.28 | 1240000 | 410:01:00 |
| 65 | 2.3 | 1300000 | 425:42:00 |
| 66 | 2.32 | 1360000 | 441:43:00 |
| 67 | 2.34 | 1410000 | 458:05:00 |
| 68 | 2.36 | 1470000 | 474:48:00 |
| 69 | 2.38 | 1530000 | 491:52:00 |
| 70 | 2.4 | 1600000 | 509:17:00 |
| 71 | 2.42 | 1660000 | 527:04:00 |
| 72 | 2.44 | 1730000 | 545:12:00 |
| 73 | 2.46 | 1800000 | 563:41:00 |
| 74 | 2.48 | 1870000 | 582:33:00 |
| 75 | 2.5 | 1940000 | 601:46:00 |
| 76 | 2.52 | 2010000 | 621:21:00 |
| 77 | 2.54 | 2080000 | 641:18:00 |
| 78 | 2.56 | 2160000 | 661:37:00 |
| 79 | 2.58 | 2240000 | 682:18:00 |
| 80 | 2.6 | 2320000 | 703:22:00 |
| 81 | 2.62 | 2400000 | 724:48:00 |
| 82 | 2.64 | 2480000 | 746:37:00 |
| 83 | 2.66 | 2570000 | 768:49:00 |
| 84 | 2.68 | 2650000 | 791:24:00 |
| 85 | 2.7 | 2740000 | 814:21:00 |
| 86 | 2.72 | 2830000 | 837:42:00 |
| 87 | 2.74 | 2930000 | 861:26:00 |
| 88 | 2.76 | 3020000 | 885:33:00 |
| 89 | 2.78 | 3120000 | 910:03:00 |
| 90 | 2.8 | 3220000 | 934:57:00 |
| 91 | 2.82 | 3320000 | 960:15:00 |
| 92 | 2.84 | 3420000 | 985:56:00 |
| 93 | 2.86 | 3520000 | 1012:01:00 |
| 94 | 2.88 | 3630000 | 1038:30:00 |
| 95 | 2.9 | 3740000 | 1065:23:00 |
| 96 | 2.92 | 3850000 | 1092:40:00 |
| 97 | 2.94 | 3960000 | 1120:22:00 |
| 98 | 2.96 | 4070000 | 1148:27:00 |
| 99 | 2.98 | 4190000 | 1176:57:00 |

### Enemy Attack Level Skip

Category: Utility · SDK slug: `enemy_attack_level_skip` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.1 | 900000000 | 16:39:00 |
| 2 | 0.2 | 1010000000 | 25:01:00 |
| 3 | 0.3 | 1160000000 | 33:30:00 |
| 4 | 0.4 | 1430000000 | 42:19:00 |
| 5 | 0.5 | 1940000000 | 51:38:00 |
| 6 | 0.6 | 2800000000 | 61:41:00 |
| 7 | 0.7 | 4150000000 | 72:40:00 |
| 8 | 0.8 | 6140000000 | 84:50:00 |
| 9 | 0.9 | 8940000000 | 98:25:00 |
| 10 | 1 | 12730000000 | 113:39:00 |
| 11 | 1.1 | 17710000000 | 130:49:00 |
| 12 | 1.2 | 24070000000 | 150:08:00 |
| 13 | 1.3 | 32030000000 | 171:53:00 |
| 14 | 1.4 | 41810000000 | 196:21:00 |
| 15 | 1.5 | 53640000000 | 223:46:00 |
| 16 | 1.6 | 67760000000 | 254:27:00 |
| 17 | 1.7 | 84420000000 | 288:40:00 |
| 18 | 1.8 | 103880000000 | 326:41:00 |
| 19 | 1.9 | 126420000000 | 368:48:00 |
| 20 | 2 | 152290000000 | 415:19:00 |

### Enemy Health Level Skip

Category: Utility · SDK slug: `enemy_health_level_skip` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.1 | 900000000 | 16:39:00 |
| 2 | 0.2 | 1010000000 | 25:01:00 |
| 3 | 0.3 | 1160000000 | 33:30:00 |
| 4 | 0.4 | 1430000000 | 42:19:00 |
| 5 | 0.5 | 1940000000 | 51:38:00 |
| 6 | 0.6 | 2800000000 | 61:41:00 |
| 7 | 0.7 | 4150000000 | 72:40:00 |
| 8 | 0.8 | 6140000000 | 84:50:00 |
| 9 | 0.9 | 8940000000 | 98:25:00 |
| 10 | 1 | 12730000000 | 113:39:00 |
| 11 | 1.1 | 17710000000 | 130:49:00 |
| 12 | 1.2 | 24070000000 | 150:08:00 |
| 13 | 1.3 | 32030000000 | 171:53:00 |
| 14 | 1.4 | 41810000000 | 196:21:00 |
| 15 | 1.5 | 53640000000 | 223:46:00 |
| 16 | 1.6 | 67760000000 | 254:27:00 |
| 17 | 1.7 | 84420000000 | 288:40:00 |
| 18 | 1.8 | 103880000000 | 326:41:00 |
| 19 | 1.9 | 126420000000 | 368:48:00 |
| 20 | 2 | 152290000000 | 415:19:00 |

### Interest

Category: Utility · SDK slug: `interest` · max level: 99

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1.02 | 50 | 00:00:24 |
| 2 | 1.04 | 93 | 00:09:54 |
| 3 | 1.06 | 221 | 00:24:09 |
| 4 | 1.08 | 532 | 00:45:42 |
| 5 | 1.1 | 1130 | 01:16:00 |
| 6 | 1.12 | 2110 | 01:58:00 |
| 7 | 1.14 | 3590 | 02:53:00 |
| 8 | 1.16 | 5680 | 04:02:00 |
| 9 | 1.18 | 8480 | 05:27:00 |
| 10 | 1.2 | 12130 | 07:08:00 |
| 11 | 1.22 | 16720 | 09:08:00 |
| 12 | 1.24 | 22370 | 11:27:00 |
| 13 | 1.26 | 29210 | 14:06:00 |
| 14 | 1.28 | 37350 | 17:07:00 |
| 15 | 1.3 | 46920 | 20:31:00 |
| 16 | 1.32 | 58020 | 24:18:00 |
| 17 | 1.34 | 70790 | 28:30:00 |
| 18 | 1.36 | 85350 | 33:07:00 |
| 19 | 1.38 | 101820 | 38:11:00 |
| 20 | 1.4 | 120320 | 43:43:00 |
| 21 | 1.42 | 140980 | 49:43:00 |
| 22 | 1.44 | 163920 | 56:12:00 |
| 23 | 1.46 | 189270 | 63:11:00 |
| 24 | 1.48 | 217160 | 70:41:00 |
| 25 | 1.5 | 247710 | 78:44:00 |
| 26 | 1.52 | 281060 | 87:19:00 |
| 27 | 1.54 | 317320 | 96:27:00 |
| 28 | 1.56 | 356630 | 106:09:00 |
| 29 | 1.58 | 399120 | 116:27:00 |
| 30 | 1.6 | 444910 | 127:21:00 |
| 31 | 1.62 | 494150 | 138:51:00 |
| 32 | 1.64 | 546940 | 150:58:00 |
| 33 | 1.66 | 603440 | 163:44:00 |
| 34 | 1.68 | 663770 | 177:08:00 |
| 35 | 1.7 | 728060 | 191:12:00 |
| 36 | 1.72 | 796440 | 205:56:00 |
| 37 | 1.74 | 869050 | 221:22:00 |
| 38 | 1.76 | 946020 | 237:29:00 |
| 39 | 1.78 | 1030000 | 254:18:00 |
| 40 | 1.8 | 1110000 | 271:50:00 |
| 41 | 1.82 | 1200000 | 290:06:00 |
| 42 | 1.84 | 1300000 | 309:06:00 |
| 43 | 1.86 | 1400000 | 328:52:00 |
| 44 | 1.88 | 1510000 | 349:23:00 |
| 45 | 1.9 | 1620000 | 370:40:00 |
| 46 | 1.92 | 1730000 | 392:45:00 |
| 47 | 1.94 | 1860000 | 415:37:00 |
| 48 | 1.96 | 1990000 | 439:17:00 |
| 49 | 1.98 | 2120000 | 463:47:00 |
| 50 | 2 | 2260000 | 489:05:00 |
| 51 | 2.02 | 2400000 | 515:14:00 |
| 52 | 2.04 | 2560000 | 542:14:00 |
| 53 | 2.06 | 2720000 | 570:05:00 |
| 54 | 2.08 | 2880000 | 598:48:00 |
| 55 | 2.1 | 3050000 | 628:24:00 |
| 56 | 2.12 | 3230000 | 658:52:00 |
| 57 | 2.14 | 3420000 | 690:15:00 |
| 58 | 2.16 | 3610000 | 722:32:00 |
| 59 | 2.18 | 3810000 | 755:43:00 |
| 60 | 2.2 | 4020000 | 789:50:00 |
| 61 | 2.22 | 4230000 | 824:54:00 |
| 62 | 2.24 | 4450000 | 860:53:00 |
| 63 | 2.26 | 4680000 | 897:50:00 |
| 64 | 2.28 | 4920000 | 935:45:00 |
| 65 | 2.3 | 5170000 | 974:38:00 |
| 66 | 2.32 | 5420000 | 1014:30:00 |
| 67 | 2.34 | 5680000 | 1055:21:00 |
| 68 | 2.36 | 5960000 | 1097:12:00 |
| 69 | 2.38 | 6240000 | 1140:04:00 |
| 70 | 2.4 | 6520000 | 1183:57:00 |
| 71 | 2.42 | 6820000 | 1228:51:00 |
| 72 | 2.44 | 7130000 | 1274:47:00 |
| 73 | 2.46 | 7440000 | 1321:46:00 |
| 74 | 2.48 | 7770000 | 1369:49:00 |
| 75 | 2.5 | 8100000 | 1418:55:00 |
| 76 | 2.52 | 8450000 | 1469:05:00 |
| 77 | 2.54 | 8800000 | 1520:19:00 |
| 78 | 2.56 | 9170000 | 1572:39:00 |
| 79 | 2.58 | 9540000 | 1626:05:00 |
| 80 | 2.6 | 9920000 | 1680:37:00 |
| 81 | 2.62 | 10320000 | 1736:16:00 |
| 82 | 2.64 | 10720000 | 1793:02:00 |
| 83 | 2.66 | 11140000 | 1850:56:00 |
| 84 | 2.68 | 11570000 | 1909:58:00 |
| 85 | 2.7 | 12000000 | 1970:09:00 |
| 86 | 2.72 | 12450000 | 2031:30:00 |
| 87 | 2.74 | 12910000 | 2094:00:00 |
| 88 | 2.76 | 13380000 | 2157:40:00 |
| 89 | 2.78 | 13870000 | 2222:31:00 |
| 90 | 2.8 | 14360000 | 2288:33:00 |
| 91 | 2.82 | 14870000 | 2355:47:00 |
| 92 | 2.84 | 15380000 | 2424:13:00 |
| 93 | 2.86 | 15910000 | 2493:52:00 |
| 94 | 2.88 | 16460000 | 2564:44:00 |
| 95 | 2.9 | 17010000 | 2636:50:00 |
| 96 | 2.92 | 17580000 | 2710:10:00 |
| 97 | 2.94 | 18160000 | 2784:44:00 |
| 98 | 2.96 | 18750000 | 2860:34:00 |
| 99 | 2.98 | 19360000 | 2937:39:00 |

### Max Interest

Category: Utility · SDK slug: `max_interest` · max level: 15

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 100 | 250 | 00:41:39 |
| 2 | 200 | 910 | 01:09:00 |
| 3 | 300 | 2130 | 02:08:00 |
| 4 | 400 | 4860 | 04:33:00 |
| 5 | 500 | 10330 | 09:42:00 |
| 6 | 600 | 20020 | 19:11:00 |
| 7 | 700 | 35600 | 34:50:00 |
| 8 | 800 | 58900 | 58:43:00 |
| 9 | 900 | 91940 | 93:10:00 |
| 10 | 1000 | 136870 | 140:39:00 |
| 11 | 1100 | 195990 | 203:54:00 |
| 12 | 1200 | 271720 | 285:48:00 |
| 13 | 1300 | 366610 | 389:25:00 |
| 14 | 1400 | 483330 | 517:39:00 |
| 15 | 1500 | 624680 | 674:55:00 |

### Package After Boss

Category: Utility · SDK slug: `package_after_boss` · max level: 1

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 1 | 1000000000 | 194:26:00 |

### Recovery Package Amount

Category: Utility · SDK slug: `recovery_package_amount` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.04 | 20000000000 | 55:33:00 |
| 2 | 0.08 | 25010000000 | 63:54:00 |
| 3 | 0.12 | 30070000000 | 72:27:00 |
| 4 | 0.16 | 35330000000 | 81:34:00 |
| 5 | 0.2 | 40970000000 | 91:44:00 |
| 6 | 0.24 | 47260000000 | 103:36:00 |
| 7 | 0.28 | 54530000000 | 117:51:00 |
| 8 | 0.32 | 63130000000 | 135:19:00 |
| 9 | 0.36 | 73510000000 | 156:53:00 |
| 10 | 0.4 | 86140000000 | 183:31:00 |
| 11 | 0.44 | 101550000000 | 216:17:00 |
| 12 | 0.48 | 120320000000 | 256:19:00 |
| 13 | 0.52 | 143080000000 | 304:46:00 |
| 14 | 0.56 | 170500000000 | 362:57:00 |
| 15 | 0.6 | 203310000000 | 432:09:00 |
| 16 | 0.64 | 242270000000 | 513:46:00 |
| 17 | 0.68 | 288200000000 | 609:15:00 |
| 18 | 0.72 | 341960000000 | 720:06:00 |
| 19 | 0.76 | 404450000000 | 847:54:00 |
| 20 | 0.8 | 476600000000 | 994:16:00 |

### Recovery Package Chance

Category: Utility · SDK slug: `recovery_package_chance` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.2 | 20000000000 | 55:33:00 |
| 2 | 0.4 | 25010000000 | 63:54:00 |
| 3 | 0.6 | 30070000000 | 72:27:00 |
| 4 | 0.8 | 35330000000 | 81:34:00 |
| 5 | 1 | 40970000000 | 91:44:00 |
| 6 | 1.2 | 47260000000 | 103:36:00 |
| 7 | 1.4 | 54530000000 | 117:51:00 |
| 8 | 1.6 | 63130000000 | 135:19:00 |
| 9 | 1.8 | 73510000000 | 156:53:00 |
| 10 | 2 | 86140000000 | 183:31:00 |
| 11 | 2.2 | 101550000000 | 216:17:00 |
| 12 | 2.4 | 120320000000 | 256:19:00 |
| 13 | 2.6 | 143080000000 | 304:46:00 |
| 14 | 2.8 | 170500000000 | 362:57:00 |
| 15 | 3 | 203310000000 | 432:09:00 |
| 16 | 3.2 | 242270000000 | 513:46:00 |
| 17 | 3.4 | 288200000000 | 609:15:00 |
| 18 | 3.6 | 341960000000 | 720:06:00 |
| 19 | 3.8 | 404450000000 | 847:54:00 |
| 20 | 4 | 476600000000 | 994:16:00 |

### Recovery Package Max

Category: Utility · SDK slug: `recovery_package_max` · max level: 20

| Level | Value (SDK model) | Coins (absolute) | Base duration |
|---:|---:|---:|---|
| 1 | 0.01 | 20000000000 | 55:33:00 |
| 2 | 0.02 | 25010000000 | 63:54:00 |
| 3 | 0.03 | 30070000000 | 72:27:00 |
| 4 | 0.04 | 30070000000 | 81:34:00 |
| 5 | 0.05 | 40970000000 | 91:44:00 |
| 6 | 0.06 | 47260000000 | 103:36:00 |
| 7 | 0.07 | 54530000000 | 117:51:00 |
| 8 | 0.08 | 63130000000 | 135:19:00 |
| 9 | 0.09 | 73510000000 | 156:53:00 |
| 10 | 0.1 | 86140000000 | 183:31:00 |
| 11 | 0.11 | 101550000000 | 216:17:00 |
| 12 | 0.12 | 120320000000 | 256:19:00 |
| 13 | 0.13 | 143080000000 | 304:46:00 |
| 14 | 0.14 | 170500000000 | 362:57:00 |
| 15 | 0.15 | 203310000000 | 432:09:00 |
| 16 | 0.16 | 242270000000 | 513:46:00 |
| 17 | 0.17 | 288200000000 | 609:15:00 |
| 18 | 0.18 | 341960000000 | 720:06:00 |
| 19 | 0.19 | 404450000000 | 847:54:00 |
| 20 | 0.2 | 476600000000 | 994:16:00 |
