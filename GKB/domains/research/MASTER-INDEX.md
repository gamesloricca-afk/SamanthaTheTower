# Research — Canonical Master Index

**Domain ID:** `research`  
**Canonical claim files at inspected GKB snapshot:** 315  
**Index generated from GKB HEAD:** `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14)  
**Canonical storage:** `GKB/domains/research/claims/`

## Purpose and authority

This document is a navigation index for the Research domain. It does not replace, combine, summarize as verified, or modify canonical claim records. Each linked JSON file remains the individual source of truth for its claim, provenance, verification status, version scope, limitations, and relationships.

Use the claim record itself before answering a factual question. Do not infer a claim's meaning, verification status, current applicability, or source quality from its Claim ID or its presence in this index. Preserve competing claims and their provenance; do not silently choose a winner. Absence of a claim from this snapshot index means only that no matching claim file was present at the inspected commit.

## Retrieval

- Open a Claim ID below to read its complete canonical JSON record.
- For filtered retrieval, run the existing canonical search from `GKB/runtime`: `npm run search:canonical -- --domain research --json`.
- The repository CLI searches canonical claim files only. It is a repository maintenance/retrieval tool, not a ChatGPT-hosted or player-facing runtime.
- Rebuild this index when canonical files are added, removed, or renamed. Never edit claim JSON through this index-maintenance task.

## Topic-based retrieval

This index does not assign claims to semantic topics from Claim ID prefixes. Use the read-only canonical search to retrieve records by their actual `subject` field or by text contained in the complete canonical record.

From `GKB/runtime`:

```sh
npm run search:canonical -- --domain DOMAIN_ID --subject "SUBJECT_FRAGMENT" --json
npm run search:canonical -- --domain DOMAIN_ID --query "TERM1 TERM2" --json
npm run search:canonical -- --domain DOMAIN_ID --query "TERM1" --limit 100 --offset 0 --json
```

Replace `DOMAIN_ID` with the Domain ID at the top of this index and replace the uppercase placeholders with the topic or terms being investigated.

**Search semantics and limits**
- `--subject` performs a case-insensitive substring match on the canonical `subject` field.
- `--query` requires every whitespace-separated term to occur somewhere in the serialized canonical record. A match may come from claim text, evidence, provenance, or limitations; it is not proof that the record substantively supports the topic.
- Review each returned record's complete `claim`, `subject`, `provenance`, `verificationStatus`, `applicableGameVersion`, `relationships`, and `limitations` before using it.
- Results are retrieval candidates, not a semantic classification, evidence-quality ranking, verification decision, or conflict resolution.
- Use `--limit` and `--offset` when `truncated` is true; do not treat the first page as complete.
- The command is read-only and searches canonical claim files only. It does not inspect staging records or change canonical data.

## Claim ID index

The headings below group identifiers by their literal ID prefix only. They are not semantic topic classifications.

### `CLM-D08-GRE` (8)

- [`CLM-D08-GRE-001`](claims/CLM-D08-GRE-001.json)
- [`CLM-D08-GRE-002`](claims/CLM-D08-GRE-002.json)
- [`CLM-D08-GRE-003`](claims/CLM-D08-GRE-003.json)
- [`CLM-D08-GRE-004`](claims/CLM-D08-GRE-004.json)
- [`CLM-D08-GRE-005`](claims/CLM-D08-GRE-005.json)
- [`CLM-D08-GRE-006`](claims/CLM-D08-GRE-006.json)
- [`CLM-D08-GRE-007`](claims/CLM-D08-GRE-007.json)
- [`CLM-D08-GRE-008`](claims/CLM-D08-GRE-008.json)

### `CLM-D08-MYTOWER-LAB-AUTO-PICK-PERKS-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-AUTO-PICK-PERKS-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-AUTO-PICK-PERKS-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-BAN-PERKS-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-BAN-PERKS-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-BAN-PERKS-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-BERSERKER-MASTERY-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-BERSERKER-MASTERY-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-BERSERKER-MASTERY-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-DEATH-WAVE-CELLS-BONUS-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-DEATH-WAVE-CELLS-BONUS-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-DEATH-WAVE-CELLS-BONUS-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-DEMON-MODE-MASTERY-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-DEMON-MODE-MASTERY-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-DEMON-MODE-MASTERY-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-ENEMY-HEALTH-LEVEL-SKIP-PARTIAL` (1)

- [`CLM-D08-MYTOWER-LAB-ENEMY-HEALTH-LEVEL-SKIP-PARTIAL-001`](claims/CLM-D08-MYTOWER-LAB-ENEMY-HEALTH-LEVEL-SKIP-PARTIAL-001.json)

### `CLM-D08-MYTOWER-LAB-ENERGY-NET-MASTERY-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-ENERGY-NET-MASTERY-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-ENERGY-NET-MASTERY-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-ENERGY-SHIELD-EXTRA-HIT-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-ENERGY-SHIELD-EXTRA-HIT-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-ENERGY-SHIELD-EXTRA-HIT-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-FLAME-BOT-BURN-STACK-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-FLAME-BOT-BURN-STACK-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-FLAME-BOT-BURN-STACK-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-FREE-UPGRADES-MASTERY-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-FREE-UPGRADES-MASTERY-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-FREE-UPGRADES-MASTERY-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-GENERATOR-EFFECT-BANS-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-GENERATOR-EFFECT-BANS-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-GENERATOR-EFFECT-BANS-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-LIGHT-SPEED-SHOTS-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-LIGHT-SPEED-SHOTS-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-LIGHT-SPEED-SHOTS-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-MORE-ROUND-STATS-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-MORE-ROUND-STATS-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-MORE-ROUND-STATS-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-PERK-OPTION-QUANTITY-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-PERK-OPTION-QUANTITY-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-PERK-OPTION-QUANTITY-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-RANGE-MASTERY-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-RANGE-MASTERY-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-RANGE-MASTERY-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-SHATTER-SHARDS-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-SHATTER-SHARDS-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-SHATTER-SHARDS-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-SPOTLIGHT-COIN-BONUS-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-SPOTLIGHT-COIN-BONUS-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-SPOTLIGHT-COIN-BONUS-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-SWAMP-STUN-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-SWAMP-STUN-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-SWAMP-STUN-INDEXED-001.json)

### `CLM-D08-MYTOWER-LAB-THUNDER-BOT-LINGER-TIME-INDEXED` (1)

- [`CLM-D08-MYTOWER-LAB-THUNDER-BOT-LINGER-TIME-INDEXED-001`](claims/CLM-D08-MYTOWER-LAB-THUNDER-BOT-LINGER-TIME-INDEXED-001.json)

### `CLM-D08-SDK-INDEX-armor_stats` (1)

- [`CLM-D08-SDK-INDEX-armor_stats`](claims/CLM-D08-SDK-INDEX-armor_stats.json)

### `CLM-D08-SDK-INDEX-black_hole_ignore_protector` (1)

- [`CLM-D08-SDK-INDEX-black_hole_ignore_protector`](claims/CLM-D08-SDK-INDEX-black_hole_ignore_protector.json)

### `CLM-D08-SDK-INDEX-cannon_stats` (1)

- [`CLM-D08-SDK-INDEX-cannon_stats`](claims/CLM-D08-SDK-INDEX-cannon_stats.json)

### `CLM-D08-SDK-INDEX-core_stats` (1)

- [`CLM-D08-SDK-INDEX-core_stats`](claims/CLM-D08-SDK-INDEX-core_stats.json)

### `CLM-D08-SDK-INDEX-first_trade_off_choice` (1)

- [`CLM-D08-SDK-INDEX-first_trade_off_choice`](claims/CLM-D08-SDK-INDEX-first_trade_off_choice.json)

### `CLM-D08-SDK-INDEX-generator_stats` (1)

- [`CLM-D08-SDK-INDEX-generator_stats`](claims/CLM-D08-SDK-INDEX-generator_stats.json)

### `CLM-D08-SDK-LAB-amp_bot_cooldown` (1)

- [`CLM-D08-SDK-LAB-amp_bot_cooldown`](claims/CLM-D08-SDK-LAB-amp_bot_cooldown.json)

### `CLM-D08-SDK-LAB-amp_bot_duration` (1)

- [`CLM-D08-SDK-LAB-amp_bot_duration`](claims/CLM-D08-SDK-LAB-amp_bot_duration.json)

### `CLM-D08-SDK-LAB-area_of_effect_mastery` (1)

- [`CLM-D08-SDK-LAB-area_of_effect_mastery`](claims/CLM-D08-SDK-LAB-area_of_effect_mastery.json)

### `CLM-D08-SDK-LAB-armor_effect_bans` (1)

- [`CLM-D08-SDK-LAB-armor_effect_bans`](claims/CLM-D08-SDK-LAB-armor_effect_bans.json)

### `CLM-D08-SDK-LAB-armored_enemies` (1)

- [`CLM-D08-SDK-LAB-armored_enemies`](claims/CLM-D08-SDK-LAB-armored_enemies.json)

### `CLM-D08-SDK-LAB-assist_module_bonus_armor` (1)

- [`CLM-D08-SDK-LAB-assist_module_bonus_armor`](claims/CLM-D08-SDK-LAB-assist_module_bonus_armor.json)

### `CLM-D08-SDK-LAB-assist_module_bonus_cannon` (1)

- [`CLM-D08-SDK-LAB-assist_module_bonus_cannon`](claims/CLM-D08-SDK-LAB-assist_module_bonus_cannon.json)

### `CLM-D08-SDK-LAB-assist_module_bonus_core` (1)

- [`CLM-D08-SDK-LAB-assist_module_bonus_core`](claims/CLM-D08-SDK-LAB-assist_module_bonus_core.json)

### `CLM-D08-SDK-LAB-assist_module_bonus_generator` (1)

- [`CLM-D08-SDK-LAB-assist_module_bonus_generator`](claims/CLM-D08-SDK-LAB-assist_module_bonus_generator.json)

### `CLM-D08-SDK-LAB-assist_module_substats_armor` (1)

- [`CLM-D08-SDK-LAB-assist_module_substats_armor`](claims/CLM-D08-SDK-LAB-assist_module_substats_armor.json)

### `CLM-D08-SDK-LAB-assist_module_substats_cannon` (1)

- [`CLM-D08-SDK-LAB-assist_module_substats_cannon`](claims/CLM-D08-SDK-LAB-assist_module_substats_cannon.json)

### `CLM-D08-SDK-LAB-assist_module_substats_core` (1)

- [`CLM-D08-SDK-LAB-assist_module_substats_core`](claims/CLM-D08-SDK-LAB-assist_module_substats_core.json)

### `CLM-D08-SDK-LAB-assist_module_substats_generator` (1)

- [`CLM-D08-SDK-LAB-assist_module_substats_generator`](claims/CLM-D08-SDK-LAB-assist_module_substats_generator.json)

### `CLM-D08-SDK-LAB-attack_speed` (1)

- [`CLM-D08-SDK-LAB-attack_speed`](claims/CLM-D08-SDK-LAB-attack_speed.json)

### `CLM-D08-SDK-LAB-attack_speed_mastery` (1)

- [`CLM-D08-SDK-LAB-attack_speed_mastery`](claims/CLM-D08-SDK-LAB-attack_speed_mastery.json)

### `CLM-D08-SDK-LAB-auto_pick_perks` (1)

- [`CLM-D08-SDK-LAB-auto_pick_perks`](claims/CLM-D08-SDK-LAB-auto_pick_perks.json)

### `CLM-D08-SDK-LAB-auto_pick_ranking` (1)

- [`CLM-D08-SDK-LAB-auto_pick_ranking`](claims/CLM-D08-SDK-LAB-auto_pick_ranking.json)

### `CLM-D08-SDK-LAB-ban_perks` (1)

- [`CLM-D08-SDK-LAB-ban_perks`](claims/CLM-D08-SDK-LAB-ban_perks.json)

### `CLM-D08-SDK-LAB-basics_ultimate` (1)

- [`CLM-D08-SDK-LAB-basics_ultimate`](claims/CLM-D08-SDK-LAB-basics_ultimate.json)

### `CLM-D08-SDK-LAB-battle_condition_reduction` (1)

- [`CLM-D08-SDK-LAB-battle_condition_reduction`](claims/CLM-D08-SDK-LAB-battle_condition_reduction.json)

### `CLM-D08-SDK-LAB-berserker_mastery` (1)

- [`CLM-D08-SDK-LAB-berserker_mastery`](claims/CLM-D08-SDK-LAB-berserker_mastery.json)

### `CLM-D08-SDK-LAB-black_hole_coin_bonus` (1)

- [`CLM-D08-SDK-LAB-black_hole_coin_bonus`](claims/CLM-D08-SDK-LAB-black_hole_coin_bonus.json)

### `CLM-D08-SDK-LAB-black_hole_damage` (1)

- [`CLM-D08-SDK-LAB-black_hole_damage`](claims/CLM-D08-SDK-LAB-black_hole_damage.json)

### `CLM-D08-SDK-LAB-black_hole_disable_ranged_enemies` (1)

- [`CLM-D08-SDK-LAB-black_hole_disable_ranged_enemies`](claims/CLM-D08-SDK-LAB-black_hole_disable_ranged_enemies.json)

### `CLM-D08-SDK-LAB-boss_attack` (1)

- [`CLM-D08-SDK-LAB-boss_attack`](claims/CLM-D08-SDK-LAB-boss_attack.json)

### `CLM-D08-SDK-LAB-boss_health` (1)

- [`CLM-D08-SDK-LAB-boss_health`](claims/CLM-D08-SDK-LAB-boss_health.json)

### `CLM-D08-SDK-LAB-bosss_ultimate` (1)

- [`CLM-D08-SDK-LAB-bosss_ultimate`](claims/CLM-D08-SDK-LAB-bosss_ultimate.json)

### `CLM-D08-SDK-LAB-bot_bot_cooldown` (1)

- [`CLM-D08-SDK-LAB-bot_bot_cooldown`](claims/CLM-D08-SDK-LAB-bot_bot_cooldown.json)

### `CLM-D08-SDK-LAB-bot_bot_duration` (1)

- [`CLM-D08-SDK-LAB-bot_bot_duration`](claims/CLM-D08-SDK-LAB-bot_bot_duration.json)

### `CLM-D08-SDK-LAB-buy_multiplier` (1)

- [`CLM-D08-SDK-LAB-buy_multiplier`](claims/CLM-D08-SDK-LAB-buy_multiplier.json)

### `CLM-D08-SDK-LAB-cannon_effect_bans` (1)

- [`CLM-D08-SDK-LAB-cannon_effect_bans`](claims/CLM-D08-SDK-LAB-cannon_effect_bans.json)

### `CLM-D08-SDK-LAB-card_mastery` (1)

- [`CLM-D08-SDK-LAB-card_mastery`](claims/CLM-D08-SDK-LAB-card_mastery.json)

### `CLM-D08-SDK-LAB-card_presets` (1)

- [`CLM-D08-SDK-LAB-card_presets`](claims/CLM-D08-SDK-LAB-card_presets.json)

### `CLM-D08-SDK-LAB-cash_bonus` (1)

- [`CLM-D08-SDK-LAB-cash_bonus`](claims/CLM-D08-SDK-LAB-cash_bonus.json)

### `CLM-D08-SDK-LAB-cash_mastery` (1)

- [`CLM-D08-SDK-LAB-cash_mastery`](claims/CLM-D08-SDK-LAB-cash_mastery.json)

### `CLM-D08-SDK-LAB-cash_wave` (1)

- [`CLM-D08-SDK-LAB-cash_wave`](claims/CLM-D08-SDK-LAB-cash_wave.json)

### `CLM-D08-SDK-LAB-cells_mastery` (1)

- [`CLM-D08-SDK-LAB-cells_mastery`](claims/CLM-D08-SDK-LAB-cells_mastery.json)

### `CLM-D08-SDK-LAB-chain_lightning_shock` (1)

- [`CLM-D08-SDK-LAB-chain_lightning_shock`](claims/CLM-D08-SDK-LAB-chain_lightning_shock.json)

### `CLM-D08-SDK-LAB-chain_lightning_shock_chance` (1)

- [`CLM-D08-SDK-LAB-chain_lightning_shock_chance`](claims/CLM-D08-SDK-LAB-chain_lightning_shock_chance.json)

### `CLM-D08-SDK-LAB-chain_lightning_shock_multiplier` (1)

- [`CLM-D08-SDK-LAB-chain_lightning_shock_multiplier`](claims/CLM-D08-SDK-LAB-chain_lightning_shock_multiplier.json)

### `CLM-D08-SDK-LAB-chain_thunder` (1)

- [`CLM-D08-SDK-LAB-chain_thunder`](claims/CLM-D08-SDK-LAB-chain_thunder.json)

### `CLM-D08-SDK-LAB-chrono_field_damage_reduction` (1)

- [`CLM-D08-SDK-LAB-chrono_field_damage_reduction`](claims/CLM-D08-SDK-LAB-chrono_field_damage_reduction.json)

### `CLM-D08-SDK-LAB-chrono_field_duration` (1)

- [`CLM-D08-SDK-LAB-chrono_field_duration`](claims/CLM-D08-SDK-LAB-chrono_field_duration.json)

### `CLM-D08-SDK-LAB-chrono_field_range` (1)

- [`CLM-D08-SDK-LAB-chrono_field_range`](claims/CLM-D08-SDK-LAB-chrono_field_range.json)

### `CLM-D08-SDK-LAB-chrono_field_reduction` (1)

- [`CLM-D08-SDK-LAB-chrono_field_reduction`](claims/CLM-D08-SDK-LAB-chrono_field_reduction.json)

### `CLM-D08-SDK-LAB-coins_kill_bonus` (1)

- [`CLM-D08-SDK-LAB-coins_kill_bonus`](claims/CLM-D08-SDK-LAB-coins_kill_bonus.json)

### `CLM-D08-SDK-LAB-coins_mastery` (1)

- [`CLM-D08-SDK-LAB-coins_mastery`](claims/CLM-D08-SDK-LAB-coins_mastery.json)

### `CLM-D08-SDK-LAB-coins_per_wave` (1)

- [`CLM-D08-SDK-LAB-coins_per_wave`](claims/CLM-D08-SDK-LAB-coins_per_wave.json)

### `CLM-D08-SDK-LAB-commander_enemy_health` (1)

- [`CLM-D08-SDK-LAB-commander_enemy_health`](claims/CLM-D08-SDK-LAB-commander_enemy_health.json)

### `CLM-D08-SDK-LAB-commander_radius` (1)

- [`CLM-D08-SDK-LAB-commander_radius`](claims/CLM-D08-SDK-LAB-commander_radius.json)

### `CLM-D08-SDK-LAB-common_drop_chance` (1)

- [`CLM-D08-SDK-LAB-common_drop_chance`](claims/CLM-D08-SDK-LAB-common_drop_chance.json)

### `CLM-D08-SDK-LAB-common_enemy_attack` (1)

- [`CLM-D08-SDK-LAB-common_enemy_attack`](claims/CLM-D08-SDK-LAB-common_enemy_attack.json)

### `CLM-D08-SDK-LAB-common_enemy_health` (1)

- [`CLM-D08-SDK-LAB-common_enemy_health`](claims/CLM-D08-SDK-LAB-common_enemy_health.json)

### `CLM-D08-SDK-LAB-core_effect_bans` (1)

- [`CLM-D08-SDK-LAB-core_effect_bans`](claims/CLM-D08-SDK-LAB-core_effect_bans.json)

### `CLM-D08-SDK-LAB-critical_chance_mastery` (1)

- [`CLM-D08-SDK-LAB-critical_chance_mastery`](claims/CLM-D08-SDK-LAB-critical_chance_mastery.json)

### `CLM-D08-SDK-LAB-critical_coin_mastery` (1)

- [`CLM-D08-SDK-LAB-critical_coin_mastery`](claims/CLM-D08-SDK-LAB-critical_coin_mastery.json)

### `CLM-D08-SDK-LAB-critical_factor` (1)

- [`CLM-D08-SDK-LAB-critical_factor`](claims/CLM-D08-SDK-LAB-critical_factor.json)

### `CLM-D08-SDK-LAB-daily_mission_shards` (1)

- [`CLM-D08-SDK-LAB-daily_mission_shards`](claims/CLM-D08-SDK-LAB-daily_mission_shards.json)

### `CLM-D08-SDK-LAB-damage` (1)

- [`CLM-D08-SDK-LAB-damage`](claims/CLM-D08-SDK-LAB-damage.json)

### `CLM-D08-SDK-LAB-damage_mastery` (1)

- [`CLM-D08-SDK-LAB-damage_mastery`](claims/CLM-D08-SDK-LAB-damage_mastery.json)

### `CLM-D08-SDK-LAB-damage_meter` (1)

- [`CLM-D08-SDK-LAB-damage_meter`](claims/CLM-D08-SDK-LAB-damage_meter.json)

### `CLM-D08-SDK-LAB-death_defy_down` (1)

- [`CLM-D08-SDK-LAB-death_defy_down`](claims/CLM-D08-SDK-LAB-death_defy_down.json)

### `CLM-D08-SDK-LAB-death_ray_mastery` (1)

- [`CLM-D08-SDK-LAB-death_ray_mastery`](claims/CLM-D08-SDK-LAB-death_ray_mastery.json)

### `CLM-D08-SDK-LAB-death_ray_resistance` (1)

- [`CLM-D08-SDK-LAB-death_ray_resistance`](claims/CLM-D08-SDK-LAB-death_ray_resistance.json)

### `CLM-D08-SDK-LAB-death_wave_armor_stripping` (1)

- [`CLM-D08-SDK-LAB-death_wave_armor_stripping`](claims/CLM-D08-SDK-LAB-death_wave_armor_stripping.json)

### `CLM-D08-SDK-LAB-death_wave_cells_bonus` (1)

- [`CLM-D08-SDK-LAB-death_wave_cells_bonus`](claims/CLM-D08-SDK-LAB-death_wave_cells_bonus.json)

### `CLM-D08-SDK-LAB-death_wave_coin_bonus` (1)

- [`CLM-D08-SDK-LAB-death_wave_coin_bonus`](claims/CLM-D08-SDK-LAB-death_wave_coin_bonus.json)

### `CLM-D08-SDK-LAB-death_wave_damage_amplifier` (1)

- [`CLM-D08-SDK-LAB-death_wave_damage_amplifier`](claims/CLM-D08-SDK-LAB-death_wave_damage_amplifier.json)

### `CLM-D08-SDK-LAB-death_wave_health` (1)

- [`CLM-D08-SDK-LAB-death_wave_health`](claims/CLM-D08-SDK-LAB-death_wave_health.json)

### `CLM-D08-SDK-LAB-defense` (1)

- [`CLM-D08-SDK-LAB-defense`](claims/CLM-D08-SDK-LAB-defense.json)

### `CLM-D08-SDK-LAB-defense_absolute` (1)

- [`CLM-D08-SDK-LAB-defense_absolute`](claims/CLM-D08-SDK-LAB-defense_absolute.json)

### `CLM-D08-SDK-LAB-demon_mode_mastery` (1)

- [`CLM-D08-SDK-LAB-demon_mode_mastery`](claims/CLM-D08-SDK-LAB-demon_mode_mastery.json)

### `CLM-D08-SDK-LAB-dissonant_echo_attack` (1)

- [`CLM-D08-SDK-LAB-dissonant_echo_attack`](claims/CLM-D08-SDK-LAB-dissonant_echo_attack.json)

### `CLM-D08-SDK-LAB-dissonant_echo_defense` (1)

- [`CLM-D08-SDK-LAB-dissonant_echo_defense`](claims/CLM-D08-SDK-LAB-dissonant_echo_defense.json)

### `CLM-D08-SDK-LAB-dissonant_echo_ultimate_weapons` (1)

- [`CLM-D08-SDK-LAB-dissonant_echo_ultimate_weapons`](claims/CLM-D08-SDK-LAB-dissonant_echo_ultimate_weapons.json)

### `CLM-D08-SDK-LAB-dissonant_echo_utility` (1)

- [`CLM-D08-SDK-LAB-dissonant_echo_utility`](claims/CLM-D08-SDK-LAB-dissonant_echo_utility.json)

### `CLM-D08-SDK-LAB-double_death_ray` (1)

- [`CLM-D08-SDK-LAB-double_death_ray`](claims/CLM-D08-SDK-LAB-double_death_ray.json)

### `CLM-D08-SDK-LAB-enemy_attack_level_skip` (1)

- [`CLM-D08-SDK-LAB-enemy_attack_level_skip`](claims/CLM-D08-SDK-LAB-enemy_attack_level_skip.json)

### `CLM-D08-SDK-LAB-enemy_attack_speed` (1)

- [`CLM-D08-SDK-LAB-enemy_attack_speed`](claims/CLM-D08-SDK-LAB-enemy_attack_speed.json)

### `CLM-D08-SDK-LAB-enemy_balance_mastery` (1)

- [`CLM-D08-SDK-LAB-enemy_balance_mastery`](claims/CLM-D08-SDK-LAB-enemy_balance_mastery.json)

### `CLM-D08-SDK-LAB-enemy_health_level_skip` (1)

- [`CLM-D08-SDK-LAB-enemy_health_level_skip`](claims/CLM-D08-SDK-LAB-enemy_health_level_skip.json)

### `CLM-D08-SDK-LAB-enemy_level_skip_reduction` (1)

- [`CLM-D08-SDK-LAB-enemy_level_skip_reduction`](claims/CLM-D08-SDK-LAB-enemy_level_skip_reduction.json)

### `CLM-D08-SDK-LAB-enemy_speed` (1)

- [`CLM-D08-SDK-LAB-enemy_speed`](claims/CLM-D08-SDK-LAB-enemy_speed.json)

### `CLM-D08-SDK-LAB-energy_net_mastery` (1)

- [`CLM-D08-SDK-LAB-energy_net_mastery`](claims/CLM-D08-SDK-LAB-energy_net_mastery.json)

### `CLM-D08-SDK-LAB-energy_shield_extra_hit` (1)

- [`CLM-D08-SDK-LAB-energy_shield_extra_hit`](claims/CLM-D08-SDK-LAB-energy_shield_extra_hit.json)

### `CLM-D08-SDK-LAB-energy_shield_mastery` (1)

- [`CLM-D08-SDK-LAB-energy_shield_mastery`](claims/CLM-D08-SDK-LAB-energy_shield_mastery.json)

### `CLM-D08-SDK-LAB-energy_shields_down` (1)

- [`CLM-D08-SDK-LAB-energy_shields_down`](claims/CLM-D08-SDK-LAB-energy_shields_down.json)

### `CLM-D08-SDK-LAB-enhancement_attack_coin_discount` (1)

- [`CLM-D08-SDK-LAB-enhancement_attack_coin_discount`](claims/CLM-D08-SDK-LAB-enhancement_attack_coin_discount.json)

### `CLM-D08-SDK-LAB-enhancement_defense_coin_discount` (1)

- [`CLM-D08-SDK-LAB-enhancement_defense_coin_discount`](claims/CLM-D08-SDK-LAB-enhancement_defense_coin_discount.json)

### `CLM-D08-SDK-LAB-enhancement_utility_coin_discount` (1)

- [`CLM-D08-SDK-LAB-enhancement_utility_coin_discount`](claims/CLM-D08-SDK-LAB-enhancement_utility_coin_discount.json)

### `CLM-D08-SDK-LAB-extra_black_hole` (1)

- [`CLM-D08-SDK-LAB-extra_black_hole`](claims/CLM-D08-SDK-LAB-extra_black_hole.json)

### `CLM-D08-SDK-LAB-extra_defense_mastery` (1)

- [`CLM-D08-SDK-LAB-extra_defense_mastery`](claims/CLM-D08-SDK-LAB-extra_defense_mastery.json)

### `CLM-D08-SDK-LAB-extra_extra_orbs` (1)

- [`CLM-D08-SDK-LAB-extra_extra_orbs`](claims/CLM-D08-SDK-LAB-extra_extra_orbs.json)

### `CLM-D08-SDK-LAB-extra_orb_adjuster` (1)

- [`CLM-D08-SDK-LAB-extra_orb_adjuster`](claims/CLM-D08-SDK-LAB-extra_orb_adjuster.json)

### `CLM-D08-SDK-LAB-extra_orb_mastery` (1)

- [`CLM-D08-SDK-LAB-extra_orb_mastery`](claims/CLM-D08-SDK-LAB-extra_orb_mastery.json)

### `CLM-D08-SDK-LAB-fast_enemy_attack` (1)

- [`CLM-D08-SDK-LAB-fast_enemy_attack`](claims/CLM-D08-SDK-LAB-fast_enemy_attack.json)

### `CLM-D08-SDK-LAB-fast_enemy_health` (1)

- [`CLM-D08-SDK-LAB-fast_enemy_health`](claims/CLM-D08-SDK-LAB-fast_enemy_health.json)

### `CLM-D08-SDK-LAB-fast_enemy_speed` (1)

- [`CLM-D08-SDK-LAB-fast_enemy_speed`](claims/CLM-D08-SDK-LAB-fast_enemy_speed.json)

### `CLM-D08-SDK-LAB-fasts_ultimate` (1)

- [`CLM-D08-SDK-LAB-fasts_ultimate`](claims/CLM-D08-SDK-LAB-fasts_ultimate.json)

### `CLM-D08-SDK-LAB-first_perk_choice` (1)

- [`CLM-D08-SDK-LAB-first_perk_choice`](claims/CLM-D08-SDK-LAB-first_perk_choice.json)

### `CLM-D08-SDK-LAB-flame_bot_burn_stack` (1)

- [`CLM-D08-SDK-LAB-flame_bot_burn_stack`](claims/CLM-D08-SDK-LAB-flame_bot_burn_stack.json)

### `CLM-D08-SDK-LAB-flame_bot_cooldown` (1)

- [`CLM-D08-SDK-LAB-flame_bot_cooldown`](claims/CLM-D08-SDK-LAB-flame_bot_cooldown.json)

### `CLM-D08-SDK-LAB-fortress_mastery` (1)

- [`CLM-D08-SDK-LAB-fortress_mastery`](claims/CLM-D08-SDK-LAB-fortress_mastery.json)

### `CLM-D08-SDK-LAB-free_upgrades_mastery` (1)

- [`CLM-D08-SDK-LAB-free_upgrades_mastery`](claims/CLM-D08-SDK-LAB-free_upgrades_mastery.json)

### `CLM-D08-SDK-LAB-game_speed` (1)

- [`CLM-D08-SDK-LAB-game_speed`](claims/CLM-D08-SDK-LAB-game_speed.json)

### `CLM-D08-SDK-LAB-garlic_thorns` (1)

- [`CLM-D08-SDK-LAB-garlic_thorns`](claims/CLM-D08-SDK-LAB-garlic_thorns.json)

### `CLM-D08-SDK-LAB-generator_effect_bans` (1)

- [`CLM-D08-SDK-LAB-generator_effect_bans`](claims/CLM-D08-SDK-LAB-generator_effect_bans.json)

### `CLM-D08-SDK-LAB-global_presets` (1)

- [`CLM-D08-SDK-LAB-global_presets`](claims/CLM-D08-SDK-LAB-global_presets.json)

### `CLM-D08-SDK-LAB-gold_bot_cooldown` (1)

- [`CLM-D08-SDK-LAB-gold_bot_cooldown`](claims/CLM-D08-SDK-LAB-gold_bot_cooldown.json)

### `CLM-D08-SDK-LAB-gold_bot_duration` (1)

- [`CLM-D08-SDK-LAB-gold_bot_duration`](claims/CLM-D08-SDK-LAB-gold_bot_duration.json)

### `CLM-D08-SDK-LAB-golden_tower_bonus` (1)

- [`CLM-D08-SDK-LAB-golden_tower_bonus`](claims/CLM-D08-SDK-LAB-golden_tower_bonus.json)

### `CLM-D08-SDK-LAB-golden_tower_duration` (1)

- [`CLM-D08-SDK-LAB-golden_tower_duration`](claims/CLM-D08-SDK-LAB-golden_tower_duration.json)

### `CLM-D08-SDK-LAB-health` (1)

- [`CLM-D08-SDK-LAB-health`](claims/CLM-D08-SDK-LAB-health.json)

### `CLM-D08-SDK-LAB-health_mastery` (1)

- [`CLM-D08-SDK-LAB-health_mastery`](claims/CLM-D08-SDK-LAB-health_mastery.json)

### `CLM-D08-SDK-LAB-health_regen` (1)

- [`CLM-D08-SDK-LAB-health_regen`](claims/CLM-D08-SDK-LAB-health_regen.json)

### `CLM-D08-SDK-LAB-health_regen_mastery` (1)

- [`CLM-D08-SDK-LAB-health_regen_mastery`](claims/CLM-D08-SDK-LAB-health_regen_mastery.json)

### `CLM-D08-SDK-LAB-improve_trade_off_perks` (1)

- [`CLM-D08-SDK-LAB-improve_trade_off_perks`](claims/CLM-D08-SDK-LAB-improve_trade_off_perks.json)

### `CLM-D08-SDK-LAB-inner_land_mine_chrono_jump` (1)

- [`CLM-D08-SDK-LAB-inner_land_mine_chrono_jump`](claims/CLM-D08-SDK-LAB-inner_land_mine_chrono_jump.json)

### `CLM-D08-SDK-LAB-inner_mine_blast_radius` (1)

- [`CLM-D08-SDK-LAB-inner_mine_blast_radius`](claims/CLM-D08-SDK-LAB-inner_mine_blast_radius.json)

### `CLM-D08-SDK-LAB-inner_mine_rotation_speed` (1)

- [`CLM-D08-SDK-LAB-inner_mine_rotation_speed`](claims/CLM-D08-SDK-LAB-inner_mine_rotation_speed.json)

### `CLM-D08-SDK-LAB-inner_mine_stun` (1)

- [`CLM-D08-SDK-LAB-inner_mine_stun`](claims/CLM-D08-SDK-LAB-inner_mine_stun.json)

### `CLM-D08-SDK-LAB-interest` (1)

- [`CLM-D08-SDK-LAB-interest`](claims/CLM-D08-SDK-LAB-interest.json)

### `CLM-D08-SDK-LAB-intro_sprint_mastery` (1)

- [`CLM-D08-SDK-LAB-intro_sprint_mastery`](claims/CLM-D08-SDK-LAB-intro_sprint_mastery.json)

### `CLM-D08-SDK-LAB-knockback_resistance` (1)

- [`CLM-D08-SDK-LAB-knockback_resistance`](claims/CLM-D08-SDK-LAB-knockback_resistance.json)

### `CLM-D08-SDK-LAB-labs_coin_discount` (1)

- [`CLM-D08-SDK-LAB-labs_coin_discount`](claims/CLM-D08-SDK-LAB-labs_coin_discount.json)

### `CLM-D08-SDK-LAB-labs_speed` (1)

- [`CLM-D08-SDK-LAB-labs_speed`](claims/CLM-D08-SDK-LAB-labs_speed.json)

### `CLM-D08-SDK-LAB-land_mine_damage` (1)

- [`CLM-D08-SDK-LAB-land_mine_damage`](claims/CLM-D08-SDK-LAB-land_mine_damage.json)

### `CLM-D08-SDK-LAB-land_mine_decay` (1)

- [`CLM-D08-SDK-LAB-land_mine_decay`](claims/CLM-D08-SDK-LAB-land_mine_decay.json)

### `CLM-D08-SDK-LAB-land_mine_stun_mastery` (1)

- [`CLM-D08-SDK-LAB-land_mine_stun_mastery`](claims/CLM-D08-SDK-LAB-land_mine_stun_mastery.json)

### `CLM-D08-SDK-LAB-light_speed_shots` (1)

- [`CLM-D08-SDK-LAB-light_speed_shots`](claims/CLM-D08-SDK-LAB-light_speed_shots.json)

### `CLM-D08-SDK-LAB-max_interest` (1)

- [`CLM-D08-SDK-LAB-max_interest`](claims/CLM-D08-SDK-LAB-max_interest.json)

### `CLM-D08-SDK-LAB-max_rend_armor_multiplier` (1)

- [`CLM-D08-SDK-LAB-max_rend_armor_multiplier`](claims/CLM-D08-SDK-LAB-max_rend_armor_multiplier.json)

### `CLM-D08-SDK-LAB-missile_amplifier` (1)

- [`CLM-D08-SDK-LAB-missile_amplifier`](claims/CLM-D08-SDK-LAB-missile_amplifier.json)

### `CLM-D08-SDK-LAB-missile_barrage` (1)

- [`CLM-D08-SDK-LAB-missile_barrage`](claims/CLM-D08-SDK-LAB-missile_barrage.json)

### `CLM-D08-SDK-LAB-missile_barrage_quantity` (1)

- [`CLM-D08-SDK-LAB-missile_barrage_quantity`](claims/CLM-D08-SDK-LAB-missile_barrage_quantity.json)

### `CLM-D08-SDK-LAB-missile_despawn_time` (1)

- [`CLM-D08-SDK-LAB-missile_despawn_time`](claims/CLM-D08-SDK-LAB-missile_despawn_time.json)

### `CLM-D08-SDK-LAB-missile_radius` (1)

- [`CLM-D08-SDK-LAB-missile_radius`](claims/CLM-D08-SDK-LAB-missile_radius.json)

### `CLM-D08-SDK-LAB-missiles_explosion` (1)

- [`CLM-D08-SDK-LAB-missiles_explosion`](claims/CLM-D08-SDK-LAB-missiles_explosion.json)

### `CLM-D08-SDK-LAB-module_coin_cost` (1)

- [`CLM-D08-SDK-LAB-module_coin_cost`](claims/CLM-D08-SDK-LAB-module_coin_cost.json)

### `CLM-D08-SDK-LAB-module_shards_cost` (1)

- [`CLM-D08-SDK-LAB-module_shards_cost`](claims/CLM-D08-SDK-LAB-module_shards_cost.json)

### `CLM-D08-SDK-LAB-more_enemies` (1)

- [`CLM-D08-SDK-LAB-more_enemies`](claims/CLM-D08-SDK-LAB-more_enemies.json)

### `CLM-D08-SDK-LAB-more_round_stats` (1)

- [`CLM-D08-SDK-LAB-more_round_stats`](claims/CLM-D08-SDK-LAB-more_round_stats.json)

### `CLM-D08-SDK-LAB-nuke_mastery` (1)

- [`CLM-D08-SDK-LAB-nuke_mastery`](claims/CLM-D08-SDK-LAB-nuke_mastery.json)

### `CLM-D08-SDK-LAB-orb_boss_hit` (1)

- [`CLM-D08-SDK-LAB-orb_boss_hit`](claims/CLM-D08-SDK-LAB-orb_boss_hit.json)

### `CLM-D08-SDK-LAB-orb_resistance` (1)

- [`CLM-D08-SDK-LAB-orb_resistance`](claims/CLM-D08-SDK-LAB-orb_resistance.json)

### `CLM-D08-SDK-LAB-orbs_speed` (1)

- [`CLM-D08-SDK-LAB-orbs_speed`](claims/CLM-D08-SDK-LAB-orbs_speed.json)

### `CLM-D08-SDK-LAB-overcharge_enemy_damage` (1)

- [`CLM-D08-SDK-LAB-overcharge_enemy_damage`](claims/CLM-D08-SDK-LAB-overcharge_enemy_damage.json)

### `CLM-D08-SDK-LAB-overcharge_enemy_health` (1)

- [`CLM-D08-SDK-LAB-overcharge_enemy_health`](claims/CLM-D08-SDK-LAB-overcharge_enemy_health.json)

### `CLM-D08-SDK-LAB-overcharge_exponent_reducer` (1)

- [`CLM-D08-SDK-LAB-overcharge_exponent_reducer`](claims/CLM-D08-SDK-LAB-overcharge_exponent_reducer.json)

### `CLM-D08-SDK-LAB-package_after_boss` (1)

- [`CLM-D08-SDK-LAB-package_after_boss`](claims/CLM-D08-SDK-LAB-package_after_boss.json)

### `CLM-D08-SDK-LAB-perk_option_quantity` (1)

- [`CLM-D08-SDK-LAB-perk_option_quantity`](claims/CLM-D08-SDK-LAB-perk_option_quantity.json)

### `CLM-D08-SDK-LAB-plasma_cannon_mastery` (1)

- [`CLM-D08-SDK-LAB-plasma_cannon_mastery`](claims/CLM-D08-SDK-LAB-plasma_cannon_mastery.json)

### `CLM-D08-SDK-LAB-plasma_cannon_resistance` (1)

- [`CLM-D08-SDK-LAB-plasma_cannon_resistance`](claims/CLM-D08-SDK-LAB-plasma_cannon_resistance.json)

### `CLM-D08-SDK-LAB-primary_module_bonus_armor` (1)

- [`CLM-D08-SDK-LAB-primary_module_bonus_armor`](claims/CLM-D08-SDK-LAB-primary_module_bonus_armor.json)

### `CLM-D08-SDK-LAB-primary_module_bonus_cannon` (1)

- [`CLM-D08-SDK-LAB-primary_module_bonus_cannon`](claims/CLM-D08-SDK-LAB-primary_module_bonus_cannon.json)

### `CLM-D08-SDK-LAB-primary_module_bonus_core` (1)

- [`CLM-D08-SDK-LAB-primary_module_bonus_core`](claims/CLM-D08-SDK-LAB-primary_module_bonus_core.json)

### `CLM-D08-SDK-LAB-primary_module_bonus_generator` (1)

- [`CLM-D08-SDK-LAB-primary_module_bonus_generator`](claims/CLM-D08-SDK-LAB-primary_module_bonus_generator.json)

### `CLM-D08-SDK-LAB-protector_damage_reduction` (1)

- [`CLM-D08-SDK-LAB-protector_damage_reduction`](claims/CLM-D08-SDK-LAB-protector_damage_reduction.json)

### `CLM-D08-SDK-LAB-protector_health` (1)

- [`CLM-D08-SDK-LAB-protector_health`](claims/CLM-D08-SDK-LAB-protector_health.json)

### `CLM-D08-SDK-LAB-protector_radius` (1)

- [`CLM-D08-SDK-LAB-protector_radius`](claims/CLM-D08-SDK-LAB-protector_radius.json)

### `CLM-D08-SDK-LAB-protectors_ultimate` (1)

- [`CLM-D08-SDK-LAB-protectors_ultimate`](claims/CLM-D08-SDK-LAB-protectors_ultimate.json)

### `CLM-D08-SDK-LAB-range` (1)

- [`CLM-D08-SDK-LAB-range`](claims/CLM-D08-SDK-LAB-range.json)

### `CLM-D08-SDK-LAB-range_mastery` (1)

- [`CLM-D08-SDK-LAB-range_mastery`](claims/CLM-D08-SDK-LAB-range_mastery.json)

### `CLM-D08-SDK-LAB-ranged_enemy_attack` (1)

- [`CLM-D08-SDK-LAB-ranged_enemy_attack`](claims/CLM-D08-SDK-LAB-ranged_enemy_attack.json)

### `CLM-D08-SDK-LAB-ranged_enemy_health` (1)

- [`CLM-D08-SDK-LAB-ranged_enemy_health`](claims/CLM-D08-SDK-LAB-ranged_enemy_health.json)

### `CLM-D08-SDK-LAB-ranged_enemy_range` (1)

- [`CLM-D08-SDK-LAB-ranged_enemy_range`](claims/CLM-D08-SDK-LAB-ranged_enemy_range.json)

### `CLM-D08-SDK-LAB-ranged_ultimate` (1)

- [`CLM-D08-SDK-LAB-ranged_ultimate`](claims/CLM-D08-SDK-LAB-ranged_ultimate.json)

### `CLM-D08-SDK-LAB-rare_drop_chance` (1)

- [`CLM-D08-SDK-LAB-rare_drop_chance`](claims/CLM-D08-SDK-LAB-rare_drop_chance.json)

### `CLM-D08-SDK-LAB-ray_enemy_attack` (1)

- [`CLM-D08-SDK-LAB-ray_enemy_attack`](claims/CLM-D08-SDK-LAB-ray_enemy_attack.json)

### `CLM-D08-SDK-LAB-ray_enemy_defense` (1)

- [`CLM-D08-SDK-LAB-ray_enemy_defense`](claims/CLM-D08-SDK-LAB-ray_enemy_defense.json)

### `CLM-D08-SDK-LAB-ray_enemy_health` (1)

- [`CLM-D08-SDK-LAB-ray_enemy_health`](claims/CLM-D08-SDK-LAB-ray_enemy_health.json)

### `CLM-D08-SDK-LAB-recharge_demon_mode` (1)

- [`CLM-D08-SDK-LAB-recharge_demon_mode`](claims/CLM-D08-SDK-LAB-recharge_demon_mode.json)

### `CLM-D08-SDK-LAB-recharge_missile_barrage` (1)

- [`CLM-D08-SDK-LAB-recharge_missile_barrage`](claims/CLM-D08-SDK-LAB-recharge_missile_barrage.json)

### `CLM-D08-SDK-LAB-recharge_nuke` (1)

- [`CLM-D08-SDK-LAB-recharge_nuke`](claims/CLM-D08-SDK-LAB-recharge_nuke.json)

### `CLM-D08-SDK-LAB-recharge_second_wind` (1)

- [`CLM-D08-SDK-LAB-recharge_second_wind`](claims/CLM-D08-SDK-LAB-recharge_second_wind.json)

### `CLM-D08-SDK-LAB-recovery_package_amount` (1)

- [`CLM-D08-SDK-LAB-recovery_package_amount`](claims/CLM-D08-SDK-LAB-recovery_package_amount.json)

### `CLM-D08-SDK-LAB-recovery_package_chance` (1)

- [`CLM-D08-SDK-LAB-recovery_package_chance`](claims/CLM-D08-SDK-LAB-recovery_package_chance.json)

### `CLM-D08-SDK-LAB-recovery_package_mastery` (1)

- [`CLM-D08-SDK-LAB-recovery_package_mastery`](claims/CLM-D08-SDK-LAB-recovery_package_mastery.json)

### `CLM-D08-SDK-LAB-recovery_package_max` (1)

- [`CLM-D08-SDK-LAB-recovery_package_max`](claims/CLM-D08-SDK-LAB-recovery_package_max.json)

### `CLM-D08-SDK-LAB-reroll_daily_mission` (1)

- [`CLM-D08-SDK-LAB-reroll_daily_mission`](claims/CLM-D08-SDK-LAB-reroll_daily_mission.json)

### `CLM-D08-SDK-LAB-reroll_shards` (1)

- [`CLM-D08-SDK-LAB-reroll_shards`](claims/CLM-D08-SDK-LAB-reroll_shards.json)

### `CLM-D08-SDK-LAB-saboteur_attack_speed` (1)

- [`CLM-D08-SDK-LAB-saboteur_attack_speed`](claims/CLM-D08-SDK-LAB-saboteur_attack_speed.json)

### `CLM-D08-SDK-LAB-saboteur_enemy_health` (1)

- [`CLM-D08-SDK-LAB-saboteur_enemy_health`](claims/CLM-D08-SDK-LAB-saboteur_enemy_health.json)

### `CLM-D08-SDK-LAB-scatter_amp` (1)

- [`CLM-D08-SDK-LAB-scatter_amp`](claims/CLM-D08-SDK-LAB-scatter_amp.json)

### `CLM-D08-SDK-LAB-scatter_enemy_attack` (1)

- [`CLM-D08-SDK-LAB-scatter_enemy_attack`](claims/CLM-D08-SDK-LAB-scatter_enemy_attack.json)

### `CLM-D08-SDK-LAB-scatter_enemy_defense` (1)

- [`CLM-D08-SDK-LAB-scatter_enemy_defense`](claims/CLM-D08-SDK-LAB-scatter_enemy_defense.json)

### `CLM-D08-SDK-LAB-scatter_enemy_health` (1)

- [`CLM-D08-SDK-LAB-scatter_enemy_health`](claims/CLM-D08-SDK-LAB-scatter_enemy_health.json)

### `CLM-D08-SDK-LAB-second_wind_blast` (1)

- [`CLM-D08-SDK-LAB-second_wind_blast`](claims/CLM-D08-SDK-LAB-second_wind_blast.json)

### `CLM-D08-SDK-LAB-second_wind_mastery` (1)

- [`CLM-D08-SDK-LAB-second_wind_mastery`](claims/CLM-D08-SDK-LAB-second_wind_mastery.json)

### `CLM-D08-SDK-LAB-shatter_shards` (1)

- [`CLM-D08-SDK-LAB-shatter_shards`](claims/CLM-D08-SDK-LAB-shatter_shards.json)

### `CLM-D08-SDK-LAB-shockwave_size` (1)

- [`CLM-D08-SDK-LAB-shockwave_size`](claims/CLM-D08-SDK-LAB-shockwave_size.json)

### `CLM-D08-SDK-LAB-slow_aura_mastery` (1)

- [`CLM-D08-SDK-LAB-slow_aura_mastery`](claims/CLM-D08-SDK-LAB-slow_aura_mastery.json)

### `CLM-D08-SDK-LAB-spotlight_coin_bonus` (1)

- [`CLM-D08-SDK-LAB-spotlight_coin_bonus`](claims/CLM-D08-SDK-LAB-spotlight_coin_bonus.json)

### `CLM-D08-SDK-LAB-spotlight_missiles` (1)

- [`CLM-D08-SDK-LAB-spotlight_missiles`](claims/CLM-D08-SDK-LAB-spotlight_missiles.json)

### `CLM-D08-SDK-LAB-standard_perks_bonus` (1)

- [`CLM-D08-SDK-LAB-standard_perks_bonus`](claims/CLM-D08-SDK-LAB-standard_perks_bonus.json)

### `CLM-D08-SDK-LAB-starting_cash` (1)

- [`CLM-D08-SDK-LAB-starting_cash`](claims/CLM-D08-SDK-LAB-starting_cash.json)

### `CLM-D08-SDK-LAB-super_crit_chance` (1)

- [`CLM-D08-SDK-LAB-super_crit_chance`](claims/CLM-D08-SDK-LAB-super_crit_chance.json)

### `CLM-D08-SDK-LAB-super_crit_multi` (1)

- [`CLM-D08-SDK-LAB-super_crit_multi`](claims/CLM-D08-SDK-LAB-super_crit_multi.json)

### `CLM-D08-SDK-LAB-super_tower_bonus` (1)

- [`CLM-D08-SDK-LAB-super_tower_bonus`](claims/CLM-D08-SDK-LAB-super_tower_bonus.json)

### `CLM-D08-SDK-LAB-super_tower_mastery` (1)

- [`CLM-D08-SDK-LAB-super_tower_mastery`](claims/CLM-D08-SDK-LAB-super_tower_mastery.json)

### `CLM-D08-SDK-LAB-swamp_radius` (1)

- [`CLM-D08-SDK-LAB-swamp_radius`](claims/CLM-D08-SDK-LAB-swamp_radius.json)

### `CLM-D08-SDK-LAB-swamp_rend` (1)

- [`CLM-D08-SDK-LAB-swamp_rend`](claims/CLM-D08-SDK-LAB-swamp_rend.json)

### `CLM-D08-SDK-LAB-swamp_rend_additional_enemies` (1)

- [`CLM-D08-SDK-LAB-swamp_rend_additional_enemies`](claims/CLM-D08-SDK-LAB-swamp_rend_additional_enemies.json)

### `CLM-D08-SDK-LAB-swamp_stun` (1)

- [`CLM-D08-SDK-LAB-swamp_stun`](claims/CLM-D08-SDK-LAB-swamp_stun.json)

### `CLM-D08-SDK-LAB-swamp_stun_chance` (1)

- [`CLM-D08-SDK-LAB-swamp_stun_chance`](claims/CLM-D08-SDK-LAB-swamp_stun_chance.json)

### `CLM-D08-SDK-LAB-swamp_stun_time` (1)

- [`CLM-D08-SDK-LAB-swamp_stun_time`](claims/CLM-D08-SDK-LAB-swamp_stun_time.json)

### `CLM-D08-SDK-LAB-tank_enemy_attack` (1)

- [`CLM-D08-SDK-LAB-tank_enemy_attack`](claims/CLM-D08-SDK-LAB-tank_enemy_attack.json)

### `CLM-D08-SDK-LAB-tank_enemy_health` (1)

- [`CLM-D08-SDK-LAB-tank_enemy_health`](claims/CLM-D08-SDK-LAB-tank_enemy_health.json)

### `CLM-D08-SDK-LAB-tanks_ultimate` (1)

- [`CLM-D08-SDK-LAB-tanks_ultimate`](claims/CLM-D08-SDK-LAB-tanks_ultimate.json)

### `CLM-D08-SDK-LAB-target_priority` (1)

- [`CLM-D08-SDK-LAB-target_priority`](claims/CLM-D08-SDK-LAB-target_priority.json)

### `CLM-D08-SDK-LAB-thorns_resistance` (1)

- [`CLM-D08-SDK-LAB-thorns_resistance`](claims/CLM-D08-SDK-LAB-thorns_resistance.json)

### `CLM-D08-SDK-LAB-thunder_bot_cooldown` (1)

- [`CLM-D08-SDK-LAB-thunder_bot_cooldown`](claims/CLM-D08-SDK-LAB-thunder_bot_cooldown.json)

### `CLM-D08-SDK-LAB-thunder_bot_linger_time` (1)

- [`CLM-D08-SDK-LAB-thunder_bot_linger_time`](claims/CLM-D08-SDK-LAB-thunder_bot_linger_time.json)

### `CLM-D08-SDK-LAB-ultimate_crit_mastery` (1)

- [`CLM-D08-SDK-LAB-ultimate_crit_mastery`](claims/CLM-D08-SDK-LAB-ultimate_crit_mastery.json)

### `CLM-D08-SDK-LAB-ultimate_weapon_durations` (1)

- [`CLM-D08-SDK-LAB-ultimate_weapon_durations`](claims/CLM-D08-SDK-LAB-ultimate_weapon_durations.json)

### `CLM-D08-SDK-LAB-unlock_perks` (1)

- [`CLM-D08-SDK-LAB-unlock_perks`](claims/CLM-D08-SDK-LAB-unlock_perks.json)

### `CLM-D08-SDK-LAB-unmerge_module` (1)

- [`CLM-D08-SDK-LAB-unmerge_module`](claims/CLM-D08-SDK-LAB-unmerge_module.json)

### `CLM-D08-SDK-LAB-vampire_enemy_attack` (1)

- [`CLM-D08-SDK-LAB-vampire_enemy_attack`](claims/CLM-D08-SDK-LAB-vampire_enemy_attack.json)

### `CLM-D08-SDK-LAB-vampire_enemy_defense` (1)

- [`CLM-D08-SDK-LAB-vampire_enemy_defense`](claims/CLM-D08-SDK-LAB-vampire_enemy_defense.json)

### `CLM-D08-SDK-LAB-vampire_enemy_health` (1)

- [`CLM-D08-SDK-LAB-vampire_enemy_health`](claims/CLM-D08-SDK-LAB-vampire_enemy_health.json)

### `CLM-D08-SDK-LAB-wall_fortification` (1)

- [`CLM-D08-SDK-LAB-wall_fortification`](claims/CLM-D08-SDK-LAB-wall_fortification.json)

### `CLM-D08-SDK-LAB-wall_health` (1)

- [`CLM-D08-SDK-LAB-wall_health`](claims/CLM-D08-SDK-LAB-wall_health.json)

### `CLM-D08-SDK-LAB-wall_invincibility` (1)

- [`CLM-D08-SDK-LAB-wall_invincibility`](claims/CLM-D08-SDK-LAB-wall_invincibility.json)

### `CLM-D08-SDK-LAB-wall_rebuild` (1)

- [`CLM-D08-SDK-LAB-wall_rebuild`](claims/CLM-D08-SDK-LAB-wall_rebuild.json)

### `CLM-D08-SDK-LAB-wall_regen` (1)

- [`CLM-D08-SDK-LAB-wall_regen`](claims/CLM-D08-SDK-LAB-wall_regen.json)

### `CLM-D08-SDK-LAB-wall_thorns` (1)

- [`CLM-D08-SDK-LAB-wall_thorns`](claims/CLM-D08-SDK-LAB-wall_thorns.json)

### `CLM-D08-SDK-LAB-wave_accelerator_mastery` (1)

- [`CLM-D08-SDK-LAB-wave_accelerator_mastery`](claims/CLM-D08-SDK-LAB-wave_accelerator_mastery.json)

### `CLM-D08-SDK-LAB-wave_skip_mastery` (1)

- [`CLM-D08-SDK-LAB-wave_skip_mastery`](claims/CLM-D08-SDK-LAB-wave_skip_mastery.json)

### `CLM-D08-SDK-LAB-waves_required` (1)

- [`CLM-D08-SDK-LAB-waves_required`](claims/CLM-D08-SDK-LAB-waves_required.json)

### `CLM-D08-SDK-LAB-workshop_attack_discount` (1)

- [`CLM-D08-SDK-LAB-workshop_attack_discount`](claims/CLM-D08-SDK-LAB-workshop_attack_discount.json)

### `CLM-D08-SDK-LAB-workshop_defense_discount` (1)

- [`CLM-D08-SDK-LAB-workshop_defense_discount`](claims/CLM-D08-SDK-LAB-workshop_defense_discount.json)

### `CLM-D08-SDK-LAB-workshop_enhancements` (1)

- [`CLM-D08-SDK-LAB-workshop_enhancements`](claims/CLM-D08-SDK-LAB-workshop_enhancements.json)

### `CLM-D08-SDK-LAB-workshop_respec` (1)

- [`CLM-D08-SDK-LAB-workshop_respec`](claims/CLM-D08-SDK-LAB-workshop_respec.json)

### `CLM-D08-SDK-LAB-workshop_utility_discount` (1)

- [`CLM-D08-SDK-LAB-workshop_utility_discount`](claims/CLM-D08-SDK-LAB-workshop_utility_discount.json)

### `GKB-RESEARCH` (48)

- [`GKB-RESEARCH-0001`](claims/GKB-RESEARCH-0001.json)
- [`GKB-RESEARCH-0002`](claims/GKB-RESEARCH-0002.json)
- [`GKB-RESEARCH-0003`](claims/GKB-RESEARCH-0003.json)
- [`GKB-RESEARCH-0004`](claims/GKB-RESEARCH-0004.json)
- [`GKB-RESEARCH-0005`](claims/GKB-RESEARCH-0005.json)
- [`GKB-RESEARCH-0006`](claims/GKB-RESEARCH-0006.json)
- [`GKB-RESEARCH-0007`](claims/GKB-RESEARCH-0007.json)
- [`GKB-RESEARCH-0008`](claims/GKB-RESEARCH-0008.json)
- [`GKB-RESEARCH-0009`](claims/GKB-RESEARCH-0009.json)
- [`GKB-RESEARCH-0010`](claims/GKB-RESEARCH-0010.json)
- [`GKB-RESEARCH-0011`](claims/GKB-RESEARCH-0011.json)
- [`GKB-RESEARCH-0012`](claims/GKB-RESEARCH-0012.json)
- [`GKB-RESEARCH-0013`](claims/GKB-RESEARCH-0013.json)
- [`GKB-RESEARCH-0014`](claims/GKB-RESEARCH-0014.json)
- [`GKB-RESEARCH-0015`](claims/GKB-RESEARCH-0015.json)
- [`GKB-RESEARCH-0016`](claims/GKB-RESEARCH-0016.json)
- [`GKB-RESEARCH-0017`](claims/GKB-RESEARCH-0017.json)
- [`GKB-RESEARCH-0018`](claims/GKB-RESEARCH-0018.json)
- [`GKB-RESEARCH-0019`](claims/GKB-RESEARCH-0019.json)
- [`GKB-RESEARCH-0020`](claims/GKB-RESEARCH-0020.json)
- [`GKB-RESEARCH-0021`](claims/GKB-RESEARCH-0021.json)
- [`GKB-RESEARCH-0022`](claims/GKB-RESEARCH-0022.json)
- [`GKB-RESEARCH-0023`](claims/GKB-RESEARCH-0023.json)
- [`GKB-RESEARCH-0024`](claims/GKB-RESEARCH-0024.json)
- [`GKB-RESEARCH-0025`](claims/GKB-RESEARCH-0025.json)
- [`GKB-RESEARCH-0026`](claims/GKB-RESEARCH-0026.json)
- [`GKB-RESEARCH-0027`](claims/GKB-RESEARCH-0027.json)
- [`GKB-RESEARCH-0028`](claims/GKB-RESEARCH-0028.json)
- [`GKB-RESEARCH-0029`](claims/GKB-RESEARCH-0029.json)
- [`GKB-RESEARCH-0030`](claims/GKB-RESEARCH-0030.json)
- [`GKB-RESEARCH-0031`](claims/GKB-RESEARCH-0031.json)
- [`GKB-RESEARCH-0032`](claims/GKB-RESEARCH-0032.json)
- [`GKB-RESEARCH-0033`](claims/GKB-RESEARCH-0033.json)
- [`GKB-RESEARCH-0034`](claims/GKB-RESEARCH-0034.json)
- [`GKB-RESEARCH-0035`](claims/GKB-RESEARCH-0035.json)
- [`GKB-RESEARCH-0036`](claims/GKB-RESEARCH-0036.json)
- [`GKB-RESEARCH-0037`](claims/GKB-RESEARCH-0037.json)
- [`GKB-RESEARCH-0038`](claims/GKB-RESEARCH-0038.json)
- [`GKB-RESEARCH-0039`](claims/GKB-RESEARCH-0039.json)
- [`GKB-RESEARCH-0040`](claims/GKB-RESEARCH-0040.json)
- [`GKB-RESEARCH-0041`](claims/GKB-RESEARCH-0041.json)
- [`GKB-RESEARCH-0042`](claims/GKB-RESEARCH-0042.json)
- [`GKB-RESEARCH-0043`](claims/GKB-RESEARCH-0043.json)
- [`GKB-RESEARCH-0044`](claims/GKB-RESEARCH-0044.json)
- [`GKB-RESEARCH-0045`](claims/GKB-RESEARCH-0045.json)
- [`GKB-RESEARCH-0046`](claims/GKB-RESEARCH-0046.json)
- [`GKB-RESEARCH-0047`](claims/GKB-RESEARCH-0047.json)
- [`GKB-RESEARCH-0048`](claims/GKB-RESEARCH-0048.json)

---

**Index coverage:** 315 claim-file paths from the inspected tree. This is a file inventory, not a quality, verification, or evidence-completeness assessment.
