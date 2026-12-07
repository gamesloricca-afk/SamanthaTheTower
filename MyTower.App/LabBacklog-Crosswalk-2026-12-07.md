# MyTower Lab Backlog — SDK and Tower Hub Crosswalk

**Audit date:** 2026-12-07  
**MyTower source:** [Lab EHP discovery list](https://mytower.app/paths/lab-ehp), snapshot 2026-12-05, as retained in [LabIndex.md](LabIndex.md)  
**SDK source:** `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; local pinned copy under `TheTowerData/upstream/thetowersdk/0.14.1`  
**Tower Hub sources:** [230-lab wiki index](https://www.tower-hub.com/wiki/lab) and [217-lab calculator](https://www.tower-hub.com/tools/lab-calculator), calculator values labelled v29.

## Scope and result

| Measure | Result |
|---|---:|
| MyTower discovery names | 230 |
| Already captured directly in Labs.md | 18 complete + 1 partial |
| Backlog candidates cross-referenced here | 211 |
| Backlog from MyTower Analyzed list | 34 |
| Backlog from MyTower Other list | 177 |
| SDK per-level arrays available (including separate Primary Module Bonus file) | 205 |
| SDK research identity only; no level-cost array in LAB_CATALOG | 4 |
| SDK name/subject review required | 2 |
| SDK unmatched candidates | 0 |
| Tower Hub wiki direct/normalized name matches | 197 |
| Tower Hub wiki-only rows (not in 217-lab calculator set) | 12 |
| Tower Hub label variants | 1 |
| Tower Hub subject review | 1 |

**Important:** A crosswalk match does not mean the MyTower detail page was opened or that its level table was captured. The SDK catalogue is supporting software data, not official proof of in-game behaviour. Tower Hub is an unofficial community reference. The calculator and wiki are different surfaces with different scopes (217 vs 230); do not treat them as one identical dataset.

## Classification rules

- `LEVEL TABLE`: exact or documented label-variant match to an SDK catalogue record with positive level rows.
- `SEPARATE FILE`: Primary Module Bonus level data is supplied by the SDK's separate `primary-module-bonus.ts` source.
- `IDENTITY ONLY`: the generated SDK research index supplies a name/slug/cap, but the hand-owned level catalogue has no per-level cost/time array for that record.
- `NAME REVIEW`: MyTower's `Presets` is aligned to Tower Hub's calculator label and likely the wiki's `Card Presets`, but `Global Presets` is a separate lab and the identity must remain explicit.
- `SUBJECT REVIEW`: MyTower says `Overcharge Enemy Attack`, while SDK/Tower Hub use `Overcharge Enemy Damage`. Similar subject does not prove identical effect.
- Tower Hub `WIKI ONLY` means listed in the 230-lab wiki index but not in the 217-lab calculator scope.

## Capture priority

| Priority | Candidates | Rule |
|---|---:|---|
| P1 | 34 | MyTower's Analyzed labs; capture these first because the source path explicitly surfaces them as analyzed eHP inputs |
| P2 | 52 | Module, enemy/fleet, and Battle Condition research; prioritize source-version differences and recently added systems |
| P3 | 125 | Remaining standard Attack, Defense, Utility, UW, Cards, Perks, Bots and Main labs |

Priority is a capture order, not a claim that P2/P3 labs are unimportant. Within each tier, retain MyTower's original discovery order below.

## Full 211-candidate crosswalk

| # | MyTower name | MyTower list | Priority | SDK identity / slug | SDK category | SDK cap (catalog / research index) | SDK level data | Tower Hub wiki label | Tower Hub match |
|---:|---|---|---|---|---|---:|---|---|---|
| 1 | Health | Analyzed | P1 | Health (`health`) | Defense | 100 | 100 rows | Health | WIKI INDEX MATCH |
| 2 | Health Mastery | Analyzed | P1 | Health Mastery (`health_mastery`) | Card Mastery | 9 | 9 rows | Health Mastery | WIKI INDEX MATCH |
| 3 | Standard Perks Bonus | Analyzed | P1 | Standard Perks Bonus (`standard_perks_bonus`) | Perks | 25 | 25 rows | Standard Perks Bonus | WIKI INDEX MATCH |
| 4 | Death Wave Health | Analyzed | P1 | Death Wave Health (`death_wave_health`) | Ultimate Weapon | 30 | 30 rows | Death Wave Health | WIKI INDEX MATCH |
| 5 | Assist Module Bonus - Armor | Analyzed | P1 | Assist Module Bonus - Armor (`assist_module_bonus_armor`) | Modules | 30 | 30 rows | Assist Module Bonus - Armor | WIKI INDEX MATCH |
| 6 | Primary Module Bonus - Armor | Analyzed | P1 | Primary Module Bonus - Armor (`primary_module_bonus_armor`) | Modules | 30 | 30 rows (separate file) | Primary Module Bonus - Armor | WIKI ONLY |
| 7 | Recovery Package Max | Analyzed | P1 | Recovery Package Max (`recovery_package_max`) | Utility | 20 | 20 rows | Recovery Package Max | WIKI INDEX MATCH |
| 8 | Wall Health | Analyzed | P1 | Wall Health (`wall_health`) | Defense | 50 | 50 rows | Wall Health | WIKI INDEX MATCH |
| 9 | Wall Fortification | Analyzed | P1 | Wall Fortification (`wall_fortification`) | Defense | 60 | 60 rows | Wall Fortification | WIKI INDEX MATCH |
| 10 | Dissonant Echo - Defense | Analyzed | P1 | Dissonant Echo - Defense (`dissonant_echo_defense`) | Main | 20 | 20 rows | Dissonant Defense Echo | WIKI LABEL VARIANT |
| 11 | Chrono Field Damage Reduction | Analyzed | P1 | Chrono Field Damage Reduction (`chrono_field_damage_reduction`) | Ultimate Weapon | 1 | 1 rows | Chrono Field Damage Reduction | WIKI INDEX MATCH |
| 12 | Chrono Field Reduction % | Analyzed | P1 | Chrono Field Reduction % (`chrono_field_reduction`) | Ultimate Weapon | 30 | 30 rows | Chrono Field Reduction % | WIKI INDEX MATCH |
| 13 | Chain Thunder | Analyzed | P1 | Chain Thunder (`chain_thunder`) | Ultimate Weapon | 30 | 30 rows | Chain Thunder | WIKI INDEX MATCH |
| 14 | Overcharge Enemy Health | Analyzed | P1 | Overcharge Enemy Health (`overcharge_enemy_health`) | Enemies | 30 | 30 rows | Overcharge Enemy Health | WIKI ONLY |
| 15 | Commander Enemy Health | Analyzed | P1 | Commander Enemy Health (`commander_enemy_health`) | Enemies | 30 | 30 rows | Commander Enemy Health | WIKI ONLY |
| 16 | Saboteur Enemy Health | Analyzed | P1 | Saboteur Enemy Health (`saboteur_enemy_health`) | Enemies | 30 | 30 rows | Saboteur Enemy Health | WIKI ONLY |
| 17 | Defense % | Analyzed | P1 | Defense % (`defense`) | Defense | 50 | 50 rows | Defense % | WIKI INDEX MATCH |
| 18 | Defense Absolute | Analyzed | P1 | Defense Absolute (`defense_absolute`) | Defense | 100 | 100 rows | Defense Absolute | WIKI INDEX MATCH |
| 19 | Extra Defense Mastery | Analyzed | P1 | Extra Defense Mastery (`extra_defense_mastery`) | Card Mastery | 9 | 9 rows | Extra Defense Mastery | WIKI INDEX MATCH |
| 20 | Assist Module Substats - Armor | Analyzed | P1 | Assist Module Substats - Armor (`assist_module_substats_armor`) | Modules | 30 | 30 rows | Assist Module Substats - Armor | WIKI INDEX MATCH |
| 21 | Assist Module Substats - Generator | Analyzed | P1 | Assist Module Substats - Generator (`assist_module_substats_generator`) | Modules | 30 | 30 rows | Assist Module Substats - Generator | WIKI INDEX MATCH |
| 22 | Improve Trade-off Perks | Analyzed | P1 | Improve Trade-off Perks (`improve_trade_off_perks`) | Perks | 10 | 10 rows | Improve Trade-off Perks | WIKI INDEX MATCH |
| 23 | Enemy Attack Level Skip | Analyzed | P1 | Enemy Attack Level Skip (`enemy_attack_level_skip`) | Utility | 20 | 20 rows | Enemy Attack Level Skip | WIKI INDEX MATCH |
| 24 | Battle Condition Reduction | Analyzed | P1 | Battle Condition Reduction (`battle_condition_reduction`) | Main | 10 | 10 rows | Battle Condition Reduction | WIKI INDEX MATCH |
| 25 | Enemy Level Skip Reduction | Analyzed | P1 | Enemy Level Skip Reduction (`enemy_level_skip_reduction`) | Battle Condition (Durations/Reductions) | 10 | 10 rows | Enemy Level Skip Reduction | WIKI INDEX MATCH |
| 26 | Basic Enemy Attack | Analyzed | P1 | Basic Enemy Attack (`common_enemy_attack`) | Enemies | 30 | 30 rows | Common Enemy Attack | WIKI LABEL VARIANT |
| 27 | Fast Enemy Attack | Analyzed | P1 | Fast Enemy Attack (`fast_enemy_attack`) | Enemies | 30 | 30 rows | Fast Enemy Attack | WIKI INDEX MATCH |
| 28 | Ranged Enemy Attack | Analyzed | P1 | Ranged Enemy Attack (`ranged_enemy_attack`) | Enemies | 30 | 30 rows | Ranged Enemy Attack | WIKI INDEX MATCH |
| 29 | Tank Enemy Attack | Analyzed | P1 | Tank Enemy Attack (`tank_enemy_attack`) | Enemies | 30 | 30 rows | Tank Enemy Attack | WIKI INDEX MATCH |
| 30 | Boss Attack | Analyzed | P1 | Boss Attack (`boss_attack`) | Enemies | 30 | 30 rows | Boss Attack | WIKI INDEX MATCH |
| 31 | Vampire Enemy Attack | Analyzed | P1 | Vampire Enemy Attack (`vampire_enemy_attack`) | Enemies | 30 | 30 rows | Vampire Enemy Attack | WIKI INDEX MATCH |
| 32 | Scatter Enemy Attack | Analyzed | P1 | Scatter Enemy Attack (`scatter_enemy_attack`) | Enemies | 30 | 30 rows | Scatter Enemy Attack | WIKI INDEX MATCH |
| 33 | Ray Enemy Attack | Analyzed | P1 | Ray Enemy Attack (`ray_enemy_attack`) | Enemies | 30 | 30 rows | Ray Enemy Attack | WIKI INDEX MATCH |
| 34 | Overcharge Enemy Attack | Analyzed | P1 | Overcharge Enemy Damage (`overcharge_enemy_damage`) | Enemies | 30 | SUBJECT REVIEW | Overcharge Enemy Damage (label differs; subject review) | SUBJECT REVIEW |
| 35 | Damage | Other | P3 | Damage (`damage`) | Attack | 100 | 100 rows | Damage | WIKI INDEX MATCH |
| 36 | Attack Speed | Other | P3 | Attack Speed (`attack_speed`) | Attack | 99 | 99 rows | Attack Speed | WIKI INDEX MATCH |
| 37 | Critical Factor | Other | P3 | Critical Factor (`critical_factor`) | Attack | 99 | 99 rows | Critical Factor | WIKI INDEX MATCH |
| 38 | Range | Other | P3 | Range (`range`) | Attack | 80 | 80 rows | Range | WIKI INDEX MATCH |
| 39 | Damage / Meter | Other | P3 | Damage / Meter (`damage_meter`) | Attack | 99 | 99 rows | Damage / Meter | WIKI INDEX MATCH |
| 40 | Super Crit Chance | Other | P3 | Super Crit Chance (`super_crit_chance`) | Attack | 50 | 50 rows | Super Crit Chance | WIKI INDEX MATCH |
| 41 | Super Crit Mult | Other | P3 | Super Crit Mult (`super_crit_multi`) | Attack | 40 | 40 rows | Super Crit Mult | WIKI INDEX MATCH |
| 42 | Health Regen | Other | P3 | Health Regen (`health_regen`) | Defense | 100 | 100 rows | Health Regen | WIKI INDEX MATCH |
| 43 | Orbs Speed | Other | P3 | Orbs Speed (`orbs_speed`) | Defense | 20 | 20 rows | Orbs Speed | WIKI INDEX MATCH |
| 44 | Land Mine Damage | Other | P3 | Land Mine Damage (`land_mine_damage`) | Defense | 20 | 20 rows | Land Mine Damage | WIKI INDEX MATCH |
| 45 | Land Mine Decay | Other | P3 | Land Mine Decay (`land_mine_decay`) | Defense | 35 | 35 rows | Land Mine Decay | WIKI INDEX MATCH |
| 46 | Shockwave Size | Other | P3 | Shockwave Size (`shockwave_size`) | Defense | 20 | 20 rows | Shockwave Size | WIKI INDEX MATCH |
| 47 | Orbs Boss Hit | Other | P3 | Orbs Boss Hit (`orb_boss_hit`) | Defense | 10 | 10 rows | Orb Boss Hit | WIKI LABEL VARIANT |
| 48 | Recovery Package Amount | Other | P3 | Recovery Package Amount (`recovery_package_amount`) | Utility | 20 | 20 rows | Recovery Package Amount | WIKI INDEX MATCH |
| 49 | Cash Bonus | Other | P3 | Cash Bonus (`cash_bonus`) | Utility | 99 | 99 rows | Cash Bonus | WIKI INDEX MATCH |
| 50 | Cash / Wave | Other | P3 | Cash / Wave (`cash_wave`) | Utility | 99 | 99 rows | Cash / Wave | WIKI INDEX MATCH |
| 51 | Coins / Kill Bonus | Other | P3 | Coins / Kill Bonus (`coins_kill_bonus`) | Utility | 99 | 99 rows | Coins / Kill Bonus | WIKI INDEX MATCH |
| 52 | Coins / Wave | Other | P3 | Coins / Wave (`coins_per_wave`) | Utility | 99 | 99 rows | Coins / Wave | WIKI INDEX MATCH |
| 53 | Interest | Other | P3 | Interest (`interest`) | Utility | 99 | 99 rows | Interest | WIKI INDEX MATCH |
| 54 | Max Interest | Other | P3 | Max Interest (`max_interest`) | Utility | 15 | 15 rows | Max Interest | WIKI INDEX MATCH |
| 55 | Package After Boss | Other | P3 | Package After Boss (`package_after_boss`) | Utility | 1 | 1 rows | Package After Boss | WIKI INDEX MATCH |
| 56 | Game Speed | Other | P3 | Game Speed (`game_speed`) | Main | 7 | 7 rows | Game Speed | WIKI INDEX MATCH |
| 57 | Starting Cash | Other | P3 | Starting Cash (`starting_cash`) | Main | 99 | 99 rows | Starting Cash | WIKI INDEX MATCH |
| 58 | Workshop Attack Discount | Other | P3 | Workshop Attack Discount (`workshop_attack_discount`) | Main | 99 | 99 rows | Workshop Attack Discount | WIKI INDEX MATCH |
| 59 | Workshop Defense Discount | Other | P3 | Workshop Defense Discount (`workshop_defense_discount`) | Main | 99 | 99 rows | Workshop Defense Discount | WIKI INDEX MATCH |
| 60 | Workshop Utility Discount | Other | P3 | Workshop Utility Discount (`workshop_utility_discount`) | Main | 99 | 99 rows | Workshop Utility Discount | WIKI INDEX MATCH |
| 61 | Labs Coin Discount | Other | P3 | Labs Coin Discount (`labs_coin_discount`) | Main | 99 | 99 rows | Labs Coin Discount | WIKI INDEX MATCH |
| 62 | Labs Speed | Other | P3 | Labs Speed (`labs_speed`) | Main | 99 | 99 rows | Labs Speed | WIKI INDEX MATCH |
| 63 | Buy Multiplier | Other | P3 | Buy Multiplier (`buy_multiplier`) | Main | 4 | 4 rows | Buy Multiplier | WIKI INDEX MATCH |
| 64 | Target Priority | Other | P3 | Target Priority (`target_priority`) | Main | 2 | 2 rows | Target Priority | WIKI INDEX MATCH |
| 65 | Presets | Other | P3 | Card Presets (Global Presets is separate) (`card_presets`) | Main | 5 | NAME REVIEW | Card Presets (Tower Hub wiki; calculator label: Presets) | LABEL VARIANT |
| 66 | Workshop Respec | Other | P3 | Workshop Respec (`workshop_respec`) | Main | 1 | 1 rows | Workshop Respec | WIKI INDEX MATCH |
| 67 | Missile Despawn Time | Other | P3 | Missiles Despawn Time (`missile_despawn_time`) | Ultimate Weapon | 20 | 20 rows | Missile Despawn Time | WIKI INDEX MATCH |
| 68 | Missiles Explosion | Other | P3 | Missiles Explosion (`missiles_explosion`) | Ultimate Weapon | 1 | 1 rows | Missiles Explosion | WIKI INDEX MATCH |
| 69 | Missile Radius | Other | P3 | Missiles Radius (`missile_radius`) | Ultimate Weapon | 20 | 20 rows | Missile Radius | WIKI INDEX MATCH |
| 70 | Chrono Field Duration | Other | P3 | Chrono Field Duration (`chrono_field_duration`) | Ultimate Weapon | 30 | 30 rows | Chrono Field Duration | WIKI INDEX MATCH |
| 71 | Swamp Radius | Other | P3 | Swamp Radius (`swamp_radius`) | Ultimate Weapon | 30 | 30 rows | Swamp Radius | WIKI INDEX MATCH |
| 72 | Swamp Stun Chance | Other | P3 | Swamp Stun Chance (`swamp_stun_chance`) | Ultimate Weapon | 30 | 30 rows | Swamp Stun Chance | WIKI INDEX MATCH |
| 73 | Swamp Stun Time | Other | P3 | Swamp Stun Time (`swamp_stun_time`) | Ultimate Weapon | 30 | 30 rows | Swamp Stun Time | WIKI INDEX MATCH |
| 74 | Golden Tower Bonus | Other | P3 | Golden Tower Bonus (`golden_tower_bonus`) | Ultimate Weapon | 25 | 25 rows | Golden Tower Bonus | WIKI INDEX MATCH |
| 75 | Golden Tower Duration | Other | P3 | Golden Tower Duration (`golden_tower_duration`) | Ultimate Weapon | 20 | 20 rows | Golden Tower Duration | WIKI INDEX MATCH |
| 76 | Chain Lightning Shock | Other | P3 | Chain Lightning Shock (`chain_lightning_shock`) | Ultimate Weapon | 1 | 1 rows | Chain Lightning Shock | WIKI INDEX MATCH |
| 77 | Shock Chance | Other | P3 | Shock Chance (`chain_lightning_shock_chance`) | Ultimate Weapon | 30 | 30 rows | Shock Chance | WIKI INDEX MATCH |
| 78 | Shock Multiplier | Other | P3 | Shock Multiplier (`chain_lightning_shock_multiplier`) | Ultimate Weapon | 14 | 14 rows | Shock Multiplier | WIKI INDEX MATCH |
| 79 | Death Wave Coin Bonus | Other | P3 | Death Wave Coin Bonus (`death_wave_coin_bonus`) | Ultimate Weapon | 20 | 20 rows | Death Wave Coin Bonus | WIKI INDEX MATCH |
| 80 | Inner Mine Blast Radius | Other | P3 | Inner Mine Blast Radius (`inner_mine_blast_radius`) | Ultimate Weapon | 20 | 20 rows | Inner Mine Blast Radius | WIKI INDEX MATCH |
| 81 | Inner Mine Rotation Speed | Other | P3 | Inner Mine Rotation Speed (`inner_mine_rotation_speed`) | Ultimate Weapon | 20 | 20 rows | Inner Mine Rotation Speed | WIKI INDEX MATCH |
| 82 | Chrono Field Range | Other | P3 | Chrono Field Range (`chrono_field_range`) | Ultimate Weapon | 20 | 20 rows | Chrono Field Range | WIKI INDEX MATCH |
| 83 | Second Wind Blast | Other | P3 | Second Wind Blast (`second_wind_blast`) | Cards | 4 | 4 rows | Second Wind Blast | WIKI INDEX MATCH |
| 84 | Double Death Ray | Other | P3 | Double Death Ray (`double_death_ray`) | Cards | 30 | 30 rows | Double Death Ray | WIKI INDEX MATCH |
| 85 | Extra Orb Adjuster | Other | P3 | Extra Orb Adjuster (`extra_orb_adjuster`) | Cards | 1 | 1 rows | Extra Orb Adjuster | WIKI INDEX MATCH |
| 86 | Extra Extra Orbs | Other | P3 | Extra Extra Orbs (`extra_extra_orbs`) | Cards | 2 | 2 rows | Extra Extra Orbs | WIKI INDEX MATCH |
| 87 | Super Tower Bonus | Other | P3 | Super Tower Bonus (`super_tower_bonus`) | Cards | 30 | 30 rows | Super Tower Bonus | WIKI INDEX MATCH |
| 88 | Unlock Perks | Other | P3 | Unlock Perks (`unlock_perks`) | Perks | 1 | 1 rows | Unlock Perks | WIKI INDEX MATCH |
| 89 | Waves Required | Other | P3 | Waves Required (`waves_required`) | Perks | 100 | 100 rows | Waves Required | WIKI INDEX MATCH |
| 90 | First Perk Choice | Other | P3 | First Perk Choice (`first_perk_choice`) | Perks | 1 | 1 rows | First Perk Choice | WIKI INDEX MATCH |
| 91 | Missile Amplifier | Other | P3 | Missile Amplifier (`missile_amplifier`) | Ultimate Weapon | 25 | 25 rows | Missile Amplifier | WIKI INDEX MATCH |
| 92 | Missile Barrage | Other | P3 | Missile Barrage (`missile_barrage`) | Ultimate Weapon | 1 | 1 rows | Missile Barrage | WIKI INDEX MATCH |
| 93 | Missile Barrage Quantity | Other | P3 | Missile Barrage Quantity (`missile_barrage_quantity`) | Ultimate Weapon | 6 | 6 rows | Missile Barrage Quantity | WIKI INDEX MATCH |
| 94 | Inner Mine Stun | Other | P3 | Inner Mine Stun (`inner_mine_stun`) | Ultimate Weapon | 1 | 1 rows | Inner Mine Stun | WIKI INDEX MATCH |
| 95 | Black Hole Damage | Other | P3 | Black Hole Damage (`black_hole_damage`) | Ultimate Weapon | 10 | 10 rows | Black Hole Damage | WIKI INDEX MATCH |
| 96 | Extra Black Hole | Other | P3 | Extra Black Hole (`extra_black_hole`) | Ultimate Weapon | 1 | 1 rows | Extra Black Hole | WIKI INDEX MATCH |
| 97 | Black Hole Coin Bonus | Other | P3 | Black Hole Coin Bonus (`black_hole_coin_bonus`) | Ultimate Weapon | 20 | 20 rows | Blackhole Coin Bonus | WIKI LABEL VARIANT |
| 98 | Spotlight Missiles | Other | P3 | Spotlight Missiles (`spotlight_missiles`) | Ultimate Weapon | 18 | 18 rows | Spotlight Missiles | WIKI INDEX MATCH |
| 99 | Recovery Package Chance | Other | P3 | Recovery Package Chance (`recovery_package_chance`) | Utility | 20 | 20 rows | Recovery Package Chance | WIKI INDEX MATCH |
| 100 | Flame Bot - Cooldown | Other | P3 | Flame Bot - Cooldown (`flame_bot_cooldown`) | Bots | 25 | 25 rows | Flame Bot - Cooldown | WIKI INDEX MATCH |
| 101 | Thunder Bot - Cooldown | Other | P3 | Thunder Bot - Cooldown (`thunder_bot_cooldown`) | Bots | 25 | 25 rows | Thunder Bot - Cooldown | WIKI INDEX MATCH |
| 102 | Golden Bot - Cooldown | Other | P3 | Golden Bot - Cooldown (`gold_bot_cooldown`) | Bots | 25 | 25 rows | Gold Bot - Cooldown | WIKI LABEL VARIANT |
| 103 | Amplify Bot - Cooldown | Other | P3 | Amplify Bot - Cooldown (`amp_bot_cooldown`) | Bots | 25 | 25 rows | Amp Bot - Cooldown | WIKI LABEL VARIANT |
| 104 | Golden Bot - Duration | Other | P3 | Golden Bot - Duration (`gold_bot_duration`) | Bots | 20 | 20 rows | Gold Bot - Duration | WIKI LABEL VARIANT |
| 105 | Amplify Bot - Duration | Other | P3 | Amplify Bot - Duration (`amp_bot_duration`) | Bots | 20 | 20 rows | Amp Bot - Duration | WIKI LABEL VARIANT |
| 106 | Basic Enemy Health | Other | P2 | Basic Enemy Health (`common_enemy_health`) | Enemies | 30 | 30 rows | Common Enemy Health | WIKI LABEL VARIANT |
| 107 | Fast Enemy Health | Other | P2 | Fast Enemy Health (`fast_enemy_health`) | Enemies | 30 | 30 rows | Fast Enemy Health | WIKI INDEX MATCH |
| 108 | Fast Enemy Speed | Other | P2 | Fast Enemy Speed (`fast_enemy_speed`) | Enemies | 30 | 30 rows | Fast Enemy Speed | WIKI INDEX MATCH |
| 109 | Tank Enemy Health | Other | P2 | Tank Enemy Health (`tank_enemy_health`) | Enemies | 30 | 30 rows | Tank Enemy Health | WIKI INDEX MATCH |
| 110 | Ranged Enemy Health | Other | P2 | Ranged Enemy Health (`ranged_enemy_health`) | Enemies | 30 | 30 rows | Ranged Enemy Health | WIKI INDEX MATCH |
| 111 | Boss Health | Other | P2 | Boss Health (`boss_health`) | Enemies | 30 | 30 rows | Boss Health | WIKI INDEX MATCH |
| 112 | Protector Health | Other | P2 | Protector Health (`protector_health`) | Enemies | 30 | 30 rows | Protector Health | WIKI INDEX MATCH |
| 113 | Protector Radius | Other | P2 | Protector Radius (`protector_radius`) | Enemies | 30 | 30 rows | Protector Radius | WIKI INDEX MATCH |
| 114 | Protector Damage Reduction | Other | P2 | Protector Damage Reduction (`protector_damage_reduction`) | Enemies | 20 | 20 rows | Protector Damage Reduction | WIKI INDEX MATCH |
| 115 | Wall Rebuild | Other | P3 | Wall Rebuild (`wall_rebuild`) | Defense | 20 | 20 rows | Wall Rebuild | WIKI INDEX MATCH |
| 116 | Wall Regen | Other | P3 | Wall Regen (`wall_regen`) | Defense | 30 | 30 rows | Wall Regen | WIKI INDEX MATCH |
| 117 | Wall Thorns | Other | P3 | Wall Thorns (`wall_thorns`) | Defense | 20 | 20 rows | Wall Thorns | WIKI INDEX MATCH |
| 118 | Wall Invincibility | Other | P3 | Wall Invincibility (`wall_invincibility`) | Defense | 10 | 10 rows | Wall Invincibility | WIKI INDEX MATCH |
| 119 | Max Rend Armor Multiplier | Other | P3 | Max Rend Armor Multiplier (`max_rend_armor_multiplier`) | Attack | 30 | 30 rows | Max Rend Armor Multiplier | WIKI INDEX MATCH |
| 120 | Black Hole disable Ranged Enemies | Other | P3 | Black Hole disable Ranged Enemies (`black_hole_disable_ranged_enemies`) | Ultimate Weapon | 1 | 1 rows | Black Hole Disable Ranged Enemies | WIKI LABEL VARIANT |
| 121 | Common Drop Chance | Other | P2 | Common Drop Chance (`common_drop_chance`) | Modules | 10 | 10 rows | Common Drop Chance | WIKI INDEX MATCH |
| 122 | Reroll Shards | Other | P2 | Reroll Shards (`reroll_shards`) | Modules | 100 | 100 rows | Reroll Shards | WIKI INDEX MATCH |
| 123 | Daily Mission Shards | Other | P2 | Daily Mission Shards (`daily_mission_shards`) | Modules | 50 | 50 rows | Daily Mission Shards | WIKI INDEX MATCH |
| 124 | Module Shard Cost | Other | P2 | Module Shard Cost (`module_shards_cost`) | Modules | 30 | 30 rows | Module Shards Cost | WIKI LABEL VARIANT |
| 125 | Module Coin Cost | Other | P2 | Module Coin Cost (`module_coin_cost`) | Modules | 30 | 30 rows | Module Coin Cost | WIKI INDEX MATCH |
| 126 | Rare Drop Chance | Other | P2 | Rare Drop Chance (`rare_drop_chance`) | Modules | 10 | 10 rows | Rare Drop Chance | WIKI INDEX MATCH |
| 127 | Recharge Second Wind | Other | P3 | Recharge Second Wind (`recharge_second_wind`) | Cards | 7 | 7 rows | Recharge Second Wind | WIKI INDEX MATCH |
| 128 | Recharge Demon Mode | Other | P3 | Recharge Demon Mode (`recharge_demon_mode`) | Cards | 7 | 7 rows | Recharge Demon Mode | WIKI INDEX MATCH |
| 129 | Recharge Missile Barrage | Other | P3 | Recharge Missile Barrage (`recharge_missile_barrage`) | Ultimate Weapon | 7 | 7 rows | Recharge Missile Barrage | WIKI INDEX MATCH |
| 130 | Reroll Daily Mission | Other | P3 | Reroll Daily Mission (`reroll_daily_mission`) | Main | 1 | 1 rows | Reroll Daily Mission | WIKI INDEX MATCH |
| 131 | Recharge Nuke | Other | P3 | Recharge Nuke (`recharge_nuke`) | Cards | 7 | 7 rows | Recharge Nuke | WIKI INDEX MATCH |
| 132 | Workshop Enhancements | Other | P3 | Workshop Enhancements (`workshop_enhancements`) | Main | 1 | 1 rows | Workshop Enhancements | WIKI INDEX MATCH |
| 133 | Unmerge Module | Other | P2 | Unmerge Module (`unmerge_module`) | Modules | 1 | 1 rows | Unmerge Module | WIKI INDEX MATCH |
| 134 | Auto Pick Ranking | Other | P3 | Auto Pick Ranking (`auto_pick_ranking`) | Perks | 32 | 32 rows | Auto Pick Ranking | WIKI INDEX MATCH |
| 135 | Enhancement Attack - Coin Discount | Other | P3 | Enhancement Attack - Coin Discount (`enhancement_attack_coin_discount`) | Main | 100 | 100 rows | Enhancement Attack - Coin Discount | WIKI INDEX MATCH |
| 136 | Enhancement Defense - Coin Discount | Other | P3 | Enhancement Defense - Coin Discount (`enhancement_defense_coin_discount`) | Main | 100 | 100 rows | Enhancement Defense - Coin Discount | WIKI INDEX MATCH |
| 137 | Swamp Rend - Basic Enemies | Other | P3 | Swamp Rend - Basic Enemies (`swamp_rend`) | Ultimate Weapon | 30 | 30 rows | Swamp Rend - Basic Enemies | WIKI INDEX MATCH |
| 138 | Swamp Rend - Additional Enemies | Other | P3 | Swamp Rend - Additional Enemies (`swamp_rend_additional_enemies`) | Ultimate Weapon | 9 / 11 | 9 rows | Swamp Rend - Additional Enemies | WIKI INDEX MATCH |
| 139 | Lightning Amplifier - Scatter | Other | P3 | Lightning Amplifier - Scatter (`scatter_amp`) | Ultimate Weapon | 30 | 30 rows | Lightning Amplifier - Scatter | WIKI INDEX MATCH |
| 140 | Damage Mastery | Other | P3 | Damage Mastery (`damage_mastery`) | Card Mastery | 9 | 9 rows | Damage Mastery | WIKI INDEX MATCH |
| 141 | Attack Speed Mastery | Other | P3 | Attack Speed Mastery (`attack_speed_mastery`) | Card Mastery | 9 | 9 rows | Attack Speed Mastery | WIKI INDEX MATCH |
| 142 | Health Regen Mastery | Other | P3 | Health Regen Mastery (`health_regen_mastery`) | Card Mastery | 9 | 9 rows | Health Regen Mastery | WIKI INDEX MATCH |
| 143 | Cash Mastery | Other | P3 | Cash Mastery (`cash_mastery`) | Card Mastery | 9 | 9 rows | Cash Mastery | WIKI INDEX MATCH |
| 144 | Coins Mastery | Other | P3 | Coins Mastery (`coins_mastery`) | Card Mastery | 9 | 9 rows | Coins Mastery | WIKI INDEX MATCH |
| 145 | Slow Aura Mastery | Other | P3 | Slow Aura Mastery (`slow_aura_mastery`) | Card Mastery | 9 | 9 rows | Slow Aura Mastery | WIKI INDEX MATCH |
| 146 | Critical Chance Mastery | Other | P3 | Critical Chance Mastery (`critical_chance_mastery`) | Card Mastery | 9 | 9 rows | Critical Chance Mastery | WIKI INDEX MATCH |
| 147 | Enemy Balance Mastery | Other | P3 | Enemy Balance Mastery (`enemy_balance_mastery`) | Card Mastery | 9 | 9 rows | Enemy Balance Mastery | WIKI INDEX MATCH |
| 148 | Fortress Mastery | Other | P3 | Fortress Mastery (`fortress_mastery`) | Card Mastery | 9 | 9 rows | Fortress Mastery | WIKI INDEX MATCH |
| 149 | Extra Orb Mastery | Other | P3 | Extra Orb Mastery (`extra_orb_mastery`) | Card Mastery | 9 | 9 rows | Extra Orb Mastery | WIKI INDEX MATCH |
| 150 | Plasma Cannon Mastery | Other | P3 | Plasma Cannon Mastery (`plasma_cannon_mastery`) | Card Mastery | 9 | 9 rows | Plasma Cannon Mastery | WIKI INDEX MATCH |
| 151 | Critical Coin Mastery | Other | P3 | Critical Coin Mastery (`critical_coin_mastery`) | Card Mastery | 9 | 9 rows | Critical Coin Mastery | WIKI INDEX MATCH |
| 152 | Wave Skip Mastery | Other | P3 | Wave Skip Mastery (`wave_skip_mastery`) | Card Mastery | 9 | 9 rows | Wave Skip Mastery | WIKI INDEX MATCH |
| 153 | Intro Sprint Mastery | Other | P3 | Intro Sprint Mastery (`intro_sprint_mastery`) | Card Mastery | 9 | 9 rows | Intro Sprint Mastery | WIKI INDEX MATCH |
| 154 | Land Mine Stun Mastery | Other | P3 | Land Mine Stun Mastery (`land_mine_stun_mastery`) | Card Mastery | 9 | 9 rows | Land Mine Stun Mastery | WIKI INDEX MATCH |
| 155 | Recovery Package Chance Mastery | Other | P3 | Recovery Package Chance Mastery (`recovery_package_mastery`) | Card Mastery | 9 | 9 rows | Recovery Package Chance Mastery | WIKI INDEX MATCH |
| 156 | Death Ray Mastery | Other | P3 | Death Ray Mastery (`death_ray_mastery`) | Card Mastery | 9 | 9 rows | Death Ray Mastery | WIKI INDEX MATCH |
| 157 | Super Tower Mastery | Other | P3 | Super Tower Mastery (`super_tower_mastery`) | Card Mastery | 9 | 9 rows | Super Tower Mastery | WIKI INDEX MATCH |
| 158 | Second Wind Mastery | Other | P3 | Second Wind Mastery (`second_wind_mastery`) | Card Mastery | 9 | 9 rows | Second Wind Mastery | WIKI INDEX MATCH |
| 159 | Energy Shield Mastery | Other | P3 | Energy Shield Mastery (`energy_shield_mastery`) | Card Mastery | 9 | 9 rows | Energy Shield Mastery | WIKI INDEX MATCH |
| 160 | Wave Accelerator Mastery | Other | P3 | Wave Accelerator Mastery (`wave_accelerator_mastery`) | Card Mastery | 9 | 9 rows | Wave Accelerator Mastery | WIKI INDEX MATCH |
| 161 | Ultimate Crit Mastery | Other | P3 | Ultimate Crit Mastery (`ultimate_crit_mastery`) | Card Mastery | 9 | 9 rows | Ultimate Crit Mastery | WIKI INDEX MATCH |
| 162 | Nuke Mastery | Other | P3 | Nuke Mastery (`nuke_mastery`) | Card Mastery | 9 | 9 rows | Nuke Mastery | WIKI INDEX MATCH |
| 163 | Death Wave Damage Amplifier | Other | P3 | Death Wave Damage Amplifier (`death_wave_damage_amplifier`) | Ultimate Weapon | 30 | 30 rows | Death Wave Damage Amplifier | WIKI INDEX MATCH |
| 164 | Death Wave Armor Stripping | Other | P3 | Death Wave Armor Stripping (`death_wave_armor_stripping`) | Ultimate Weapon | 10 | 10 rows | Death Wave Armor Stripping | WIKI INDEX MATCH |
| 165 | Garlic Thorns | Other | P3 | Garlic Thorns (`garlic_thorns`) | Defense | 10 | 10 rows | Garlic Thorns | WIKI INDEX MATCH |
| 166 | Cannon Effect Bans | Other | P2 | Cannon Effect Bans (`cannon_effect_bans`) | Modules | 4 | 4 rows | Cannon Effect Bans | WIKI INDEX MATCH |
| 167 | Armor Effect Bans | Other | P2 | Armor Effect Bans (`armor_effect_bans`) | Modules | 4 | 4 rows | Armor Effect Bans | WIKI INDEX MATCH |
| 168 | Core Effect Bans | Other | P2 | Core Effect Bans (`core_effect_bans`) | Modules | 7 | 7 rows | Core Effect Bans | WIKI INDEX MATCH |
| 169 | Inner Land Mine - Chrono Jump | Other | P3 | Inner Land Mine - Chrono Jump (`inner_land_mine_chrono_jump`) | Ultimate Weapon | 10 | 10 rows | Inner Land Mine - Chrono Jump | WIKI INDEX MATCH |
| 170 | Area Of Effect Mastery | Other | P3 | Area of Effect Mastery (`area_of_effect_mastery`) | Card Mastery | 9 | 9 rows | Area of Effect Mastery | WIKI LABEL VARIANT |
| 171 | Knockback Resistance | Other | P2 | Knockback Resistance (`knockback_resistance`) | Battle Condition (Resistances) | 20 | 20 rows | Knockback Resistance | WIKI INDEX MATCH |
| 172 | Thorns Resistance | Other | P2 | Thorns Resistance (`thorns_resistance`) | Battle Condition (Resistances) | 20 | 20 rows | Thorns Resistance | WIKI INDEX MATCH |
| 173 | Orb Resistance | Other | P2 | Orb Resistance (`orb_resistance`) | Battle Condition (Resistances) | 20 | 20 rows | Orb Resistance | WIKI INDEX MATCH |
| 174 | Plasma Cannon Resistance | Other | P2 | Plasma Cannon Resistance (`plasma_cannon_resistance`) | Battle Condition (Resistances) | 20 | 20 rows | Plasma Cannon Resistance | WIKI INDEX MATCH |
| 175 | Death Ray Resistance | Other | P2 | Death Ray Resistance (`death_ray_resistance`) | Battle Condition (Resistances) | 20 | 20 rows | Death Ray Resistance | WIKI INDEX MATCH |
| 176 | Ultimate Weapon Durations | Other | P2 | Ultimate Weapon Durations (`ultimate_weapon_durations`) | Battle Condition (Durations/Reductions) | 10 | 10 rows | Ultimate Weapon Durations | WIKI INDEX MATCH |
| 177 | Death Defy Down | Other | P2 | Death Defy Down (`death_defy_down`) | Battle Condition (Durations/Reductions) | 10 | 10 rows | Death Defy Down | WIKI INDEX MATCH |
| 178 | Energy Shields Down | Other | P2 | Energy Shields Down (`energy_shields_down`) | Battle Condition (Durations/Reductions) | 10 | 10 rows | Energy Shields Down | WIKI INDEX MATCH |
| 179 | Fast's Ultimate | Other | P2 | Fast's Ultimate (`fasts_ultimate`) | Battle Condition (Enemy Ultimates) | 10 | 10 rows | Fast Ultimate | WIKI LABEL VARIANT |
| 180 | Ranged Ultimate | Other | P2 | Ranged Ultimate (`ranged_ultimate`) | Battle Condition (Enemy Ultimates) | 10 | 10 rows | Ranged Ultimate | WIKI INDEX MATCH |
| 181 | Boss's Ultimate | Other | P2 | Boss's Ultimate (`bosss_ultimate`) | Battle Condition (Enemy Ultimates) | 10 | 10 rows | Boss Ultimate | WIKI LABEL VARIANT |
| 182 | Basic's Ultimate | Other | P2 | Basic's Ultimate (`basics_ultimate`) | Battle Condition (Enemy Ultimates) | 10 | 10 rows | Basic Ultimate | WIKI LABEL VARIANT |
| 183 | Tank's Ultimate | Other | P2 | Tank's Ultimate (`tanks_ultimate`) | Battle Condition (Enemy Ultimates) | 10 | 10 rows | Tank Ultimate | WIKI LABEL VARIANT |
| 184 | Protector's Ultimate | Other | P2 | Protector's Ultimate (`protectors_ultimate`) | Battle Condition (Enemy Ultimates) | 10 | 10 rows | Protector Ultimate | WIKI LABEL VARIANT |
| 185 | Armored Enemies | Other | P2 | Armored Enemies (`armored_enemies`) | Battle Condition (Enemy/Spawn Buffs) | 20 | 20 rows | Armored Enemies | WIKI INDEX MATCH |
| 186 | Enemy Speed | Other | P2 | Enemy Speed (`enemy_speed`) | Battle Condition (Enemy/Spawn Buffs) | 20 | 20 rows | Enemy Speed | WIKI INDEX MATCH |
| 187 | More Enemies | Other | P2 | More Enemies (`more_enemies`) | Battle Condition (Enemy/Spawn Buffs) | 20 | 20 rows | More Enemies | WIKI INDEX MATCH |
| 188 | Enemy Attack Speed | Other | P2 | Enemy Attack Speed (`enemy_attack_speed`) | Battle Condition (Enemy/Spawn Buffs) | 20 | 20 rows | Enemy Attack Speed | WIKI INDEX MATCH |
| 189 | Ray Enemy Health | Other | P2 | Ray Enemy Health (`ray_enemy_health`) | Enemies | 30 | 30 rows | Ray Enemy Health | WIKI INDEX MATCH |
| 190 | Vampire Enemy Health | Other | P2 | Vampire Enemy Health (`vampire_enemy_health`) | Enemies | 30 | 30 rows | Vampire Enemy Health | WIKI INDEX MATCH |
| 191 | Scatter Enemy Health | Other | P2 | Scatter Enemy Health (`scatter_enemy_health`) | Enemies | 30 | 30 rows | Scatter Enemy Health | WIKI INDEX MATCH |
| 192 | Ranged Enemy Range | Other | P2 | Ranged Enemy Range (`ranged_enemy_range`) | Enemies | 30 | 30 rows | Ranged Enemy Range | WIKI INDEX MATCH |
| 193 | Enhancement Utility - Coin Discount | Other | P3 | Enhancement Utility - Coin Discount (`enhancement_utility_coin_discount`) | Main | 100 | 100 rows | Enhancement Utility - Coin Discount | WIKI INDEX MATCH |
| 194 | Bot Bot - Cooldown | Other | P3 | Bot Bot - Cooldown (`bot_bot_cooldown`) | Bots | 25 | 25 rows | Bot Bot - Cooldown | WIKI INDEX MATCH |
| 195 | Bot Bot - Duration | Other | P3 | Bot Bot - Duration (`bot_bot_duration`) | Bots | 20 | 20 rows | Bot Bot - Duration | WIKI INDEX MATCH |
| 196 | Assist Module Substats - Cannon | Other | P2 | Assist Module Substats - Cannon (`assist_module_substats_cannon`) | Modules | 30 | 30 rows | Assist Module Substats - Cannon | WIKI INDEX MATCH |
| 197 | Assist Module Substats - Core | Other | P2 | Assist Module Substats - Core (`assist_module_substats_core`) | Modules | 30 | 30 rows | Assist Module Substats - Core | WIKI INDEX MATCH |
| 198 | Assist Module Bonus - Cannon | Other | P2 | Assist Module Bonus - Cannon (`assist_module_bonus_cannon`) | Modules | 30 | 30 rows | Assist Module Bonus - Cannon | WIKI INDEX MATCH |
| 199 | Assist Module Bonus - Generator | Other | P2 | Assist Module Bonus - Generator (`assist_module_bonus_generator`) | Modules | 30 | 30 rows | Assist Module Bonus - Generator | WIKI INDEX MATCH |
| 200 | Assist Module Bonus - Core | Other | P2 | Assist Module Bonus - Core (`assist_module_bonus_core`) | Modules | 30 | 30 rows | Assist Module Bonus - Core | WIKI INDEX MATCH |
| 201 | Dissonant Echo - Utility | Other | P3 | Dissonant Echo - Utility (`dissonant_echo_utility`) | Main | 20 | 20 rows | Dissonant Utility Echo | WIKI LABEL VARIANT |
| 202 | Dissonant Echo - Attack | Other | P3 | Dissonant Echo - Attack (`dissonant_echo_attack`) | Main | 20 | 20 rows | Dissonant Attack Echo | WIKI LABEL VARIANT |
| 203 | Dissonant Echo - Ultimate Weapons | Other | P3 | Dissonant Echo - Ultimate Weapons (`dissonant_echo_ultimate_weapons`) | Main | 20 | 20 rows | Dissonant UW Echo | WIKI LABEL VARIANT |
| 204 | Overcharge Exponent Reducer | Other | P2 | Overcharge Exponent Reducer (`overcharge_exponent_reducer`) | Enemies | 30 | no level array | Overcharge Exponent Reducer | WIKI ONLY |
| 205 | Commander Radius | Other | P2 | Commander Radius (`commander_radius`) | Enemies | 30 | no level array | Commander Radius | WIKI ONLY |
| 206 | Saboteur Attack Speed | Other | P2 | Saboteur Attack Speed (`saboteur_attack_speed`) | Enemies | 30 | no level array | Saboteur Attack Speed | WIKI ONLY |
| 207 | Cells Mastery | Other | P3 | Cells Mastery (`cells_mastery`) | Card Mastery | 9 | 9 rows | Cells Mastery | WIKI ONLY |
| 208 | Global Presets | Other | P3 | Global Presets (`global_presets`) | Main | 1 | no level array | Global Presets | WIKI ONLY |
| 209 | Primary Module Bonus - Cannon | Other | P2 | Primary Module Bonus - Cannon (`primary_module_bonus_cannon`) | Modules | 30 | 30 rows (separate file) | Primary Module Bonus - Cannon | WIKI ONLY |
| 210 | Primary Module Bonus - Generator | Other | P2 | Primary Module Bonus - Generator (`primary_module_bonus_generator`) | Modules | 30 | 30 rows (separate file) | Primary Module Bonus - Generator | WIKI ONLY |
| 211 | Primary Module Bonus - Core | Other | P2 | Primary Module Bonus - Core (`primary_module_bonus_core`) | Modules | 30 | 30 rows (separate file) | Primary Module Bonus - Core | WIKI ONLY |

## SDK catalogue exceptions and cap discrepancies

The following backlog candidates have an SDK identity but no level-by-level cost/time array in the pinned hand-owned `LAB_CATALOG`:

- **Overcharge Exponent Reducer** — SDK research index cap 30; slug `overcharge_exponent_reducer`. Do not invent costs or durations.
- **Commander Radius** — SDK research index cap 30; slug `commander_radius`. Do not invent costs or durations.
- **Saboteur Attack Speed** — SDK research index cap 30; slug `saboteur_attack_speed`. Do not invent costs or durations.
- **Global Presets** — SDK research index cap 1; slug `global_presets`. Do not invent costs or durations.

SDK catalogue vs generated research-index cap differences among the mapped candidates:

- Swamp Rend - Additional Enemies: catalog=9, research index=11

## Source-label differences that must remain visible

| MyTower label | SDK label | Tower Hub label | Handling |
|---|---|---|---|
| Missile Despawn Time | Missiles Despawn Time | Missile Despawn Time | Pluralization alias; preserve source labels |
| Missile Radius | Missiles Radius | Missiles Radius | Pluralization alias; preserve source labels |
| Basic Enemy Attack / Health | Basic Enemy Attack / Health | Common Enemy Attack / Health | Enemy naming variant; do not create duplicate subjects solely from wording |
| Presets | Card Presets / Global Presets | Calculator: Presets; wiki: Card Presets and Global Presets | Review identity; keep Global Presets separate |
| Overcharge Enemy Attack | Overcharge Enemy Damage | Overcharge Enemy Damage | Subject review; do not assume equivalent effect without source-level validation |
| Golden Bot / Amplify Bot names | Golden Bot / Amplify Bot | Gold Bot / Amp Bot | Naming variants |
| Dissonant Echo - [track] | Dissonant Echo - [track] | Dissonant [track] Echo | Word-order variants |
| Area Of Effect Mastery | Area of Effect Mastery | Area of Effect Mastery | Capitalization only |

## Direct MyTower capture status and limitations

All 211 entries above remain **discovery candidates**, not captured detail pages. The MyTower EHP path exposes current-level/status information, not the complete per-level cost/time/value tables. The web reader could not open individual routes for test pages Health, Health Mastery and Standard Perks Bonus; therefore no new direct MyTower table was promoted in this pass. The 18 complete tables and Enemy Health Level Skip 5/20 partial table remain as documented in `Labs.md`.

## Recommended next capture sequence

1. P1 Analyzed list in its original MyTower order (34 candidates), beginning with Health, Health Mastery, Standard Perks Bonus and Death Wave Health.
2. P2 Modules, fleet/enemy research and Battle Conditions (52 candidates), preserving the SDK identity-only exceptions and Overcharge label review.
3. P3 remaining standard research (125 candidates), grouped by MyTower section and Tower Hub category.

For each detail page, record the actual route response state (readable table / shell-only / inaccessible / redirected / missing), capture all levels and columns exactly as displayed, then compare with the pinned SDK and the appropriate Tower Hub wiki/calculator surface. Do not fill MyTower columns from external sources.

**Source links:** [MyTower Lab EHP](https://mytower.app/paths/lab-ehp) · [Tower Hub Labs wiki](https://www.tower-hub.com/wiki/lab) · [Tower Hub Lab Calculator](https://www.tower-hub.com/tools/lab-calculator) · [TheTowerSDK 0.14.1 pinned lab source](https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/labs).

## Follow-up capture attempt and Tower Hub category verification — 2026-12-07

### MyTower individual-route access attempt

The current browser reader was used to attempt these first-priority MyTower detail routes:

| MyTower route | Attempt result in this environment | Interpretation |
|---|---|---|
| Health | URL could not be opened by reader | No page content obtained; not proof the MyTower page itself is unavailable |
| Health Mastery | URL could not be opened by reader | No page content obtained; not proof the MyTower page itself is unavailable |
| Standard Perks Bonus | URL could not be opened by reader | No page content obtained; not proof the MyTower page itself is unavailable |
| Death Wave Health | URL could not be opened by reader | No page content obtained; not proof the MyTower page itself is unavailable |
| Assist Module Bonus - Armor | URL could not be opened by reader | No page content obtained; not proof the MyTower page itself is unavailable |
| Primary Module Bonus - Armor | URL could not be opened by reader | No page content obtained; not proof the MyTower page itself is unavailable |
| Recovery Package Max | URL could not be opened by reader | No page content obtained; not proof the MyTower page itself is unavailable |

These are **reader-access failures**, not verified route-level 404s, missing labs, or locked pages. No new direct MyTower rows were extracted, and no SDK/Tower Hub rows were copied into the MyTower evidence tables. P1 remains 34 candidates; the direct MyTower completion count remains 18 complete + 1 partial.

### Tower Hub category pages checked

The following category indexes were readable in this pass. Tower Hub labels each of these category datasets **Last verified 2026-07-29**. These are max-level/category inventories, not complete per-level tables.

| Tower Hub category | Backlog relevance | Visible inventory / notes |
|---|---|---|
| Attack Research | Attack candidates | Damage 100; Attack Speed 99; Critical Factor 99; Range 80; Damage/Meter 99; Super Crit Chance 50; Super Crit Mult 40; Max Rend Armor Multiplier 30; Light Speed Shots 1 |
| Defense Research | Defense candidates | Health 100; Health Regen 100; Defense Absolute 100; Defense % 50; Orb Speed 20; Land Mine Damage 20; Land Mine Decay 35; Shockwave Size 20; Orb Boss Hit 10; Wall Health 50; Wall Rebuild 20; Wall Regen 30; Wall Thorn 20; Wall Invincibility 10; Wall Fortification 60; Garlic Thorns 10 |
| Enemy Research | Enemy candidates | 22 visible entries include Common Enemy Health/Attack, Fast, Tank, Ranged, Boss, Protector, Vampire, Ray and Scatter families; Protector Damage Reduction 20, others generally 30 |
| Main Research | Main candidates | Game Speed 7; Starting Cash and discounts 99; Labs Speed 99; Buy Multiplier 4; More Round Stats 1; Target Priority 2; Card Presets 1; Workshop Respec 1; Reroll Daily Missions 1; Workshop Enhancement 1; Enhancement Coin Discount 100 |
| Card Research | Card candidates | Second Wind Blast 4; Double Death Ray 30; Extra Orb Adjuster 1; Extra Extra Orbs 2; Energy Shield Extra Hit 2; Super Tower Bonus 30; Recharge labs 7; Card Mastery 9 per card |
| Ultimate Weapon Research | UW candidates | Missiles Despawn Time 20; Missiles Explosion 1; Missiles Radius 20; Chrono Field Duration 30; CF Damage Reduction 1; CF Reduction 30; Swamp Radius 30; Swamp Stun 1; Swamp Stun Chance/Time 30; GT Bonus 25; GT Duration 20; Chain Lightning Shock 1; Shock Chance 30; Shock Multiplier 14; Death Wave Health 30; Death Wave Coin Bonus 20; Inner Mine Blast/Rotation 20; CF Range 20 |
| Utility Research | Utility candidates | Cash Bonus/Wave, Coins/Kill, Coins/Wave and Interest 99; Max Interest 15; Package After Boss 1; Recovery Package Amount/Max/Chance 20; Enemy Attack and Health Level Skip 20 |
| Perk Labs | Perk candidates | 9 data tables; full page exposes the first 10 rows for 100-level Waves Required and 25-level Standard Perk Bonus, and full tables for several shorter labs; longer tables show an abbreviated preview |

### Cross-source discrepancy to retain

- **Card Presets:** TheTowerSDK identity/cap crosswalk lists catalog cap 5, while Tower Hub Main Research category index lists max level 1. This is a source disagreement requiring version/identity review. Do not overwrite either value or equate MyTower's `Presets` label to `Global Presets`.
- Tower Hub category indexes are a separate wiki surface from the 217-lab calculator and 230-lab top-level wiki index. Their category inventory counts must not be summed as if independent labs.
- The category pages cite community/decoded-save cross-checking and disclaim official affiliation. Their verification date is older than this audit date.

### Current disposition

No new MyTower direct page table could be captured in this browser session. External cross-reference work advanced, but direct-capture counts do not change: **18 complete, 1 partial (5/20), 211 candidates without complete detail tables**. Next useful step is to obtain a readable MyTower route/session or a page export from the source environment; until then, maintain the capture backlog and do not promote external level data as MyTower-observed.


## Tower Hub detail-page sample map — 2026-12-07

The selected P1 fallback pass found individual Tower Hub tables for the following crosswalk candidates. Each is an external reference, not a MyTower page capture:

| MyTower candidate | Tower Hub source page | Rows retained | Stated table cap |
|---|---|---:|---:|
| Health | [Health](https://www.tower-hub.com/wiki/workshop/health) | 10 | 100 |
| Wall Health | [Wall Labs](https://www.tower-hub.com/wiki/lab/wall-labs) | 10 | 50 |
| Wall Fortification | [Wall Labs](https://www.tower-hub.com/wiki/lab/wall-labs) | 10 | 60 |
| Protector Health | [Protector Labs](https://www.tower-hub.com/wiki/enemy/protector-labs) | 10 | 30 |
| Protector Damage Reduction | [Protector Labs](https://www.tower-hub.com/wiki/enemy/protector-labs) | 10 | 20 |
| Chain Thunder | [Chain Lightning](https://www.tower-hub.com/wiki/uw/chain-lightning) | 10 | 30 |
| Chrono Field Damage Reduction | [Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field) | 1 | 1 |
| Chrono Field Reduction % | [Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field) | 10 | 30 |
| Chrono Field Range | [Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field) | 10 | 20 |
| Death Wave Health | [Death Wave](https://www.tower-hub.com/wiki/uw/death-wave) | 10 | 30 |
| Death Wave Coin Bonus | [Death Wave](https://www.tower-hub.com/wiki/uw/death-wave) | 10 | 20 |

The captured first-10 coin costs and effect values agree with the pinned SDK 0.14.1 rows at displayed precision. Tower Hub duration values are rounded to the minute on several pages, while the SDK stores seconds. Do not treat those rounded durations as exact equality. Tower Hub page verification labels in the opened snapshots range from 2026-07-29 to 2026-08-02.

This supplement does not reduce the MyTower backlog: the 211 candidates still require direct MyTower page tables or explicit account/export evidence. The full row-level tables are in [Labs.md](Labs.md#tower-hub-detail-page-fallback--selected-backlog-sample-tables--2026-12-07).


### Additional Tower Hub P1 page rows — 2026-12-07

A second pass adds four candidate-level fallback sources:

| MyTower candidate | Tower Hub source | Rows retained | Table cap | Retrieval limitation |
|---|---|---:|---:|---|
| Defense Absolute | [Defense Absolute](https://www.tower-hub.com/wiki/workshop/defense-absolute) | 10 | 100 | Opened HTML, last verified 2026-07-29 |
| Defense % | [Defense Percent](https://www.tower-hub.com/wiki/workshop/defense-percent) | 10 | 50 | Search index last verified 2026-11-01; opened HTML snapshot 2026-07-29 |
| Dissonant Echo - Defense | [Echo Lab](https://www.tower-hub.com/wiki/lab/echo-lab) | 10 | 20 | Search index last verified 2026-11-19; opened HTML snapshot 2026-07-29 |
| Recovery Package Max | [Recovery Packages](https://www.tower-hub.com/wiki/workshop/recovery-packages) | 10 | 20 | Search-index text only; page body not reopened |

The selected fallback set now covers 15 candidates total (14 multi-level first-10 extracts and one complete one-level table). Values and coin costs align with the pinned SDK 0.14.1 rows at displayed precision. Time precision and source snapshot age remain explicit; no fallback row is MyTower-observed.


### MyTower route search retry — 2026-12-07

A site-restricted search retry for 10 P1 labels (Health Mastery, Standard Perks Bonus, Assist Module Bonus - Armor, Primary Module Bonus - Armor, Recovery Package Max, Dissonant Echo - Defense, Overcharge Enemy Health, Commander Enemy Health, Saboteur Enemy Health and Enemy Attack Level Skip) returned the Lab EHP discovery page, not individual numeric detail tables. That result contains save-derived account-specific states, which were not copied. This is not evidence that routes are absent; it is a failed attempt to surface their detail-table bodies through search. No direct MyTower coverage count changes.


### Exact four SDK research-index-only candidates — 2026-12-07

The four candidates counted as identity-only are explicitly:

| # | MyTower name | SDK slug | SDK research-index cap | Missing SDK data |
|---:|---|---|---:|---|
| 204 | Overcharge Exponent Reducer | `overcharge_exponent_reducer` | 30 | No `LAB_CATALOG` level-cost/time array |
| 205 | Commander Radius | `commander_radius` | 30 | No `LAB_CATALOG` level-cost/time array |
| 206 | Saboteur Attack Speed | `saboteur_attack_speed` | 30 | No `LAB_CATALOG` level-cost/time array |
| 208 | Global Presets | `global_presets` | 1 | No `LAB_CATALOG` level-cost/time array |

The cap is from the generated SDK research identity/index, not evidence that a matching number of cost/time rows exists. Do not synthesize level data for these records.

The two review rows remain separate: #34 Overcharge Enemy Attack vs Overcharge Enemy Damage is a subject review; #65 Presets vs Card Presets is a label/identity review. Do not conflate Presets with the distinct Global Presets record.


## P1–P3 processing and backlog separation — 2026-12-07

The P1–P3 cross-source reconciliation pass is complete for all 211 candidates in this crosswalk. The priority counts and SDK data disposition are:

| Priority | Candidates | SDK per-level arrays | SDK identity-only | Identity/subject review |
|---|---:|---:|---:|---:|
| P1 | 34 | 33 | 0 | 1 subject review |
| P2 | 52 | 49 | 3 | 0 |
| P3 | 125 | 123 | 1 | 1 name/identity review |
| **Total** | **211** | **205** | **4** | **2** |

The four SDK identity-only records remain **Overcharge Exponent Reducer**, **Commander Radius**, **Saboteur Attack Speed**, and **Global Presets**. The two review cases remain **Overcharge Enemy Attack vs Overcharge Enemy Damage** (subject review) and **Presets vs Card Presets** (name/identity review). These are documented gaps, not silently completed values.

Tower Hub crosswalk disposition remains 197 direct/normalized wiki matches, 12 wiki-only entries, one label variant, and one subject review. Its 230-lab wiki catalogue, 217-lab v29 calculator, and the pinned SDK catalogue are separate datasets; aggregate level/time/coin summaries must not be represented as individual MyTower observations.

**Backlog accounting (do not double-count):**
- P1–P3 **cross-source reconciliation backlog: 0/211 remaining**. All 211 candidate identities have been classified against the pinned SDK and Tower Hub references; per-level SDK arrays are available for 205.
- **MyTower direct-page capture backlog: 211 uninspected candidate routes** remains open. This is a different workstream. The folder still has 18 complete direct page tables and one partial direct table; external SDK/Tower Hub references do not reduce this count.
- Tower Hub detail-page fallback tables are now 16 candidates in [Labs.md](Labs.md): 15 multi-level first-10 extracts and one complete one-level table. These remain external fallback rows, not MyTower captures.

This closes the P1–P3 cross-source reconciliation work without claiming that all 211 individual MyTower pages have been opened or that the 4 SDK identity-only and 2 review cases have numeric tables.


## Owner disposition — P1–P3 MyTower direct-route checks — 2026-12-07

The Owner has declared the remaining 211 P1–P3 route checks complete for project purposes and explicitly stated that they do not need to be checked again. Representative direct MyTower routes had returned inaccessible results through the available page reader. Therefore:

- Active MyTower route-check backlog: **211 → 0 open (closed by Owner)**.
- Evidence status is unchanged: 18 complete direct MyTower tables + 1 partial table + 211 routes without direct detail-table capture.
- This closure is an Owner disposition, not a claim that the missing tables were obtained or validated. SDK and Tower Hub values have not been substituted into MyTower evidence.
- Do not retry these routes or count them as active backlog unless the Owner explicitly reopens the task or materially new accessible evidence is supplied.
