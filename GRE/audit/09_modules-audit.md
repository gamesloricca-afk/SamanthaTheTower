# GRE Audit Report — 09_modules.json

**Audit date:** 2026-11-30  
**Target domain:** Modules  
**Input file:** `09_modules.json` (user-provided upload)  
**Audit scope:** Full JSON parse and structural inventory of all 108 type records; focused review of module classes, enum declarations, metadata references, and canonical-GKB suitability.  
**Audit status:** Structural audit completed; runtime behavior and method-body semantics not verified.

## 1. Executive summary

The uploaded file is valid JSON and contains a substantial set of extracted type declarations relevant to The Tower's Modules system. It is useful as a GRE structural reference, especially for locating module-related classes, fields, methods, properties, enum declarations, and candidate constant values.

It is **not** a complete or self-sufficient source of verified game mechanics. The file explicitly labels its evidence status as:

`DIRECT_METADATA_DECLARATIONS; behavioral meaning unverified`

The file contains no explicit game version, source publication date, retrieval date, binary identity/hash, extraction-tool version, or metadata-format version in its top-level metadata. These must remain unknown until the original extraction provenance is supplied.

**Overall assessment:** useful structural evidence; incomplete type resolution and provenance; unsuitable for direct promotion into canonical GKB claims without additional source context and review.

## 2. Input integrity and inventory

| Check | Result |
|---|---:|
| JSON parse | PASS |
| File size | 1,460,516 bytes |
| Lines | 51,971 |
| SHA-256 | `b4d2b63a0c130faad3fb263c2b4d62b1884f053fc72795c2c60f5ad833f57fd5` |
| Domain label | `09_modules` |
| Type records | 108 |
| Type indices | 108 |
| Type index list matches record order | PASS |
| Duplicate type indices | 0 |
| Duplicate field indices/tokens | 0 |
| Duplicate method indices/tokens | 0 |
| Duplicate property indices/tokens | 0 |
| Duplicate field offsets | 0 |
| Duplicate method offsets | 0 |
| Missing required structural keys in records | 0 |

The top-level `type_indices` array exactly matches the `index` sequence in `types`; there are no duplicate indices. The selected indices span 97–875 and contain gaps. These gaps are consistent with a selected/extracted subset and are not, by themselves, evidence of corruption.

All 108 records use an empty namespace. The type records have consistent structural keys: fields, methods, properties, event count, raw type record, parent, and declaring type.

### Aggregate declaration counts

| Declaration | Count |
|---|---:|
| Fields | 1,968 |
| Methods | 1,423 |
| Properties | 267 |
| Events | 5 |
| Method parameters | 752 |
| Field default-value records | 210 |

The five events are all recorded on `Main`. No other selected type declares events.

## 3. Structural coverage and classification

The file is broader than a clean list of player-facing Module definitions. It includes core Module types, UI classes, manager logic declarations, banner/preset/assist-module structures, development-panel enums, nested helper classes, and compiler-generated coroutine/closure records.

Important records include:

| Type | Fields | Methods | Properties | Audit observation |
|---|---:|---:|---:|---|
| `ModuleManager` | 110 | 294 | 89 | Central manager declaration; broadest direct Module-system API surface |
| `ModuleItem` | 12 | 26 | 12 | Module item data and accessor declarations |
| `ModuleInfo` | 4 | 0 | 0 | Static data structure |
| `ModuleEffect` | 5 | 0 | 0 | Static effect data structure |
| `ModuleUI` | 253 | 120 | 7 | Large UI/controller surface |
| `ModuleDetailsUI` | 81 | 47 | 0 | Module detail and interaction UI declarations |
| `ModulePresetData` | 3 | 8 | 3 | Preset name and primary/assist GUID collections |
| `AssistModuleSlot` | 9 | 19 | 9 | Assist slot state and efficiency-level declarations |
| `ModuleRegistry` | 3 | 7 | 3 | Module registry record |
| `ModuleType` | 5 | 0 | 0 | Module type enum declaration |
| `ModuleRarity` | 17 | 0 | 0 | Module rarity enum declaration |
| `EffectRarity` | 7 | 0 | 0 | Effect rarity enum declaration |
| `ModuleBenefitType` | 14 | 0 | 0 | Benefit representation enum declaration |
| `SubstatsClusterType` | 5 | 0 | 0 | Substat category enum declaration |
| `SubstatsCluster` | 76 | 0 | 0 | Substat identifier enum declaration |
| `BetaModuleConfig` | 3 | 7 | 3 | Beta configuration data declarations |
| `BetaModule` | 4 | 11 | 6 | Beta module data declarations |

### Scope contamination / broad extraction

The selected type set includes `Main` (946 fields, 487 methods, 62 properties) and multiple non-Module-specific or cross-domain records. The presence of `Main` is useful for discovering references and constants, but its declarations must not all be treated as Module mechanics.

There are 28 coroutine-generated records and 63 compiler-generated/helper records by name-pattern inspection. Examples include `<...>d__...`, `<>c`, and `<>c__DisplayClass...`. These are implementation artifacts, not independent game concepts.

Two type names are repeated:
- `<>c`: four records.
- `<>c__DisplayClass315_0`: two records.

These are compiler-generated names and should be distinguished by type index/token, not merged by name. There are 104 unique type names among the 108 records.

## 4. Module-system declarations observed

The following are direct metadata observations only. They identify named declarations and do not establish runtime behavior.

### 4.1 Module categories and data model

- `ModuleType` declares `Cannon`, `Armor`, `Generator`, and `Core`.
- `ModuleItem` contains fields named `infoIndex`, `currentRarity`, `level`, `maxLevelReached`, `effects`, `effectLocked`, `isNew`, `coinsSpent`, `shardsSpent`, `favorite`, `rerollCounter`, and `guid`.
- `ModuleInfo` contains `type`, `rarity`, `uniqueBenefit`, and `benefitType`.
- `ModuleEffect` contains `type`, `rarity`, `benefit`, `benefitType`, and `clusterIndex`.
- `ModuleRegistry` contains `infoIndex`, `rarity`, and `dateObtained`.

### 4.2 Module manager surface

`ModuleManager` declares methods with names covering:
- Module inventory, lookup, creation, GUID lookup, and equipment.
- Merge validation, merge, unmerge, and auto-merge.
- Module level-up, restore, shatter, and shard/cost calculations.
- Main benefits, equipped benefits, and substat/cluster benefits.
- Substat selection, filtering, rerolling, deterministic candidate selection, and auto-reroll checks.
- Module drops and shard drops.
- Banner loading, banner validation, and banner purchase.
- Presets, slot-level migration, and assist-module operations.
- Rarity naming, merge requirements, effect-slot requirements, and maximum-level lookups.

Examples of declaration names include `IsMergeValid`, `CanBeMerged`, `Merge`, `Unmerge`, `LevelUp`, `GetLevelUpCoinsCost`, `GetLevelUpShardsCost`, `GetRerollCost`, `GetPotentialEffectsForModule`, `RollDeterministicSubstatCandidate`, `GetMaxLevelPerRarity`, `EquipModuleAssist`, and `RespecAssistModules`.

The names identify investigation targets. Without method bodies or corroborating behavioral evidence, they do not prove the algorithm, conditions, order of operations, costs, caps, or actual game effects.

### 4.3 Assist-module declarations

`AssistModuleSlot` exposes declarations for:
- `unlocked`
- `type`
- `equippedModule`
- `uniqueEffectEfficiencyLevel`
- `mainEffectEfficiencyLevel`
- `substatEfficiencyLevel`
- `level`
- `coinsSpent`
- `shardsSpent`

The manager also declares assist-module slot unlock, equip/unequip, respec, and efficiency-related methods. These are useful targets for a follow-up source-code investigation, but do not establish the effect formulas or actual costs by name alone.

### 4.4 Presets, banners, and inventory UI

- `ModulePresetData` declares `presetName`, `primaryModuleGuids`, and `assistModuleGuids`.
- `ModuleManager` includes preset-related fields and methods such as `modulePresets`, `currentModulePreset`, `ApplyModulePreset`, `SnapshotEquippedToPreset`, and `ApplyPreset`.
- Banner-related declarations include `ModuleBannerData`, `BannerModuleData`, `ModuleBanner`, `ModuleBannerModule`, and banner retrieval/validation methods.
- UI records expose inventory, filters, merge, shatter, assist-slot, reroll, and banner interface members. UI labels/fields do not by themselves prove server-side or battle behavior.

## 5. Enum and candidate-default review

The file includes 210 default-value records:
- 207 marked `DECODED_CANDIDATE`.
- 3 marked `RAW_ONLY`.
- Candidate encodings include 193 compressed signed-int32 values and 14 float32 little-endian values.

The word **candidate** is material: decoded values should not be promoted as verified constants until the raw encoding, extraction logic, and source identity are independently validated.

Examples of enum declarations and candidate ordinal values:

| Enum type | Declared members / candidate values |
|---|---|
| `ModuleType` | Cannon 0, Armor 1, Generator 2, Core 3 |
| `EffectRarity` | Common 1, Rare 2, Epic 4, Legendary 6, Mythic 8, Ancestral 10 |
| `ModuleRarity` | None 0, Common 1, Rare 2, RarePlus 3, Epic 4, EpicPlus 5, Legendary 6, LegendaryPlus 7, Mythic 8, MythicPlus 9, Ancestral 10, Ancestral1–Ancestral5 11–15 |
| `ModuleBenefitType` | Normal 0, Add 1, Add10 2, AddMult 3, Multiply 4, Percentage 5, Percentage100 6, Subtract 7, Time 8, AddTime 9, SubtractTime 10, Meters 11, Angle 12 |
| `SubstatsClusterType` | Attack 0, Defense 1, Utility 2, Ultimate 3 |

**Important distinction:** `DevPanelModuleRarity` declares Common 0 through Ancestral5 14, while `ModuleRarity` declares None 0, Common 1 through Ancestral5 15. These are separate named enum declarations. Do not collapse them into one enum or assume one ordinal mapping applies to both contexts. The difference is not classified as a game-mechanic conflict without evidence that the two enums represent the same domain in the same context.

### Candidate manager constants

The following values were decoded as candidates from fields on `ModuleManager`:

| Field | Candidate value |
|---|---:|
| `UNMERGE_COST` | 20 |
| `PITY` | 150 |
| `RARE_PITY` | 10 |
| `INVENTORY_LIMIT` | 350 |
| `MODULE_DROP_COOLDOWN` | 5 |
| `MODULE_DROP_COOLDOWN_CHAMPION` | 5 |
| `MODULE_HISTORY_LIMIT` | 150 |
| `MAX_RARITY_DROP_ADJUSTMENT_MULTIPLIER` | 0.25 |
| `ASSIST_MODULE_SLOT_UNLOCK_COST` | 1000 |
| `ASSIST_MODULE_UNIQUE_EFFECT_EFFICIENCY_MAX_LEVEL` | 3 |
| `ASSIST_MODULE_MAIN_EFFECT_EFFICIENCY_MAX_LEVEL` | 99 |
| `ASSIST_MODULE_SUBSTAT_EFFICIENCY_MAX_LEVEL` | 69 |
| `BEING_ANNIHILATOR_GUARANTEED_SUPER_CRITS` | 5 |
| `TACTICAL_BARRAGE_MISSILE_LOCK_DELAY` | 0.5 |
| `NUM_DEFINED_MODULES` | 53 |
| `MODULE_BASE_PRESETS` | 2 |
| `deterministicRollAttemptsPerSlot` | 5000 |

These are extraction-level candidate values, not verified live-game rules. Their units, applicability, release version, and runtime use are not established by this file alone. The three `RAW_ONLY` records include `FEATURED_BANNERS_FIELD` and `STANDARD_BANNERS_FIELD`; no decoded value is asserted for them.

## 6. Structural and metadata limitations

### 6.1 Unresolved field type references — HIGH PRIORITY

All 1,968 field `type_ref` objects contain an index but have `resolved_type: null`. This prevents the audit from confirming the declared field data types from this file alone. Field names are visible, but their type semantics must not be guessed.

### 6.2 Partially unresolved method signatures — HIGH PRIORITY

- 26 method return-type references have `resolved_type: null`.
- 118 method parameter type references have `resolved_type: null`.
- 752 parameters are present in total.

The method declarations are therefore useful for navigation, but a complete typed API contract cannot be reconstructed from this file alone.

### 6.3 Provenance and version gaps — HIGH PRIORITY

The top-level file contains only `domain`, `evidence_status`, `type_indices`, and `types`. It does not declare:
- Applicable game version.
- Source/binary name or stable binary identity.
- Binary hash.
- Source reference or extraction package reference.
- Extraction-tool name/version.
- Metadata/schema format version.
- Publication date or retrieval date.

The SHA-256 in this report identifies the uploaded JSON bytes only. It does not identify the original game binary.

### 6.4 No method-body evidence in the supplied file

The records include method names, signatures/partial signatures, tokens, offsets, and raw metadata records. The supplied file does not provide decoded method bodies or control-flow evidence. Therefore, formulas, drop probabilities, merge rules, reroll algorithms, cost calculations, caps, and application order remain unverified.

### 6.5 Parent and declaring-type metadata

Parent types are resolved for all 108 selected records. Many top-level types have `declaring_type_ref: 65535` and `declaring_type.resolved_type: null`, consistent with no declaring type being resolved for those records. This is not treated as an error by itself.

## 7. Internal consistency results

| Audit check | Result | Interpretation |
|---|---|---|
| JSON syntax | PASS | File parses successfully |
| Top-level index-to-record alignment | PASS | Exact match |
| Duplicate type indices | PASS | None |
| Duplicate field/method/property tokens | PASS | None |
| Duplicate field/method offsets | PASS | None |
| Required structural keys | PASS | No missing keys detected |
| Parent resolution | PASS | No unresolved parent types detected |
| Field type resolution | WARNING | 1,968/1,968 unresolved |
| Method signature resolution | WARNING | 144 unresolved return/parameter references |
| Repeated generated type names | INFO | Six repeated-name records across two generated names |
| Candidate default decoding | WARNING | 207 decoded candidates, not independently verified |
| Provenance completeness | BLOCKED | Source/binary/version/extractor metadata absent |
| Runtime behavior verification | NOT TESTED | No runtime or method-body analysis performed |

No duplicate token or offset collision was detected in the selected records. No JSON syntax error was detected. These checks establish internal consistency only; they do not validate the correctness of the extraction against the original game binary.

## 8. Canonical GKB suitability

The canonical GKB claim schema inspected on branch `GKB` requires, at minimum, a claim ID, domain, subject, claim text, classification, verification status, and at least one provenance entry with source type and source name. Provenance can preserve source reference, source version, SDK version, publication/retrieval dates, evidence, and limitations.

This uploaded metadata file does not itself provide enough provenance to create complete canonical claims. It should remain a GRE evidence artifact until the extraction source and version context are attached.

Recommended handling:
1. Preserve the original JSON unchanged as a source artifact.
2. Register the exact extraction package/source identity when known.
3. Record the original game binary identity and applicable game version when known.
4. Recover field and method type mappings from the relevant metadata tables.
5. Obtain method-body or runtime evidence before writing claims about mechanics.
6. Treat decoded defaults as candidate evidence; do not mark them `VERIFIED` based solely on the current file.
7. Create individual canonical claims only after each statement has source evidence, limitations, and applicable version context.
8. Do not import all 108 records as 108 game-mechanic claims; most records are implementation structures or helper types.

### Canonical status recommendation

- Structural observations: retain as GRE metadata evidence; external/unverified source status until source identity is established.
- Candidate enum ordinals/constants: `EXTERNAL-UNVERIFIED` or staging-only candidate, depending on the GRE staging schema.
- Behavioral interpretations: `HYPOTHESIS` only if a specific interpretation is explicitly authored; otherwise leave no claim.
- No claim from this file is promoted to `VERIFIED` in this audit.

## 9. Repository inspection and branch handling

Repository inspected: `gamesloricca-afk/SamanthaTheTower`.

- Repository default branch: `main`; no changes were made to it.
- `TestAccount` exists and was used as the base for the audit-report branch.
- The current `TestAccount` README describes GKB as a planned logical module and does not contain the GKB implementation paths inspected on branch `GKB`.
- The GKB branch README and claim schema were inspected separately to establish canonical evidence requirements.
- The GKB architecture map records a 2026-11-29 snapshot with substantial divergence between `GKB` and `TestAccount` (675 commits only on GKB and 269 only on TestAccount). This is historical snapshot metadata, not a fresh branch comparison performed by this audit.
- No merge, cherry-pick, canonical claim write, schema change, or modification to `GKB` was performed.

**Requested branch-name limitation:** Git cannot create `TestAccount/GRE/audit` while a branch named `TestAccount` already exists, because the existing branch ref occupies the `TestAccount` prefix. The report was therefore placed on the compatible branch `TestAccount-GRE-audit`, created from `TestAccount`. This avoids renaming or modifying the existing `TestAccount` branch.

## 10. Remaining knowledge gaps

1. What exact game release/build does this metadata represent?
2. What is the original binary name and hash?
3. Which GRE extractor and metadata format version generated this JSON?
4. Can the unresolved field type indices be mapped to their actual types?
5. Can the 26 unresolved method return types and 118 unresolved parameter types be resolved?
6. Are the 207 candidate-decoded values confirmed against raw metadata and extraction logic?
7. Which constants are actually used in live game paths, and under what conditions?
8. What do the relevant method bodies implement for merging, rerolling, level-up, drops, assist modules, and banners?
9. Are the 53 `NUM_DEFINED_MODULES` entries consistent with the complete module registry for the same game version?
10. Which records are Module-domain facts versus cross-domain or UI-only implementation details?

## 11. Next priority

Continue the Modules domain audit by resolving provenance and type mappings first. Then inspect method-body evidence for the most consequential mechanics in this order:

1. Module rarity and merge progression.
2. Module drop and pity calculations.
3. Reroll/substat candidate selection and rarity fallback.
4. Module level-up costs and effect-slot unlocks.
5. Unique/main/substat benefit calculation.
6. Assist-module efficiency, unlock, equip, and respec behavior.
7. Module shatter, restore, and unmerge behavior.
8. Banner odds, purchases, and featured/rotating banner logic.

Each resulting mechanic should become an individually sourced claim only when the evidence supports it. Preserve unknowns and conflicting evidence rather than filling gaps with assumptions.

---

**Audit conclusion:** The uploaded file is structurally consistent as a selected metadata extraction and contains valuable Module-system navigation data. Its incomplete type resolution, absent extraction provenance, candidate-only decoded values, and lack of method-body evidence prevent it from serving as standalone proof of Module behavior. Keep it as GRE structural evidence and use it to direct targeted follow-up investigation.
