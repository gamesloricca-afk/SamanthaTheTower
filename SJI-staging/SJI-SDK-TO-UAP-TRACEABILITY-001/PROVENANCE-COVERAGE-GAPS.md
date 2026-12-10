# Provenance, Coverage, and Acceptance Gaps

## 1. Evidence classes that must not be conflated

| Class | Meaning | Example in current SJI path |
|---|---|---|
| SDK raw root | Value/key returned in normalized `sdkRoot` | `sdkRoot.coins`, `sdkRoot.currentTier`, `sdkRoot.ultimateWeaponLevel` |
| SDK typed extraction | Object/array returned by an invoked SDK extractor | `extracts.workshop`, `extracts.modules`, `extracts.cards`, `extracts.labs`, `extracts.perks`, `extracts.relics`, `extracts.battleHistory` |
| SDK catalog lookup | Identity, label, stat ladder, rarity, category, or index resolution using pinned SDK data | Card names, UW stat ladder, module effect resolver, bot stat data |
| SJI/Samantha-derived | Formula, normalization, aggregation, selection, or interpretation performed outside raw SDK output | Coins/hour, median CPH, recent-ten mean, effective module contribution |
| Player-declared/manual | Explicitly supplied by the player in conversation or other declared source | Intended purpose of a preset, manual correction, approximate value |
| Unknown/unmapped | No verified source or applicable mapping | Unsupported identifier, unresolved preset selector, missing reserved Coins |
| Presentation-only | Formatting, ordering, labels, section grouping | Indonesian number formatting and the 16-section report skeleton |

A displayed value may depend on more than one class. The UAP must retain all applicable provenance rather than assigning the whole row to “SDK”.

## 2. What the existing evidence proves

### Proven

- The pinned TowerSDK 0.14.1 browser API `readSjiBrowserExport(Blob)` completed successfully on one documented Loricca input.
- The resulting raw envelope contains `sdkRoot` and exactly seven invoked typed extraction domains.
- The retained sample's normalized root has 456 keys; this is sample-specific structural metadata.
- The seven typed extractor results have a structural contract and a pinned-artifact structural test.
- The SJI account-evidence adapter explicitly maps a bounded Battle History/Coins subset and creates provenance references for that subset.
- SJI farming-economy code computes Coins/hour and descriptive historical statistics from eligible, provenance-backed Battle History entries.
- Static SDK source/crosswalk work documents additional domains, catalogs, positional rules, and selected formula families.
- UAP presentation contract requires 16 sections, field states, coverage disclosure, and raw/display separation.
- UO-11 has 12/12 synthetic presentation cases passing.

### Not proven

- That every field in the 456-key sample root is semantically decoded or validated.
- That the 16-section UAP is emitted automatically by the SDK or by a committed SJI report generator.
- That every one of the 16 sections has complete typed extraction, catalog mapping, field-level provenance, and semantic acceptance.
- That all 18 SJI logical profile areas and all 10 Player Report sections map cleanly to the 16-section UAP.
- That SDK compatibility is verified for the sample's game version. The recorded status is `UNVERIFIED_GAME_VERSION`.
- That every player fixture/account has been executed through the same SDK version and all relevant typed readers.
- That structural validation or synthetic golden-output success proves actual player-data semantic correctness.
- That CPH, effective Assist values, final UW values, module-to-Workshop contributions, or tournament rank are direct SDK-returned fields.

## 3. Concrete gaps found

| ID | Gap | Existing evidence / impact |
|---|---|---|
| G-01 | Current runner invokes only seven typed extractors | Bots, UW, Guardian, Milestones, Tournament Results and other root domains are not included as typed `extracts` in the runner envelope. Raw root remains available, but semantic coverage is separate. |
| G-02 | No 16-section generator acceptance | The UAP structure validator checks headings/order and raw envelope shape; it does not validate section values or semantic mappings. |
| G-03 | Different profile/report structures | UAP 16 sections, SJI logical profile 18 areas, and Player Report 10 sections remain separate contracts. |
| G-04 | Preset selection and content | Min Range, Workshop+, Tournament global preset consumers, Guardian selector, and selected domain preset resolution have documented open points. |
| G-05 | Tournament Results semantics | `tournamentRecords`, `leagueID`, `highestLeague` exist as root candidates; typed inner record/rank/latest-result semantics remain open. |
| G-06 | Catalog/version applicability | A source mapping or catalog name is not enough; mapping must be pinned to the matching SDK/export version. SDK status remains `UNVERIFIED_GAME_VERSION`. |
| G-07 | Formula closure | Individual formulas are source-verified, but full Core effect-ID→UW target mapping and non-Core module effect-ID→Workshop target/formula coverage remain open. |
| G-08 | Field-level provenance | Envelope-level SDK metadata and limited SJI evidenceSources exist; complete per-displayed-field path/type/catalog/formula provenance is not demonstrated. |
| G-09 | Coverage measurement | Root field count, extractor record counts, and synthetic test counts are not equivalent to semantic coverage. No complete measured 16-section coverage ledger was found. |
| G-10 | Manual/hybrid authority | SJI protocol permits manual-first and hybrid UAP inputs; the 16-section SDK trace needs explicit USER_STATEMENT provenance for manual values and conflict handling. |

## 4. SJI adapter boundary

In `SJI/src/account-evidence.mjs`:

- `adaptTheTowerSdkOfficialExport()` adapts a bounded Battle History and Coins subset.
- `buildDecisionAccountContext()` adds SJI-derived Coins/hour facts.
- `reservedCoins` is explicitly represented as missing because the adapter's documented SDK field catalog does not define it.
- The evidence sources created by this adapter are not a complete UAP-wide field provenance registry.

In `SJI/src/farming-economy.mjs`:

- Coins/hour is calculated from `coinsEarned` and `realTimeSeconds`.
- Tournament and unclassified records are excluded from the farming baseline.
- Median and recent-ten arithmetic mean are SJI-derived descriptive statistics.
- Recent-ten ordering uses Battle Date only when dates are complete; otherwise source order is explicitly unverified.

These implementations support a specific SJI→SDE account-context handoff. They do not establish a full UAP report generator.

## 5. Minimum evidence needed before claiming complete SDK → UAP

1. **Contract reconciliation:** an approved crosswalk between the 16-section presentation contract, 18-area SJI logical profile, and 10-section Player Report. Keep ownership and output intent explicit.
2. **Field registry:** for each displayed field, record exact `sdkRoot` or `extracts` path, type, null/zero/empty state, reader method, and applicable SDK/export version.
3. **Reader coverage:** identify which domains use current seven extractors, additional SDK public readers, or root-only decoding. Any newly invoked reader is implementation work and needs separate authorization.
4. **Catalog trace:** exact catalog file/key/index and version for every ID-to-label or stat-ladder mapping.
5. **Derived-value ledger:** formula, raw inputs, units, rounding/floor/cap, modifiers included/excluded, and source commit for every Samantha-derived field.
6. **Manual authority ledger:** USER_STATEMENT provenance, timestamp/context, approximation status, correction history, and conflict policy.
7. **Coverage accounting:** measured inspected/mapped/verified/candidate/unmapped/unsupported/not-inspected counts by section. Do not use root-key counts as a substitute.
8. **Golden acceptance:** synthetic tests for field mapping, null/zero/empty distinctions, version mismatch, unmapped IDs, formula paths, and section coverage; separate from live player-data acceptance.
9. **Live acceptance:** only after separate explicit authorization, execute against a current upload in the approved private runtime; do not publish player data to GitHub or CI by default.

## 6. Explicitly excluded from this task

- No new SDK extractor, parser, adapter, UAP generator, schema, test, or workflow.
- No SDK rerun against any player save.
- No inspection of Tr3, Tom, or VX fixture contents.
- No copying of private player values into this report.
- No update to the AUDIT backlog or other owner branch.
- No claim that Samantha is operational.

## 7. Audit conclusion

**Traceability status: PARTIAL / DOCUMENTED.**

The evidence supports a real TowerSDK raw extraction path and seven typed extractor outputs, plus substantial additional source/catalog/formula research. It does not support the stronger statement that TowerSDK alone produces a complete, semantically validated 16-section UAP. The 16-section UAP is a Samantha presentation assembled from multiple evidence classes and still has unresolved field, catalog, preset, formula, and provenance coverage.


## 8. 2026-12-10 staged reader-alignment update

The new `SDK-READER-INVENTORY.md` records 17 public save-root reader/helper exports in the pinned SDK 0.14.1 source mirror. The staged bridge now invokes those 17 exports by exact function name when supplied the SDK save API. This extends the seven-reader inventory and explicitly includes Bots, Guardians, UW, Lifetime, Purchases, Vault, Themes, Current Run, Runtime Controls and Dissonance Cycle Waves.

The bridge does not treat all results as successful data: null, empty, missing export and thrown reader error are distinct per-domain states. The raw SDK root is retained unchanged. Battle History adaptation is based on SDK `listImportableBattleRuns` output and SDK `readDurationSecondsFromSave` duration semantics. Unknown tournament classification remains UNKNOWN; no fallback to farming is permitted.

**Implementation boundary:** this is a synthetic-tested staging bridge only. The existing browser bundle entrypoint and the official SJI branch were not changed. Therefore the deployed/current browser runner still has seven typed extracts until a separately scoped integration into its entrypoint is approved. No claim of 17-reader runtime execution, full UAP semantic coverage, or operational readiness is made.
