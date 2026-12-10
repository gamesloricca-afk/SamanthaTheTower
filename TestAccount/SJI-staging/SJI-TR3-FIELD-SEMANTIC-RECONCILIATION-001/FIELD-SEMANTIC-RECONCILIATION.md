# Field Semantic Reconciliation — Tr3 / TowerSDK 0.14.1

**Task:** SJI-TR3-FIELD-SEMANTIC-RECONCILIATION-001  
**Review date:** 2026-12-11  
**Pinned SDK source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Source mirror:** `TheTowerData/upstream/thetowersdk/0.14.1/src/` on TestAccount  
**Manifest source:** `SJI-staging/SJI-BROWSER-BUNDLE-001/tr3-schema-manifest.mjs`  
**Baseline TestAccount HEAD:** `560bb88ad36580407bfae6df192f18b30e9267fd`

## 1. Executive finding

This review establishes source-level reader and catalog relationships, identifies incorrect provisional section numbers in the schema-manifest crosswalk, and documents the limits of typed outputs. It does **not** establish full field-level semantic correctness for the Tr3 save or the 16-section UAP.

The preceding schema-only CI report recorded 1,525 field paths: 873 CANDIDATE, 636 UNMAPPED, 16 NOT_PRESENT, and 0 VERIFIED. Those are structural-manifest classifications, not semantic coverage counts. The 437 root-field count and reader success counts are likewise not measures of UAP completeness.

## 2. Evidence model

Keep these classes distinct for every reported field:

| Class | Meaning | What it proves |
|---|---|---|
| RAW_ROOT | Exact field observed under `sdkRoot.*` | Presence/type in the normalized save root only |
| TYPED_READER | Output of an invoked TowerSDK reader | Reader interpretation according to the pinned implementation |
| CATALOG_LOOKUP | ID/index resolved through a versioned SDK catalog | A source-backed candidate or exact lookup; version applicability still matters |
| SDK_DERIVED | Value calculated by TowerSDK from save fields/catalog/formula | A reproducible SDK calculation, not a raw save field |
| SJI_DERIVED | Value calculated/normalized/aggregated by Samantha/SJI | Must retain formula, inputs, units and provenance |
| MANUAL | Player-declared or conversational input | Must retain USER_STATEMENT provenance and conflict policy |
| UNMAPPED / UNKNOWN | No applicable mapping or semantics established | Must remain explicit; never infer a label |
| PRESENTATION | Formatting, grouping, labels, ordering | Does not alter source meaning |

A field can pass through multiple classes. Example: a raw numeric Workshop array slot is mapped by a save catalog to an upgrade identity, then formatted for the report. The output needs provenance to all three steps.

## 3. Manifest section-crosswalk defects

The manifest helper currently hardcodes these assignments. Compared with the approved 16-section order in `AUDIT/UAP-OUTPUT-PRESENTATION-CONTRACT-2026-12-05.md`, the following are incorrect:

| Existing helper mapping | Correct UAP section | Finding |
|---|---:|---|
| `ROOT_FIELD_CROSSWALK.cardSlots/cards/cardMastery → 4` | 6 — Cards & Masteries | Incorrect; section 4 is Research & Labs |
| `ROOT_FIELD_CROSSWALK.labSlots/researches → 5` | 4 — Research & Labs | Incorrect; section 5 is Ultimate Weapons |
| `ROOT_FIELD_CROSSWALK.bot* / synchronicity* → 6` | 9 — Bots | Incorrect; section 6 is Cards & Masteries |
| `DOMAIN_SECTION.cards → 4` | 6 — Cards & Masteries | Incorrect |
| `DOMAIN_SECTION.labs → 5` | 4 — Research & Labs | Incorrect |
| `DOMAIN_SECTION.bots → 6` | 9 — Bots | Incorrect |

The helper's section values for Workshop (3), UW (5), Modules (7), Guardians (8), Perks (10), Relics (11), Vault/Purchases (12), Battle History (13), and Lifetime (2) align with the contract at a broad domain level.

**Do not silently patch the existing manifest in this task.** This task is a documentation reconciliation. Correcting code requires a separate explicit scope authorization.

### Provisional mappings requiring review, not promotion

- `themes → 2`: collected cosmetics may be relevant to account overview or unlocks, but the manifest's section 2 assignment is not semantically justified by the source map alone.
- `runtimeControls → 2`: controls/selections are not automatically progression/economy; assign only after a report-consumer decision.
- `dissonanceCycleWaves → 13`: run modifier/wave context may relate to battle records, but it is specialized context, not necessarily a permanent account record.
- `currentRun → 13`: run-state information is transient/current-run context and must not be represented as lifetime progression.
- Root key grouping such as `upgradeTierUnlocked`, `milestonesPremiumUnlocked`, and cosmetic unlock arrays is broad section association only; each field needs an explicit semantic definition and consumer.

## 4. Reader/source trace by domain

The exact reader exports are re-exported from `src/save/index.ts`. The 17-entry staged bridge inventory is a count of functions orchestrated by the bridge; some are helpers and supplemental contexts, not 17 equivalent permanent-account domains.

| Domain | Pinned source | Typed shape / semantic behavior | Main catalog/index dependency | UAP relationship and limits |
|---|---|---|---|---|
| Workshop | `save/workshop/read.ts`, `types.ts` | `WorkshopSaveExtract`: meta, active snapshot, presets, stat counts, warnings. Raw attack/defense/utility and enhancement arrays are positionally mapped. Preset matrices can be nested or flat. | `save/catalogs/workshop.ts`, `indexes.data.ts`, Workshop definitions | Section 3. Slot order and saveField/categoryIndex are essential. Short arrays warn. Workshop+/current preset and all preset semantics remain separately reviewable. |
| Labs | `save/labs/read.ts`, `types.ts` | `LabsSaveExtract`: researches, activeQueue, unlocks, favorites, counts, warnings. Research rows preserve index, level, percent, display name, slug/category and estimated remaining seconds. | `data/labs/research`, `data/labs/display-overrides`, player-stat enum | Section 4. `researchLevel[i]` and `researchPercentComplete[i]` are positional. Unknown indices can remain unnamed; queue fields are separate arrays and slot-indexed. A fallback max-level of 99 is not evidence that a research's actual cap is 99. |
| Ultimate Weapons | `save/ultimate-weapons/read.ts`, `types.ts` | Typed weapon slots and stat levels; source exports `UW_SAVE_BASE_STAT_LEVELS_PER_SLOT`. | `save/catalogs/ultimate-weapons.ts`, `ULTIMATE_WEAPON_IMPORT_CATALOG` | Section 5. Slot identity and three-base-stat-per-slot indexing are SDK-defined. Unlock, level, activation and run modifiers are distinct. Do not treat a raw index as a weapon name without the catalog. |
| Cards | `save/cards/read.ts`, `types.ts` | Card levels, count/unlock/active/mastery and preset/slot structures. | Card data/catalog declarations in pinned SDK | Section 6. Owned, unlocked, equipped, mastered and preset-assigned are separate states. Preset row/slot resolution is not implied by the card ID list. |
| Modules | `save/modules/read.ts`, `decode.ts`, `ids.ts`, `registry.ts`, `types.ts` | Ownership, equipped/inventory, module category, decoded substats/effects and Assist unique progression. | Module effect registry and substat/catalog data | Section 7. Effect IDs are decoded by exact SDK functions; positional slot order and lock-state pairing matter. Decoded display value is not automatically final effective contribution. Full effect-to-consumer formulas remain open. |
| Guardians | `save/guardians/read.ts`, `types.ts` | Guardian unlocks, slot/chip/skin and preset rows. | `save/catalogs/guardians.ts`, guardian catalog constants | Section 8. Chip ID, target key, slot, skin and level are separate. Unknown IDs must remain unmapped. |
| Bots | `save/bots/read.ts`, `types.ts` | Bot unlock/active/level and preset/synchronicity structures. | `save/catalogs/bots.ts`, `BOT_IMPORT_CATALOG` | Section 9. Save stat ordering and preset positions are SDK-owned. Do not infer stat identity from array position without the matching catalog. |
| Perks | `save/perks/read.ts`, `types.ts` | Perk-choice indices and preset/order helpers. | `save/catalogs/perks.ts`, standard/UW/trade-off index sets | Section 10. Perk index family determines catalog interpretation; banned/selected/available are distinct. |
| Relics | `save/relics/read.ts`, `types.ts` | Relic index/tier and save-specific match data. | `save/catalogs/relics.ts`, `relic-template-match.ts` | Section 11. Save index-to-template matching is a distinct operation. A nonmatching template must not be guessed from nearby indices. |
| Vault | `save/vault/read.ts`, `types.ts`, `v29-progress.ts` | Vault keys/node levels and separate v29 progress path. | `save/catalogs/vault` and vault data | Section 12. Legacy and v29 representations must not be conflated. The source documents slot corrections and selection rules. |
| Purchases | `save/purchases/read.ts`, `types.ts` | Explicit permanent purchase ownership fields. | Explicit save keys; not a generic entitlement inference | Section 12. Absence of a purchase key is not proof of non-ownership unless the reader/schema says the field is authoritative for that version. |
| Themes | `save/themes/read.ts` | Collected theme names from save. | Theme catalog in save catalogs/data | Candidate relationship to overview/unlocks; section placement requires report-owner decision. Cosmetic collection is not a gameplay progression stat. |
| Lifetime | `save/lifetime/read.ts`, `types.ts` | Returns string-valued imported fields and warnings; raw totals are mapped through a field registry with fallback/rename behavior. | Lifetime field mapping in reader source | Section 2. Lifetime-earned counters are not current balances. Preserve source-key fallback and units; do not substitute for balances. |
| Battle History | `save/battle/history.ts`, `history-normalize.ts`, `duration.ts` | Importability filter and normalization of legacy / `*ThisRound` fields; duration helper interprets save encodings. | No single static entity catalog; killed-by helper has separate index mapping | Section 13. Only rows passing SDK importability rules are included. Tournament classification is unknown unless an explicit boolean exists. CPH is derived from runs, not a raw root field. |
| Current Run | `save/current-run` | Current-run upgrade arrays/state. | Workshop save catalog/position semantics where applicable | Transient run context; do not conflate with purchased Workshop. Provisional section 13 only. |
| Runtime Controls | `save/runtime-controls` | Saved gameplay selections and ordered life-saving effect identities. | Relevant enum/catalog declarations | Context only; section assignment is not proven by reader existence. |
| Dissonance | `save/dissonance` | Dissonance cycle/wave context. | Dissonance data definitions | Specialized run modifier context; section assignment remains provisional. |

## 5. Source-backed semantic rules and caveats

### 5.1 Null, empty, missing, and zero

- SDK reader documentation states that a feature reader returns `null` when no data is available for that feature.
- Empty arrays are not interchangeable with `null`.
- Raw root presence, a typed reader returning `null`, and a typed reader returning an empty array are distinct states.
- The Workshop reader's `toNumberArrayPreserveLength` fills unreadable/missing array positions with numeric zero in the typed representation. Therefore, the typed output alone can erase the distinction between an original zero and a coerced missing slot. Keep raw root and warnings/provenance alongside typed output.
- Labs preserves unreadable research positions as `null` and emits warnings; do not collapse them into level zero.
- Never convert absent current-balance fields to zero. Current balances and lifetime totals are different source concepts.

### 5.2 Positional arrays

Positional decoding is only justified where the pinned source defines the exact array, slot count/order, and matching catalog:
- Workshop: `saveField + categoryIndex` and Workshop catalog.
- Labs: research index into pinned research import catalog; active queue uses separate slot arrays.
- UW: weapon slot plus three base-stat indices per slot.
- Bots: exact bot stat/preset order in the reader/catalog.
- Guardians: chip slot and chip/skin identity resolution.
- Modules: effect/substat index and lock-state alignment.

A position by itself is not a universal identifier. If the applicable version/catalog is unknown, status must remain candidate or version-unconfirmed.

### 5.3 Battle History normalization and CPH

- `findBattleHistoryItems` reads the live list size rather than treating backing-array capacity as live entries.
- `listImportableBattleRuns` filters rows and applies `normalizeBattleHistorySaveEntry`.
- The normalizer copies newer `*ThisRound` aliases to canonical keys only when the canonical value is absent.
- `readDurationSecondsFromSave` is the SDK-owned duration interpretation.
- SDK helper `computeCoinsPerHourFromSaveRoot` calculates the mean of up to the three best eligible run rates, `coinsEarned / (realTime / 3600)`. This is an SDK-derived peak-rate statistic, not a raw save field and not sustained farming performance.
- Samantha/SJI farming baseline and recent-run statistics may use a different population/order policy; keep those values explicitly SJI-derived and do not label them as the game's CPH.

### 5.4 Module and UW values

- A decoded module substat is an intermediate decoded value. The final effective value can require rarity, effect identity, slot/Assist status, labs, Core effects and other modifiers.
- The SDK documents selected Core→UW formulas, but the full effect-ID→target map and non-Core module→Workshop target/formula map remain incomplete in the existing project record.
- UW level indices are weapon-specific and positional; do not calculate final UW output from a generic index or one universal ladder.

### 5.5 Catalogs and version applicability

The SDK's `save/catalogs` modules map indices to named entities. Relevant modules include Workshop, UW, Bots, Guardians, Perks, Relics, Themes and Vault. Catalog existence proves that a resolver is defined in the pinned SDK source; it does not prove every identifier in a player save is resolved or that the pinned catalog matches that save's game version.

The existing extraction envelope records `UNVERIFIED_GAME_VERSION` and `SUPPORTING_ONLY`. Therefore no catalog-derived player label is promoted to globally VERIFIED on the basis of this task.

## 6. Section association acceptance

The manifest's current UAP section number is only a candidate pointer. The corrected broad domain association must be applied in a future authorized code change, followed by tests. For now, this report records the mapping discrepancy and leaves the code untouched.

## 7. Unresolved items

1. Obtain an explicit source/export version compatibility rule before accepting any catalog label as version-valid.
2. Complete field-level registry for all 1,525 manifest paths, including nullability, units, exact reader, and semantic consumer. This review did not reproduce or inspect player values.
3. Reconcile the provisional `themes`, `runtimeControls`, `currentRun`, and `dissonanceCycleWaves` section placement with the UAP report owner.
4. Close all preset-selection and preset-content mappings (Workshop, Cards/Min Range, Modules/Tournament, Guardians).
5. Close tournament result/rank/league semantics beyond Battle History row parsing.
6. Close complete Core→UW and module→Workshop formula target coverage.
7. Establish field-level provenance and coverage accounting for every rendered UAP value.
8. Decide how typed reader coercions (especially Workshop zero-fill) are surfaced with raw values and warnings.

## 8. Conclusion

**Source traceability: PARTIAL / DOCUMENTED.** The pinned SDK has typed readers, types, catalogs, and positional semantics for many domains. This establishes a source path, not full semantic acceptance. The current schema manifest has known section-crosswalk defects and no VERIFIED fields. The 16-section UAP remains a Samantha presentation that combines raw, typed, catalog, derived, manual and presentation evidence. Samantha is not declared operational by this task.

## 9. Source references

All references below are paths within the pinned SDK source mirror at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, unless otherwise stated:

- `src/save/index.ts`
- `src/save/workshop/read.ts`, `src/save/workshop/types.ts`, `src/save/catalogs/workshop.ts`, `src/save/catalogs/indexes.data.ts`
- `src/save/labs/read.ts`, `src/save/labs/types.ts`, `src/data/labs/research`, `src/data/labs/display-overrides`
- `src/save/ultimate-weapons/read.ts`, `src/save/ultimate-weapons/types.ts`, `src/save/catalogs/ultimate-weapons.ts`
- `src/save/cards/read.ts`, `src/save/cards/types.ts`
- `src/save/modules/read.ts`, `src/save/modules/decode.ts`, `src/save/modules/ids.ts`, `src/save/modules/registry.ts`
- `src/save/bots/read.ts`, `src/save/bots/types.ts`, `src/save/catalogs/bots.ts`
- `src/save/guardians/read.ts`, `src/save/guardians/types.ts`, `src/save/catalogs/guardians.ts`
- `src/save/perks/read.ts`, `src/save/catalogs/perks.ts`
- `src/save/relics/read.ts`, `src/save/catalogs/relics.ts`, `src/save/catalogs/relic-template-match.ts`
- `src/save/vault/read.ts`, `src/save/vault/v29-progress.ts`, `src/save/catalogs/vault/`
- `src/save/purchases/read.ts`, `src/save/themes/read.ts`, `src/save/lifetime/read.ts`
- `src/save/battle/history.ts`, `src/save/battle/history-normalize.ts`, `src/save/battle/duration.ts`
- `src/save/current-run/`, `src/save/runtime-controls/`, `src/save/dissonance/`
- UAP section contract: `AUDIT/UAP-OUTPUT-PRESENTATION-CONTRACT-2026-12-05.md` (read-only reference; not modified).
